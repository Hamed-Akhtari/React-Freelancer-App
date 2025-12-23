function RHFSelect({ name, label, register, options, required }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="my-2 block text-secondary-700 text-right"
      >
        {label} {required && <span className="text-error">*</span>}
      </label>
      <select
        {...register(name)}
        id={name}
        className="textField__input pl-10 select-arrow"
      >
        {options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default RHFSelect;
