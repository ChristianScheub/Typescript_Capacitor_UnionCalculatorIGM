import React, { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import HomeView from "../../views/Home/HomeView";
import { RootState } from "../../stateManagement/store";
import TaxCalculatorService from "../../services/taxCalculatorService";
import SocialSecurityCalculator from "../../services/socialSecurityCalculator/SocialSecurityCalculator";
import UnionContractCalculatorService from "../../services/unionContractCalculatorService";
import Logger from "../../services/logger/logger";
import { calculateHourlyWage } from "../../services/helper/hourlyWageCalculator";
import { AdManager } from "../../services/Ads/AdManager";

const HomeContainer: React.FC = () => {
  const { salaryWithBonus } = useSelector((state: RootState) => state.salary);
  const { isChildless } = useSelector((state: RootState) => state.tax);
  const { selectedYear } = useSelector((state: RootState) => state.unionContract);

  Logger.info("salaryWithBonus: " + salaryWithBonus);

  // State statt useRef verwenden
  const [christmasBonus, setChristmasBonus] = useState(0);
  const [transformationsGeld, setTransformationsGeld] = useState(0);
  const [tZugA, setTZugA] = useState(0);
  const [tZugB, setTZugB] = useState(0);
  const [urlaubsgeld, setUrlaubsgeld] = useState(0);
  const [profitSharing, setProfitSharing] = useState(0);
  const [oneTimePayment, setOneTimePayment] = useState(0);
  const [salaryWithAllBonusYear, setSalaryWithAllBonusYear] = useState(0);

  const [salaryAfterAllTaxMonthly, setSalaryAfterAllTaxMonthly] = useState(0);
  const [taxYear, setTaxYear] = useState(0);
  const [solidarityTaxYear, setSolidarityTaxYear] = useState(0);
  const [churchTaxYear, setChurchTaxYear] = useState(0);
  const [salaryAfterAllTaxYear, setSalaryAfterAllTaxYear] = useState(0);
  const [hoursWageGrossYear, setHoursWageGrossYear] = useState(0); //Brutto
  const [hoursWageNetYear, setHoursWageNetYear] = useState(0); //Netto
  const [hoursWageGrossYearWithBonus, setHoursWageGrossYearWithBonus] =
    useState(0); //Brutto
  const [hoursWageNetYearWithBonus, setHoursWageNetYearWithBonus] = useState(0); //Netto

  const [
    calculatedSalaryAfterSocialSecurityYear,
    setCalculatedSalaryAfterSocialSecurityYear,
  ] = useState(0);
  const [careInsuranceYear, setCareInsuranceYear] = useState(0);
  const [healthInsuranceSupplementYear, setHealthInsuranceSupplementYear] =
    useState(0);
  const [healthInsuranceYear, setHealthInsuranceYear] = useState(0);
  const [unemploymentInsuranceYear, setUnemploymentInsuranceYear] = useState(0);
  const [pensionInsuranceYear, setPensionInsuranceYear] = useState(0);
  let isDesktop = false;
  if (window.innerWidth >= 1024) {
    isDesktop = true;
  }

  const calculateAllValues = useCallback(() => {
    // Berechnung der Bonuszahlungen
    setChristmasBonus(UnionContractCalculatorService.caclulateChristmasBonus());
    setTransformationsGeld(
      UnionContractCalculatorService.calculateTransformationsGeld()
    );
    setTZugA(UnionContractCalculatorService.calculateTZugA());
    setTZugB(UnionContractCalculatorService.calculateTZugB());
    setUrlaubsgeld(UnionContractCalculatorService.calculateUrlaubsgeld());
    setProfitSharing(UnionContractCalculatorService.calculateProfitSharing());
    setOneTimePayment(UnionContractCalculatorService.calculateEinmalzahlung());
    setSalaryWithAllBonusYear(
      UnionContractCalculatorService.calculateSalaryWithAllBonus()
    );

    if (salaryWithBonus !== null) {
      setSalaryAfterAllTaxMonthly(
        TaxCalculatorService.calculateSalaryAfterAllTax(salaryWithBonus, false)
      );

      // Berechnung der jährlichen Werte
      const calculatedSalaryWithAllBonusYear =
        UnionContractCalculatorService.calculateSalaryWithAllBonus();
      setTaxYear(
        TaxCalculatorService.calculateTax(
          calculatedSalaryWithAllBonusYear,
          true
        )
      );
      setChurchTaxYear(
        TaxCalculatorService.calculateChurchTax(
          calculatedSalaryWithAllBonusYear,
          true
        )
      );
      setSolidarityTaxYear(
        TaxCalculatorService.calculateSoli(
          calculatedSalaryWithAllBonusYear,
          true
        )
      );
      setSalaryAfterAllTaxYear(
        TaxCalculatorService.calculateSalaryAfterAllTax(
          calculatedSalaryWithAllBonusYear,
          true
        )
      );
    }

    // Berechnung der Sozialabgaben für das Jahr
    setCalculatedSalaryAfterSocialSecurityYear(
      SocialSecurityCalculator.calculateNetIncomeAfterSocialSecurity(
        salaryAfterAllTaxYear,
        salaryWithAllBonusYear,
        true
      )
    );
    setHoursWageNetYearWithBonus(
      SocialSecurityCalculator.calculateNetHourlyWageAfterSocialSecurity(
        salaryAfterAllTaxYear,
        salaryWithAllBonusYear
      )
    );
    setHoursWageGrossYearWithBonus(
      UnionContractCalculatorService.calculateGrossHourlyWage()
    );

    if (salaryWithBonus) {
      setHoursWageNetYear(
        SocialSecurityCalculator.calculateNetHourlyWageAfterSocialSecurity(
          salaryAfterAllTaxMonthly * 12,
          salaryWithBonus * 12
        )
      );

      setHoursWageGrossYear(calculateHourlyWage(salaryWithBonus * 12));
    }

    setCareInsuranceYear(
      SocialSecurityCalculator.calculateCareInsurance(
        salaryWithAllBonusYear / 12,
        isChildless ?? false
      ) * 12
    );
    setHealthInsuranceYear(
      SocialSecurityCalculator.calculateHealthInsurance(
        salaryWithAllBonusYear / 12
      ) * 12
    );
    setHealthInsuranceSupplementYear(
      SocialSecurityCalculator.calculateHealthInsuranceSupplement(
        salaryWithAllBonusYear / 12
      ) * 12
    );

    setUnemploymentInsuranceYear(
      SocialSecurityCalculator.calculateUnemploymentInsurance(
        salaryWithAllBonusYear / 12
      ) * 12
    );
    setPensionInsuranceYear(
      SocialSecurityCalculator.calculatePensionInsurance(
        salaryWithAllBonusYear / 12
      ) * 12
    );
  }, [
    salaryWithBonus,
    isChildless,
    salaryAfterAllTaxYear,
    salaryWithAllBonusYear,
    salaryAfterAllTaxMonthly,
  ]);

  useEffect(() => {
    calculateAllValues();
  }, [salaryWithBonus, isChildless, calculateAllValues]);

  return (
    <>
      <AdManager />
      <HomeView
        salaryWithBonus={salaryWithBonus ?? 0}
        transformationsGeld={transformationsGeld}
        tZugA={tZugA}
        tZugB={tZugB}
        urlaubsgeld={urlaubsgeld}
        profitSharing={profitSharing}
        christmasBonus={christmasBonus}
        oneTimePayment={oneTimePayment}
        tZugBInFebruary={UnionContractCalculatorService.usesNewZusatzgeldRules(selectedYear)}
        taxYear={taxYear}
        solidarityTaxYear={solidarityTaxYear}
        churchTaxYear={churchTaxYear}
        calcultedSalaryAfterSocialSecurityYear={
          calculatedSalaryAfterSocialSecurityYear
        }
        careInsuranceYear={careInsuranceYear}
        healthInsuranceSupplementYear={healthInsuranceSupplementYear}
        healthInsuranceYear={healthInsuranceYear}
        unemploymentInsurancYear={unemploymentInsuranceYear}
        pensionInsuranceYear={pensionInsuranceYear}
        hoursWageNetYearWithBonus={hoursWageNetYearWithBonus}
        hoursWageGrossYearWithBonus={hoursWageGrossYearWithBonus}
        hoursWageNetYear={hoursWageNetYear}
        hoursWageGrossYear={hoursWageGrossYear}
        isDesktop={isDesktop}
      />
    </>
  );
};

export default HomeContainer;
