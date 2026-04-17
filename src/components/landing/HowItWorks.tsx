"use client";

import { Search, Users, Leaf } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Search Rides",
      description: "Enter your route and find available rides near you.",
      color: "bg-[var(--primary)]",
    },
    {
      icon: Users,
      title: "Connect & Book",
      description: "View driver profiles, ratings, and book your seat.",
      color: "bg-[var(--secondary)]",
    },
    {
      icon: Leaf,
      title: "Travel Together",
      description: "Meet your travel companions and enjoy the journey.",
      color: "bg-[var(--accent)]",
    },
  ];

  return (
    <section className="py-24 bg-[var(--surface)] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[var(--primary)]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#EC4899]/10 rounded-full blur-3xl" />
      </div>
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] via-[#8B5CF6] to-[#EC4899]">Works</span>
          </h2>
          <p className="text-[var(--foreground-muted)] max-w-xl mx-auto">
            Getting started is easy. Find your ride in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-[var(--background)] to-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)]/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg ${
                  index === 0 ? 'bg-gradient-to-br from-[var(--primary)] to-[#8B5CF6]' :
                  index === 1 ? 'bg-gradient-to-br from-[var(--secondary)] to-[#059669]' :
                  'bg-gradient-to-br from-[var(--accent)] to-[#D97706]'
                }`}
              >
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--border)] to-[var(--foreground-muted)] mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-3 group-hover:text-[var(--primary)] transition-colors">
                {step.title}
              </h3>
              <p className="text-[var(--foreground-muted)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}