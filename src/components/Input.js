import React from "react";

export default function Input({ 
  value, 
  onChange, 
  placeholder, 
  type = "text", 
  size = "medium",
  disabled = false,
  error = false,
  label = "",
  className = "" 
}) {
  const baseClasses = "border rounded transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 w-full";
  
  const sizeClasses = {
    small: "px-2 py-1 text-sm",
    medium: "px-3 py-2 text-base",
    large: "px-4 py-3 text-lg"
  };
  
  const stateClasses = error 
    ? "border-red-500 focus:ring-red-500 focus:border-red-500" 
    : "border-gray-300 focus:ring-blue-500 focus:border-blue-500";
  
  const disabledClasses = disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white";
  
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`${baseClasses} ${sizeClasses[size]} ${stateClasses} ${disabledClasses} ${className}`}
      />
      {error && typeof error === 'string' && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
