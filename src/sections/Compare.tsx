import { Fragment, useEffect, useState } from 'react';
import { SROWS, SS, VROWS, VS, type Cell, type Rows } from '../data/compare';
import type { StdService, VicService } from '../data/site';
import { useSite } from '../SiteContext';

function CellView({ v }: { v: Cell }) {
  if (v === 1) return <i className="ck" aria-label="Included"></i>;
  if (!v) return <span className="no">—</span>;
  if (v[0] === 3) return <span style={{ fontSize: 13 }}>{v[1]}</span>;
  if (v[0] === 4) return <><i className="pt" aria-label="Partial"></i><span className="nt">{v[1]}</span></>;
  return <><i className="ck" aria-label="Included"></i><span className="nt">{v[1]}</span></>;
}

export default function Compare() {
  const { menuMode, setPriceVi, pickVic, B, setB, setBookLoc, scrollToBook } = useSite();
  const [mode, setMode] = useState<'std' | 'vic'>('std');
  const [vi, setVi] = useState(0);
  const [hl, setHl] = useState<number | null>(null);
  // mobile head-to-head view
  const [pa, setPa] = useState(0);
  const [pb, setPb] = useState(2);
  const [diff, setDiff] = useState(false);

  // keep in sync with the price list's store tab
  useEffect(() => setMode(menuMode), [menuMode]);

  const S: (StdService | VicService)[] = mode === 'vic' ? VS : SS;
  const rows: Rows = (mode === 'vic' ? VROWS : SROWS).concat([['Timing', [['Approx. time', S.map(s => [3, s.d] as Cell)]]]]);

  // reset the mobile pair when the store changes: first package vs the featured one
  useEffect(() => {
    const f = S.findIndex(s => (s as VicService).tag || s.id === 'top');
    setPa(0);
    setPb(f > 0 ? f : 1);
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps
  const a = Math.min(pa, S.length - 1), b = Math.min(pb, S.length - 1);
  const same = (x: Cell, y: Cell) => JSON.stringify(x) === JSON.stringify(y);
  const mrows = rows
    .map(([g, rs]) => [g, diff ? rs.filter(([, v]) => !same(v[a], v[b])) : rs] as [string, [string, Cell[]][]])
    .filter(([, rs]) => rs.length);

  const priceOf = (s: StdService | VicService) => {
    if (mode === 'vic') { const v = s as VicService; return v.ps ? '$' + v.ps[vi] : 'Quote'; }
    const t = s as StdService; const a = [0, 10, 20][vi];
    return t.k ? '$' + (t.p + a) : <>{a ? <small style={{ fontSize: 12, color: 'var(--mut)' }}>from </small> : null}${t.p}</>;
  };

  const book = (id: string) => {
    if (mode === 'vic') { setPriceVi(vi); pickVic(id, vi); return; }
    if (B.loc === 'Craigieburn' || !B.loc) setBookLoc('');
    const svc = SS.find(s => s.id === id) || null;
    setB({ vi, svc, time: null });
    scrollToBook();
  };

  const c = (i: number) => ({
    'data-c': i,
    onMouseEnter: () => setHl(i),
    onMouseLeave: () => setHl(null),
  });
  const hlc = (i: number, base = '') => [base, hl === i ? 'hl' : ''].filter(Boolean).join(' ') || undefined;

  return (
    <section className="sec" id="compare" style={{ paddingTop: 40, background: '#fff' }}>
      <div className="hd"><div><span className="num">03b — Compare</span><h2 className="T">Compare<br />the <b>packages</b></h2></div>
        <div><p style={{ marginBottom: 22 }}>See exactly what's included in each package, side by side.</p>
          <div className="vt" id="cmpVt">{['Sedan', 'SUV', '4WD / 7-Seater'].map((l, i) => <button key={l} className={vi === i ? 'on' : undefined} onClick={() => setVi(i)}>{l}</button>)}</div></div></div>
      <div className="ptabs" id="cmpTabs">
        <button className={mode === 'std' ? 'on' : undefined} onClick={() => setMode('std')}>NSW &amp; QLD stores</button>
        <button className={mode === 'vic' ? 'on' : undefined} onClick={() => setMode('vic')}>Craigieburn, VIC<em>New</em></button></div>
      <div className="cmp">
        <div className="cmp-h"><div><p>Prices shown for <b id="cmpVeh">{['Sedan', 'SUV', '4WD / 7-Seater'][vi]}</b><span id="cmpNote">{mode === 'std' && vi ? '. Wash & Mini Detail prices include the size surcharge; detailing is “from” for larger vehicles' : ''}</span>.</p></div><div className="cmp-k"><span><i className="ck"></i>Included</span><span><i className="pt"></i>Partial</span><span><b style={{ color: 'var(--mut)', fontWeight: 300 }}>—</b>&nbsp;Not included</span></div></div>
        <div className="cmp-w"><table className="cmp-t" id="cmpT">
          <thead><tr><th></th>{S.map((s, i) => {
            const tag = (s as VicService).tag || (s.id === 'top' ? 'Popular' : '');
            const feat = (s as VicService).tag || s.id === 'top';
            return <th key={s.id} {...c(i)} className={hlc(i, feat ? 'feat-col' : '')}>{tag ? <><span className="tg">{tag}</span><br /></> : null}<span className="pn2">{s.n}</span><span className="pp">{priceOf(s)}</span></th>;
          })}</tr></thead>
          <tbody>
            {rows.map(([g, rs]) => (
              <Fragment key={g}>
                <tr className="grp"><td colSpan={S.length + 1}>{g}</td></tr>
                {rs.map(([lab, vals]) => <tr key={lab}><td>{lab}</td>{vals.map((v, i) => <td key={i} {...c(i)} className={hlc(i)}><CellView v={v} /></td>)}</tr>)}
              </Fragment>
            ))}
          </tbody>
          <tfoot><tr><td>{mode === 'vic' ? 'Prices vary by vehicle size & condition.' : 'Prices at NSW & QLD stores.'}</td>{S.map((s, i) => <td key={s.id} {...c(i)} className={hlc(i)}><button onClick={() => book(s.id)}>Book</button></td>)}</tr></tfoot>
        </table></div>
        <p className="cmp-sw">Swipe the table sideways to see all packages →</p>

        {/* MOBILE: pick two packages and compare them head to head */}
        <div className="cm">
          {([['Package 1', a, setPa], ['Package 2', b, setPb]] as const).map(([lab, cur, set], k) => (
            <div className="cm-pick" key={lab}>
              <span className="cm-pl"><i>{k + 1}</i>{lab}</span>
              <div className="cm-chips">
                {S.map((s, i) => <button key={s.id} type="button" className={(i === cur ? 'on' : '') + (i === (k ? a : b) ? ' other' : '') || undefined} onClick={() => set(i)}>{s.n}</button>)}
              </div>
            </div>
          ))}
          <div className="cm-head">
            {[a, b].map((i, k) => {
              const s = S[i];
              const tag = (s as VicService).tag || (s.id === 'top' ? 'Popular' : '');
              return <div key={k} className="cm-card"><span className="cm-n">{k + 1}</span>{tag ? <span className="tg">{tag}</span> : null}<b>{s.n}</b><span className="pp">{priceOf(s)}</span></div>;
            })}
          </div>
          <label className="cm-diff"><input type="checkbox" checked={diff} onChange={e => setDiff(e.target.checked)} />Show differences only</label>
          {mrows.map(([g, rs]) => (
            <div className="cm-grp" key={g}>
              <h6>{g}</h6>
              {rs.map(([lab, vals]) => (
                !vals[a] && !vals[b]
                  ? <div className="cm-row none" key={lab}><span className="cm-l">{lab}</span><span className="cm-x">Not in either</span></div>
                  : <div className={'cm-row' + (same(vals[a], vals[b]) ? '' : ' df')} key={lab}>
                      <span className="cm-l">{lab}</span>
                      <div className="cm-v"><CellView v={vals[a]} /></div>
                      <div className="cm-v"><CellView v={vals[b]} /></div>
                    </div>
              ))}
            </div>
          ))}
          {!mrows.length && <p className="cm-empty">These two packages include the same things.</p>}
          <div className="cm-foot">
            {[a, b].map((i, k) => <button key={k} type="button" className={'bt ' + (k ? 'r' : 'd')} onClick={() => book(S[i].id)}>Book {S[i].n}</button>)}
          </div>
          <p className="cm-note">{mode === 'vic' ? 'Prices vary by vehicle size & condition.' : 'Prices at NSW & QLD stores.'}</p>
        </div>
      </div>
    </section>
  );
}
