import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Press - RideShare+",
  description: "Latest news and press releases from RideShare+.",
};

export default function PressPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Press</h1>
      <p className="text-lg text-[var(--foreground-muted)] mb-12">
        Latest news, media coverage, and press releases from RideShare+.
      </p>

      <div className="space-y-8">
        <article className="card p-6">
          <p className="text-sm text-[var(--primary)] mb-2">January 15, 2026</p>
          <h2 className="text-xl font-bold mb-2">RideShare+ Reaches 50,000 Active Users</h2>
          <p className="text-[var(--foreground-muted)]">
            Milestone marks rapid growth in the California ridesharing market.
          </p>
        </article>
        <article className="card p-6">
          <p className="text-sm text-[var(--primary)] mb-2">December 1, 2025</p>
          <h2 className="text-xl font-bold mb-2">RideShare+ Launches in Los Angeles</h2>
          <p className="text-[var(--foreground-muted)]">
            Expanded service brings affordable ridesharing to Southern California.
          </p>
        </article>
        <article className="card p-6">
          <p className="text-sm text-[var(--primary)] mb-2">October 20, 2025</p>
          <h2 className="text-xl font-bold mb-2">$2M Saved: Celebrating Our Community</h2>
          <p className="text-[var(--foreground-muted)]">
            Our users have collectively saved over $2 million on travel costs.
          </p>
        </article>
      </div>

      <div className="mt-12 card p-6">
        <h2 className="text-xl font-bold mb-4">Media Inquiries</h2>
        <p className="text-[var(--foreground-muted)]">
          For media inquiries, please contact: <span className="text-[var(--primary)]">press@rideshare.com</span>
        </p>
      </div>
    </div>
  );
}