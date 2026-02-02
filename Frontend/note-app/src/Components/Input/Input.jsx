import React, { forwardRef, useId } from "react";

const Input = forwardRef(function Input(
  {
    label = "",
    type = "text",
    className = "",
    ...props
  },
  ref
) {
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block mb-1 text-left text-sm font-medium text-gray-300"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        ref={ref}
        type={type}
        className={`
          w-full rounded-xl px-4 py-3 text-sm transition-all duration-200
          bg-gray-900 text-gray-100 placeholder-gray-500
          border border-gray-700
          focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500
          ${className}
        `}
        {...props}
      />
    </div>
  );
});

export default Input;
