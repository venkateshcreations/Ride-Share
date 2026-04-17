"use client";

import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glass?: boolean;
  interactive?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", hover = true, glass = false, interactive = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          rounded-2xl p-6 bg-[var(--surface)] border border-[var(--border)]
          shadow-[0_4px_20px_var(--shadow)]
          ${hover ? "transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_8px_30px_var(--shadow-elevated)]" : ""}
          ${glass ? "glass backdrop-blur-xl" : ""}
          ${interactive ? "cursor-pointer select-none active:scale-[0.98]" : ""}
          ${className}
        `}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";