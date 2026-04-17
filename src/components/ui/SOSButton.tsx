"use client";

import { useState } from "react";
import { AlertTriangle, Phone, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui";

export function SOSButton() {
  const [showModal, setShowModal] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const handleSOS = () => {
    setIsActive(true);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setIsActive(false);
  };

  return (
    <>
      <button
        onClick={handleSOS}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 z-40 animate-pulse"
        title="Emergency SOS"
      >
        <AlertTriangle className="w-7 h-7" />
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[var(--surface)] rounded-2xl p-6 max-w-md w-full relative">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--background)]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)]">Emergency Assistance</h3>
              <p className="text-[var(--foreground-muted)] mt-2">
                We can help you contact emergency services or share your location with trusted contacts.
              </p>
            </div>

            <div className="space-y-3">
              <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-colors">
                <Phone className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">Call Emergency Services</div>
                  <div className="text-sm opacity-90">911</div>
                </div>
              </button>

              <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors">
                <MapPin className="w-5 h-5 text-[var(--primary)]" />
                <div className="text-left">
                  <div className="font-semibold text-[var(--foreground)]">Share Location</div>
                  <div className="text-sm text-[var(--foreground-muted)]">Send live location to emergency contacts</div>
                </div>
              </button>

              <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors">
                <Phone className="w-5 h-5 text-[var(--secondary)]" />
                <div className="text-left">
                  <div className="font-semibold text-[var(--foreground)]">Call RideShare+ Support</div>
                  <div className="text-sm text-[var(--foreground-muted)]">24/7 emergency support line</div>
                </div>
              </button>
            </div>

            <div className="mt-6 text-center">
              <Button variant="ghost" onClick={handleClose}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}