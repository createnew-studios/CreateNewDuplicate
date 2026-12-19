import type { Metadata } from "next";
import "./globals.css";

import SecurityBlocker from "@/components/securityBlocker";
import TopBar from "@/components/topbar";

export const metadata: Metadata = {
  title: "Create New",
  description: "Create New — map animation, documentary motion design and creative visual storytelling.",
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
      <body
        className={`bg-[#071E23]`}
      >
        <SecurityBlocker />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-[#FFD3AE] focus:px-5 focus:py-3 focus:text-[#071E23]">Skip to content</a>
        <TopBar />
        {children}
      </body>
    </html>
  );
}
