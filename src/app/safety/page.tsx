import { Metadata } from "next";
import { Shield, UserCheck, MapPin, Clock, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Safety - RideShare+",
  description: "Your safety is our priority. Learn about RideShare+'s safety measures.",
};

export default function SafetyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Safety First</h1>
      <p className="text-lg text-[var(--foreground-muted)] mb-12">
        Your safety is our top priority. We've built multiple layers of protection into every ride.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="card p-6">
          <UserCheck className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Verified Profiles</h3>
          <p className="text-[var(--foreground-muted)]">
            All users must verify their identity with phone number and email. We validate social accounts for added trust.
          </p>
        </div>
        <div className="card p-6">
          <MapPin className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Real-Time Tracking</h3>
          <p className="text-[var(--foreground-muted)]">
            Share your ride details with anyone. GPS tracking lets your loved ones know where you are.
          </p>
        </div>
        <div className="card p-6">
          <Clock className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
          <p className="text-[var(--foreground-muted)]">
            Our support team is available around the clock to help with any issues.
          </p>
        </div>
        <div className="card p-6">
          <Star className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Ratings & Reviews</h3>
          <p className="text-[var(--foreground-muted)]">
            Rate your experience. Build reputation. Help others make informed decisions.
          </p>
        </div>
      </div>

      <div className="card p-8">
        <h2 className="text-2xl font-bold mb-4">Safety Tips</h2>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-sm flex items-center justify-center flex-shrink-0">1</span>
            <span>Check the driver's rating and reviews before booking</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-sm flex items-center justify-center flex-shrink-0">2</span>
            <span>Share your trip details with a friend or family member</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-sm flex items-center justify-center flex-shrink-0">3</span>
            <span>Trust your instincts. If something feels off, cancel the ride</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-sm flex items-center justify-center flex-shrink-0">4</span>
            <span>Meet in a public, well-lit location</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-sm flex items-center justify-center flex-shrink-0">5</span>
            <span>Report any issues to us immediately</span>
          </li>
        </ul>
      </div>
    </div>
  );
}