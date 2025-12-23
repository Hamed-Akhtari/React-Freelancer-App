import { useSearchParams } from "react-router-dom";

function Filter({ filterField, options }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentFilter = searchParams.get(filterField) || options.at(0).value;

  function handleClick(value) {
    const newParams = new URLSearchParams(searchParams);

    // تنظیم فیلتر
    if (value === options.at(0).value) {
      newParams.delete(filterField);
    } else {
      newParams.set(filterField, value);
    }

    // اگر status تغییر کرد و اولین پارامتر بعد از ? هست، page=1 رو به اول اضافه کن
    if (filterField === "status") {
      // اول page=1 رو اضافه کن
      const finalParams = new URLSearchParams();
      finalParams.set("page", "1");

      // سپس بقیه پارامترها رو اضافه کن
      for (const [key, val] of newParams.entries()) {
        if (key !== "page") {
          // از اضافه کردن page تکراری جلوگیری کن
          finalParams.append(key, val);
        }
      }

      setSearchParams(finalParams);
    } else {
      setSearchParams(newParams);
    }
  }

  return (
    <div className="flex items-center gap-x-2 text-xs ">
      <span>وضعیت</span>
      <div className="flex items-center gap-x-2 border border-secondary-100 bg-secondary-0  rounded-lg p-1">
        {options.map(({ label, value }) => {
          const isActive = value === currentFilter;

          return (
            <button
              key={value}
              onClick={() => handleClick(value)}
              className={`whitespace-nowrap rounded-md px-4 py-1.5 font-bold cursor-pointer 
                ${
                  isActive
                    ? "bg-primary-900 text-white "
                    : "bg-secondary-0 text-secondary-800"
                } `}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Filter;
