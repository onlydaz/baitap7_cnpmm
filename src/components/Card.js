import React from "react";

export default function Card({ 
  children, 
  variant = "default",
  padding = "medium",
  shadow = "medium",
  className = "" 
}) {
  const baseClasses = "border rounded transition-shadow duration-200";
  
  const variantClasses = {
    default: "bg-white border-gray-200",
    primary: "bg-blue-50 border-blue-200",
    success: "bg-green-50 border-green-200",
    warning: "bg-yellow-50 border-yellow-200",
    danger: "bg-red-50 border-red-200",
    dark: "bg-gray-800 border-gray-700 text-white"
  };
  
  const paddingClasses = {
    none: "p-0",
    small: "p-3",
    medium: "p-4",
    large: "p-6",
    xlarge: "p-8"
  };
  
  const shadowClasses = {
    none: "",
    small: "shadow-sm",
    medium: "shadow-md",
    large: "shadow-lg",
    xlarge: "shadow-xl"
  };
  
  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${paddingClasses[padding]} ${shadowClasses[shadow]} ${className}`}>
      {children}
    </div>
  );
}
