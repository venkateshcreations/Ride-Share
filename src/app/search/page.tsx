"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Car, Bike, MapPin, Calendar, Filter } from "lucide-react";
import { rides as allRides } from "@/lib/data/rides";
import { RideCard, FilterPanel, FilterState } from "@/components/search";
import { useAuth } from "@/lib/AuthContext";
import { useBookings } from "@/lib/BookingContext";
import { Button } from "@/components/ui";

export default function SearchPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { addBooking } = useBookings();
  
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 100],
    departureTime: [],
    seats: 1,
    rating: 0,
  });
  const [vehicleType, setVehicleType] = useState<"all" | "car" | "suv" | "van" | "bike">("all");
  const [showFilters, setShowFilters] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [savedRides, setSavedRides] = useState<string[]>([]);
  const [selectingRide, setSelectingRide] = useState<string | null>(null);
  const [bookSeats, setBookSeats] = useState(1);

  const filteredRides = allRides.filter((ride) => {
    if (vehicleType !== "all" && ride.vehicle !== vehicleType) return false;
    if (ride.price < filters.priceRange[0] || ride.price > filters.priceRange[1])
      return false;
    if (ride.seats < filters.seats) return false;
    if (filters.rating > 0 && ride.driver.rating < filters.rating) return false;
    if (from && !ride.from.toLowerCase().includes(from.toLowerCase()))
      return false;
    if (to && !ride.to.toLowerCase().includes(to.toLowerCase())) return false;
    return true;
  });

  const toggleSave = (id: string) => {
    setSavedRides((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleBook = (rideId: string) => {
    setSelectingRide(rideId);
    setBookSeats(1);
  };

  const confirmBooking = (ride: typeof allRides[0]) => {
    const isGuest = !user;
    const guestName = isGuest ? "Guest User" : user.name;
    const guestEmail = isGuest ? "guest@rideshare.com" : user.email;
    addBooking(ride, bookSeats, guestName, guestEmail);
    setSelectingRide(null);
    if (isGuest) {
      router.push("/dashboard?booked=1&guest=true");
    } else {
      router.push("/dashboard?booked=1");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--foreground)] mb-6">
            Find a Ride
          </h1>

          <div className="flex flex-wrap items-center gap-4 p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
            <div className="relative flex-1 min-w-[200px]">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--foreground-muted)]" />
              <input
                type="text"
                placeholder="From"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>
            <div className="relative flex-1 min-w-[200px]">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--primary)]" />
              <input
                type="text"
                placeholder="To"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>
            <div className="relative min-w-[160px]">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--foreground-muted)]" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>
            <div className="flex rounded-xl bg-[var(--background)] border border-[var(--border)] p-1">
              <button
                onClick={() => setVehicleType("all")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  vehicleType === "all"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setVehicleType("car")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  vehicleType === "car"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <Car className="w-4 h-4" />
                Car
              </button>
              <button
                onClick={() => setVehicleType("suv")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  vehicleType === "suv"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <Car className="w-4 h-4" />
                SUV
              </button>
              <button
                onClick={() => setVehicleType("bike")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  vehicleType === "bike"
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <Bike className="w-4 h-4" />
                Bike
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <button 
              className="lg:hidden flex items-center gap-2 mb-4 text-[var(--foreground)]"
              onClick={() => setShowFilters(false)}
            >
              <Filter className="w-5 h-5" />
              Hide Filters
            </button>
            <FilterPanel onFilterChange={setFilters} />
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <button
                className="lg:hidden flex items-center gap-2 text-[var(--foreground)]"
                onClick={() => setShowFilters(true)}
              >
                <Filter className="w-5 h-5" />
                Filters
              </button>
              <p className="text-[var(--foreground-muted)]">
                {filteredRides.length} rides found
              </p>
              <select className="px-4 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <option>Sort by: Recommended</option>
                <option>Sort by: Price - Low to High</option>
                <option>Sort by: Price - High to Low</option>
                <option>Sort by: Earliest</option>
                <option>Sort by: Rating</option>
              </select>
            </div>

            {filteredRides.length === 0 ? (
              <div className="text-center py-16">
                <Search className="w-16 h-16 text-[var(--border)] mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
                  No rides found
                </h3>
                <p className="text-[var(--foreground-muted)] mb-6">
                  Try adjusting your filters or search for a different route.
                </p>
                <Button onClick={() => {
                  setFrom("");
                  setTo("");
                  setFilters({ priceRange: [0, 100], departureTime: [], seats: 1, rating: 0 });
                }}>Clear Filters</Button>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredRides.map((ride) => (
                  <RideCard
                    key={ride.id}
                    ride={ride}
                    saved={savedRides.includes(ride.id)}
                    onSave={() => toggleSave(ride.id)}
                    onBook={() => handleBook(ride.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {selectingRide && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[var(--surface)] rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Confirm Booking</h3>
            {(() => {
              const ride = allRides.find(r => r.id === selectingRide);
              if (!ride) return null;
              return (
                <>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-[var(--foreground-muted)]">Route</span>
                      <span>{ride.from} → {ride.to}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--foreground-muted)]">Date</span>
                      <span>{ride.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--foreground-muted)]">Time</span>
                      <span>{ride.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--foreground-muted)]">Driver</span>
                      <span>{ride.driver.name}</span>
                    </div>
                    <hr className="border-[var(--border)]" />
                    <div>
                      <label className="block text-sm text-[var(--foreground-muted)] mb-2">
                        Number of seats
                      </label>
                      <select
                        value={bookSeats}
                        onChange={(e) => setBookSeats(Number(e.target.value))}
                        className="w-full px-4 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)]"
                      >
                        {[1, 2, 3, 4].slice(0, ride.seats).map(n => (
                          <option key={n} value={n}>{n} seat{n > 1 ? 's' : ''} - ${ride.price * n}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-[var(--primary)]">${ride.price * bookSeats}</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button
                      variant="ghost"
                      className="flex-1"
                      onClick={() => setSelectingRide(null)}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={() => confirmBooking(ride)}
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}