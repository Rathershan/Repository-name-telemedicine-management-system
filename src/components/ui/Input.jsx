function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon,
  name,
}) {
  return (
    <div className="mb-3">
      {label && <label className="form-label">{label}</label>}

      <div className="input-group">
        {icon && (
          <span className="input-group-text">
            {icon}
          </span>
        )}

        <input
          type={type}
          className="form-control"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
        />
      </div>
    </div>
  );
}

export default Input;