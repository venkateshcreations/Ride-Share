"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  joinedDate: string;
  ridesAsDriver: number;
  ridesAsPassenger: number;
  rating: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<string, { password: string; user: User }> = {
  "demo@rideshare.com": {
    password: "demo123",
    user: {
      id: "u_demo",
      name: "Demo User",
      email: "demo@rideshare.com",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      phone: "+1-555-0123",
      joinedDate: "2025-01-15",
      ridesAsDriver: 45,
      ridesAsPassenger: 23,
      rating: 4.8,
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("rideshare_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {}
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    
    const mockUser = mockUsers[email.toLowerCase()];
    if (mockUser && mockUser.password === password) {
      setUser(mockUser.user);
      localStorage.setItem("rideshare_user", JSON.stringify(mockUser.user));
      return true;
    }
    
    if (email.includes("@") && password.length >= 6) {
      const newUser: User = {
        id: `u_${Date.now()}`,
        name: email.split("@")[0].replace(/[^a-zA-Z]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        email: email.toLowerCase(),
        avatar: `https://images.unsplash.com/photo-1535713875002-d1d1cfbfabc2?w=150&h=150&fit=crop&crop=face`,
        joinedDate: new Date().toISOString().split("T")[0],
        ridesAsDriver: 0,
        ridesAsPassenger: 0,
        rating: 5.0,
      };
      setUser(newUser);
      localStorage.setItem("rideshare_user", JSON.stringify(newUser));
      return true;
    }
    
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 1000));
    
    if (!email.includes("@") || password.length < 6 || !name.trim()) {
      return false;
    }
    
    const newUser: User = {
      id: `u_${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase(),
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d1cfbfabc2?w=150&h=150&fit=crop&crop=face`,
      joinedDate: new Date().toISOString().split("T")[0],
      ridesAsDriver: 0,
      ridesAsPassenger: 0,
      rating: 5.0,
    };
    
    setUser(newUser);
    localStorage.setItem("rideshare_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("rideshare_user");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem("rideshare_user", JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}