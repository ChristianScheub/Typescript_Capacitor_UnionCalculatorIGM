// Definition of special payments in percent
export const transformationsGeldProzent = 18.4;
export const tZugAProzent = 27.5;
export const urlaubsgeldProzent = 69;

// T-ZUG B is a percentage of the regional Eckentgelt. The agreement of November 2024
// raised it from 18.5 % to 26.5 % from 2026 on; the agreement of November 2026 keeps it.
// From 2026 on: pro rata for part time, apprentices get the percentage of their own pay.
export const tZugBProzent = 18.5;
export const tZugBProzentAb2026 = 26.5;

// First table year calculated with the 2026 rules: 26.5 % T-ZUG B, paid in February,
// while the Transformationsgeld moves to July. Older table years keep their behaviour.
export const neueZusatzgeldRegelnAbJahr = 2026;

// One-off payments per table year: guaranteed minimum in euros for full time, pro rata
// for part time. Agreement of November 2026: 150 EUR in March 2027 (300 or 450 EUR
// depending on the net return on sales of the company, which the app does not know).
export const einmalzahlungMindestbetrag: Record<string, number> = { "2027": 150 };
export const tarifWochenstunden = 35;
export const auszubildendePraefix = "Ausbildung";
