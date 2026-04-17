import { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us - RideShare+",
  description: "Get in touch with the RideShare+ team.",
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <p className="text-lg text-[var(--foreground-muted)] mb-12">
        We'd love to hear from you. Here's how you can reach us.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="card p-6 text-center">
          <Mail className="w-10 h-10 text-[var(--primary)] mx-auto mb-3" />
          <h3 className="font-semibold mb-1">Email</h3>
          <p className="text-sm text-[var(--foreground-muted)]">support@rideshare.com</p>
        </div>
        <div className="card p-6 text-center">
          <Phone className="w-10 h-10 text-[var(--primary)] mx-auto mb-3" />
          <h3 className="font-semibold mb-1">Phone</h3>
          <p className="text-sm text-[var(--foreground-muted)]">1-800-RIDE-SHARE</p>
        </div>
        <div className="card p-6 text-center">
          <MapPin className="w-10 h-10 text-[var(--primary)] mx-auto mb-3" />
          <h3 className="font-semibold mb-1">Office</h3>
          <p className="text-sm text-[var(--foreground-muted)]">San Francisco, CA</p>
        </div>
      </div>

      <div className="card p-8">
        <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
        <form className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className="input w-full" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className="input w-full" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <select className="input w-full">
              <option>General Inquiry</option>
              <option>Support Issue</option>
              <option>Partnership</option>
              <option>Press</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea className="input w-full h-32" placeholder="How can we help?"></textarea>
          </div>
          <button type="button" className="btn-primary">
            <MessageCircle className="w-4 h-4 mr-2 inline" />
            Send Message
          </button>
        </form>
      </div>

      <div className="mt-12 card p-6">
        <h3 className="font-semibold mb-2">Emergency?</h3>
        <p className="text-[var(--foreground-muted)]">
          For immediate emergencies, call 911. For urgent ride issues, use the in-app chat or call 1-800-RIDE-SHARE.
        </p>
      </div>
    </div>
  );
}