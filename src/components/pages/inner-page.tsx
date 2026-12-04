import type { ReactNode } from "react";
import Link from "next/link";
import JsonLd from "@/components/seo/json-ld";

import {
  getBreadcrumbStructuredData,
} from "@/config/structured-data";
import {
  ArrowUpRight,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react";

import Header from "@/components/layout/header";
import ScrollMotion from "@/components/motion/scroll-motion";

import { siteConfig } from "@/config/site";

const navigation = [
  { label: "Home", href: "/" },
  { label: "The Residence", href: "/the-stay" },
  { label: "Gallery", href: "/gallery" },
  { label: "Discover Colombo", href: "/location" },
  { label: "Reservations", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
];

interface InnerPageProps {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  breadcrumb: string;
  children: ReactNode;
  showCTA?: boolean;
}

export function PageLinks() {
  return (
    <nav
      className="destination-page-links"
      aria-label="Explore SK Short Stays"
    >
      {navigation.map((item) => (
        <Link key={item.href} href={item.href}>
          {item.label}
          <ArrowUpRight size={13} />
        </Link>
      ))}
    </nav>
  );
}

export default function InnerPage({
  eyebrow,
  title,
  accent,
  description,
  breadcrumb,
  children,
  showCTA = true,
}: InnerPageProps) {
  return (
  <>
    <JsonLd
      data={getBreadcrumbStructuredData(breadcrumb)}
    />

    <Header />

    <ScrollMotion />

      <main id="main-content" className="inner-page">
        <section className="inner-page-hero">
          <div className="inner-page-container">
            <nav
              className="page-breadcrumb"
              aria-label="Breadcrumb"
            >
              <Link href="/">Home</Link>

              <ChevronRight size={14} />

              <span aria-current="page">
                {breadcrumb}
              </span>
            </nav>

            <div className="section-kicker">
              <span />
              {eyebrow}
            </div>

            <h1 className="inner-page-title">
              {title}
              <br />
              <em>{accent}</em>
            </h1>

            <p className="inner-page-description">
              {description}
            </p>
          </div>
        </section>

        <div className="inner-page-content">
          {children}
        </div>

        {showCTA && (
          <section className="inner-page-cta">
            <div className="inner-page-container inner-cta-layout">
              <div>
                <span>YOUR NEXT COLOMBO STAY</span>

                <h2>
                  Make yourself
                  <br />
                  <em>at home.</em>
                </h2>
              </div>

              <Link
                href="/contact"
                className="inner-cta-button"
              >
                Plan your stay
                <ArrowUpRight size={20} />
              </Link>
            </div>
          </section>
        )}
      </main>

      <footer className="destination-footer">
        <div className="inner-page-container">
          <div className="destination-footer-grid">
            <div>
              <Link
                href="/"
                className="destination-footer-brand"
              >
                SK Short Stays
              </Link>

              <p>
                A welcoming furnished home
                in Colombo, Sri Lanka.
              </p>
            </div>

            <div className="destination-footer-contact">
              <span>
                <MapPin size={16} />
                Colombo 06, Sri Lanka
              </span>

              <a href={`tel:${siteConfig.phone}`}>
                <Phone size={16} />
                +94 77 795 6449
              </a>
            </div>
          </div>

          <PageLinks />

          <div className="destination-footer-bottom">
            <span>
              © 2026 SK Short Stays.
              All rights reserved.
            </span>

            <Link href="/privacy">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
