"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  glow?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", loading, disabled, glow, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 ease-out disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";
    
    const variants = {
      primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] hover:-translate-y-0.5 shadow-lg shadow-[var(--primary)]/25 hover:shadow-[var(--primary)]/40",
      secondary: "bg-[var(--secondary)] text-white hover:bg-[var(--secondary-hover)] hover:-translate-y-0.5 shadow-lg shadow-[var(--secondary)]/25 hover:shadow-[var(--secondary)]/40",
      outline: "border-2 border-[var(--primary)] text-[var(--primary)] bg-transparent hover:bg-[var(--primary)] hover:text-white",
      ghost: "text-[var(--foreground)] hover:bg-[var(--border)]",
      gradient: "bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white hover:opacity-90 hover:-translate-y-0.5 shadow-lg",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm rounded-lg",
      md: "px-6 py-3 text-base rounded-xl",
      lg: "px-8 py-4 text-lg rounded-xl",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${glow ? "animate-pulse-glow" : ""} ${className}`}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";