import { formatter } from "../../util/investment";

export default function InvestmentResult({annualData}) {
    // Only render the table if we have valid data
    if (!annualData || annualData.length === 0) {
        return null;
    }

    // Get initial investment from the calculation
    const initialInvestment = annualData.length > 0 ? 
        annualData[0].valueEndOfYear - annualData[0].interest - annualData[0].annualInvestment : 0;

    return (
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {annualData.map((yearData) => {
                    const totalInterest = annualData
                        .slice(0, annualData.indexOf(yearData) + 1)
                        .reduce((sum, data) => sum + data.interest, 0);
                    
                    // Calculate total invested capital (initial + annual investments up to this year)
                    const investedCapital = initialInvestment + (yearData.year * yearData.annualInvestment);

                    return (
                        <tr key={yearData.year}>
                            <td>{yearData.year}</td>
                            <td>{formatter.format(yearData.valueEndOfYear)}</td>
                            <td>{formatter.format(yearData.interest)}</td>
                            <td>{formatter.format(totalInterest)}</td>
                            <td>{formatter.format(investedCapital)}</td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}