"use client";

import { useState, useMemo } from "react";
import { Calculator, Users, Car, Bike, DollarSign, Info } from "lucide-react";

interface FareCalculatorProps {
  onCalculate?: (estimate: { perPerson: number; total: number }) => void;
}

const rates = {
  car: { base: 15, perMile: 0.35, perPerson: -5 },
  bike: { base: 8, perMile: 0.15, perPerson: -2 },
};

const avgDistances: Record<string, number> = {
  "San Francisco-Los Angeles": 380,
  "San Francisco-San Jose": 45,
  "San Francisco-Oakland": 15,
  "San Francisco-Sacramento": 115,
  "Los Angeles-San Diego": 120,
  "Los Angeles-Las Vegas": 270,
  "San Jose-San Diego": 420,
  "Oakland-Berkeley": 10,
};

export function FareCalculator({ onCalculate }: FareCalculatorProps) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [seats, setSeats] = useState(2);
  const [vehicleType, setVehicleType] = useState<"car" | "bike">("car");

  const estimate = useMemo(() => {
    const distanceKey = `${from}-${to}` || `${to}-${from}`;
    const reverseKey = `${to}-${from}`;
    const distance = avgDistances[distanceKey] || avgDistances[reverseKey] || 50;
    const rate = rates[vehicleType];
    
    const baseFare = rate.base;
    const mileageFare = distance * rate.perMile;
    const total = baseFare + mileageFare + (seats - 1) * rate.perPerson;
    const perPerson = Math.ceil(total / seats);
    
    return {
      distance,
      baseFare,
      mileageFare,
      total: Math.ceil(total),
      perPerson: Math.ceil(perPerson),
    };
  }, [from, to, seats, vehicleType]);

  const handleCalculate = () => {
    onCalculate?.({ perPerson: estimate.perPerson, total: estimate.total });
  };

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="w-5 h-5 text-[var(--primary)]" />
        <h3 className="font-semibold">Estimate Fare</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm text-[var(--foreground-muted)] mb-1">From</label>
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="San Francisco"
            className="w-full px-4 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)]"
          />
        </div>
        <div>
          <label className="block text-sm text-[var(--foreground-muted)] mb-1">To</label>
          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="Los Angeles"
            className="w-full px-4 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)]"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm text-[var(--foreground-muted)] mb-1">Vehicle</label>
          <div className="flex rounded-xl bg-[var(--background)] border border-[var(--border)] p-1">
            <button
              onClick={() => setVehicleType("car")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg ${
                vehicleType === "car" ? "bg-[var(--primary)] text-white" : ""
              }`}
            >
              <Car className="w-4 h-4" /> Car
            </button>
            <button
              onClick={() => setVehicleType("bike")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg ${
                vehicleType === "bike" ? "bg-[var(--primary)] text-white" : ""
              }`}
            >
              <Bike className="w-4 h-4" /> Bike
            </button>
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-sm text-[var(--foreground-muted)] mb-1">Seats</label>
          <select
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            className="w-full px-4 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)]"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n} seat{n > 1 ? "s" : ""}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)]">
        <div className="flex justify-between mb-2">
          <span className="text-[var(--foreground-muted)]">Distance</span>
          <span>{estimate.distance} miles</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-[var(--foreground-muted)]">Base fare</span>
          <span>${estimate.baseFare}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-[var(--foreground-muted)]">Mileage</span>
          <span>${estimate.mileageFare}</span>
        </div>
        <div className="flex justify-between pt-2 mt-2 border-t border-[var(--border)]">
          <span className="font-semibold">Total estimate</span>
          <span className="font-bold text-lg text-[var(--primary)]">${estimate.total}</span>
        </div>
        <div className="flex justify-between text-sm text-green-500">
          <span>Per person</span>
          <span>${estimate.perPerson}</span>
        </div>
      </div>

      <button
        onClick={handleCalculate}
        className="w-full mt-4 py-3 rounded-xl bg-[var(--primary)] text-white font-medium"
      >
        Use This Estimate
      </button>
    </div>
  );
}