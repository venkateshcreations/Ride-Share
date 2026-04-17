"use client";

import { useState } from "react";
import { X, Copy, MessageCircle, Link2, Check, Share2 } from "lucide-react";

interface ShareRideModalProps {
  isOpen: boolean;
  onClose: () => void;
  ride: {
    from: string;
    to: string;
    date: string;
    time: string;
    price: number;
    seats: number;
    driver: string;
  };
}

export function ShareRideModal({ isOpen, onClose, ride }: ShareRideModalProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://rideshare.com/ride/${Date.now()}`;
  const message = `🚗 Ride available!\n\nFrom: ${ride.from}\nTo: ${ride.to}\nDate: ${ride.date} at ${ride.time}\nPrice: $${ride.price}/seat\nSeats: ${ride.seats} available\n\nBook now: ${shareUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const shareToSMS = () => {
    const smsUrl = `sms:?body=${encodeURIComponent(message)}`;
    window.location.href = smsUrl;
  };

  const shareToEmail = () => {
    const emailUrl = `mailto:?subject=Ride from ${ride.from} to ${ride.to}&body=${encodeURIComponent(message)}`;
    window.location.href = emailUrl;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-[var(--surface)] rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Share Ride</h3>
          <button onClick={onClose} className="p-2 hover:bg-[var(--border)] rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] mb-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-[var(--foreground-muted)]">From</span>
              <p className="font-medium">{ride.from}</p>
            </div>
            <div>
              <span className="text-[var(--foreground-muted)]">To</span>
              <p className="font-medium">{ride.to}</p>
            </div>
            <div>
              <span className="text-[var(--foreground-muted)]">Date</span>
              <p className="font-medium">{ride.date}</p>
            </div>
            <div>
              <span className="text-[var(--foreground-muted)]">Price</span>
              <p className="font-medium text-green-500">${ride.price}/seat</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleCopy}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-[var(--background)] hover:bg-[var(--border)] transition-colors"
          >
            {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
            <span>{copied ? "Copied!" : "Copy to Clipboard"}</span>
          </button>

          <button
            onClick={shareToWhatsApp}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-[#25D366] text-white hover:opacity-90 transition-colors"
          >
            <Share2 className="w-5 h-5" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            onClick={shareToSMS}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-[var(--primary)] text-white hover:opacity-90 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Share via Message</span>
          </button>

          <button
            onClick={shareToEmail}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-[var(--background)] hover:bg-[var(--border)] transition-colors"
          >
            <Link2 className="w-5 h-5" />
            <span>Share via Email</span>
          </button>
        </div>
      </div>
    </div>
  );
}