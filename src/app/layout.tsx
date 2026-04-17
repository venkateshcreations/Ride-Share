import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/ThemeContext";
import { AuthProvider } from "@/lib/AuthContext";
import { BookingProvider } from "@/lib/BookingContext";
import { PlacesProvider } from "@/lib/PlacesContext";
import { Navbar, Footer } from "@/components/layout";
import { ChatWidget, SOSButton } from "@/components/ui";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "RideShare+ - Share Rides. Save Money. Travel Smart.",
  description: "Connect with fellow travelers, split costs, and make new friends. The smart way to travel across California and beyond.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} min-h-screen flex flex-col`}>
        <PlacesProvider>
          <AuthProvider>
            <BookingProvider>
              <ThemeProvider>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
                <ChatWidget />
                <SOSButton />
              </ThemeProvider>
            </BookingProvider>
          </AuthProvider>
        </PlacesProvider>
      </body>
    </html>
  );
}