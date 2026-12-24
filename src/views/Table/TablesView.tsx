import React from "react";
import { TablesViewProps } from "./TablesViewProps";
import IncomeBreakdown from "../IncomeBreakdown/IncomeBreakdownView";
import { useTranslation } from "react-i18next";

const TablesView: React.FC<TablesViewProps> = ({
    salary,
    salaryWithBonus,
    salaryAfterTax,
    tax,
    solidarityTax,
    churchTax,
    pensionInsurance,
    unemploymentInsurance,
    healthInsuranceSupplement,
    healthInsurance,
    careInsurance,
    calcultedSalaryAfterSocialSecurity,
    transformationsGeld,
    tZugA,
    tZugB,
    urlaubsgeld,
    profitSharing,
    christmasBonus,
    oneTimePayment,
    salaryWithAllBonus,
    taxYear,
    churchTaxYear,
    solidarityTaxYear,
    salaryAfterAllTaxYear,
    calcultedSalaryAfterSocialSecurityYear,
    careInsuranceYear,
    healthInsuranceSupplementYear,
    healthInsuranceYear,
    unemploymentInsurancYear,
    pensionInsuranceYear
}) => {
    const { t } = useTranslation();

    return (
        <div>
            <br />

            <center>
                <h2>{t("tablesView_BreakdownCalculation")}</h2>

                <IncomeBreakdown
                    title={t("tablesView_MonthlySalaryWithoutBonuses")}
                    salary={salary}
                    salaryWithBonus={salaryWithBonus}
                    salaryAfterTax={salaryAfterTax}
                    tax={tax}
                    solidarityTax={solidarityTax}
                    churchTax={churchTax}
                    pensionInsurance={pensionInsurance}
                    unemploymentInsurance={unemploymentInsurance}
                    healthInsuranceSupplement={healthInsuranceSupplement}
                    healthInsurance={healthInsurance}
                    careInsurance={careInsurance}
                    calcultedSalaryAfterSocialSecurity={calcultedSalaryAfterSocialSecurity}
                />
                <br />
                <IncomeBreakdown
                    title={t("tablesView_YearlySalary")}
                    salary={parseFloat((salary * 12).toFixed(2))}
                    salaryWithBonus={parseFloat((salaryWithBonus * 12).toFixed(2))}
                    salaryAfterTax={salaryAfterAllTaxYear}
                    tax={taxYear}
                    solidarityTax={solidarityTaxYear}
                    churchTax={churchTaxYear}
                    pensionInsurance={pensionInsuranceYear}
                    unemploymentInsurance={unemploymentInsurancYear}
                    healthInsuranceSupplement={healthInsuranceSupplementYear}
                    healthInsurance={healthInsuranceYear}
                    careInsurance={careInsuranceYear}
                    calcultedSalaryAfterSocialSecurity={calcultedSalaryAfterSocialSecurityYear}
                    transformationsGeld={transformationsGeld}
                    tZugA={tZugA}
                    tZugB={tZugB}
                    vacationBonus={urlaubsgeld}
                    profitSharing={profitSharing}
                    christmasBonus={christmasBonus}
                    oneTimePayment={oneTimePayment}
                    salaryWithAllBonus={salaryWithAllBonus}
                />
                <br />
                <br />
                <i>{t("warning_calulcationIsEstimation")}</i>
            </center>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
        </div>
    );
};

export default TablesView;