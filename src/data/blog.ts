export interface Post {
  slug: string;
  cat: string;
  title: string;
  img: string;
  date: string;
  read: string;
  excerpt: string;
  source?: string; // original article on majestic1carwash.com
  body: { h: string; p?: string[]; ul?: string[] }[];
}

const I = (n: number) => `/assets/web/blog-${n}.jpg`;
const SRC = 'https://www.majestic1carwash.com/';

export const POSTS: Post[] = [
  {
    slug: 'car-wash-near-me', cat: 'Guide', img: I(1), date: 'Sep 2026', read: '6 min read', source: SRC + 'car-wash-near-me/',
    title: 'Car Wash Near Me: The Complete Guide to Finding the Best Wash for Your Car',
    excerpt: 'Searching “car wash near me” is easy. Finding a wash that won’t rush the job, skip the wheels or leave streaks takes a little know-how.',
    body: [
      { h: 'Not every car wash is equal', p: ['Typing “car wash near me” into your phone guarantees a nearby result, not a good one. The best washes clean the paint by hand rather than relying on machine brushes, offer clear packages, use eco-friendly products and have strong recent reviews.', 'As a guide, a proper wash takes 20–30 minutes and a thorough detail takes 1–3 hours. Anything much faster is usually cutting corners.'] },
      { h: 'Understanding the tiers', p: ['Most car washes offer four levels of service. If the car just needs a refresh, choose an express wash. If it hasn’t been properly cleaned in months, it needs a detail. Washing every couple of weeks protects paint better than one deep clean every six months.'],
        ul: ['Express: hand wash, wheels and a chamois dry', 'Signature: adds a vacuum, windows and tyre shine', 'Premium or “top seller”: adds bug and mud removal, door jambs and wax', 'Detailing: clay bar, steam cleaning, polishing or full showroom restoration'] },
      { h: 'Why it matters more in 2026', p: ['Ceramic coatings and paint protection film are now common, and automated brushes wear them down faster. Modern cabins are full of sensors, cameras and touchscreens that need careful cleaning. And because most people search on their phones, a business’s online reputation matters as much as its location.'] },
      { h: 'How to choose, step by step', ul: ['Read the three most recent reviews, not just the top-rated ones', 'Compare what each package actually includes, since “premium” means different things at different shops', 'Look for hand-wash options if your car is coated or has high-end paint', 'Walk in for basic washes, but book detailing ahead', 'Compare memberships if you wash more than twice a month', 'Inspect the car before you leave; a professional shop will fix missed spots on the spot'] },
      { h: 'Best practices and pitfalls', p: ['Remove valuables and rubbish before you arrive, and point out bug splatter, sap or bird droppings up front. Wash every 1–2 weeks, or sooner after salt, bird droppings or long trips.', 'Avoid the cheapest deal that leaves out the wheels, and never run a ceramic-coated or freshly painted car through a brush tunnel. Drying matters as much as the soap: a clean chamois or microfibre prevents spots and streaks.'] },
    ],
  },
  {
    slug: 'what-does-a-full-car-detail-include', cat: 'Detailing', img: I(2), date: 'Aug 2026', read: '6 min read', source: SRC + 'what-does-a-full-car-detail-actually-include/',
    title: 'What Does a Full Car Detail Actually Include?',
    excerpt: '“Detail” isn’t a protected term. Here’s exactly what a genuine full detail should include, what it costs in Australia, and how to spot a wash dressed up as one.',
    body: [
      { h: 'A cautionary tale', p: ['A Dubbo driver who regularly drives the highway to Orange booked the cheapest “full detail” in town. It looked clean, but six months later the bonnet was swirled and the bumper chipped, because the job skipped clay decontamination and protection. Because anyone can call a service a “detail”, it pays to know what should be included.'] },
      { h: 'Wash vs detail', p: ['A wash removes surface grime in minutes; it’s maintenance. A detail cleans, corrects and protects, takes hours, and is restoration. Think of a wash as brushing your teeth, and a detail as a professional dental clean.'] },
      { h: 'Exterior steps', ul: ['pH-neutral hand wash with microfibre mitts', 'Clay bar decontamination to lift tar, brake dust and grit', 'Machine polishing with a dual-action polisher to remove swirls and oxidation', 'A protection layer: wax, sealant or ceramic', 'Wheels, tyres, trim and glass'], p: ['Skipping the clay bar is the most common shortcut. Without it, protection sits on top of contaminants and wears off within weeks.'] },
      { h: 'Interior steps', ul: ['A thorough vacuum, including under and between the seats', 'Brush-detailed dash, console and vents', 'Upholstery shampoo or steam cleaning', 'Leather cleaning and conditioning', 'Stain and odour removal, and interior glass'], p: ['Engine bay cleaning, headlight restoration, fabric protection and ceramic coating are usually add-ons.'] },
      { h: 'Time and cost', p: ['A genuine full detail takes 3–6 hours, and a neglected 4WD interior can take a full day. A “full detail” done in 45 minutes is a warning sign. In Australia, expect roughly $150–$300 for an interior-only or exterior-only detail, $300–$500 for a full detail, and more again for paint correction or ceramic coating.'] },
      { h: 'Which Majestic1 package?', p: ['Choose Interior Detail for stains, odours or pet hair, Perfect Polish or Paint Restoring for dull or swirled paint, and Detail Deluxe or Showroom if both need work or it’s been more than a year. Most cars benefit from a full detail every 4–8 months.'] },
    ],
  },
  {
    slug: 'how-to-remove-scratches-from-car-paint', cat: 'Paint care', img: I(3), date: '15 Sep 2026', read: '5 min read', source: SRC + 'how-to-remove-scratches-from-car-paint-without-making-it-worse/',
    title: 'How to Remove Scratches from Car Paint (Without Making It Worse)',
    excerpt: 'A trolley ding or a branch scrape doesn’t always mean a respray. A 10-second fingernail test tells you whether to polish it or call a pro.',
    body: [
      { h: 'Know your layers', p: ['Car paint has three layers. The clear coat provides gloss and UV protection, the base coat provides colour, and the primer bonds paint to metal. Modern clear coats are only about 40–60 microns thick.', 'A clear-coat scratch can usually be polished out. Once colour shows, polish alone won’t fix it. Grey or white showing means primer, and rust becomes a risk.'] },
      { h: 'The fingernail test', ul: ['No catch: clear coat only, a good DIY candidate', 'Slight catch: probably base coat, where touch-up paint may help', 'Noticeable catch or an off-colour line: primer or metal, so stop and get a professional'], p: ['Clean the area first, then drag a fingernail gently across the scratch. Long scratches across panels or near door edges deserve a professional look regardless of depth.'] },
      { h: 'Fixing a clear-coat scratch at home', p: ['Wash and dry the area and confirm with the fingernail test. Apply scratch remover or compound to a microfibre applicator, not directly to the paint. Work small circles over and around the scratch with light-to-moderate pressure, wipe and inspect in good light, and stop after two or three passes. Finish with wax or sealant.'] },
      { h: 'Mistakes that make it worse', ul: ['Skipping the test and going straight to a machine polisher', 'Using toothpaste on anything beyond faint scuffs', 'Machine polishing without practice, which can burn through edges and body lines', 'Trying to buff out base-coat scratches', 'Rubbing a dry scratch without lubrication'] },
      { h: 'Prevention', p: ['Park away from trolley bays and tight gaps, wash with a soft microfibre mitt in the shade, keep wax, sealant or ceramic on the paint, and deal with small scratches early. Pushing too far at home can turn a simple polish into a panel respray. Our Paint Restoring package covers most clear-coat and light base-coat scratches.'] },
    ],
  },
  {
    slug: 'paint-restoration-guide', cat: 'Paint care', img: I(4), date: 'Jul 2026', read: '5 min read', source: SRC + 'paint-restoration-services-in-australia/',
    title: 'Paint Restoration Services: The Complete Guide',
    excerpt: 'Faded, swirled or dull paint can often look new again through restoration, at a fraction of the cost of a respray.',
    body: [
      { h: 'What restoration is', p: ['Paint restoration works on the paint already on your car instead of replacing it. Through careful cleaning, correction and protection, it removes swirl marks, oxidation and light scratches, and brings back depth, clarity and gloss.'] },
      { h: 'Why it matters in Australia', p: ['Paint protects the metal and drives the car’s value. Our strong UV causes fading and oxidation, poor washing causes swirls, and contaminants dull the finish. Restoration fixes all of these and costs far less than a respray.'] },
      { h: 'What it can fix', ul: ['Swirl marks from poor washing: yes', 'Oxidation and fading from UV: yes', 'A dull or hazy finish: yes', 'Light scratches: usually', 'Water spots and bird-dropping etching: often', 'Deep scratches: sometimes, depending on depth'] },
      { h: 'The seven-step process', ul: ['Assessment of the paint', 'Wash and dry to reveal its true condition', 'Clay bar decontamination', 'Machine paint correction for swirls and oxidation', 'A refining polish for gloss and clarity', 'Protection with wax, sealant or ceramic', 'Final inspection under proper lighting'] },
      { h: 'Restoration or respray?', p: ['Restoration keeps and protects the existing paint and suits most surface damage. A respray applies new paint, costs more and takes longer, and is only needed for serious damage or a colour change. Machine correction is best left to professionals, because the clear coat is thin and can be burned through permanently.'] },
    ],
  },
  {
    slug: 'autumn-car-care', cat: 'Seasonal', img: I(5), date: '15 Aug 2026', read: '4 min read', source: SRC + 'autumn-car-care-dealing-with-leaves-sap-and-falling-debris/',
    title: 'Autumn Car Care: Dealing with Leaves, Sap and Falling Debris',
    excerpt: 'Australian autumn lets sap, wet leaves and dewy grime sit on your paint for longer, and that extra time is what does the damage.',
    body: [
      { h: 'Why autumn is sneaky', p: ['In summer, heat dries residue quickly. In autumn, cooler air and heavy morning dew keep contaminants damp and in place for hours, and deciduous trees drop leaves on the same panels for weeks. The damage comes from repetition.'] },
      { h: 'Tree sap', p: ['Sap is mildly acidic and harder to remove the longer it sits, and hardened sap can etch the clear coat. Soften it with warm soapy water or a dedicated sap remover, let it dwell for a minute or two, lift gently with microfibre in one direction, then rinse, dry and check. A mark that remains needs polishing, not more scrubbing. Never use a fingernail, coin or scraper.'] },
      { h: 'Fallen leaves', p: ['Wet leaves trap moisture and can stain light paint. The bigger risk is hidden leaves at the base of the windscreen, in door and boot seals, in sunroof drains and around badges, where they hold moisture, cause musty smells and can block drains so water gets into the cabin.'] },
      { h: 'Dewy mornings', p: ['Dew mixed with dust and pollen forms an abrasive film. Wiping it dry drags grit across the paint and causes swirls, so always rinse with water first.'] },
      { h: 'Your autumn checklist', ul: ['Clear leaves from the bonnet, roof and cowl regularly', 'Clean door seals and sunroof channels', 'Remove sap promptly with the right product', 'Rinse before you dry', 'Reapply wax or sealant if it’s been a few months', 'Check wheel arches, where wet leaves and mud trap moisture'] },
    ],
  },
  {
    slug: 'car-wash-goulburn-square', cat: 'Local guide', img: I(6), date: '25 Sep 2026', read: '3 min read', source: SRC + 'car-wash-goulburn-square-local-guide-prices/',
    title: 'Car Wash Goulburn Square: Local Guide & Prices',
    excerpt: 'Everything you need to know about our Goulburn Square store on Auburn Street: hours, packages and prices for locals and highway travellers.',
    body: [
      { h: 'Where to find us', p: ['Majestic1 Carwash Goulburn Square is at 217 Auburn Street, Goulburn NSW 2580, on one of the town’s main streets and easy to find for locals and visitors. Call 02 3815 3000. We’re open seven days, 8am to 5pm. Public holiday hours may vary, so call ahead.'] },
      { h: 'Services and prices', p: ['The full Majestic1 menu is available, with prices for sedans (SUVs and 4WDs cost a little more on washes and Mini Detail).'], ul: ['Express $35 · Signature $55 · Top Seller $70 · Mini Detail $150', 'Perfect Polish $130 · Interior Detail $250', 'Paint Restoring $300 · Detail Deluxe $320 · Showroom $450'] },
      { h: 'Why Goulburn cars need regular care', p: ['Goulburn sits on the Southern Tablelands, with a cool climate, winter frosts, heavy dew and condensation, plus dust from rural roads. Regular washing and a layer of wax or sealant help prevent staining and scratching.'] },
      { h: 'Perfect for highway travellers', p: ['Goulburn is a natural stop on the Sydney–Canberra run, and cars arrive covered in bugs, dirt and tar. The Top Seller wash removes bugs, sand and mud and finishes with wax, which makes it a good way to break up the trip.'] },
      { h: 'Tips and timing', p: ['Drop in any time for a wash, but book detailing in advance. Showroom details take several hours, so it’s best to plan around a longer visit to the centre.'] },
    ],
  },
  {
    slug: 'coastal-car-care-salt-and-sand', cat: 'Seasonal', img: I(8), date: 'Oct 2026', read: '4 min read',
    title: 'Coastal Car Care: Protecting Your Paint from Salt Air and Sand',
    excerpt: 'Living near Port Stephens, Forster or Hervey Bay? Salt spray and sand quietly attack paint, wheels and underbodies. Here’s a simple routine to fight back.',
    body: [
      { h: 'What salt and sand do', p: ['Salt air settles on every surface as a fine, damp film. Left alone it speeds up corrosion on exposed metal, stone-chip edges and underbodies. Sand is abrasive: wiping a sandy car dry is like rubbing it with fine sandpaper.'] },
      { h: 'A simple coastal routine', ul: ['Rinse before you touch the paint, so sand lifts off instead of being dragged across it', 'Wash every 1–2 weeks, and after every beach trip', 'Pay attention to wheel arches, sills and the underbody where salt collects', 'Vacuum sand from carpets and mats before it grinds into the fibres', 'Keep a layer of wax, sealant or ceramic on the paint'] },
      { h: 'Protection buys you time', p: ['A protected surface sheds water, salt and grime far more easily, which means less scrubbing and less risk of swirls. For coastal drivers, a ceramic coating is one of the best long-term investments you can make in your paint.'] },
      { h: 'Where we can help', p: ['Our Salamander Bay, Forster, Hervey Bay and Bundaberg teams see coastal cars every day. A Top Seller wash removes sand and mud and adds wax, while a Mini Detail or Interior Detail deals with the sand that finds its way inside.'] },
    ],
  },
  {
    slug: 'ceramic-vs-wax-vs-sealant', cat: 'Protection', img: '/assets/web/ceramic-beading.jpg', date: 'Oct 2026', read: '5 min read',
    title: 'Ceramic Coating vs Wax vs Sealant: Which Protection Is Right for You?',
    excerpt: 'Wax lasts weeks, sealants last months and ceramic coatings last years. We compare durability, gloss and upkeep so you can choose the right protection.',
    body: [
      { h: 'Why protect your paint at all?', p: ['Factory clear coat is your paint’s only defence against UV, bird droppings, sap, salt and road grime. A protective layer takes that abuse instead, keeps the gloss high and makes every wash easier.'] },
      { h: 'Wax', p: ['Carnauba wax gives a warm, deep shine and is easy to apply, but it sits on top of the paint and typically lasts 4–8 weeks. It’s a great finishing touch after a wash, which is why our Top Seller finishes with wax.'] },
      { h: 'Sealant', p: ['A polymer sealant is synthetic and bonds more strongly than wax, lasting around 3–6 months. It gives a slick, glassy look and good water beading, making it a solid middle ground.'] },
      { h: 'Ceramic coating', p: ['A ceramic coating is liquid silica that chemically bonds with the clear coat and cures into a hard, cross-linked layer. It lasts years rather than months, resists chemicals and UV, and gives strong, lasting water beading. It can only be removed by machine polishing.', 'Because a coating locks in whatever is underneath, it must be applied after proper decontamination and paint correction, ideally by an accredited installer.'] },
      { h: 'Which should you choose?', ul: ['You like washing and waxing your car yourself: wax', 'You want low-effort protection for a season: sealant', 'You want the best long-term gloss and protection with easier washes: ceramic coating'] },
    ],
  },
  {
    slug: 'ceramic-coating-aftercare', cat: 'Protection', img: I(10), date: 'Nov 2026', read: '4 min read',
    title: 'How to Care for Your Car After a Ceramic Coating',
    excerpt: 'The first week matters most. Learn the 12-hour dry rule, why to skip detergents for seven days, and why brush tunnels are off the table.',
    body: [
      { h: 'The first 12 hours', p: ['A fresh coating needs time to cure. Keep the car dry and undercover for at least 12 hours after application, and avoid parking under trees or sprinklers.'] },
      { h: 'The first 7 days', p: ['Don’t use detergents or shampoo for the first week. If the car gets dusty or a bird finds it, rinse gently with plain water and dab dry with a clean microfibre towel.'] },
      { h: 'Your long-term wash routine', ul: ['Pre-rinse or snow foam to lift grit before you touch the paint', 'Use a pH-neutral shampoo without added waxes or polymers', 'Wash with the two-bucket method and a soft microfibre mitt', 'Dry with a plush microfibre drying towel', 'Avoid automatic brush and tunnel washes, which abrade coatings'] },
      { h: 'Deal with contaminants quickly', p: ['Even on a coated car, bird droppings, bug splatter and sap should be removed promptly. The coating buys you time, but it isn’t a force field.'] },
      { h: 'Keep your guarantee valid', p: ['Gtechniq guarantees require a yearly inspection with the accredited detailer who applied the coating. Book it in, bring the car in reasonably clean, and we’ll check the coating’s condition.'] },
    ],
  },
  {
    slug: 'summer-sun-and-your-car', cat: 'Seasonal', img: I(11), date: 'Dec 2026', read: '4 min read',
    title: 'Summer Sun and Your Car: Preventing UV Fading, Cracked Dashes and Hot Interiors',
    excerpt: 'Australian UV is among the harshest in the world. A few simple habits keep paint, headlights and dashboards from fading and cracking.',
    body: [
      { h: 'What the sun does', p: ['UV breaks down clear coat over time, leading to fading and oxidation, especially on reds and darker colours. Plastic headlights yellow and haze, and dashboards dry out and crack.'] },
      { h: 'Outside the car', ul: ['Park in the shade or undercover where you can', 'Keep a layer of wax, sealant or ceramic on the paint', 'Wash off bird droppings and bugs quickly; heat speeds up etching', 'Wash in the shade or early in the day so soap doesn’t dry on the paint'] },
      { h: 'Inside the car', ul: ['Use a windscreen sunshade', 'Condition leather and protect the dashboard and trims', 'Keep the cabin clean; dust and grit become abrasive as surfaces dry out'] },
      { h: 'Where we can help', p: ['Our Mini Detail includes interior dressing to condition and protect dashboards and door panels, and our Interior Detail cleans and conditions leather. For the paint, a polish followed by protection or a ceramic coating keeps UV damage at bay.'] },
    ],
  },
  {
    slug: 'bird-droppings-bugs-and-sap', cat: 'Paint care', img: I(12), date: 'Nov 2026', read: '3 min read',
    title: 'Bird Droppings, Bugs and Sap: Why Speed Matters',
    excerpt: 'Acidic droppings and bug splatter can etch clear coat within days in hot weather. Here’s how to remove them safely, and why protection buys you time.',
    body: [
      { h: 'Why they’re so damaging', p: ['Bird droppings and bug remains are acidic, and sap hardens as it dries. In hot weather the paint expands, the contaminant bakes on, and as it cools it can leave a permanent etch in the clear coat.'] },
      { h: 'Safe removal', ul: ['Soften first with water or a quick detailer; never scrape dry', 'Let it dwell for a minute, then lift gently with a clean microfibre', 'Wipe in one direction and turn the cloth often', 'Rinse and check; any remaining mark may need polishing'] },
      { h: 'Protection buys you time', p: ['Wax, sealant and especially ceramic coatings give contaminants something other than your clear coat to sit on, so they release more easily and do less damage. Our Top Seller wash includes bug, sand and mud removal and finishes with wax.'] },
    ],
  },
  {
    slug: 'detailing-before-you-sell', cat: 'Detailing', img: I(9), date: 'Dec 2026', read: '4 min read',
    title: 'Getting Your Car Ready to Sell: How Detailing Boosts Resale Value',
    excerpt: 'First impressions sell cars. A clean cabin, swirl-free paint and a tidy engine bay make the difference in buyer photos and inspections.',
    body: [
      { h: 'Buyers judge with their eyes first', p: ['Most buyers decide whether to inspect a car from the photos alone. Glossy paint, clean wheels and a spotless interior signal a car that has been looked after, and that builds confidence before anyone opens the door.'] },
      { h: 'What to focus on', ul: ['Paint: polish out swirls and light scratches so it photographs well', 'Wheels and tyres: clean, dressed tyres finish the look', 'Interior: steam clean seats and carpets, remove stains and odours', 'Engine bay: a clean, dressed engine bay reassures buyers at inspection', 'Glass and headlights: clear headlights make an older car look younger'] },
      { h: 'Timing', p: ['Book a detail a day or two before you take photos or list the car. Then keep it clean with a quick wash before inspections.'] },
      { h: 'The Showroom package', p: ['Our Showroom package was designed for exactly this: full paint restoration, a complete inside-and-out detail and an engine clean, finished with a final quality inspection.'] },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find(p => p.slug === slug);
