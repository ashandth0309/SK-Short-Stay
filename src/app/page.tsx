import ScrollMotion from "@/components/motion/scroll-motion";
import ColomboLifestyle from "@/components/sections/colombo-lifestyle";
import { PageLinks } from "@/components/pages/inner-page";
import BookingForm from "@/components/booking/booking-form";
import MobileBooking from "@/components/booking/mobile-booking";
import JsonLd from "@/components/seo/json-ld";

import {
  getHomeStructuredData,
} from "@/config/structured-data";
import {
  createPageMetadata,
  siteTitle,
  siteDescription,
} from "@/config/seo";
import {
  ArrowUpRight,
  BedDouble,
  Bath,
  Wifi,
  CookingPot,
  Phone,
  MessageCircle,
  Building2,
  CarFront,
  Sparkles,
  House,
} from "lucide-react";
import PropertyGallery from "@/components/gallery/property-gallery";
import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import { siteConfig, whatsappUrl } from "@/config/site";

const amenities = [
  {
    icon: BedDouble,
    title: "Two bedrooms",
    description: "Space to rest and recharge",
  },
  {
    icon: Bath,
    title: "One washroom",
    description: "Everyday convenience",
  },
  {
    icon: Wifi,
    title: "Free Wi‑Fi",
    description: "Stay connected",
  },
  {
    icon: CookingPot,
    title: "Kitchen",
    description: "Feel at home",
  },
];



const reasons = [
  {
    icon: House,
    title: "A more personal stay",
    description:
      "A furnished home setting designed to feel more comfortable than a typical short city stop.",
  },
  {
    icon: Building2,
    title: "Well-placed in Colombo 06",
    description:
      "A convenient city base for family visits, short business trips and time around Colombo.",
  },
  {
    icon: Sparkles,
    title: "Simple and welcoming",
    description:
      "Thoughtfully arranged spaces with the essentials needed for a smooth and comfortable stay.",
  },
  {
    icon: CarFront,
    title: "Convenience around you",
    description:
      "Close to everyday essentials, restaurants and major city access routes.",
  },
];
export const metadata = createPageMetadata({
  title: siteTitle,
  description: siteDescription,
  path: "/",
});
export default function Home() {
  return (
    <>
  <JsonLd data={getHomeStructuredData()} />

  <Header />

  <ScrollMotion />

<main id="main-content">
        <section className="top-strip">
          <div>COLOMBO 06 · FURNISHED SHORT STAY</div>
          <div>FROM LKR 12,000 PER DAY</div>
          <div>DIRECT WHATSAPP ENQUIRIES</div>
        </section>

       <Hero />

<BookingForm />

<section className="amenities-strip">
          {amenities.map(({ icon: Icon, title, description }) => (
            <article key={title} className="amenity">
              <Icon size={28} strokeWidth={1.4} />
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="the-stay" className="intro-section">
          <div className="section-kicker">
            <span />
            THE SK EXPERIENCE
          </div>

          <div className="intro-grid">
            <h2 className="editorial-heading">
              More than a place to stay.
              <br />
              <em>A more comfortable way to be in Colombo.</em>
            </h2>

            <div className="intro-copy">
              <p>
                SK Short Stays is designed as a practical and comfortable
                furnished stay in Colombo 06. Whether the visit is for
                family, work or a short city break, the experience is about
                having your own space while staying connected to the city.
              </p>

              <a href="#gallery" className="inline-link">
                Explore the home
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <section className="reasons-section">
          <div className="section-kicker">
            <span />
            WHY CHOOSE SK SHORT STAYS
          </div>

          <div className="reasons-grid">
            {reasons.map(({ icon: Icon, title, description }) => (
              <article key={title} className="reason-card">
                <Icon size={24} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <PropertyGallery />

        <ColomboLifestyle />

        <section className="faq-section">
          <div className="section-kicker">
            <span />
            FREQUENTLY ASKED QUESTIONS
          </div>

          <div className="faq-list">
            {siteConfig.showcase.faq.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="booking" className="booking-section">
          <span className="booking-kicker">
            ENQUIRE DIRECTLY WITH SK SHORT STAYS
          </span>

          <h2 className="editorial-heading">
            Ready to plan
            <br />
            <em>your stay?</em>
          </h2>

          <p>
            Send your preferred dates and enquiry details directly through
            WhatsApp or contact the property by phone.
          </p>

          <div className="booking-price">
            LKR 12,000 <span>/ day</span>
          </div>

          <div className="booking-actions">
            <a
              href={whatsappUrl}
              className="primary-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} />
              Enquire on WhatsApp
              <ArrowUpRight size={18} />
            </a>

            <a href={`tel:${siteConfig.phone}`} className="call-button">
              <Phone size={17} />
              +94 77 795 6449
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand-block">
          <strong>SK SHORT STAYS</strong>
          <p>
            A furnished short-stay experience in Colombo 06 designed for
            comfort, convenience and direct enquiries.
          </p>
        </div>

        <div className="footer-links-block">
          <a href="#home">Home</a>
          <a href="#the-stay">The Stay</a>
          <a href="#gallery">Gallery</a>
          <a href="#location">Location</a>
          <a href="#booking">Contact</a>
        </div>

        <div className="footer-contact-block">
          <a href={`tel:${siteConfig.phone}`}>+94 77 795 6449</a>
          <a href={`tel:${siteConfig.secondaryPhone}`}>+94 75 296 3460</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp Enquiry
          </a>
        </div>

        <div className="footer-bottom-line">
          © 2026 SK Short Stays. All rights reserved.
        </div>
        <PageLinks />
      </footer>
      <MobileBooking />
    </>
  );
}
