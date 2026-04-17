"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Car, MapPin } from "lucide-react";
import { useBookings } from "@/lib/BookingContext";

export function TripCalendar() {
  const { bookings } = useBookings();
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const getDaysInMonth = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const days: (number | null)[] = [];
    
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getBookingsForDay = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return bookings.filter((b) => b.ride.date === dateStr);
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const days = getDaysInMonth();
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const prevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="p-2 rounded-lg hover:bg-[var(--border)] transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-semibold">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        <button
          onClick={nextMonth}
          className="p-2 rounded-lg hover:bg-[var(--border)] transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-xs text-[var(--foreground-muted)] py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const dayBookings = day ? getBookingsForDay(day) : [];
          const isToday = day === new Date().getDate() && 
            currentMonth === new Date().getMonth() && 
            currentYear === new Date().getFullYear();
          
          return (
            <div
              key={index}
              className={`
                aspect-square p-1 rounded-lg flex flex-col items-center justify-start
                ${day ? "hover:bg-[var(--background)] cursor-pointer" : ""}
                ${isToday ? "bg-[var(--primary)]/10 ring-2 ring-[var(--primary)]" : ""}
                transition-colors
              `}
            >
              {day && (
                <>
                  <span className={`text-sm ${isToday ? "font-bold text-[var(--primary)]" : ""}`}>
                    {day}
                  </span>
                  {dayBookings.length > 0 && (
                    <div className="flex gap-0.5 mt-1">
                      {dayBookings.slice(0, 3).map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {bookings.length > 0 && (
        <div className="mt-6 pt-4 border-t border-[var(--border)]">
          <h4 className="font-medium mb-3">Upcoming Trips</h4>
          <div className="space-y-2">
            {bookings.slice(0, 3).map((booking) => (
              <div
                key={booking.id}
                className="flex items-center gap-3 p-2 rounded-lg bg-[var(--background)]"
              >
                <MapPin className="w-4 h-4 text-[var(--primary)]" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">
                    {booking.ride.from} → {booking.ride.to}
                  </p>
                  <p className="text-xs text-[var(--foreground-muted)]">
                    {booking.ride.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}