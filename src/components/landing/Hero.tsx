"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, MapPin, Calendar, Users, Car, Wallet, Shield, Leaf, UsersRound, Star } from "lucide-react";
import { Button, Input } from "@/components/ui";

const heroSlides = [
  {
    icon: Car,
    title: "50,000+ Active Users",
    description: "Join the fastest-growing ridesharing community in California",
  },
  {
    icon: Wallet,
    title: "$2M+ Saved by Users",
    description: "Average rider saves $400/month on commuting costs",
  },
  {
    icon: Shield,
    title: "Safety Verified",
    description: "Every driver verified. Real-time tracking. 24/7 support.",
  },
  {
    icon: Leaf,
    title: "100,000+ Rides Shared",
    description: "Together we've reduced 500+ tons of CO2 emissions",
  },
  {
    icon: UsersRound,
    title: "4.9★ Average Rating",
    description: "Based on 10,000+ user reviews. Your safety is our priority.",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsAnimating(false);
      }, 300);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--background)]">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1920&q=80')] bg-cover bg-center opacity-5" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--background)]" />
      
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-[#4F46E5]/15 rounded-full blur-[120px]"
          style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
        />
        <div 
          className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-[#EC4899]/15 rounded-full blur-[120px]"
          style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)` }}
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#8B5CF6]/8 rounded-full blur-[150px]"
          style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)` }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full dark:bg-gradient-to-r dark:from-[var(--primary)]/20 dark:to-[#8B5CF6]/20 dark:border dark:border-[var(--primary)]/30 bg-white/90 border border-gray-200 backdrop-blur-md mb-8 animate-fade-in">
          <span className="w-3 h-3 rounded-full dark:bg-[var(--secondary)] bg-emerald-500 animate-pulse shadow-[0_0_10px_var(--secondary)]" />
          <span className="text-sm font-medium dark:text-[var(--foreground)] text-gray-900">
            Over 10,000 rides shared this month
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[var(--foreground)] mb-6 animate-fade-in stagger-1">
          Share Rides.
          <span className="text-transparent bg-clip-text dark:bg-gradient-to-r from-[var(--primary)] via-[#8B5CF6] to-[#EC4899] bg-gradient-to-r from-[var(--primary)] to-[#4F46E5]"> Save Money.</span>
          <br />
          <span className="text-transparent bg-clip-text dark:bg-gradient-to-r from-[#EC4899] to-[var(--secondary)] bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Travel Smart.</span>
        </h1>

        <p className="text-lg md:text-xl text-[var(--foreground-muted)] mb-12 max-w-2xl mx-auto animate-fade-in stagger-2">
          Connect with fellow travelers, split costs, and make new friends. 
          <span className="text-[var(--secondary)]"> The smart way</span> to travel across California and beyond.
        </p>

        <div className="bg-[var(--surface)] dark:bg-[#13131f]/90 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border dark:border-[#2a2a3a] border-gray-200 animate-fade-in stagger-3 dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <label className="block text-xs font-medium mb-1" style={{ color: 'var(--foreground-muted)' }}>
                From
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EC4899]" />
                <input
                  type="text"
                  placeholder="San Francisco"
                  className="w-full pl-10 pr-4 py-3 rounded-xl dark:bg-[#1a1a2e] bg-white border dark:border-[#2a2a3a] border-[var(--border)] dark:text-white text-gray-900 placeholder:text-gray-500 dark:placeholder:text-gray-500 focus:outline-none focus:border-[var(--primary)] dark:focus:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs font-medium mb-1" style={{ color: 'var(--foreground-muted)' }}>
                To
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--primary)]" />
                <input
                  type="text"
                  placeholder="Los Angeles"
                  className="w-full pl-10 pr-4 py-3 rounded-xl dark:bg-[#1a1a2e] bg-white border dark:border-[#2a2a3a] border-[var(--border)] dark:text-white text-gray-900 placeholder:text-gray-500 dark:placeholder:text-gray-500 focus:outline-none focus:border-[var(--primary)] dark:focus:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs font-medium mb-1" style={{ color: 'var(--foreground-muted)' }}>
                Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B5CF6]" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-3 rounded-xl dark:bg-[#1a1a2e] bg-white border dark:border-[#2a2a3a] border-[var(--border)] dark:text-white text-gray-900 focus:outline-none focus:border-[var(--primary)] dark:focus:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs font-medium mb-1" style={{ color: 'var(--foreground-muted)' }}>
                Seats
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--secondary)]" />
                <select className="w-full pl-10 pr-4 py-3 rounded-xl dark:bg-[#1a1a2e] bg-white border dark:border-[#2a2a3a] border-[var(--border)] dark:text-white text-gray-900 focus:outline-none focus:border-[var(--primary)] dark:focus:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all">
                  <option className="dark:text-white">1 seat</option>
                  <option className="dark:text-white">2 seats</option>
                  <option className="dark:text-white">3 seats</option>
                  <option className="dark:text-white">4 seats</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <Link href="/search" className="flex-1">
              <Button className="w-full bg-gradient-to-r from-[var(--primary)] to-[#8B5CF6] hover:from-[#8B5CF6] hover:to-[var(--primary)]">
                <Search className="w-5 h-5 mr-2" />
                Find a Ride
              </Button>
            </Link>
            <Link href="/offer" className="flex-1">
              <Button variant="secondary" className="w-full bg-gradient-to-r from-[var(--secondary)] to-[#10B981]">
                Offer a Ride
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-12 animate-fade-in stagger-4">
          <div className="card p-6 max-w-lg mx-auto dark:bg-gradient-to-br from-[var(--surface)] to-[var(--background)] bg-white border-[var(--border)] dark:border-[var(--primary)]/30 dark:shadow-[0_0_30px_rgba(99,102,241,0.15)] shadow-lg relative min-h-[100px] flex items-center justify-center">
            {heroSlides.map((slide, index) => {
              const Icon = slide.icon;
              const isActive = index === currentSlide;
              return (
                <div
                  key={index}
                  className={`absolute transition-all duration-500 ease-in-out ${
                    isActive
                      ? "opacity-100 translate-x-0"
                      : "opacity-0"
                  }`}
                  style={{
                    transform: isActive ? 'translateX(0)' : 'translateX(20px)',
                  }}
                >
                  <div className="flex items-center gap-4 justify-center">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-[var(--primary)]/30">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold" style={{ color: 'var(--foreground)' }}>{slide.title}</h3>
                      <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>{slide.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-8 bg-gradient-to-r from-[var(--primary)] to-[#8B5CF6]"
                    : "w-2 bg-[var(--border)] hover:bg-[var(--foreground-muted)]"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}