"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Sun, Moon, Car, User, LogOut, Settings } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";
import { Button, NotificationCenter } from "@/components/ui";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const navLinks = [
    { href: "/search", label: "Find a Ride" },
    { href: "/offer", label: "Offer a Ride" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 glass border-b border-[var(--primary)]/20 backdrop-blur-xl bg-[var(--surface)]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-[var(--primary)]/30">
              <Car className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-[var(--foreground)]">
              RideShare<span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[#EC4899]">+</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[var(--primary)] to-[#8B5CF6] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-[var(--primary)]/10 transition-colors text-[var(--foreground-muted)] hover:text-[var(--primary)]"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <NotificationCenter />

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1 rounded-lg hover:bg-[var(--border)] transition-colors"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-[var(--primary)]/50"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary)] to-[#8B5CF6] flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[var(--surface)] rounded-xl shadow-xl border border-[var(--border)] overflow-hidden">
                    <div className="p-4 border-b border-[var(--border)]">
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-[var(--foreground-muted)]">{user.email}</p>
                    </div>
                    <div className="p-2">
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--background)]"
                        onClick={() => setProfileOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        My Dashboard
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--background)]"
                        onClick={() => setProfileOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--background)] w-full text-left text-red-500"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)]">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Link
                href="/dashboard"
                className="block py-2 text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                onClick={() => setMobileOpen(false)}
              >
                My Dashboard
              </Link>
            )}
            <div className="flex gap-4 pt-4 border-t border-[var(--border)]">
              {user ? (
                <button onClick={handleLogout} className="flex-1">
                  <Button variant="ghost" className="w-full">Sign Out</Button>
                </button>
              ) : (
                <>
                  <Link href="/login" className="flex-1">
                    <Button variant="ghost" className="w-full">Sign In</Button>
                  </Link>
                  <Link href="/login" className="flex-1">
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}