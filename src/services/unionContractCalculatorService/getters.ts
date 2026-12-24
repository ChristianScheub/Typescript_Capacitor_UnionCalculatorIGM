import unionContractCalculatorService from ".";
import { store } from "../../stateManagement/store";
import Logger from "../logger/logger";
import tarifdaten from "./tarifdaten.json";
import { UnionContractData } from "./types/UnionContractData";

const data: UnionContractData = tarifdaten as UnionContractData;

export const getRegions = (): string[] => {
  return Object.keys(data);
};

export const getYearsForRegion = (): string[] => {
  const state = store.getState();
  const selectedRegion = state.unionContract.selectedRegion;

  if (!selectedRegion || !data[selectedRegion]) return [];
  return Object.keys(data[selectedRegion].years);
};

export const getEntgeltgruppenForRegionAndYear = (): string[] => {
  const state = store.getState();
  const selectedRegion = state.unionContract.selectedRegion;
  const selectedYear = state.unionContract.selectedYear;

  const yearData = data[selectedRegion]?.years?.[selectedYear];
  if (!yearData) return [];
  return Object.keys(yearData);
};

export const getSalary = (): number => {
  const state = store.getState();
  const salaryGroup = state.unionContract.selectedSalaryGroup;
  const workingHours = state.unionContract.workingHours??0;

  const salary = unionContractCalculatorService.getSalaryForEG(salaryGroup)
  const adjustedSalary = (salary / 35) * workingHours;
  return Number(adjustedSalary.toFixed(2));
};

export const getSalaryForEG = (salaryGroup: string): number => {
  const state = store.getState();
  const selectedRegion = state.unionContract.selectedRegion;
  const selectedYear = state.unionContract.selectedYear;

  if (!selectedRegion || !selectedYear || !salaryGroup) return 0;

  return unionContractCalculatorService.calculateSalaryForGroup(selectedRegion, selectedYear, salaryGroup);
};

export const getBasicWage = (tableYear?: string): number => {
  const state = store.getState();
  const selectedRegion = state.unionContract.selectedRegion;
  if(!selectedRegion) return 0;
  if((!data[selectedRegion].basicWage)) return 0;
  const regionData = data[selectedRegion];
  const year = tableYear ?? state.unionContract.selectedYear;
  const basicWageGroup = regionData.basicWageByYear?.[year] ?? regionData.basicWage;
  const salary = unionContractCalculatorService.calculateSalaryForGroup(selectedRegion, year, basicWageGroup)

  Logger.info("Basic Wage: " + basicWageGroup);
  return Number(salary.toFixed(2));
};

export const getPublishedTZugB = (): number | undefined => {
  const { selectedRegion, selectedYear } = store.getState().unionContract;
  return data[selectedRegion]?.tZugBByYear?.[selectedYear];
};

export const hasTableForSelectedYear = (): boolean => {
  const { selectedRegion, selectedYear } = store.getState().unionContract;
  return Boolean(data[selectedRegion]?.years?.[selectedYear]);
};
