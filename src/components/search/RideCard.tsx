"use client";

import Link from "next/link";
import { ArrowRight, Clock, Car, Bike, Heart, Star, Users } from "lucide-react";
import { Avatar, Badge, Button } from "@/components/ui";
import type { Ride } from "@/lib/data/rides";

interface RideCardProps {
  ride: Ride;
  saved?: boolean;
  onSave?: () => void;
  onBook?: () => void;
}

export function RideCard({ ride, saved, onSave, onBook }: RideCardProps) {
  const getVehicleIcon = () => {
    if (ride.vehicle === "bike") return <Bike className="w-4 h-4 text-[var(--secondary)]" />;
    if (ride.vehicle === "suv") return <Car className="w-4 h-4 text-purple-500" />;
    return <Car className="w-4 h-4 text-[var(--primary)]" />;
  };

  return (
    <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:-translate-y-1 transition-all duration-200 hover:shadow-[0_8px_30px_var(--shadow-elevated)]">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar name={ride.driver.name} size="md" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[var(--foreground)]">
                {ride.driver.name}
              </span>
              {ride.driver.verified && (
                <span className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded-full">
                  Verified
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-sm text-[var(--foreground-muted)]">
              <Star className="w-3 h-3 text-amber-500 fill-current" />
              <span>{ride.driver.rating}</span>
              <span>·</span>
              <span>{ride.driver.ridesCount} rides</span>
            </div>
          </div>
        </div>
        <button
          onClick={onSave}
          className="p-2 rounded-lg hover:bg-[var(--border)] transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${
              saved
                ? "fill-red-500 text-red-500"
                : "text-[var(--foreground-muted)]"
            }`}
          />
        </button>
      </div>

      <div className="flex items-center gap-4 mb-3">
        <div className="flex-1">
          <div className="text-lg font-semibold text-[var(--foreground)]">
            {ride.from}
          </div>
          <div className="text-sm text-[var(--foreground-muted)]">
            {ride.time}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-xs text-[var(--foreground-muted)]">
            {ride.duration}
          </div>
          <div className="w-16 h-0.5 bg-[var(--border)] relative my-1">
            <div className="absolute right-0 -top-1">
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
          {getVehicleIcon()}
        </div>
        <div className="flex-1 text-right">
          <div className="text-lg font-semibold text-[var(--foreground)]">
            {ride.to}
          </div>
          <div className="text-sm text-[var(--foreground-muted)]">
            {ride.date}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-2 text-sm text-[var(--foreground-muted)]">
          <Car className="w-4 h-4" />
          <span>{ride.vehicleModel}</span>
        </div>
        {ride.amenities && ride.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {ride.amenities.map((amenity) => (
              <span key={amenity} className="text-xs bg-[var(--background)] text-[var(--foreground-muted)] px-2 py-1 rounded-full">
                {amenity}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-[var(--foreground-muted)]">
            <Users className="w-4 h-4" />
            <span className="text-sm">{ride.seats} seat{ride.seats > 1 ? "s" : ""}</span>
          </div>
          <Badge status={ride.status} />
        </div>
        <div className="flex items-center gap-3">
          <div>
            <div className="text-2xl font-bold text-[var(--primary)]">
              ${ride.price}
            </div>
            <div className="text-xs text-[var(--foreground-muted)]">
              per seat
            </div>
          </div>
          {onBook ? (
            <Button size="sm" onClick={onBook}>Book</Button>
          ) : (
            <Link href={`/search/book/${ride.id}`}>
              <Button size="sm">Book</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}