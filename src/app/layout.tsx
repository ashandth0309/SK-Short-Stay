import CinematicScroll from "../components/providers/cinematic-scroll";
import "lenis/dist/lenis.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";
import { homeMetadata } from "../config/seo";

export const metadata: Metadata = homeMetadata;
export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="en"><body><a className="skip" href="#main-content">Skip to content</a>{children}<CinematicScroll /><Script src="/sk-interactions.js" strategy="afterInteractive" /></body></html>;
}
