import type { Metadata } from "next";
import type React from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "YUP-O Pubmat Studio — Youth United for Peace Organization",
  description:
    "Official publication material studio for Youth United for Peace Organization (YUP-O) — Tabuk City, Kalinga.",
  icons: {
    icon: "/images/logo/YUP-O_LOGO.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="bg-[#050914] text-white font-sans antialiased selection:bg-[#FACC15] selection:text-[#0A1633]">
        {children}
      </body>
    </html>
  );
}