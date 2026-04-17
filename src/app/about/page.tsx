import { Metadata } from "next";
import { Car, Users, MapPin, Shield, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - RideShare+",
  description: "Learn about RideShare+'s mission to revolutionize daily commuting.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">About RideShare+</h1>
      <p className="text-lg text-[var(--foreground-muted)] mb-12">
        We're on a mission to make travel more affordable, sustainable, and social.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="card p-6">
          <Car className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
          <p className="text-[var(--foreground-muted)]">
            Connect travelers to share rides, split costs, and reduce carbon footprint.
          </p>
        </div>
        <div className="card p-6">
          <Users className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Community First</h3>
          <p className="text-[var(--foreground-muted)]">
            Building a trusted community of travelers across California and beyond.
          </p>
        </div>
        <div className="card p-6">
          <MapPin className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Local Focus</h3>
          <p className="text-[var(--foreground-muted)]">
            Starting small, thinking big. Local routes that connect communities.
          </p>
        </div>
        <div className="card p-6">
          <Shield className="w-12 h-12 text-[var(--primary)] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Safety Guaranteed</h3>
          <p className="text-[var(--foreground-muted)]">
            Verified profiles, real-time tracking, and 24/7 support for peace of mind.
          </p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Our Story</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          Founded in 2024, RideShare+ started as a small team with a big idea: make commute affordable for everyone.
        </p>
        <p className="text-[var(--foreground-muted)] mb-4">
          What began as a carpooling experiment in the Bay Area has grown into a thriving community of over 50,000 active users.
        </p>
        <p className="text-[var(--foreground-muted)]">
          Today, we've facilitated over 100,000 shared rides, saving users over $2 million and reducing emissions by thousands of tons.
        </p>
      </div>
    </div>
  );
}