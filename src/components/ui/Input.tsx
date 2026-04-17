"use client";

import { InputHTMLAttributes, forwardRef } from "react";
import { MapPin, Calendar, Users, ArrowRight } from "lucide-react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: "from" | "to" | "date" | "seats";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, icon, ...props }, ref) => {
    const icons = {
      from: <MapPin className="w-5 h-5 text-[var(--foreground-muted)]" />,
      to: <ArrowRight className="w-5 h-5 text-[var(--foreground-muted)]" />,
      date: <Calendar className="w-5 h-5 text-[var(--foreground-muted)]" />,
      seats: <Users className="w-5 h-5 text-[var(--foreground-muted)]" />,
    };

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              {icons[icon]}
            </div>
          )}
          <input
            ref={ref}
            className={`
              w-full bg-[var(--surface)] border border-[var(--border)] rounded-lg
              py-3 px-4 text-[var(--foreground)] transition-all duration-200
              focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20
              ${icon ? "pl-12" : ""}
              ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";