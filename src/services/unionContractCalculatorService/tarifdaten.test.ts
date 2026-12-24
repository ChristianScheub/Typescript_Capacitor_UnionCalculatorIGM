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

  test("from 2026 on every entry gets a T-ZUG B", () => {
    for (const { region, year, groups } of tables.filter((t) => Number(t.year) >= 2026)) {
      for (const group of Object.keys(groups)) {
        select(region, year, group);
        expect(unionContractCalculatorService.calculateTZugB(), `${region} ${year} ${group}`).toBeGreaterThan(200);
      }
    }
  });

  test.each([
    ["Baden-Württemberg", "2026", "EG 7", 3703.5],
    ["Bayern", "2026", "EG5 Stufe B", 3583],
    ["Bayern", "2027", "EG5 Stufe B", 3655],
    ["Bayern", "2028", "EG12 Stufe B", 6939],
    ["Nordrhein-Westfalen", "2026", "EG9", 3561],
    ["Sachsen-Anhalt", "2026", "Ausbildung 1. Jahr", 1271],
    ["Hessen", "2026", "EG4 Zusatzstufe", 3156.67],
    ["Niedersachsen", "2026", "EG5 Stufe B", 3569],
    ["Hamburg", "2026", "EG11 Hauptstufe", 7338],
  ])("%s %s %s matches the published table", (region, year, group, expected) => {
    expect(unionContractCalculatorService.calculateSalaryForGroup(region, year, group)).toBe(expected);
  });
});

describe("special payments of the new agreements", () => {
  // Amounts for full time from the IG Metall overview "Im Februar steigen die Prozente" (January 2026)
  test.each([
    ["Baden-Württemberg", 952],
    ["Bayern", 921],
    ["Berlin", 902.86],
    ["Brandenburg", 902.86],
    ["Hamburg", 918],
    ["Hessen", 845.09],
    ["Mecklenburg-Vorpommern", 918],
    ["Niedersachsen", 917],
    ["Nordrhein-Westfalen", 846.94],
    ["Saarland", 845.09],
    ["Sachsen", 845.09],
    ["Sachsen-Anhalt", 869],
    ["Schleswig-Holstein", 918],
    ["Thüringen", 845.09],
  ])("T-ZUG B 2026 %s is the published amount", (region, expected) => {
    const groups = Object.keys(data[region].years["2026"]).filter((group) => !group.startsWith("Ausbildung"));
    select(region, "2026", groups[0]);
    expect(unionContractCalculatorService.calculateTZugB()).toBe(expected);
  });

  test.each([
    ["Baden-Württemberg", "2025", "EG 7", 35, 0], // unchanged behaviour of older tables
    ["Nordrhein-Westfalen", "2025", "EG5", 35, 3196 * 0.185],
    ["Nordrhein-Westfalen", "2025", "EG5", 28, 3196 * 0.185], // older tables: not pro rata
    ["Bayern", "2027", "EG1 Stufe A", 35, 3583 * 0.265], // pay of 2026, valid in February 2027
    ["Bayern", "2028", "EG1 Stufe A", 35, 3655 * 0.265],
    ["Baden-Württemberg", "2026", "EG 7", 28, 952 * 0.8],
    ["Baden-Württemberg", "2026", "EG 7", 40, 952],
    ["Sachsen-Anhalt", "2026", "Ausbildung 1. Jahr", 35, 1233 * 0.265], // own pay of 2025
    ["Hessen", "2027", "EG5 Grundstufe", 35, 0], // no table for this year
  ])("T-ZUG B %s %s %s %s h", (region, year, group, hours, expected) => {
    select(region, year, group, hours);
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
