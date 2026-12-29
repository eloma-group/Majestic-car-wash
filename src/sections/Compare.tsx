import { Fragment, useState } from 'react';
import { ROWS, SERVICES, type Cell, type Rows } from '../data/compare';
import { VEHICLES, type Service } from '../data/site';
import { useSite } from '../SiteContext';

function CellView({ v }: { v: Cell }) {
  if (v === 1) return <i className="ck" role="img" aria-label="Included"></i>;
  if (!v) return <span className="no">—</span>;
  if (v[0] === 3) return <span style={{ fontSize: 13 }}>{v[1]}</span>;
  if (v[0] === 4) return <><i className="pt" role="img" aria-label="Partial"></i><span className="nt">{v[1]}</span></>;
  return <><i className="ck" role="img" aria-label="Included"></i><span className="nt">{v[1]}</span></>;
}

const S = SERVICES;
const rows: Rows = ROWS.concat([['Timing', [['Approx. time', S.map(s => [3, s.d] as Cell)]]]]);
const FEATURED = Math.max(1, S.findIndex(s => s.tag));

export default function Compare() {
  const { setPriceVi, pickService } = useSite();
  const [vi, setVi] = useState(0);
  const [hl, setHl] = useState<number | null>(null);
  // mobile head-to-head view: first package vs the featured one
  const [pa, setPa] = useState(0);
  const [pb, setPb] = useState(FEATURED);
  const [diff, setDiff] = useState(false);

  const a = Math.min(pa, S.length - 1), b = Math.min(pb, S.length - 1);
  const same = (x: Cell, y: Cell) => JSON.stringify(x) === JSON.stringify(y);
  const mrows = rows
    .map(([g, rs]) => [g, diff ? rs.filter(([, v]) => !same(v[a], v[b])) : rs] as [string, [string, Cell[]][]])
    .filter(([, rs]) => rs.length);

  const priceOf = (s: Service) => (s.ps ? '$' + s.ps[vi] : 'Quote');

  const book = (id: string) => {
    setPriceVi(vi);
    pickService(id, vi);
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
          <div className="vt" id="cmpVt">{VEHICLES.map((v, i) => <button key={v.label} className={vi === i ? 'on' : undefined} onClick={() => setVi(i)}>{v.label}</button>)}</div></div></div>
      <div className="cmp">
        <div className="cmp-h"><div><p>Prices shown for <b id="cmpVeh">{VEHICLES[vi].label}</b>, the same at every store.</p></div><div className="cmp-k"><span><i className="ck"></i>Included</span><span><i className="pt"></i>Partial</span><span><b style={{ color: 'var(--mut)', fontWeight: 300 }}>—</b>&nbsp;Not included</span></div></div>
        <div className="cmp-w"><table className="cmp-t" id="cmpT">
          <thead><tr><th></th>{S.map((s, i) => (
            <th key={s.id} {...c(i)} className={hlc(i, s.tag ? 'feat-col' : '')}>{s.tag ? <><span className="tg">{s.tag}</span><br /></> : null}<span className="pn2">{s.n}</span><span className="pp">{priceOf(s)}</span></th>
          ))}</tr></thead>
          <tbody>
            {rows.map(([g, rs]) => (
              <Fragment key={g}>
                <tr className="grp"><td colSpan={S.length + 1}>{g}</td></tr>
                {rs.map(([lab, vals]) => <tr key={lab}><td>{lab}</td>{vals.map((v, i) => <td key={i} {...c(i)} className={hlc(i)}><CellView v={v} /></td>)}</tr>)}
              </Fragment>
            ))}
          </tbody>
          <tfoot><tr><td>Prices vary by vehicle size &amp; condition.</td>{S.map((s, i) => <td key={s.id} {...c(i)} className={hlc(i)}><button onClick={() => book(s.id)}>{s.ps ? 'Book' : 'Get a quote'}</button></td>)}</tr></tfoot>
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
              return <div key={k} className="cm-card"><span className="cm-n">{k + 1}</span>{s.tag ? <span className="tg">{s.tag}</span> : null}<b>{s.n}</b><span className="pp">{priceOf(s)}</span></div>;
            })}
          </div>
          <label className="cm-diff"><input type="checkbox" checked={diff} onChange={e => setDiff(e.target.checked)} />Show differences only</label>
          {mrows.map(([g, rs]) => (
            <div className="cm-grp" key={g}>
              <h3>{g}</h3>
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
            {[a, b].map((i, k) => <button key={k} type="button" className={'bt ' + (k ? 'r' : 'd')} onClick={() => book(S[i].id)}>{S[i].ps ? 'Book ' + S[i].n : 'Quote: ' + S[i].n}</button>)}
          </div>
          <p className="cm-note">Prices vary by vehicle size &amp; condition.</p>
        </div>
      </div>
    </section>
  );
}
