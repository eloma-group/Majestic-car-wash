// POST /api/booking — forwards a website booking to iWASH (Imagatec).
// Port of the live WordPress handler (mj_iwash_process_booking_ajax, "iWASH V2"):
// same endpoint, same payload (incl. marketing `metadata`), same notes format.
// The iWASH endpoint does not send CORS headers, so the browser can't call it directly.
const { app } = require('@azure/functions');

const IWASH_URL =
  process.env.IWASH_BOOKING_URL ||
  'https://majesticcarwash.iposwarehouse.com/core/sales/bookings/booking_api_v2.asp';

// Must match src/data/iwash.ts. Vehicle index: 0 Sedan, 1 SUV (iWASH "Wagon"), 2 4WD/7 Seater ("4WD/Van")
const VEHICLE_LABELS = ['Sedan', 'SUV', '4WD/7 Seater'];
const MENU = {
  '2420': [0], '2421': [1], '2422': [2], // Express Wash
  '2391': [0], '2392': [1], '2426': [2], // Top Seller Wash
  '2403': [0, 1, 2], // Hand Polish
  '2412': [0], '2413': [1], '912': [2], // Mini Detail
  '2401': [0, 1, 2], // Interior Detail
  '2404': [0, 1, 2], // Showroom Detail
  '2402': [0, 1, 2], // Paint Protection
};
const SITES = new Set([
  'Birtinya', 'Bundaberg', 'Craigieburn', 'Dubbo', 'East Maitland', 'Forster', 'Goulburn',
  'Hervey Bay', 'Rooftop Carpark', 'Salamander Bay', 'Superior Carwash',
]);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const fail = (status, error) => ({ status, jsonBody: { ok: false, error } });
const url = v => { const s = str(v, 1000); return /^https?:\/\//i.test(s) ? s : ''; };

/** Australian number -> +61XXXXXXXXX, or '' */
function auPhone(raw) {
  const d = String(raw || '').replace(/\D/g, '');
  const national = d.startsWith('61') ? d.slice(2) : d.startsWith('0') ? d.slice(1) : '';
  return /^[2-478]\d{8}$/.test(national) ? '+61' + national : '';
}

/** Same source/medium normalisation as the WordPress handler */
function buildMetadata(t) {
  t = t && typeof t === 'object' ? t : {};
  let source = str(t.source, 100).toLowerCase();
  let medium = str(t.medium, 100).toLowerCase();
  const fbclid = str(t.fbclid, 500), gclid = str(t.gclid, 500), gbraid = str(t.gbraid, 500), wbraid = str(t.wbraid, 500);
  const gadSource = str(t.gad_source, 100);
  const googlePaid = !!(gclid || gbraid || wbraid || gadSource.toLowerCase() === 'google_ads' || ['cpc', 'ppc', 'paid_search', 'paidsearch', 'google_ads'].includes(medium));
  const socialPaid = !!(fbclid || ['paid_social', 'paid-social', 'paid', 'cpc', 'ppc'].includes(medium));
  if (googlePaid) { source = 'google'; medium = 'paid_search'; }
  else if (socialPaid) { if (source !== 'instagram') source = 'facebook'; medium = 'paid_social'; }
  else if (['google', 'facebook', 'instagram'].includes(source)) medium = 'organic';
  else if (!source) { source = 'direct'; medium = 'organic'; }
  else if (!medium) medium = 'referral';

  return {
    source, medium,
    campaign: str(t.campaign, 255), content: str(t.content, 255), term: str(t.term, 255),
    fbclid, gclid, gbraid, wbraid, gad_source: gadSource, gad_campaignid: str(t.gad_campaignid, 100),
    tracking: str(t.tracking_id, 255) || fbclid || gclid || crypto.randomUUID(),
    landing_page: url(t.landing_page), referrer: url(t.referrer_url),
  };
}

app.http('booking', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'booking',
  handler: async (request, context) => {
    let b;
    try {
      b = await request.json();
    } catch {
      return fail(400, 'Invalid request.');
    }
    if (!b || typeof b !== 'object') return fail(400, 'Invalid request.');

    // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
    if (str(b.company, 100)) return { status: 200, jsonBody: { ok: true } };

    const site = str(b.site, 60);
    const productKey = str(b.productKey, 10);
    const vi = Number(b.vehicle);
    const date = str(b.date, 10); // YYYY-MM-DD
    const time = str(b.time, 5); // HH:mm
    const name = str(b.name, 80);
    const phone = auPhone(b.phone);
    const email = str(b.email, 120);
    const rego = str(b.rego, 12).toUpperCase();
    const notes = str(b.notes, 300);
    const ref = str(b.ref, 12);
    const upgrades = Array.isArray(b.upgrades) ? b.upgrades.slice(0, 10).map(u => str(u, 60)).filter(Boolean) : [];

    if (!SITES.has(site)) return fail(400, 'Please choose a location.');
    if (![0, 1, 2].includes(vi)) return fail(400, 'Please choose your vehicle type.');
    if (!MENU[productKey] || !MENU[productKey].includes(vi)) return fail(400, 'Please choose a package for your vehicle.');
    if (!name) return fail(400, 'Please add your name.');
    if (!phone) return fail(400, 'Please add a valid Australian phone number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, 'Please add a valid email address.');
    if (!/^[A-Z0-9 -]{1,12}$/.test(rego)) return fail(400, 'Please add your vehicle rego.');

    const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    const tm = /^(\d{2}):(\d{2})$/.exec(time);
    if (!dm || !tm) return fail(400, 'Please choose a date and time.');
    const [, y, mo, d] = dm.map(Number);
    const [, hh, mm] = tm.map(Number);
    const day = Date.UTC(y, mo - 1, d);
    const now = Date.now();
    if (mo < 1 || mo > 12 || d < 1 || d > 31 || hh < 7 || hh > 19 || mm % 15 || day < now - 2 * 864e5 || day > now + 62 * 864e5) {
      return fail(400, 'Please choose a valid date and time.');
    }

    // iWASH expects "d-M-Y H:i" (PHP format), e.g. "05-Jan-2027 09:30"
    const pad = n => String(n).padStart(2, '0');
    const bookingDteTme = `${pad(d)}-${MONTHS[mo - 1]}-${y} ${pad(hh)}:${pad(mm)}`;

    // Vehicle goes first in the notes (some services share one product key across sizes)
    const bookingNotes = [
      'Vehicle: ' + VEHICLE_LABELS[vi],
      notes,
      upgrades.length ? 'Upgrades: ' + upgrades.join(', ') : '',
      ref ? 'Ref: ' + ref : '',
    ].filter(Boolean).join(' | ');

    const metadata = buildMetadata(b.tracking);
    const payload = {
      Booking: {
        BookingDteTme: bookingDteTme,
        BookingRego: rego,
        BookingPhone: phone,
        BookingEmail: email,
        BookingName: name,
        BookingSite: site,
        BookingTags: 'WEBSITE',
        ProductKey: productKey,
        BookingNotes: bookingNotes,
        metadata,
      },
    };

    let res, text;
    try {
      res = await fetch(IWASH_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      text = await res.text();
    } catch (e) {
      context.error('iWASH request failed', ref, e && e.message);
      return fail(502, 'Our booking system is not responding right now.');
    }

    context.log('iWASH response', ref, res.status, text.slice(0, 500));
    if (!res.ok) return fail(502, 'Our booking system could not take this booking.');

    // iWASH returns {"Booking":{"BookingKey":123,...}}; the key is needed later for status checks
    let bookingKey = 0;
    try {
      const j = JSON.parse(text);
      bookingKey = Number(j && j.Booking && j.Booking.BookingKey) || 0;
    } catch { /* not JSON */ }
    if (!bookingKey) context.warn('iWASH accepted the booking but returned no BookingKey', ref);


    return { status: 200, jsonBody: { ok: true, ref, bookingKey } };
  },
});
