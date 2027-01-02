import type { Metadata } from "next";
import InstallAppPrompt from "@/lib/InstallAppPrompt";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "🙏 Braj Yatra Ride — Vrindavan & Mathura Fixed Fare Cab & Auto",
      description: "Book fixed-fare E-Rickshaw, Auto, AC Sedan & SUV in Vrindavan, Mathura, Govardhan & Barsana. 0% Commission, Pay Direct to Driver.",
      
  
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
            <body className="min-h-full flex flex-col">{children}<InstallAppPrompt /></body>
            
      
    </html>
  );
}
