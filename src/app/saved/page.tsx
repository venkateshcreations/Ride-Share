"use client";

import { Heart, Search } from "lucide-react";
import { rides } from "@/lib/data/rides";
import { RideCard } from "@/components/search";
import { Button } from "@/components/ui";

export default function SavedPage() {
  const savedRides = rides.slice(0, 4);

  return (
    <div className="min-h-screen bg-[var(--background)] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[var(--foreground)] mb-2">
              Saved Rides
            </h1>
            <p className="text-[var(--foreground-muted)]">
              {savedRides.length} rides saved
            </p>
          </div>
        </div>

        {savedRides.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-[var(--border)] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
              No saved rides
            </h3>
            <p className="text-[var(--foreground-muted)] mb-6">
              Save rides you're interested in to see them here
            </p>
            <Button>
              <a href="/search">Find Rides</a>
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {savedRides.map((ride) => (
              <RideCard key={ride.id} ride={ride} saved />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}