import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - RideShare+",
  description: "RideShare+ privacy policy - how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-sm text-[var(--foreground-muted)] mb-8">Last updated: January 15, 2026</p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-4">1. Information We Collect</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            We collect information you provide directly, including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Account details (name, email, phone number)</li>
            <li>Profile information (photo, bio, verification details)</li>
            <li>Ride details (origin, destination, dates, pricing)</li>
            <li>Communication data (messages, reviews)</li>
            <li>Location data (for real-time tracking features)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">2. How We Use Your Information</h2>
          <p className="text-[var(--foreground-muted)] mb-4">We use your information to:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Provide and improve our services</li>
            <li>Match riders with drivers</li>
            <li>Process transactions and payments</li>
            <li>Send service notifications</li>
            <li>Verify your identity</li>
            <li>Handle disputes and support requests</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">3. Information Sharing</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            We share information with:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Other users (limited profile for ride coordination)</li>
            <li>Service providers (payment processing, cloud storage)</li>
            <li>Law enforcement (when required by law)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">4. Data Security</h2>
          <p className="text-[var(--foreground-muted)]">
            We use encryption, secure servers, and regular audits to protect your data. No method of transmission over the internet is 100% secure, but we strive to protect your information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">5. Your Rights</h2>
          <p className="text-[var(--foreground-muted)] mb-4">You can:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Access your data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt out of marketing communications</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">6. Contact Us</h2>
          <p className="text-[var(--foreground-muted)]">
            Questions? Contact us at <span className="text-[var(--primary)]">privacy@rideshare.com</span>
          </p>
        </section>
      </div>
    </div>
  );
}