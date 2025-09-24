export default function Input({ lableName, value, onChange, name }) {
    return (
        <div>
            <label className="label">{lableName}</label>
            <input type="number" name={name} value={value} onChange={onChange} required />
        </div>
    );

}