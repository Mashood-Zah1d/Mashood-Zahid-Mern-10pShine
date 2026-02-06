import React from "react";

function Button({
  children,
  type = "button",
  bgColor = "bg-indigo-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`px-4 py-2 rounded-lg font-medium transition-all active:scale-95 ${className ? className : `${bgColor} ${textColor} hover:opacity-90`}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
