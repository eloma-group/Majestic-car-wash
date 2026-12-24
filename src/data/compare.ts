import { SV, VIC, type StdService, type VicService } from './site';

/** Cell value: 1 = included, 0 = not included, [4, note] = partial, [2, note] = included with note, [3, text] = plain text */
export type Cell = 0 | 1 | [2 | 3 | 4, string];
export type Rows = [string, [string, Cell[]][]][];

const Y = 1 as const;
const P = (n: string): Cell => [4, n];
const N = (n: string): Cell => [2, n];

// Craigieburn (from the store price board)
export const VS: VicService[] = ['v_express', 'v_top', 'v_polish', 'v_mini', 'v_interior', 'v_showroom', 'v_paint', 'v_ceramic'].map(
  id => VIC.flatMap(g => g.items).find(s => s.id === id)!,
);
export const VROWS: Rows = [
  ['Exterior', [
    ['High-pressure rinse & shampoo wash', [Y, Y, 0, Y, 0, Y, 0, N('Foam wash')]],
    ['Foam wash', [0, 0, 0, Y, 0, Y, 0, Y]],
    ['Wheel wash', [Y, Y, 0, Y, 0, Y, 0, 0]],
    ['Exterior windows cleaned', [Y, Y, 0, Y, 0, Y, 0, 0]],
    ['Tyre shine', [Y, Y, Y, Y, 0, Y, 0, 0]],
    ['Remove contaminants, tar & bugs', [0, 0, Y, 0, 0, 0, 0, N('Decontamination')]],
    ['Clay bar treatment', [0, 0, Y, 0, 0, Y, Y, Y]],
    ['Condition exterior trims', [0, 0, 0, 0, 0, Y, 0, 0]]]],
  ['Interior', [
    ['Vacuum mats, carpet, seats & boot', [0, Y, 0, Y, 0, Y, 0, 0]],
    ['Door & boot jambs cleaned', [0, Y, 0, Y, 0, Y, 0, 0]],
    ['Interior windows & mirrors', [0, Y, 0, Y, 0, Y, 0, 0]],
    ['Dashboard & console', [0, P('Wipe only'), 0, P('Dash & door trims only'), Y, Y, 0, 0]],
    ['Deep clean mats', [0, 0, 0, Y, Y, Y, 0, 0]],
    ['Carpet extraction & fabric seat shampoo', [0, 0, 0, 0, Y, Y, 0, 0]],
    ['Leather seats cleaned & conditioned', [0, 0, 0, 0, Y, Y, 0, 0]],
    ['Console & door surfaces detailed', [0, 0, 0, 0, Y, Y, 0, 0]]]],
  ['Paint & protection', [
    ['Polish', [0, 0, N('Hybrid liquid'), 0, 0, N('Hybrid liquid'), N('Hybrid compound'), N('Machine polish')]],
    ['Scratch & swirl mark reduction', [0, 0, 0, 0, 0, 0, Y, N('Paint correction')]],
    ['Spot buffing', [0, 0, 0, 0, 0, 0, N('As required'), 0]],
    ['Protective finish', [0, 0, N('Hand-applied'), N('Spray wax sealant'), 0, 0, 0, N('9H ceramic')]],
    ['Alloy wheel detailing', [0, 0, 0, 0, 0, Y, Y, N('Ceramic on wheels')]],
    ['Hydrophobic gloss protection', [0, 0, 0, 0, 0, 0, 0, N('Up to 5 years')]]]],
];

// NSW & QLD (from the current website's package descriptions)
export const SS: StdService[] = SV; // express,signature,top,mini,polish,interior,paint,deluxe,showroom
const F = { E: ['wash', 'wheels', 'chamois'], S: ['vac', 'win', 'tyre'], T: ['bugs', 'jambs', 'wax'] };
const inc: Record<string, string[]> = { express: [...F.E], signature: [...F.E, ...F.S], top: [...F.E, ...F.S, ...F.T] };
inc.mini = [...inc.signature, 'spray', 'dress'];
inc.polish = [...inc.top, 'clay', 'tar', 'hpolish'];
inc.interior = [...inc.signature, 'steam', 'stain', 'leather'];
inc.paint = [...inc.top, 'scratch', 'mpolish'];
inc.deluxe = [...new Set([...inc.polish, ...inc.interior, 'wpolish'])];
inc.showroom = [...new Set([...inc.paint, ...inc.deluxe, 'engine'])];
const SR: [string, [string, string][]][] = [
  ['Exterior', [['Hand wash', 'wash'], ['Wheels cleaned', 'wheels'], ['Chamois dry', 'chamois'], ['Tyre shine', 'tyre'], ['Bug, sand & mud removal', 'bugs'], ['Wax', 'wax']]],
  ['Interior', [['Vacuum', 'vac'], ['Windows cleaned', 'win'], ['Door jambs', 'jambs'], ['Interior dressing', 'dress'], ['Steam-cleaned seats, mats & carpets', 'steam'], ['Stain removal', 'stain'], ['Leather conditioning', 'leather']]],
  ['Paint & detailing', [['Spray polish', 'spray'], ['Clay bar treatment', 'clay'], ['Tar removal', 'tar'], ['Hand polish', 'hpolish'], ['Scratch removal', 'scratch'], ['Machine polish', 'mpolish'], ['Wheel polish', 'wpolish'], ['Engine clean', 'engine']]],
];
export const SROWS: Rows = SR.map(([g, rs]) => [g, rs.map(([lab, k]) => [lab, SS.map(s => (inc[s.id].includes(k) ? Y : 0) as Cell)] as [string, Cell[]])]);
