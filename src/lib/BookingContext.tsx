"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Ride } from "./data/rides";

export interface Booking {
  id: string;
  ride: Ride;
  seats: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
  passengerName: string;
  passengerEmail: string;
}

interface BookingContextType {
  bookings: Booking[];
  addBooking: (ride: Ride, seats: number, name: string, email: string) => void;
  cancelBooking: (id: string) => void;
  getUserBookings: (email: string) => Booking[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("rideshare_bookings");
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem("rideshare_bookings", JSON.stringify(newBookings));
  };

  const addBooking = (ride: Ride, seats: number, name: string, email: string) => {
    const booking: Booking = {
      id: `b_${Date.now()}`,
      ride,
      seats,
      totalPrice: ride.price * seats,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      passengerName: name,
      passengerEmail: email,
    };
    saveBookings([...bookings, booking]);
  };

  const cancelBooking = (id: string) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: "cancelled" as const } : b
    );
    saveBookings(updated);
  };

  const getUserBookings = (email: string) => {
    return bookings.filter(
      (b) => b.passengerEmail === email && b.status !== "cancelled"
    );
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking, getUserBookings }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBookings must be used within BookingProvider");
  return context;
}