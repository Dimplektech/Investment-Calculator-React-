import { useState } from "react";
import InputContainer from "./assets/components/InputContainer";
import Header from "./assets/components/Header";
import InvestmentResult from "./assets/components/InvestmentResult";
import { calculateInvestmentResults } from "./util/investment";


function App() {
  const [inputValues, setInputValues] = useState({
    initialInvestment: 10000,
    annualInvestment: 1000,
    expectedReturn: 5,
    duration: 10
  })

  const inputIsValid = inputValues.duration>=1;

  function handleChange(e) {
          setInputValues(prevValues => {
              return {
                  ...prevValues,
                  [e.target.name]: +e.target.value
              }
          })
      }

  // Calculate investment results
  const annualData = calculateInvestmentResults(inputValues);

  return (
    <>
      <Header />
      <InputContainer inputValues={inputValues} onChange={handleChange} />
      {!inputIsValid && <p className="center">Please enter a valid duration (1 year or more).</p>}
      { inputIsValid && <InvestmentResult annualData={annualData} /> }

    </>
  );
}

export default App
