"use client";

import { useState } from "react";
import { Star, Clock, SlidersHorizontal, X } from "lucide-react";

interface FilterPanelProps {
  onFilterChange?: (filters: FilterState) => void;
}

export interface FilterState {
  priceRange: [number, number];
  departureTime: string[];
  seats: number;
  rating: number;
}

export function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 100],
    departureTime: [],
    seats: 1,
    rating: 0,
  });

  const [expanded, setExpanded] = useState(true);

  const departureTimes = [
    { id: "morning", label: "Morning (6am-12pm)", time: "6:00" },
    { id: "afternoon", label: "Afternoon (12pm-6pm)", time: "12:00" },
    { id: "evening", label: "Evening (6pm-12am)", time: "18:00" },
    { id: "night", label: "Night (12am-6am)", time: "00:00" },
  ];

  const updateFilter = (key: keyof FilterState, value: unknown) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  if (!expanded) {
    return (
      <button
        onClick={() => setExpanded(true)}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] shadow-lg lg:hidden"
      >
        <SlidersHorizontal className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="w-full lg:w-72 shrink-0">
      <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-[var(--foreground)]">Filters</h3>
          <button
            onClick={() => setExpanded(false)}
            className="p-1 rounded-lg hover:bg-[var(--border)] lg:hidden"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[var(--foreground)] mb-3 block">
              Price Range
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={filters.priceRange[0]}
                onChange={(e) =>
                  updateFilter("priceRange", [
                    Number(e.target.value),
                    filters.priceRange[1],
                  ])
                }
                className="w-20 px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-sm"
                placeholder="Min"
              />
              <span className="text-[var(--foreground-muted)]">-</span>
              <input
                type="number"
                value={filters.priceRange[1]}
                onChange={(e) =>
                  updateFilter("priceRange", [
                    filters.priceRange[0],
                    Number(e.target.value),
                  ])
                }
                className="w-20 px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-sm"
                placeholder="Max"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--foreground)] mb-3 block">
              Departure Time
            </label>
            <div className="space-y-2">
              {departureTimes.map((time) => (
                <label
                  key={time.id}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.departureTime.includes(time.id)}
                    onChange={(e) => {
                      const times = e.target.checked
                        ? [...filters.departureTime, time.id]
                        : filters.departureTime.filter((t) => t !== time.id);
                      updateFilter("departureTime", times);
                    }}
                    className="w-4 h-4 rounded border-[var(--border)] text-[var(--primary)] focus:ring-[var(--primary)]"
                  />
                  <span className="text-sm text-[var(--foreground-muted)]">
                    {time.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--foreground)] mb-3 block">
              Seats Available
            </label>
            <select
              value={filters.seats}
              onChange={(e) => updateFilter("seats", Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"
            >
              <option value={1}>1+ seats</option>
              <option value={2}>2+ seats</option>
              <option value={3}>3+ seats</option>
              <option value={4}>4+ seats</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--foreground)] mb-3 block">
              Minimum Rating
            </label>
            <div className="flex gap-2">
              {[0, 4, 4.5, 4.8].map((rating) => (
                <button
                  key={rating}
                  onClick={() => updateFilter("rating", rating)}
                  className={`flex-1 py-2 rounded-lg border text-sm transition-colors ${
                    filters.rating === rating
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                      : "border-[var(--border)] text-[var(--foreground-muted)] hover:border-[var(--primary)]"
                  }`}
                >
                  {rating === 0 ? "Any" : `${rating}+`}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() =>
              setFilters({
                priceRange: [0, 100],
                departureTime: [],
                seats: 1,
                rating: 0,
              })
            }
            className="w-full py-2 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Clear all filters
          </button>
        </div>
      </div>
    </div>
  );
}