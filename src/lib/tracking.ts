/* Marketing attribution (UTM / click ids), ported from the WordPress "GLOBAL MARKETING TRACKING"
 * snippet. Same localStorage key ('mj_tracking') and rules, so attribution carries over on the
 * same domain. Sent with each booking as iWASH `metadata`. */

const KEY = 'mj_tracking';
const MAX_AGE = 30 * 24 * 60 * 60 * 1000;
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid', 'gbraid', 'wbraid', 'gad_source', 'gad_campaignid'];

export interface Tracking {
  source?: string; medium?: string; campaign?: string; content?: string; term?: string;
  fbclid?: string; gclid?: string; gbraid?: string; wbraid?: string; gad_source?: string; gad_campaignid?: string;
  paid_signal?: boolean; tracking_id?: string; landing_page?: string; referrer_url?: string; saved_at?: number;
}

const uuid = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Date.now() + '-' + Math.random().toString(36).slice(2);

function read(): Tracking {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; }
}

/** Call once when the site loads (reads the landing URL + referrer) */
export function captureTracking() {
  try {
    const p = new URLSearchParams(location.search);
    const g = (k: string) => p.get(k) || '';
    const hasParams = PARAMS.some(k => g(k) !== '');
    let stored = read();
    const now = Date.now();
    if (stored.saved_at && now - Number(stored.saved_at) > MAX_AGE) stored = {};

    let source = g('utm_source'), medium = g('utm_medium');
    const fbclid = g('fbclid'), gclid = g('gclid'), gbraid = g('gbraid'), wbraid = g('wbraid'), gadSource = g('gad_source');
    const ref = document.referrer || '';
    const googlePaid = !!(gclid || gbraid || wbraid || gadSource === 'google_ads' || /^(cpc|ppc|paid_search|paidsearch|google_ads)$/i.test(medium));
    const socialPaid = !!(fbclid || /^(paid_social|paid-social|paid|cpc|ppc)$/i.test(medium));

    if (!source && googlePaid) source = 'google';
    if (!source && socialPaid) source = 'facebook';
    if (!source && ref) {
      if (/instagram\.com/i.test(ref)) source = 'instagram';
      else if (/facebook\.com|fb\.com/i.test(ref)) source = 'facebook';
      else if (/google\./i.test(ref)) source = 'google';
    }
    if (googlePaid) { source = 'google'; medium = 'paid_search'; }
    else if (socialPaid) { if (source !== 'instagram') source = 'facebook'; medium = 'paid_social'; }
    else if (source) { medium = ['google', 'facebook', 'instagram'].includes(source) ? 'organic' : medium || 'referral'; }

    if (hasParams) {
      stored = {
        source, medium, campaign: g('utm_campaign'), content: g('utm_content'), term: g('utm_term'),
        fbclid, gclid, gbraid, wbraid, gad_source: gadSource, gad_campaignid: g('gad_campaignid'),
        paid_signal: googlePaid || socialPaid, tracking_id: fbclid || gclid || gbraid || wbraid || uuid(),
        landing_page: location.href, referrer_url: ref, saved_at: now,
      };
    } else if (!stored.tracking_id) {
      stored.tracking_id = uuid();
      stored.saved_at = now;
      // first visit without UTM params: still remember where they came from
      if (source && !stored.source) Object.assign(stored, { source, medium, landing_page: location.href, referrer_url: ref });
    }

    const paid = stored.paid_signal;
    if (stored.source === 'google' && !stored.gclid && !stored.gbraid && !stored.wbraid && !paid) stored.medium = 'organic';
    if ((stored.source === 'facebook' || stored.source === 'instagram') && !stored.fbclid && !paid) stored.medium = 'organic';

    localStorage.setItem(KEY, JSON.stringify(stored));
  } catch {
    // tracking must never break the site
  }
}

/** Current attribution to send with a booking */
export function getTracking(): Tracking {
  const t = read();
  return { ...t, landing_page: t.landing_page || location.href, referrer_url: t.referrer_url || document.referrer || '' };
}
