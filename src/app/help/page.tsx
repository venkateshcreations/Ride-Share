import { Metadata } from "next";
import { HelpCircle, MessageCircle, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Help Center - RideShare+",
  description: "Get help with RideShare+. Find answers to common questions.",
};

const faqs = [
  { q: "How do I find a ride?", a: "Use the search form on the homepage or /search page. Enter your start location, destination, date, and number of seats. Browse available rides and book your spot." },
  { q: "How do I offer a ride?", a: "Go to /offer and fill in your ride details: origin, destination, date, time, available seats, and price per seat." },
  { q: "How does payment work?", a: "Payments are handled directly between drivers and passengers. You can arrange cash, Venmo, or other methods with your ride partner." },
  { q: "Is RideShare+ safe?", a: "Yes! We verify all users and provide real-time tracking. Read our Safety page for more details." },
  { q: "Can I cancel a ride?", a: "Yes, you can cancel up to 24 hours before departure. Please communicate with your ride partner as soon as possible." },
  { q: "What if my ride doesn't show up?", a: "Contact the driver through our chat feature or call. If needed, reach out to our 24/7 support." },
];

export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Help Center</h1>
      <p className="text-lg text-[var(--foreground-muted)] mb-12">
        Find answers to common questions. Can't find what you're looking for? Contact us.
      </p>

      <div className="grid md:grid-cols-3 gap-4 mb-12">
        <div className="card p-6 text-center">
          <MessageCircle className="w-10 h-10 text-[var(--primary)] mx-auto mb-3" />
          <h3 className="font-semibold">Live Chat</h3>
          <p className="text-sm text-[var(--foreground-muted)]">Available 24/7</p>
        </div>
        <div className="card p-6 text-center">
          <Mail className="w-10 h-10 text-[var(--primary)] mx-auto mb-3" />
          <h3 className="font-semibold">Email Us</h3>
          <p className="text-sm text-[var(--foreground-muted)]">support@rideshare.com</p>
        </div>
        <div className="card p-6 text-center">
          <Phone className="w-10 h-10 text-[var(--primary)] mx-auto mb-3" />
          <h3 className="font-semibold">Call Us</h3>
          <p className="text-sm text-[var(--foreground-muted)]">1-800-RIDE-SHARE</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className="card p-6">
            <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
            <p className="text-[var(--foreground-muted)]">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}