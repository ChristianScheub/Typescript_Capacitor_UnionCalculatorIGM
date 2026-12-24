import { YearData } from "./YearData";

export interface RegionData {
  basicWage: string;
  /** Entgeltgruppe of the Eckentgelt for single table years, where it differs from basicWage */
  basicWageByYear?: Record<string, string>;
  years: YearData;
}