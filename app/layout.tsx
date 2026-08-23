import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import VisitTracker from "@/app/components/VisitTracker";
import CookieConsent from "@/app/components/CookieConsent";
import { SITE_URL } from "@/lib/constants";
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
  metadataBase: new URL(SITE_URL),
  title: "AK Agency — Digital Experiences That Convert",
  description:
    "We design and build premium web experiences for ambitious brands. Web design, development, and brand identity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-[#0a0a0a] text-slate-50 min-h-screen">
        <VisitTracker />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
