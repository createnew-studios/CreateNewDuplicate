import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { McLaren } from "next/font/google";
import SecurityBlocker from "@/components/securityBlocker";
import TopBar from "@/components/topbar";
import ScrollReveal from "@/components/scrollReveal";

const mcLaren = McLaren({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Create New",
  description: "Creative Studio",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link rel="icon" href="/favicon.ico" type="image/png" />
      <body
        className={`bg-[#071E23]`}
      >
        <SecurityBlocker />
        <TopBar />
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
