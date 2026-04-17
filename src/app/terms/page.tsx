import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - RideShare+",
  description: "RideShare+ terms of service - your agreement with us.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
      <p className="text-sm text-[var(--foreground-muted)] mb-8">Last updated: January 15, 2026</p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="text-[var(--foreground-muted)]">
            By accessing or using RideShare+, you agree to be bound by these Terms of Service. If you disagree, do not use our service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">2. Use of Service</h2>
          <p className="text-[var(--foreground-muted)] mb-4">You agree to:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Provide accurate information</li>
            <li>Maintain Account security</li>
            <li>Not violate any laws or regulations</li>
            <li>Not harm, abuse, or harass others</li>
            <li>Not engage in fraudulent activities</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">3. User Accounts</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            You must be at least 18 years old to use RideShare+. You're responsible for:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Maintaining account confidentiality</li>
            <li>All activities under your account</li>
            <li>Not sharing your credentials with others</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">4. Ride Listings</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            When offering rides, you must:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Provide accurate route and pricing information</li>
            <li>Actually complete the booked ride</li>
            <li>Maintain a valid driver's license</li>
            <li>Have properly registered and insured vehicle</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">5. Prohibited Activities</h2>
          <p className="text-[var(--foreground-muted)] mb-4">You may not:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Post false or misleading ride information</li>
            <li>Charge more than documented costs</li>
            <li>Harass or discriminate against users</li>
            <li>Use the service for illegal purposes</li>
            <li>Attempt to circumvent our platform</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">6. Disputed and Liability</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            RideShare+ is a platform connecting riders and drivers. We don't guarantee rides or handle payments directly.
          </p>
          <p className="text-[var(--foreground-muted)]">
            Users resolve disputes between themselves. We may intervene in serious cases.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">7. Termination</h2>
          <p className="text-[var(--foreground-muted)]">
            We may suspend or terminate accounts that violate these terms or for any reason at our discretion.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">8. Contact</h2>
          <p className="text-[var(--foreground-muted)]">
            Questions? Contact us at <span className="text-[var(--primary)]">support@rideshare.com</span>
          </p>
        </section>
      </div>
    </div>
  );
}