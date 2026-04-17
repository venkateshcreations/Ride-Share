"use client";

import { useState } from "react";
import { Star } from "lucide-react";

interface RideReviewProps {
  rideId: string;
  driverName: string;
  onSubmit: (rating: number, review: string) => void;
}

export function RideReview({ rideId, driverName, onSubmit }: RideReviewProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) return;
    onSubmit(rating, review);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-xl font-semibold mb-2">Thank you!</h3>
        <p className="text-[var(--foreground-muted)]">Your review has been submitted.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Rate your ride with {driverName}</h3>
      
      <div className="flex justify-center gap-2 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className="p-1"
          >
            <Star
              className={`w-8 h-8 transition-colors ${
                star <= (hoverRating || rating)
                  ? "fill-amber-500 text-amber-500"
                  : "text-[var(--border)]"
              }`}
            />
          </button>
        ))}
      </div>

      <textarea
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Write a review (optional)..."
        className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] mb-4 h-24 resize-none"
      />

      <button
        onClick={handleSubmit}
        disabled={rating === 0}
        className="w-full py-3 rounded-xl bg-[var(--primary)] text-white font-medium disabled:opacity-50"
      >
        Submit Review
      </button>
    </div>
  );
}