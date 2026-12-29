import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { IMGS, UPGRADES, VEHICLES, waLink } from '../data/site';
import { IWASH_MENU, IWASH_SITES, LATE_THURSDAY, auPhone, type IwashService } from '../data/iwash';
import { WaIcon } from '../components/icons';
import { getTracking } from '../lib/tracking';
import { useSite, type BookingState } from '../SiteContext';
import Img from '../components/Img';

const fmtD = (d: Date) => d.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const pad = (n: number) => String(n).padStart(2, '0');
const tlabel = (m: number) => { let h = Math.floor(m / 60); const mm = m % 60, ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + ':' + pad(mm) + ap; };

const price = (s: IwashService, B: BookingState) => s.ps[B.vi];
const ymd = (d: Date) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const hhmm = (m: number) => pad(Math.floor(m / 60)) + ':' + pad(m % 60);

function Summary({ B }: { B: BookingState }) {
  const s = B.svc!;
  const p = price(s, B);
  const addT = B.adds.map(i => UPGRADES[i]);
  const addSum = addT.reduce((a, u) => a + (u[1] || 0), 0);
  const quote = addT.some(u => !u[1]);
  const rows: [string, string][] = [['Service', s.n + ' · ' + VEHICLES[B.vi].name]];
  if (addT.length) rows.push(['Upgrades', addT.map(u => u[0]).join(', ')]);
  rows.push(['Location', B.loc], ['Date', fmtD(B.date!)], ['Time', tlabel(B.time!) + ' · ' + s.d], ['Name', B.fName.trim()], ['Mobile', B.fPhone.trim()]);
  if (B.fRego.trim()) rows.push(['Rego', B.fRego.trim().toUpperCase()]);
  if (B.fNotes.trim()) rows.push(['Notes', B.fNotes.trim()]);
  const tot = (addT.length ? 'From ' : '') + '$' + (p + addSum) + (quote ? ' + quote' : '');
  return (
    <>
      {rows.map(r => <div key={r[0]}><span>{r[0]}</span><b>{r[1]}</b></div>)}
      <div className="tot"><span>Estimated price</span><b>{tot}</b></div>
    </>
  );
}

function BookingBody({ modal }: { modal?: boolean }) {
  const I = (id: string) => (modal ? undefined : id);
  const { B, setB, setBookLoc, bookStep } = useSite();
  const today = useMemo(() => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; }, []);
  const maxD = useMemo(() => { const m = new Date(today); m.setDate(m.getDate() + 60); return m; }, [today]);
  const [vm, setVm] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  // The calendar depends on today's date, so it is rendered in the browser only (prerendered HTML is from build time)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const timers = useRef<Record<string, number>>({});
  const [sending, setSending] = useState(false);
  const [failWa, setFailWa] = useState(''); // WhatsApp fallback link when iWASH can't be reached
  const hp = useRef<HTMLInputElement>(null); // spam honeypot (hidden from people)

  const err = (id: string, msg: string) => {
    setErrs(e => ({ ...e, [id]: msg }));
    clearTimeout(timers.current[id]);
    timers.current[id] = window.setTimeout(() => setErrs(e => ({ ...e, [id]: '' })), 3500);
    return false;
  };
  const valid = (n: number) => {
    if (n >= 2) { if (!B.loc) return err('err1', 'Please choose a location.'); if (!B.svc) return err('err1', 'Please choose a package.'); }
    if (n >= 3) { if (!B.date || B.time === null) return err('err2', 'Please choose a date and time.'); }
    if (n >= 4) {
      if (!B.fName.trim()) return err('err3', 'Please add your name.');
      if (!auPhone(B.fPhone)) return err('err3', 'Please add a valid Australian phone number.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(B.fEmail.trim())) return err('err3', 'Please add a valid email address.');
      if (!B.fRego.trim()) return err('err3', 'Please add your vehicle rego.');
    }
    return true;
  };
  const next = (n: number) => { if (valid(n)) bookStep(n); };

  // calendar
  const first = (vm.getDay() + 6) % 7, days = new Date(vm.getFullYear(), vm.getMonth() + 1, 0).getDate();
  const calCells: ReactNode[] = [];
  for (let i = 0; i < first; i++) calCells.push(<button key={'x' + i} className="x" disabled></button>);
  for (let d = 1; d <= days; d++) {
    const dt = new Date(vm.getFullYear(), vm.getMonth(), d);
    const dis = dt < today || dt > maxD;
    const cls = [dt.getTime() === today.getTime() ? 'today' : '', B.date && dt.getTime() === B.date.getTime() ? 'on' : ''].join(' ');
    calCells.push(<button key={d} className={cls} data-t={dt.getTime()} disabled={dis} onClick={() => setB({ date: dt, time: null })}>{d}</button>);
  }

  // slots
  let slots: ReactNode;
  let slotHd = 'Select a date';
  if (!B.date) slots = <p className="slot-empty">Choose a day on the calendar to see available times.</p>;
  else {
    slotHd = B.date.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'short' });
    const close = (LATE_THURSDAY.includes(B.loc) && B.date.getDay() === 4) ? 19 * 60 : 17 * 60;
    const dur = B.svc ? B.svc.m : 30;
    const now = new Date();
    const isToday = B.date.getTime() === today.getTime();
    const nowM = now.getHours() * 60 + now.getMinutes() + 30;
    const btns: ReactNode[] = [];
    for (let m = 8 * 60; m + dur <= close; m += 30) {
      if (isToday && m < nowM) continue;
      btns.push(<button key={m} data-m={m} className={B.time === m ? 'on' : ''} onClick={() => setB({ time: m })}>{tlabel(m)}</button>);
    }
    slots = btns.length ? btns : <p className="slot-empty">No times left on this day. Please choose another date.</p>;
  }

  /** Sends the booking to iWASH via /api/booking */
  const confirm = async () => {
    if (sending || !valid(4)) return;
    const ref = 'M1-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const upgrades = B.adds.map(i => UPGRADES[i][0]);
    const msg = `Hi Majestic1 Carwash, I'd like to book:\n${B.svc!.n} (${VEHICLES[B.vi].name})${upgrades.length ? '\nUpgrades: ' + upgrades.join(', ') : ''}\n${B.loc}\n${fmtD(B.date!)} at ${tlabel(B.time!)}\nName: ${B.fName.trim()}\nMobile: ${B.fPhone.trim()}\nRego: ${B.fRego.trim().toUpperCase()}\nRef: ${ref}`;
    setSending(true);
    setFailWa('');
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          site: B.loc,
          productKey: B.svc!.keys[B.vi],
          vehicle: B.vi,
          date: ymd(B.date!),
          time: hhmm(B.time!),
          name: B.fName.trim(),
          phone: auPhone(B.fPhone),
          email: B.fEmail.trim(),
          rego: B.fRego.trim().toUpperCase(),
          notes: B.fNotes.trim(),
          upgrades,
          ref,
          company: hp.current?.value ?? '',
          tracking: getTracking(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'Booking failed');
      setB({ ref, wa: waLink(msg) });
      bookStep(5);
    } catch (e) {
      setFailWa(waLink(msg));
      err('err4', e instanceof Error && e.message !== 'Failed to fetch' ? e.message : 'We couldn’t send your booking.');
    } finally {
      setSending(false);
    }
  };

  const ics = () => {
    if (!B.ref) return;
    const st = new Date(B.date!); st.setMinutes(B.time!);
    const en = new Date(st.getTime() + B.svc!.m * 60000);
    const f = (d: Date) => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Majestic1 Carwash//Booking//EN', 'BEGIN:VEVENT', 'UID:' + B.ref + '@majestic1carwash.com', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(st), 'DTEND:' + f(en),
      'SUMMARY:Majestic1 Carwash – ' + B.svc!.n, 'LOCATION:Majestic1 Carwash, ' + B.loc, 'DESCRIPTION:Booking ref ' + B.ref + '. ' + VEHICLES[B.vi].name + '.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' }));
    a.download = 'Majestic1-booking.ics';
    a.click();
  };

  const again = () => {
    setB({ svc: null, adds: [], date: null, time: null, fName: '', fPhone: '', fEmail: '', fRego: '', fNotes: '', ref: '', wa: '' });
    setFailWa('');
    bookStep(1);
  };

  const step = B.step;
  const pane = (n: number) => 'bk-pane' + (step === n ? ' on' : '');
  const field = (k: 'fName' | 'fPhone' | 'fEmail' | 'fRego' | 'fNotes', label: string) => ({ id: I(k), 'aria-label': label, value: B[k], onChange: (e: { target: { value: string } }) => setB({ [k]: e.target.value }) });

  return (
    <section className="book" id={I('book')}>
      <div className="im"><Img className="ph" src={IMGS.p_bmw} alt="" sizes="(max-width: 900px) 100vw, 50vw" /><div className="q"><span className="num" style={{ color: '#fff' }}>09 — Book online</span><h2 className="T">Ready<br />to <b>shine?</b></h2><p className="bk-side">Pick your service, choose a day and time, and you're booked. Walk-ins are always welcome for washes.</p></div></div>
      <div className="bk" id={I('bk')}>
        <ol className="bk-steps" id={I('bkSteps')}>
          {['Service', 'Date & time', 'Your details', 'Confirm'].map((t, i) => (
            <li key={t} className={[i + 1 === step ? 'on' : '', i + 1 < step || step === 5 ? 'dn' : ''].filter(Boolean).join(' ') || undefined}><b>{i + 1}</b>{t}</li>
          ))}
        </ol>

        <div className={pane(1)} data-step="1">
          <h3 className="T">Choose your service</h3>
          <div className="bk-lbl">Location</div>
          <select className="bk-sel" id={I('bkLoc')} aria-label="Location" value={B.loc} onChange={e => setBookLoc(e.target.value)}>
            <option value="">Select a location</option>
            {IWASH_SITES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <div className="bk-lbl">Vehicle</div>
          <div className="bk-seg" id={I('bkVeh')}>{VEHICLES.map((v, i) => <button key={v.label} className={B.vi === i ? 'on' : undefined} onClick={() => setB({ vi: i })}>{v.label}</button>)}</div>
          <div className="bk-lbl">Package</div>
          <div className="bk-svcs" id={I('bkSvc')}>
            {IWASH_MENU.map(s => (
              <button key={s.id} className={'svc' + (B.svc && B.svc.id === s.id ? ' on' : '') + (s.tag ? ' has2' : '')} data-id={s.id} onClick={() => setB({ svc: s, time: null })}>
                {s.tag && <span className="tag2">{s.tag}</span>}<span className="grp">{s.g}</span><b>{s.n}</b><span className="pr">${price(s, B)}</span><span className="du">{s.d}</span>
              </button>
            ))}
          </div>
          <div className="bk-add" id={I('bkAdd')}><div className="bk-lbl">Premium upgrades (optional)</div><div className="chips" id={I('bkAddC')}>
            {UPGRADES.map((u, i) => {
              const on = B.adds.includes(i);
              return <label key={u[0]} className={on ? 'on' : ''}><input type="checkbox" checked={on} onChange={e => setB(b => ({ adds: e.target.checked ? [...b.adds, i] : b.adds.filter(x => x !== i) }))} />{u[0]} <small>{u[1] ? 'from $' + u[1] : 'ask staff'}</small></label>;
            })}
          </div></div>
          <div className="bk-foot"><span className="bk-err" id={I('err1')}>{errs.err1}</span><button className="bt r" onClick={() => next(2)}>Choose date &amp; time</button></div>
        </div>

        <div className={pane(2)} data-step="2">
          <h3 className="T">Pick a date &amp; time</h3>
          <div className="bk-dt">
            <div className="cal">
              {mounted && <>
              <div className="cal-h">
                <button id={I('calP')} aria-label="Previous month" disabled={vm <= new Date(today.getFullYear(), today.getMonth(), 1)} onClick={() => setVm(new Date(vm.getFullYear(), vm.getMonth() - 1, 1))}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg></button>
                <b id={I('calM')}>{vm.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' })}</b>
                <button id={I('calN')} aria-label="Next month" disabled={new Date(vm.getFullYear(), vm.getMonth() + 1, 1) > maxD} onClick={() => setVm(new Date(vm.getFullYear(), vm.getMonth() + 1, 1))}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg></button>
              </div>
              <div className="cal-w"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
              <div className="cal-g" id={I('calG')}>{calCells}</div>
              </>}
            </div>
            <div className="slots"><div className="bk-lbl" id={I('slotHd')}>{slotHd}</div><div className="slot-g" id={I('slotG')}>{slots}</div></div>
          </div>
          <div className="bk-foot"><button className="bk-back" onClick={() => next(1)}>← Back</button><span className="bk-err" id={I('err2')}>{errs.err2}</span><button className="bt r" onClick={() => next(3)}>Continue</button></div>
        </div>

        <div className={pane(3)} data-step="3">
          <h3 className="T">Your details</h3>
          <div className="two"><div className="fl"><label>Full name</label><input {...field('fName', 'Full name')} autoComplete="name" /></div><div className="fl"><label>Mobile</label><input {...field('fPhone', 'Mobile')} type="tel" autoComplete="tel" /></div></div>
          <div className="two"><div className="fl"><label>Email</label><input {...field('fEmail', 'Email')} type="email" autoComplete="email" /></div><div className="fl"><label>Vehicle rego</label><input {...field('fRego', 'Vehicle rego')} autoComplete="off" style={{ textTransform: 'uppercase', letterSpacing: '.08em' }} /></div></div>
          <div className="fl"><label>Notes (optional)</label><input {...field('fNotes', 'Notes (optional)')} maxLength={300} /></div>
          <input ref={hp} name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
          <div className="bk-foot"><button className="bk-back" onClick={() => next(2)}>← Back</button><span className="bk-err" id={I('err3')}>{errs.err3}</span><button className="bt r" onClick={() => next(4)}>Review booking</button></div>
        </div>

        <div className={pane(4)} data-step="4">
          <h3 className="T">Confirm your booking</h3>
          <div className="sum" id={I('sum')}>{step >= 4 && B.svc && B.date && B.time !== null && <Summary B={B} />}</div>
          {failWa && <p className="done-p" style={{ marginTop: 18 }}>Our booking system didn’t respond. You can send the same booking to our team on WhatsApp instead: <a href={failWa} target="_blank" rel="noopener" style={{ color: 'var(--red)', fontWeight: 500 }}>send via WhatsApp</a>.</p>}
          <div className="bk-foot"><button className="bk-back" onClick={() => next(3)} disabled={sending}>← Back</button><span className="bk-err" id={I('err4')}>{errs.err4}</span><button className="bt r" id={I('bkConfirm')} onClick={confirm} disabled={sending} aria-busy={sending}>{sending ? 'Sending…' : 'Confirm booking'}</button></div>
        </div>

        <div className={pane(5)} data-step="5">
          <div className="done-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
          <h3 className="T">Booking received</h3>
          <p className="done-p" id={I('doneP')}>{B.ref && <>Thanks {B.fName.trim().split(' ')[0]}! Your booking has been sent to our {B.loc} team. Your reference is <b style={{ color: 'var(--ink)' }}>{B.ref}</b>. If you need to change anything, message us on WhatsApp.</>}</p>
          <div className="sum" id={I('sum2')}>{step === 5 && B.svc && B.date && B.time !== null && <Summary B={B} />}</div>
          <div className="done-acts">
            <a className="bt wab" id={I('bkWa')} href={B.wa || '#'} target="_blank" rel="noopener"><WaIcon />Message us on WhatsApp</a>
            <button className="bt d" id={I('bkIcs')} onClick={ics}>Add to my calendar</button>
            <button className="bk-back" id={I('bkAgain')} onClick={again}>Make another booking</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Book() {
  return <BookingBody />;
}

/** Booking form as a popup — opened by every "Book" button */
export function BookingModal() {
  const { bookOpen, closeBook } = useSite();
  useEffect(() => {
    if (!bookOpen) return;
    document.body.classList.add('bk-lock');
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeBook(); };
    addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('bk-lock'); removeEventListener('keydown', onKey); };
  }, [bookOpen, closeBook]);
  if (!bookOpen) return null;
  return (
    <div className="bk-modal" role="dialog" aria-modal="true" aria-label="Book a wash" onMouseDown={e => { if (e.target === e.currentTarget) closeBook(); }}>
      <div className="bk-dlg">
        <button className="bk-x" aria-label="Close booking" onClick={closeBook}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <BookingBody modal />
      </div>
    </div>
  );
}
