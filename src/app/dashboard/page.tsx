"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { User, Star, Calendar, Car, Bike, ArrowRight, Heart, CheckCircle, MessageSquare, Gift, Copy, Users } from "lucide-react";
import { Avatar, Badge, Card, Button } from "@/components/ui";
import { useAuth } from "@/lib/AuthContext";
import { useBookings, Booking } from "@/lib/BookingContext";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isLoading: authLoading } = useAuth();
  const { getUserBookings, cancelBooking, bookings } = useBookings();
  const [activeTab, setActiveTab] = useState<"upcoming" | "past" | "saved">("upcoming");
  const [showBookedSuccess, setShowBookedSuccess] = useState(false);
  const [ratingBooking, setRatingBooking] = useState<string | null>(null);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});

  useEffect(() => {
    if (searchParams.get("booked") === "1") {
      setShowBookedSuccess(true);
      setTimeout(() => setShowBookedSuccess(false), 3000);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const userBookings = getUserBookings(user.email);
  const upcomingBookings = userBookings.filter(b => b.status === "confirmed");
  const pastBookings = bookings.filter(b => b.passengerEmail === user.email && b.status === "completed");
  
  const totalRides = pastBookings.length + upcomingBookings.length;
  const totalSpent = pastBookings.reduce((sum, b) => sum + b.totalPrice, 0);
  const estimatedSavings = totalSpent * 0.6;
  const carbonSaved = totalRides * 15;

  const getRideList = () => {
    switch (activeTab) {
      case "upcoming": return upcomingBookings;
      case "past": return pastBookings;
      case "saved": return [];
      default: return [];
    }
  };

  const handleCancel = (bookingId: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      cancelBooking(bookingId);
    }
  };

  const handleRate = (bookingId: string, rating: number) => {
    setUserRatings(prev => ({ ...prev, [bookingId]: rating }));
    setRatingBooking(null);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] py-8">
      {showBookedSuccess && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-xl bg-green-500 text-white flex items-center gap-3 shadow-lg">
          <CheckCircle className="w-6 h-6" />
          Booking confirmed!
        </div>
      )}

      {ratingBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[var(--surface)] rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold mb-4 text-[var(--foreground)]">Rate your ride</h3>
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRate(ratingBooking, star)}
                  className="p-2 hover:scale-110 transition-transform"
                >
                  <Star className={`w-10 h-10 ${userRatings[ratingBooking] >= star ? 'fill-amber-500 text-amber-500' : 'text-gray-400'}`} />
                </button>
              ))}
            </div>
            <Button variant="ghost" className="w-full" onClick={() => setRatingBooking(null)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--foreground)] mb-2">
            Welcome back, {user.name.split(" ")[0]}!
          </h1>
          <p className="text-[var(--foreground-muted)]">Here's your travel overview</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="text-sm text-[var(--foreground-muted)] mb-1">Total Rides</div>
            <div className="text-2xl font-bold text-[var(--primary)]">{totalRides}</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-[var(--foreground-muted)] mb-1">Saved</div>
            <div className="text-2xl font-bold text-[var(--secondary)]">${estimatedSavings.toFixed(0)}</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-[var(--foreground-muted)] mb-1">CO₂ Reduced</div>
            <div className="text-2xl font-bold text-emerald-500">{carbonSaved} kg</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-[var(--foreground-muted)] mb-1">Rating</div>
            <div className="text-2xl font-bold text-[var(--accent)] flex items-center">
              {user.rating}<Star className="w-5 h-5 ml-1 text-amber-500" />
            </div>
          </Card>
        </div>
        
        <Card className="p-6 mb-8 bg-gradient-to-r from-[var(--primary)]/20 to-purple-500/20 border-[var(--primary)]/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]/20 flex items-center justify-center">
                <Gift className="w-6 h-6 text-[var(--primary)]" />
              </div>
              <div>
                <h3 className="font-bold text-[var(--foreground)]">Invite Friends & Earn</h3>
                <p className="text-sm text-[var(--foreground-muted)]">Get $10 for each friend who rides!</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <Copy className="w-4 h-4 mr-1" /> Copy Link
              </Button>
              <Button size="sm">
                <Users className="w-4 h-4 mr-1" /> Invite
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="text-center mb-6">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
                ) : (
                  <Avatar name={user.name} size="lg" className="mx-auto mb-4" />
                )}
                <h2 className="text-xl font-bold text-[var(--foreground)]">{user.name}</h2>
                <p className="text-sm text-[var(--foreground-muted)]">{user.email}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-6">
                <div className="text-center p-3 rounded-xl bg-[var(--background)]">
                  <div className="text-xl font-bold text-[var(--primary)]">{user.ridesAsDriver}</div>
                  <div className="text-xs text-[var(--foreground-muted)]">Offered</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-[var(--background)]">
                  <div className="text-xl font-bold text-[var(--secondary)]">{user.ridesAsPassenger}</div>
                  <div className="text-xs text-[var(--foreground-muted)]">Taken</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-[var(--background)]">
                  <div className="text-xl font-bold text-[var(--accent)] flex items-center justify-center">
                    {user.rating}<Star className="w-3 h-3 ml-1" />
                  </div>
                  <div className="text-xs text-[var(--foreground-muted)]">Rating</div>
                </div>
              </div>

              <div className="space-y-2">
                <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <User className="w-5 h-5" /><span className="font-medium">My Account</span>
                </Link>
                <Link href="/saved" className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--background)] text-[var(--foreground-muted)]">
                  <Heart className="w-5 h-5" /><span className="font-medium">Saved Rides</span>
                </Link>
                <Link href="/chat" className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--background)] text-[var(--foreground-muted)]">
                  <Calendar className="w-5 h-5" /><span className="font-medium">Messages</span>
                </Link>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <div className="flex gap-2 mb-6">
              {(["upcoming", "past", "saved"] as const).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 rounded-xl font-medium ${activeTab === tab ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground-muted)]"}`}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {activeTab === "saved" ? (
                <Card className="p-12 text-center">
                  <Heart className="w-16 h-16 text-[var(--border)] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Saved Rides</h3>
                  <p className="text-[var(--foreground-muted)] mb-6">Save rides to see them here</p>
                  <Link href="/search"><Button>Find Rides</Button></Link>
                </Card>
              ) : getRideList().length === 0 ? (
                <Card className="p-12 text-center">
                  <Car className="w-16 h-16 text-[var(--border)] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No {activeTab} rides</h3>
                  <p className="text-[var(--foreground-muted)] mb-6">{activeTab === "upcoming" ? "Your upcoming trips will appear here" : "Your ride history will appear here"}</p>
                  <Link href="/search"><Button>Find Rides</Button></Link>
                </Card>
              ) : (
                getRideList().map((booking: Booking) => (
                  <Card key={booking.id} className="p-5" hover={false}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Avatar name={booking.ride.driver.name} size="md" />
                        <div>
                          <div className="font-semibold">{booking.ride.driver.name}</div>
                          <div className="flex items-center gap-2 text-sm text-[var(--foreground-muted)]">
                            <Star className="w-3 h-3 text-amber-500" />{booking.ride.driver.rating}
                          </div>
                        </div>
                      </div>
                      <Badge status={booking.status} />
                    </div>

                    <div className="flex items-center gap-4 my-4">
                      <div className="flex-1">
                        <div className="font-semibold">{booking.ride.from}</div>
                        <div className="text-sm text-[var(--foreground-muted)]">{booking.ride.time}</div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="text-xs text-[var(--foreground-muted)]">{booking.ride.duration}</div>
                        <div className="w-20 h-0.5 bg-[var(--border)] relative"><ArrowRight className="absolute -right-1 -top-1.5 w-3 h-3" /></div>
                        {booking.ride.vehicle === "car" ? <Car className="w-4 h-4 text-[var(--primary)]" /> : <Bike className="w-4 h-4 text-[var(--secondary)]" />}
                      </div>
                      <div className="flex-1 text-right">
                        <div className="font-semibold">{booking.ride.to}</div>
                        <div className="text-sm text-[var(--foreground-muted)]">{booking.ride.date}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
                      <div>
                        <div className="text-lg font-bold text-[var(--primary)]">${booking.totalPrice}</div>
                        <div className="text-sm text-[var(--foreground-muted)]">{booking.seats} seat{booking.seats > 1 ? 's' : ''}</div>
                        {activeTab === "past" && userRatings[booking.id] && (
                          <div className="flex items-center gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className={`w-3 h-3 ${star <= userRatings[booking.id] ? 'fill-amber-500 text-amber-500' : 'text-gray-400'}`} />
                            ))}
                          </div>
                        )}
                      </div>
                      {activeTab === "upcoming" ? (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">View</Button>
                          <Button size="sm" variant="ghost" onClick={() => handleCancel(booking.id)}>Cancel</Button>
                        </div>
                      ) : activeTab === "past" && !userRatings[booking.id] ? (
                        <Button size="sm" variant="outline" onClick={() => setRatingBooking(booking.id)}>
                          <MessageSquare className="w-4 h-4 mr-1" /> Rate
                        </Button>
                      ) : null}
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--background)] flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full" /></div>}>
      <DashboardContent />
    </Suspense>
  );
}