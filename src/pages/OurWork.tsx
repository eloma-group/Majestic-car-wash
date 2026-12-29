import Gallery from '../sections/Gallery';
import { HowItWorks } from '../sections/Simple';
import { Cta, Head, PageHero, WEB } from '../components/PageParts';
import { IMGS } from '../data/site';
import Img from '../components/Img';

const MOSAIC: [string, string, string][] = [
  [WEB('work-hero'), 'Snow foam pre-wash', 'm1'],
  [WEB('work-1'), 'Wheels by hand', 'm2'],
  [WEB('work-3'), 'Microfibre wipe-down', 'm3'],
  [WEB('work-2'), 'Tyre scrub', 'm4'],
  [WEB('work-4'), 'Headlight care', 'm5'],
  [WEB('work-5'), 'Streak-free finish', 'm6'],
  [WEB('work-6'), 'Hand buffing', 'm7'],
];

export default function OurWorkPage() {
  return (
    <>
      <PageHero img={WEB('work-hero')} crumb="Our work" n={['04', 'Reels from our bays']}
        title={<>Real work,<br /><b>real results.</b></>}
        text="Filmed and photographed in our wash bays. Snow foam, hand-cleaned wheels, paint care and a full engine bay detail." />
      <section className="sec" style={{ paddingBottom: 60 }}>
        <Head num="From our bays" title={<>Watch the<br /><b>process</b></>} text="Tap any clip to pause it. Every car is washed and dried by hand by our trained technicians." />
      </section>
      <Gallery />

      <section className="sec" style={{ background: '#fff' }}>
        <Head num="Up close" title={<>The details<br />that <b>matter</b></>} text="Wheels, glass, trim and paint. Hover over a photo to see what's happening." />
        <div className="mos">
          {MOSAIC.map(([src, cap, cls]) => (
            <figure key={cap} className={cls + ' rv'}><Img src={src} alt={cap} sizes="(max-width: 900px) 100vw, 50vw" /><figcaption>{cap}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className="sec">
        <Head num="Signature finishes" title={<>Before you<br /><b>drive away</b></>} />
        <div className="ba2-g ba3">
          <figure className="rv"><Img sizes="(max-width: 900px) 100vw, 50vw" className="ph" src={IMGS.p_steam} alt="Interior steam cleaning" /><figcaption className="a">Interior</figcaption></figure>
          <figure className="rv"><Img sizes="(max-width: 900px) 100vw, 50vw" className="ph" src={IMGS.p_hand} alt="Hand detailing paintwork" /><figcaption className="a">Paint</figcaption></figure>
          <figure className="rv"><Img sizes="(max-width: 900px) 100vw, 50vw" className="ph" src={IMGS.p_wheelwash} alt="Hand washing wheels" /><figcaption className="a">Wheels</figcaption></figure>
        </div>
      </section>
      <HowItWorks />
      <Cta img={WEB('ceramic-beading')} title={<>Your car,<br /><b>next</b></>} text="Walk in for a wash or book a detail. We'll make it look like this." />
    </>
  );
}
