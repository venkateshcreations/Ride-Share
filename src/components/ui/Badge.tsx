"use client";

interface BadgeProps {
  status: "pending" | "confirmed" | "completed" | "available" | "cancelled";
  className?: string;
}

export function Badge({ status, className = "" }: BadgeProps) {
  const styles = {
    pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    confirmed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    completed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    available: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  const labels = {
    pending: "Pending",
    confirmed: "Confirmed",
    completed: "Completed",
    available: "Available",
    cancelled: "Cancelled",
  };

  if (status === "cancelled") {
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles.cancelled} ${className}`}>
        {labels.cancelled}
      </span>
    );
  }

  return (
    <span
      className={`
        inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
        ${styles[status]} ${className}
      `}
    >
      {labels[status]}
    </span>
  );
}