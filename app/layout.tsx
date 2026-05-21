import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "LUXE — Premium Hair Care",
  description: "Elevate your hair care routine with LUXE premium products.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen flex flex-col bg-cream text-navy font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-navy text-cream text-center py-8 text-sm tracking-wide">
          <p className="text-bronze font-semibold tracking-widest text-base mb-1">■ LUXE ■</p>
          <p className="opacity-70">© 2026 LUXE. Premium Hair Care. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
