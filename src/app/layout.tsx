import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vitalis | Modern Medical Store",
  description: "Your trusted digital pharmacy for premium healthcare solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}
      >
        <CartProvider>
          {/* Glassmorphism Navbar */}
          <Navbar />
          
          <div className="min-h-screen pt-20">
            {children}
          </div>

          {/* Minimal Footer */}
          <footer className="py-10 text-center text-sm text-slate-400 border-t border-slate-200 mt-20">
            © 2026 Vitalis Medical. All rights reserved.
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}