"use client";

import { useState, useEffect } from "react";
import { Avatar } from "@/components/ui";
import { testimonials } from "@/lib/data/rides";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 bg-[var(--surface)] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--primary)]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#EC4899]/10 rounded-full blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] via-[#8B5CF6] to-[#EC4899]">Users Say</span>
          </h2>
          <p className="text-[var(--foreground-muted)] max-w-xl mx-auto">
            Join thousands of happy travelers who use RideShare+ every day.
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="max-w-2xl mx-auto text-center">
                    <div className="flex justify-center gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400 drop-shadow-sm" />
                      ))}
                    </div>
                    <blockquote className="text-xl md:text-2xl text-[var(--foreground)] mb-8 leading-relaxed font-medium">
                      "{testimonial.content}"
                    </blockquote>
                    <div className="flex items-center justify-center gap-4">
                      {testimonial.avatar ? (
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover border-4 border-gradient-to-r from-[var(--primary)] to-[#8B5CF6] shadow-lg shadow-[var(--primary)]/30"
                        />
                      ) : (
                        <Avatar name={testimonial.name} size="lg" />
                      )}
                      <div className="text-left">
                        <div className="font-semibold text-[var(--foreground)] text-lg">
                          {testimonial.name}
                        </div>
                        <div className="text-[var(--foreground-muted)]">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 rounded-full bg-[var(--background)] border border-[var(--border)] flex items-center justify-center hover:bg-[var(--primary)] hover:text-white transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 rounded-full bg-[var(--background)] border border-[var(--border)] flex items-center justify-center hover:bg-[var(--primary)] hover:text-white transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "w-8 bg-[var(--primary)]"
                  : "bg-[var(--border)]"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <p className="text-center text-sm text-[var(--foreground-muted)] mt-8">
          Auto-sliding • {currentIndex + 1} of {testimonials.length}
        </p>
      </div>
    </section>
  );
}