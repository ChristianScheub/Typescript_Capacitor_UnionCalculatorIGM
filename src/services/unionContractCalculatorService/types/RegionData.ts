import { YearData } from "./YearData";

export interface RegionData {
  basicWage: string;
  /** Entgeltgruppe of the Eckentgelt for single table years, where it differs from basicWage */
  basicWageByYear?: Record<string, string>;
  /** T-ZUG B amounts for full time as published by the IG Metall, per table year */
  tZugBByYear?: Record<string, number>;
  years: YearData;
}