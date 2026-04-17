"use client";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  online?: boolean;
}

export function Avatar({ src, name, size = "md", className = "", online }: AvatarProps) {
  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-14 h-14 text-base",
    xl: "w-20 h-20 text-lg",
  };

  const ringSizes = {
    sm: "-bottom-0.5 -right-0.5 w-2.5 h-2.5",
    md: "-bottom-0 -right-0 w-3 h-3",
    lg: "-bottom-0.5 -right-0.5 w-3.5 h-3.5",
    xl: "-bottom-1 -right-1 w-5 h-5",
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const colors = [
    "bg-gradient-to-br from-indigo-500 to-purple-600",
    "bg-gradient-to-br from-green-500 to-emerald-600",
    "bg-gradient-to-br from-amber-500 to-orange-600",
    "bg-gradient-to-br from-pink-500 to-rose-600",
    "bg-gradient-to-br from-purple-500 to-violet-600",
    "bg-gradient-to-br from-cyan-500 to-blue-600",
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        className={`
          ${sizes[size]} rounded-full flex items-center justify-center
          font-semibold text-white overflow-hidden ring-4 ring-[var(--surface)]/50
          ${colors[colorIndex]}
        `}
      >
        {src ? (
          <img src={src} alt={name} className="w-full h-full object-cover" />
        ) : (
          initials
        )}
      </div>
      {online !== undefined && (
        <span className={`absolute ${ringSizes[size]} rounded-full bg-green-500 ring-2 ring-[var(--surface)]`} />
      )}
    </div>
  );
}