"use client";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({ className = "", variant = "rectangular", width, height }: SkeletonProps) {
  const baseStyles = "animate-pulse";
  
  const variants = {
    text: "rounded h-4",
    circular: "rounded-full",
    rectangular: "rounded-xl",
  };

  return (
    <div
      className={`${baseStyles} ${variants[variant]} bg-[var(--border)] ${className}`}
      style={{ width, height }}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
      <div className="flex items-center gap-4 mb-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="flex-1">
          <Skeleton className="mb-2" width="60%" height={16} />
          <Skeleton width="40%" height={12} />
        </div>
      </div>
      <Skeleton className="mb-4" height={60} />
      <div className="flex justify-between">
        <Skeleton width={80} height={32} />
        <Skeleton width={80} height={32} />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="min-h-[90vh] flex items-center justify-center">
      <div className="text-center max-w-4xl px-4">
        <Skeleton variant="rectangular" className="mx-auto mb-8" width={300} height={40} />
        <Skeleton variant="rectangular" className="mx-auto mb-4" width={600} height={60} />
        <Skeleton variant="rectangular" className="mx-auto" width={400} height={24} />
      </div>
    </div>
  );
}