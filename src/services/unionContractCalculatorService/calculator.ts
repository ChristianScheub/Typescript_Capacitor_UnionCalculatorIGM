import { store } from "../../stateManagement/store";
import Logger from "../logger/logger";
import {
  tZugAProzent,
  tZugBProzent,
  tZugBProzentAb2026,
  neueZusatzgeldRegelnAbJahr,
  einmalzahlungMindestbetrag,
  tarifWochenstunden,
  auszubildendePraefix,
  transformationsGeldProzent,
  urlaubsgeldProzent
} from "./unionContractConfig";
import unionContractCalculatorService from ".";
import { UnionContractData } from "./types/UnionContractData";
import tarifdaten from "./tarifdaten.json";
import { getPublishedTZugB, hasTableForSelectedYear } from "./getters";
import { calculateHourlyWage } from "../helper/hourlyWageCalculator";

const data: UnionContractData = tarifdaten as UnionContractData;


export const calculateSalaryForGroup = (
  region: string,
  year: string,
  salaryGroup: string
): number => {

  const salary = data[region]?.years?.[year]?.[salaryGroup] || null;
  if (!salary) return 0;

  Logger.info("Salary: " + salary);
  const baseSalary = parseFloat(
    salary.replace("€", "").replace(".", "").replace(",", ".")
  );
  if (isNaN(baseSalary)) return 0;

  return baseSalary;
};

export const calculateBonus = (bonusPercentage: string | number, salary: number): number => {
  const bonusPercentageValue = typeof bonusPercentage === 'string'
    ? parseFloat(bonusPercentage)
    : bonusPercentage;
  if (isNaN(bonusPercentageValue)) return 0;
  const bonusAmount = salary * (bonusPercentageValue / 100);

  Logger.info("Bonus: " + bonusAmount);
  return bonusAmount;
};

export const calculateSalaryWithBonus = (): number => {
  const state = store.getState();
  const bonusPercentage = state.bonus.bonus;
  const nonTariffBonus = state.bonus.nonTariffBonus??0;
  const baseSalary = state.salary.salary;

  Logger.info("Bonus Percentage: " + bonusPercentage);
  Logger.info("Base Salary: " + baseSalary);

  if (baseSalary) {
    const bonusAmount = calculateBonus(bonusPercentage ?? 0 , baseSalary);
    const totalSalary = baseSalary + bonusAmount+ nonTariffBonus;
    return parseFloat(totalSalary.toFixed(2));
  }
  return 0;
};

export const calculateSalaryWithAllBonus = (): number => {
  //Warning: This function return the Salary with bonus for the whole year
  const state = store.getState();
  const bonusPercentage = state.bonus.bonus;
  const baseSalary = state.salary.salary;

  if (baseSalary) {
    const bonusAmount = calculateBonus(bonusPercentage ?? 0 , baseSalary);
    let totalSalary = (baseSalary + bonusAmount) * 12;
    const christmasBonus = caclulateChristmasBonus();
    const transformationsGeld = calculateTransformationsGeld();
    const tZugA = calculateTZugA();
    const profitSharing = calculateProfitSharing();
    const tZugB = calculateTZugB();
    const urlaubsgeld = calculateUrlaubsgeld();
    const einmalzahlung = calculateEinmalzahlung();
    totalSalary += christmasBonus + transformationsGeld + tZugA + profitSharing + tZugB + urlaubsgeld + einmalzahlung

    return parseFloat(totalSalary.toFixed(2));
  }
  return 0;
};

export const caclulateChristmasBonus = (): number => {
  const state = store.getState();
  const salaryWithBonus = state.salary.salaryWithBonus || 0;
  const christmasBonusPercentage = state.bonus.christmasBonusP || 0;

  return calculateBonus(christmasBonusPercentage.toString(), salaryWithBonus);
};

export const calculateTransformationsGeld = (): number => {
  const state = store.getState();
  const salaryWithBonus = state.salary.salaryWithBonus || 0;
  return calculateBonus(transformationsGeldProzent.toString(), salaryWithBonus);
};

export const calculateTZugA = (): number => {
  const state = store.getState();
  const salaryWithBonus = state.salary.salaryWithBonus || 0;
  return calculateBonus(tZugAProzent.toString(), salaryWithBonus);
};

export const calculateProfitSharing = (): number => {
  const state = store.getState();
  const salaryWithBonus = state.salary.salaryWithBonus || 0;
  const profitSharingP = state.bonus.profitSharingP || 0;
  return calculateBonus(profitSharingP.toString(), salaryWithBonus);
};

export const usesNewZusatzgeldRules = (year: string): boolean =>
  Number(year) >= neueZusatzgeldRegelnAbJahr;

// Share of the full time amount for part time employees; longer hours do not raise it
const partTimeFactor = (): number => {
  const hours = store.getState().unionContract.workingHours ?? 0;
  return Math.min(hours, tarifWochenstunden) / tarifWochenstunden;
};

export const calculateTZugB = (): number => {
  const { selectedRegion, selectedYear, selectedSalaryGroup } = store.getState().unionContract;

  if (!usesNewZusatzgeldRules(selectedYear)) {
    return calculateBonus(tZugBProzent.toString(), unionContractCalculatorService.getBasicWage());
  }
  if (!hasTableForSelectedYear()) return 0;

  // Paid in February, so it is based on the pay of the previous table year.
  // Apprentices get the percentage of their own pay instead of the Eckentgelt.
  const previousYear = String(Number(selectedYear) - 1);
  const percentage = tZugBProzentAb2026.toString();
  const fullTime = selectedSalaryGroup?.startsWith(auszubildendePraefix)
    ? calculateBonus(percentage, unionContractCalculatorService.calculateSalaryForGroup(selectedRegion, previousYear, selectedSalaryGroup))
    : getPublishedTZugB() ?? calculateBonus(percentage, unionContractCalculatorService.getBasicWage(previousYear));

  return Number((fullTime * partTimeFactor()).toFixed(2));
};

export const calculateEinmalzahlung = (): number => {
  const state = store.getState();
  const amount = einmalzahlungMindestbetrag[state.unionContract.selectedYear];
  if (!amount || !state.salary.salary) return 0;

  return Number((amount * partTimeFactor()).toFixed(2));
};

export const calculateUrlaubsgeld = (): number => {
  const state = store.getState();
  const salaryWithBonus = state.salary.salaryWithBonus || 0;
  return calculateBonus(urlaubsgeldProzent.toString(), salaryWithBonus);
};

export const calculateGrossHourlyWage = (): number => {
  const salaryForYear = calculateSalaryWithAllBonus();
  const hourlyWageGross = calculateHourlyWage(salaryForYear);
  return hourlyWageGross;
}