import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollRestoration from "@/components/layout/ScrollRestoration";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const heroDisplay = localFont({
  src: [
    {
      path: "./fonts/National2Condensed/TestNational2Condensed-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/National2Condensed/TestNational2Condensed-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-hero-display",
  display: "swap",
});

import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Dr. Abdussalam Omar Portfolio",
  description: "Elevating businesses with premium solutions and unparalleled expertise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-zinc-950 text-white">
      <body className={`${poppins.className} ${poppins.variable} ${heroDisplay.variable} antialiased min-h-screen flex flex-col`}>
        <ScrollRestoration />
        <SmoothScrollProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </SmoothScrollProvider>
        <CustomCursor />
      </body>
    </html>
  );
}
