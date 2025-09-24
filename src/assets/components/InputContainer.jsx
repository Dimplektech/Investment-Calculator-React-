import Input from "./Input";

export default function InputContainer({ inputValues, onChange }) {

    function handleChange(e) {
        onChange(e);
    }

    return (
        <section id="user-input">
            <div className="input-group">
                <Input value={inputValues.initialInvestment} onChange={handleChange} lableName="INITIAL INVESTMENT" name="initialInvestment" />
                <Input value={inputValues.annualInvestment} onChange={handleChange} lableName="ANNUAL INVESTMENT" name="annualInvestment" />
            </div>
            <div className="input-group">
                <Input value={inputValues.expectedReturn} onChange={handleChange} lableName="EXPECTED RETURN" name="expectedReturn" />
                <Input value={inputValues.duration} onChange={handleChange} lableName="DURATION" name="duration" />
            </div>
        </section>

    );
}