import React, { forwardRef, useId } from "react";

const Select = forwardRef(function Select(
  { label, options = [], className = "", ...props },
  ref
) {
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block mb-1 text-sm text-gray-300">
          {label}
        </label>
      )}

      <select
        id={id}
        ref={ref}
        className={`w-full px-3 py-2 rounded-xl border border-gray-700
        bg-gray-800 text-gray-200 placeholder-gray-500
        focus:outline-none focus:ring-2 focus:ring-indigo-500
        ${className}`}
        {...props}
      >
        {options?.map((option) => (
          <option
            key={option.value || option}
            value={option.value || option}
            className="bg-gray-800 text-gray-200"
          >
            {option.label || option}
          </option>
        ))}
      </select>
    </div>
  );
});

export default Select;
