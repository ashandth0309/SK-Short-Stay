import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import {
  siteName,
  siteTitle,
  siteDescription,
  siteOrigin,
  defaultRobots,
} from "@/config/seo";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./signature-refinement.css";
import "./cinematic.css";

import SmoothScroll from "@/components/providers/smooth-scroll";


const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: siteName,

  title: {
    default: siteTitle,
    template: "%s | SK Short Stays",
  },

  description: siteDescription,

  ...(siteOrigin
    ? {
        metadataBase: new URL(siteOrigin),
      }
    : {}),

  robots: defaultRobots,

  authors: [
    {
      name: "SK Short Stays",
    },
  ],

  creator: "SK Short Stays",

  publisher: "SK Short Stays",

  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },

  category: "Travel and Accommodation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${cormorant.variable} antialiased`}
      >
        <SmoothScroll />

        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        {children}
      </body>
    </html>
  );
}
