"use client";

import { OfferForm } from "@/components/offer";

export default function OfferPage() {
  const handleSubmit = (data: unknown) => {
    console.log("Ride offered:", data);
    alert("Ride published successfully! (demo)");
  };

  return (
    <div className="min-h-screen bg-[var(--background)] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
            Offer a Ride
          </h1>
          <p className="text-[var(--foreground-muted)]">
            Share your journey and earn money by taking passengers along.
          </p>
        </div>

        <OfferForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}