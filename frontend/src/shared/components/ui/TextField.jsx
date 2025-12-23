function TextField({
  label,
  name,
  register,
  validationSchema,
  type = "text",
  containerClassName,
  className,
  required,
  errors,
  placeholder = "",
  maxLength,
  formatNumber = false,
}) {
  const handleNumberChange = (e) => {
    if (!formatNumber) return;
    const value = e.target.value;
    const rawValue = value.replace(/\D/g, "");
    const formatted = rawValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    e.target.value = formatted;
  };
  return (
    <div className={containerClassName}>
      <label
        className="my-2 block text-secondary-700 text-right"
        htmlFor={name}
      >
        {label} {required && <span className="text-error">*</span>}
      </label>
      <input
        className={`textField__input ${className}`}
        autoComplete="off"
        {...register(name, {
          ...validationSchema,
          onChange: formatNumber ? handleNumberChange : undefined,
          setValueAs: formatNumber
            ? (value) => {
                // ✅ تبدیل به string برای اطمینان
                const strValue = String(value || "");
                const num = parseInt(strValue.replace(/\D/g, "") || "0");
                return isNaN(num) ? 0 : num;
              }
            : undefined,
        })}
        id={name}
        type={type}
        maxLength={maxLength}
        placeholder={placeholder}
        inputMode={formatNumber ? "numeric" : "text"} // ✅ برای کیبورد عددی
        dir={formatNumber ? "ltr" : "rtl"}
      />
      {errors && errors[name] && (
        <span className="text-error block text-sm mt-2">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
}

export default TextField;
