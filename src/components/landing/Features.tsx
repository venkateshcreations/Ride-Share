"use client";

import { DollarSign, Leaf, ShieldCheck, Zap, Users, Clock, Star, MapPin } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: DollarSign,
      title: "Save Money",
      description: "Split gas costs and save up to 60% compared to driving alone.",
      color: "text-green-500",
      bg: "bg-green-500/10",
      gradient: "from-green-500/10 to-green-500/5",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Reduce your carbon footprint by sharing rides.",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      gradient: "from-emerald-500/10 to-emerald-500/5",
    },
    {
      icon: ShieldCheck,
      title: "Verified Users",
      description: "All drivers are verified with ID checks and ratings.",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      gradient: "from-blue-500/10 to-blue-500/5",
    },
    {
      icon: Zap,
      title: "Real-Time Match",
      description: "Instant notifications when rides match your route.",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      gradient: "from-amber-500/10 to-amber-500/5",
    },
    {
      icon: Users,
      title: "Meet People",
      description: "Connect with fellow travelers and make new friends.",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      gradient: "from-purple-500/10 to-purple-500/5",
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Find rides that match your schedule instantly.",
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
      gradient: "from-cyan-500/10 to-cyan-500/5",
    },
    {
      icon: Star,
      title: "Rated Rides",
      description: "Every trip is rated for transparency and trust.",
      color: "text-pink-500",
      bg: "bg-pink-500/10",
      gradient: "from-pink-500/10 to-pink-500/5",
    },
    {
      icon: MapPin,
      title: "Door-to-Door",
      description: "Convenient pickups and drop-offs along your route.",
      color: "text-red-500",
      bg: "bg-red-500/10",
      gradient: "from-red-500/10 to-red-500/5",
    },
  ];

  return (
    <section className="py-24 bg-[var(--background)] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--primary)]/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#EC4899]/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#8B5CF6]/15 rounded-full blur-[80px]" />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] via-[#8B5CF6] to-[#EC4899]">RideShare+</span>
          </h2>
          <p className="text-[var(--foreground-muted)] max-w-xl mx-auto">
            The smart way to travel. Save money, make friends, and help the planet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-gradient-to-br from-[var(--surface)] to-[var(--background)] border border-[var(--border)] hover:-translate-y-2 transition-all duration-300 animate-fade-in hover:border-[var(--primary)]/50 hover:shadow-[0_10px_40px_rgba(99,102,241,0.2)]"
              style={{ 
                animationDelay: `${index * 0.05}s`
              }}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg ${
                index % 4 === 0 ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
                index % 4 === 1 ? 'bg-gradient-to-br from-blue-500 to-indigo-600' :
                index % 4 === 2 ? 'bg-gradient-to-br from-purple-500 to-violet-600' :
                'bg-gradient-to-br from-orange-500 to-amber-600'
              }`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--primary)] transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--foreground-muted)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}