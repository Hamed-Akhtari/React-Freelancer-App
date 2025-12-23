function RadioInput({
  label,
  name,
  id,
  value,
  register,
  errors,
  watch,
  validationSchema,
}) {
  return (
    <div className="flex items-center gap-x-2 text-secondary-600">
      <input
        type="radio"
        name={name}
        id={id}
        value={value}
        className="mb-1 cursor-pointer w-4 h-4 accent-primary-900 "
        checked={watch(name) === value}
        {...register(name, validationSchema)}
        errors={errors}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export default RadioInput;
