import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy - RideShare+",
  description: "RideShare+ cookie policy - how we use cookies and similar technologies.",
};

export default function CookiesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Cookie Policy</h1>
      <p className="text-sm text-[var(--foreground-muted)] mb-8">Last updated: January 15, 2026</p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-4">1. What Are Cookies</h2>
          <p className="text-[var(--foreground-muted)]">
            Cookies are small text files stored on your device when you visit websites. They help remember your preferences and improve your experience.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">2. How We Use Cookies</h2>
          <p className="text-[var(--foreground-muted)] mb-4">We use cookies to:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--foreground-muted)]">
            <li>Keep you logged in</li>
            <li>Remember your preferences</li>
            <li>Understand how you use our service</li>
            <li>Improve our website</li>
            <li>Personalize content and ads</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">3. Types of Cookies</h2>
          <p className="text-[var(--foreground-muted)] mb-4"><strong>Essential cookies:</strong> Required for basic functionality.</p>
          <p className="text-[var(--foreground-muted)] mb-4"><strong>Analytics cookies:</strong> Help us understand how visitors use our site.</p>
          <p className="text-[var(--foreground-muted)] mb-4"><strong>Marketing cookies:</strong> Used to deliver relevant ads.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">4. Managing Cookies</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            You can control or delete cookies in your browser settings. Note that disabling essential cookies may affect functionality.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">5. Updates</h2>
          <p className="text-[var(--foreground-muted)]">
            We may update this policy. Continued use constitutes acceptance of changes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">6. Contact</h2>
          <p className="text-[var(--foreground-muted)]">
            Questions? Contact us at <span className="text-[var(--primary)]">privacy@rideshare.com</span>
          </p>
        </section>
      </div>
    </div>
  );
}