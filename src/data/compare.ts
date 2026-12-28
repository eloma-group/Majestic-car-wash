import { ALL_SERVICES, type Service } from './site';

/** Cell value: 1 = included, 0 = not included, [4, note] = partial, [2, note] = included with note, [3, text] = plain text */
export type Cell = 0 | 1 | [2 | 3 | 4, string];
export type Rows = [string, [string, Cell[]][]][];

const Y = 1 as const;
const P = (n: string): Cell => [4, n];
const N = (n: string): Cell => [2, n];

// Columns follow the price list order: express, top, polish, mini, interior, showroom, paint, ceramic
export const SERVICES: Service[] = ALL_SERVICES;
export const ROWS: Rows = [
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

