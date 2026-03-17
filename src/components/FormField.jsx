export default function FormField({ label, required = false, type = 'text', value, onChange, placeholder, error }) {
  return (
    <label className="field-wrap">
      <span className="field-label">
        {label}
        {required && <span className="required-mark">*</span>}
      </span>
      <input
        className={`field-input ${error ? 'field-input-error' : ''}`}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
      />
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}
