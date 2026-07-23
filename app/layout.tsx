import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VVV Intelligence — Independent Venice Analytics",
  description: "Investor-grade analytics for VVV supply, burns, staking, and the DIEM tokenized inference economy on Base.",
  openGraph: {
    title: "VVV Intelligence",
    description: "Is Venice growth reaching VVV? Independent analytics for VVV + DIEM on Base.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "VVV Intelligence investor analytics dashboard" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VVV Intelligence",
    description: "Is Venice growth reaching VVV?",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
