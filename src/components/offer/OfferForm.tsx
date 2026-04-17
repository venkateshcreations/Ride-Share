"use client";

import { useState } from "react";
import { MapPin, Calendar, Car, Bike, Users, DollarSign, ArrowLeft, ArrowRight, Check, MapPinned } from "lucide-react";
import { Button, Card } from "@/components/ui";

interface OfferFormProps {
  onSubmit?: (data: OfferFormData) => void;
}

export interface OfferFormData {
  from: string;
  to: string;
  date: string;
  time: string;
  vehicle: "car" | "bike";
  seats: number;
  price: number;
  notes: string;
}

export function OfferForm({ onSubmit }: OfferFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<OfferFormData>({
    from: "",
    to: "",
    date: "",
    time: "",
    vehicle: "car",
    seats: 1,
    price: 20,
    notes: "",
  });

  const updateData = (key: keyof OfferFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    onSubmit?.(formData);
    setLoading(false);
  };

  const steps = [
    { number: 1, title: "Route", icon: MapPin },
    { number: 2, title: "Vehicle", icon: Car },
    { number: 3, title: "Price", icon: DollarSign },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, i) => (
          <div key={s.number} className="flex items-center">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                step >= s.number
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground-muted)]"
              }`}
            >
              {step > s.number ? (
                <Check className="w-6 h-6" />
              ) : (
                <s.icon className="w-6 h-6" />
              )}
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-16 sm:w-24 h-0.5 mx-2 ${
                  step > s.number
                    ? "bg-[var(--primary)]"
                    : "bg-[var(--border)]"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <Card className="p-8">
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--foreground)]">
              Where are you going?
            </h2>
            
            <div>
              <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                From
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--primary)]" />
                <input
                  type="text"
                  value={formData.from}
                  onChange={(e) => updateData("from", e.target.value)}
                  placeholder="San Francisco"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)] text-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                To
              </label>
              <div className="relative">
                <MapPinned className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--primary)]" />
                <input
                  type="text"
                  value={formData.to}
                  onChange={(e) => updateData("to", e.target.value)}
                  placeholder="Los Angeles"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)] text-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--foreground-muted)]" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => updateData("date", e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => updateData("time", e.target.value)}
                  className="w-full px-4 py-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <Button
              onClick={() => setStep(2)}
              disabled={!formData.from || !formData.to || !formData.date || !formData.time}
              className="w-full"
            >
              Continue
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--foreground)]">
              What are you driving?
            </h2>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-3">
                Vehicle Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => updateData("vehicle", "car")}
                  className={`p-6 rounded-xl border-2 transition-colors ${
                    formData.vehicle === "car"
                      ? "border-[var(--primary)] bg-[var(--primary)]/10"
                      : "border-[var(--border)] hover:border-[var(--primary)]/50"
                  }`}
                >
                  <Car className="w-8 h-8 mx-auto mb-2 text-[var(--primary)]" />
                  <div className="font-semibold">Car</div>
                </button>
                <button
                  onClick={() => updateData("vehicle", "bike")}
                  className={`p-6 rounded-xl border-2 transition-colors ${
                    formData.vehicle === "bike"
                      ? "border-[var(--primary)] bg-[var(--primary)]/10"
                      : "border-[var(--border)] hover:border-[var(--primary)]/50"
                  }`}
                >
                  <Bike className="w-8 h-8 mx-auto mb-2 text-[var(--secondary)]" />
                  <div className="font-semibold">Bike</div>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-3">
                Available Seats
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => updateData("seats", Math.max(1, formData.seats - 1))}
                  className="w-12 h-12 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] transition-colors text-2xl"
                >
                  -
                </button>
                <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                  <Users className="w-5 h-5 text-[var(--foreground-muted)]" />
                  <span className="text-xl font-semibold">{formData.seats}</span>
                </div>
                <button
                  onClick={() => updateData("seats", Math.min(8, formData.seats + 1))}
                  className="w-12 h-12 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] transition-colors text-2xl"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                variant="ghost"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <Button onClick={() => setStep(3)} className="flex-1">
                Continue
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--foreground)]">
              Set your price
            </h2>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-3">
                Price per seat
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => updateData("price", Math.max(5, formData.price - 5))}
                  className="w-12 h-12 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] transition-colors text-xl"
                >
                  -
                </button>
                <div className="flex-1 py-4 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center">
                  <span className="text-4xl font-bold text-[var(--primary)]">
                    ${formData.price}
                  </span>
                </div>
                <button
                  onClick={() => updateData("price", Math.min(100, formData.price + 5))}
                  className="w-12 h-12 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] transition-colors text-xl"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => updateData("notes", e.target.value)}
                placeholder="Any details about the ride, pickup location, etc."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)] resize-none"
              />
            </div>

            <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <h4 className="font-semibold mb-2">Ride Summary</h4>
              <div className="text-sm text-[var(--foreground-muted)] space-y-1">
                <p>{formData.from} → {formData.to}</p>
                <p>{formData.date} at {formData.time}</p>
                <p>{formData.vehicle === "car" ? "Car" : "Bike"} · {formData.seats} seats · ${formData.price}/seat</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                variant="ghost"
                onClick={() => setStep(2)}
                className="flex-1"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <Button onClick={handleSubmit} loading={loading} className="flex-1">
                <Check className="w-5 h-5 mr-2" />
                Publish Ride
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}