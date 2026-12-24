import { describe, expect, test } from "vitest";
import tarifdaten from "./tarifdaten.json";
import { UnionContractData } from "./types/UnionContractData";
import unionContractCalculatorService from ".";
import { store } from "../../stateManagement/store";
import {
  setSelectedRegion,
  setSelectedSalaryGroup,
  setSelectedYear,
  setWorkingHours,
} from "../../stateManagement/slices/UnionContractSlice";
import { setSalary } from "../../stateManagement/slices/SalarySlice";
import { Bundesland } from "../isWestGermany/Bundesland";

const data = tarifdaten as UnionContractData;

const select = (region: string, year: string, group: string, hours = 35) => {
  store.dispatch(setSelectedRegion(region as Bundesland));
  store.dispatch(setSelectedYear(year));
  store.dispatch(setSelectedSalaryGroup(group));
  store.dispatch(setWorkingHours(hours));
  store.dispatch(setSalary(unionContractCalculatorService.getSalary()));
};

const tables = Object.entries(data).flatMap(([region, { years }]) =>
  Object.entries(years).map(([year, groups]) => ({ region, year, groups })),
);

describe("tarifdaten.json", () => {
  test("every amount is read as a plausible monthly pay", () => {
    for (const { region, year, groups } of tables) {
      for (const group of Object.keys(groups)) {
        const value = unionContractCalculatorService.calculateSalaryForGroup(region, year, group);
        expect(value, `${region} ${year} ${group}`).toBeGreaterThan(1000);
        expect(value, `${region} ${year} ${group}`).toBeLessThan(10000);
      }
    }
  });

  test("from 2026 on every table has its Eckentgelt for T-ZUG B", () => {
    for (const { region, year, groups } of tables.filter((t) => Number(t.year) >= 2026)) {
      const group = data[region].basicWageByYear?.[year] ?? data[region].basicWage;
      expect(Object.keys(groups), `${region} ${year}`).toContain(group);
    }
  });

  test.each([
    ["Baden-Württemberg", "2026", "EG 7", 3703.5],
    ["Bayern", "2026", "EG5 Stufe B", 3583],
    ["Bayern", "2027", "EG5 Stufe B", 3655],
    ["Bayern", "2028", "EG12 Stufe B", 6939],
    ["Nordrhein-Westfalen", "2026", "EG9", 3561],
    ["Hessen", "2026", "EG4 Zusatzstufe", 3156.67],
    ["Niedersachsen", "2026", "EG5 Stufe B", 3569],
    ["Hamburg", "2026", "EG11 Hauptstufe", 7338],
  ])("%s %s %s matches the published table", (region, year, group, expected) => {
    expect(unionContractCalculatorService.calculateSalaryForGroup(region, year, group)).toBe(expected);
  });
});

describe("special payments of the new agreements", () => {
  test.each([
    ["Baden-Württemberg", "2025", "EG 7", 0], // unchanged behaviour of older tables
    ["Baden-Württemberg", "2026", "EG 7", 3703.5 * 0.265],
    ["Bayern", "2027", "EG1 Stufe A", 3655 * 0.265],
    ["Nordrhein-Westfalen", "2025", "EG5", 3196 * 0.185],
    ["Nordrhein-Westfalen", "2026", "EG5", 3561 * 0.265],
  ])("T-ZUG B %s %s", (region, year, group, expected) => {
    select(region, year, group);
    expect(unionContractCalculatorService.calculateTZugB()).toBeCloseTo(expected, 2);
  });

  test("one-off payment of 2027 is pro rata for part time", () => {
    select("Bayern", "2027", "EG5 Stufe B", 35);
    expect(unionContractCalculatorService.calculateEinmalzahlung()).toBe(150);
    select("Bayern", "2027", "EG5 Stufe B", 28);
    expect(unionContractCalculatorService.calculateEinmalzahlung()).toBe(120);
    select("Bayern", "2027", "EG5 Stufe B", 40);
    expect(unionContractCalculatorService.calculateEinmalzahlung()).toBe(150);
    select("Bayern", "2026", "EG5 Stufe B", 35);
    expect(unionContractCalculatorService.calculateEinmalzahlung()).toBe(0);
  });
});
