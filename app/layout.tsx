import type { Metadata, Viewport } from "next";
import { Caveat, Shantell_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { SideNav } from "@/components/side-nav";
import { pageMetadata, siteUrl } from "@/lib/content";
import "./globals.css";

const sans = Shantell_Sans({
  subsets: ["latin"],
  axes: ["INFM", "BNCE"],
  variable: "--font-shantell",
});

const hand = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata("Matthew Ju", "/"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${hand.variable}`}>
      <head>
        <noscript>
          <style>{`.unwritten { visibility: visible !important; }`}</style>
        </noscript>
      </head>
      <body className="font-sans text-ink antialiased">
        {/* Slight edge roughness for handwritten text, like graphite on paper */}
        <svg aria-hidden className="absolute h-0 w-0">
          <filter id="pencil">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="2" />
            <feDisplacementMap in="SourceGraphic" scale="1.6" />
          </filter>
        </svg>
        <SideNav />
        <div className="pb-24 sm:pb-0 sm:pl-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <Header />
            <main className="py-10">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
