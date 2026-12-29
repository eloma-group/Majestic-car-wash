import { MENU, UPGRADES, VEHICLES } from '../data/site';
import { useSite } from '../SiteContext';

export default function Prices() {
  const { priceVi, setPriceVi, pickService } = useSite();

  return (
    <section className="sec" id="prices" style={{ background: '#fff' }}>
      <div className="hd"><div><span className="num">03 — Price list</span><h2 className="T">The <b>menu</b></h2></div>
        <div><p style={{ marginBottom: 22 }}>One menu at every store. Choose your vehicle and prices update below.</p><div className="vt" id="vt">
          {VEHICLES.map((v, i) => <button key={v.label} className={priceVi === i ? 'on' : undefined} onClick={() => setPriceVi(i)}>{v.label}</button>)}
        </div></div></div>
      <div className="ptabs" id="ptabs"><a href="#compare" className="cmp-link">Compare packages →</a></div>
      <div className="menu" id="menuAll">
        {MENU.map(g => (
          <div className="mgrp" key={g.g}><h3>{g.g}</h3>
            {g.items.map(s => (
              <div className="mi" data-svc={s.id} key={s.id} style={{ cursor: 'pointer' }} title={s.ps ? 'Book ' + s.n : 'Ask for a quote'} onClick={() => pickService(s.id)}>
                <div className="l"><span className="n">{s.n}{s.tag && <em>{s.tag}</em>}</span><span className="dots"></span><span className="p">{s.ps ? '$' + s.ps[priceVi] : 'Quote'}</span></div>
                <ul className="inc">{s.inc.map(x => <li key={x}>{x}</li>)}</ul>
                {s.ps && <div className="tri">{VEHICLES.map((v, i) => <span key={v.label} className={i === priceVi ? 'on' : ''}>{v.label}<b>${s.ps![i]}</b></span>)}</div>}
                {s.gtq ? <span className="gtq">Gtechniq certified &amp; accredited · select locations · ask staff for pricing</span> : null}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="upg rv"><div className="upg-h"><h3>Premium upgrades</h3><span>Add to any service</span></div><div className="upg-g" id="upg">
        {UPGRADES.map(u => <div key={u[0]}><span>{u[0]}</span><b>{u[1] ? <><small>FROM</small>${u[1]}</> : 'Ask staff'}</b></div>)}
      </div></div>
      <p className="mnote">Prices vary by vehicle size &amp; condition. Tap any service to book it. Not sure which one is right for your car? Ask our team for a quote.</p>
    </section>
  );
}
