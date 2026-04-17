"use client";

import { X, Star, Phone, Mail, Car, Clock, MapPin, Shield, CheckCircle } from "lucide-react";
import { Avatar } from "./Avatar";

interface DriverProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  driver: {
    name: string;
    rating: number;
    ridesCount: number;
    verified: boolean;
    phone?: string;
    email?: string;
    vehicle?: {
      model: string;
      color: string;
      plate: string;
      year: number;
    };
    bio?: string;
  };
}

export function DriverProfileModal({ isOpen, onClose, driver }: DriverProfileModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-[var(--surface)] rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <Avatar name={driver.name} size="xl" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold">{driver.name}</h3>
                {driver.verified && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 text-amber-500 fill-current" />
                <span className="font-semibold">{driver.rating}</span>
                <span className="text-[var(--foreground-muted)]">({driver.ridesCount} rides)</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[var(--border)] rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {driver.bio && (
          <p className="text-[var(--foreground-muted)] mb-4">{driver.bio}</p>
        )}

        {driver.vehicle && (
          <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] mb-4">
            <div className="flex items-center gap-3 mb-3">
              <Car className="w-5 h-5 text-[var(--primary)]" />
              <span className="font-semibold">Vehicle</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-[var(--foreground-muted)]">Model</span>
                <p className="font-medium">{driver.vehicle.model}</p>
              </div>
              <div>
                <span className="text-[var(--foreground-muted)]">Color</span>
                <p className="font-medium">{driver.vehicle.color}</p>
              </div>
              <div>
                <span className="text-[var(--foreground-muted)]">Year</span>
                <p className="font-medium">{driver.vehicle.year}</p>
              </div>
              <div>
                <span className="text-[var(--foreground-muted)]">License</span>
                <p className="font-medium">{driver.vehicle.plate}</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {driver.phone && (
            <a
              href={`tel:${driver.phone}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-[var(--background)] hover:bg-[var(--border)] transition-colors"
            >
              <Phone className="w-5 h-5 text-[var(--primary)]" />
              <span>{driver.phone}</span>
            </a>
          )}
          {driver.email && (
            <a
              href={`mailto:${driver.email}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-[var(--background)] hover:bg-[var(--border)] transition-colors"
            >
              <Mail className="w-5 h-5 text-[var(--primary)]" />
              <span>{driver.email}</span>
            </a>
          )}
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-[var(--border)]">
            Close
          </button>
          <button className="flex-1 py-3 rounded-xl bg-[var(--primary)] text-white font-medium">
            Book Ride
          </button>
        </div>
      </div>
    </div>
  );
}