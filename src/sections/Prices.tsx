import { STD_MENU, SV, VEHICLES, VIC, VIC_UPG } from '../data/site';
import { useSite } from '../SiteContext';

export default function Prices() {
  const { menuMode, setMenuMode, priceVi, setPriceVi, pickVic, pickStd } = useSite();
  const add = VEHICLES[priceVi].add;

  return (
    <section className="sec" id="prices" style={{ background: '#fff' }}>
      <div className="hd"><div><span className="num">03 — Price list</span><h2 className="T">The <b>menu</b></h2></div>
        <div><p style={{ marginBottom: 22 }}>Choose your store and vehicle. Prices update below.</p><div className="vt" id="vt">
          {VEHICLES.map((v, i) => <button key={v.label} className={priceVi === i ? 'on' : undefined} onClick={() => setPriceVi(i)}>{v.label}</button>)}
        </div></div></div>
      <div className="ptabs" id="ptabs"><a href="#compare" className="cmp-link">Compare packages →</a>
        <button className={menuMode === 'std' ? 'on' : undefined} onClick={() => setMenuMode('std')}>NSW &amp; QLD stores</button>
        <button className={menuMode === 'vic' ? 'on' : undefined} onClick={() => setMenuMode('vic')}>Craigieburn, VIC<em>New</em></button></div>
      <div id="menuStd" hidden={menuMode !== 'std'}>
        <div className="menu">
          {STD_MENU.map(g => (
            <div className="mgrp rv" key={g.g}><h5>{g.g}</h5>
              {g.items.map(it => {
                const s = SV.find(x => x.n.toLowerCase() === it.n.toLowerCase());
                return (
                  <div className="mi" key={it.n} style={s ? { cursor: 'pointer' } : undefined} title={s ? 'Book ' + s.n : undefined} onClick={s ? () => pickStd(s.id) : undefined}>
                    <div className="l"><span className="n">{it.n}{it.tag && <em>{it.tag}</em>}</span><span className="dots"></span><span className="p">{it.base !== undefined ? '$' + (it.base + add) : it.price}</span></div><div className="d">{it.d}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <p className="mnote">Polish &amp; detailing prices are for sedans; larger vehicles cost extra. Ceramic coating available at select locations, so call to check.</p>
      </div>
      <div id="menuVic" hidden={menuMode !== 'vic'}>
        <div className="menu" id="vicMenu">
          {VIC.map(g => (
            <div className="mgrp" key={g.g}><h5>{g.g}</h5>
              {g.items.map(s => (
                <div className="mi" data-svc={s.id} key={s.id} style={{ cursor: 'pointer' }} title="Book this service" onClick={() => pickVic(s.id)}>
                  <div className="l"><span className="n">{s.n}{s.tag && <em>{s.tag}</em>}</span><span className="dots"></span><span className="p">{s.ps ? '$' + s.ps[priceVi] : 'Ask staff'}</span></div>
                  <ul className="inc">{s.inc.map(x => <li key={x}>{x}</li>)}</ul>
                  {s.ps && <div className="tri">{['Sedan', 'SUV', '4WD / 7-Seater'].map((v, i) => <span key={v} className={i === priceVi ? 'on' : ''}>{v}<b>${s.ps![i]}</b></span>)}</div>}
                  {s.gtq ? <span className="gtq">Gtechniq certified &amp; accredited · ask staff for pricing</span> : null}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="upg rv"><div className="upg-h"><h5>Premium upgrades</h5><span>Add to any service</span></div><div className="upg-g" id="vicUpg">
          {VIC_UPG.map(u => <div key={u[0]}><span>{u[0]}</span><b>{u[1] ? <><small>FROM</small>${u[1]}</> : 'Ask staff'}</b></div>)}
        </div></div>
        <p className="mnote">Prices vary by vehicle size &amp; condition. Not sure which service is right for your car? Ask our Craigieburn team for a quote.</p>
      </div>
    </section>
  );
}
