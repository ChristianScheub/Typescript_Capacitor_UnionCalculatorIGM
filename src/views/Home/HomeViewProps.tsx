export interface HomeViewProps {
  salaryWithBonus: number;
  transformationsGeld: number;
  tZugA: number;
  tZugB: number;
  urlaubsgeld: number;
  profitSharing: number;
  christmasBonus: number;
  oneTimePayment: number;
  /** from table year 2026 on T-ZUG B is paid in February and Transformationsgeld in July */
  tZugBInFebruary: boolean;
  taxYear: number;
  solidarityTaxYear: number;
  churchTaxYear: number;
  calcultedSalaryAfterSocialSecurityYear: number;
  careInsuranceYear: number;
  healthInsuranceSupplementYear: number;
  healthInsuranceYear: number;
  unemploymentInsurancYear: number;
  pensionInsuranceYear: number;
  hoursWageNetYearWithBonus: number;
  hoursWageGrossYearWithBonus: number;
  hoursWageNetYear: number;
  hoursWageGrossYear: number;
  isDesktop: boolean;
}