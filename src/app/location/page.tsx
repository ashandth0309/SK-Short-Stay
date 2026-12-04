import Link from "next/link";

import {
  MapPin,
  TrainFront,
  CarFront,
  ShoppingBag,
  Utensils,
  ArrowUpRight,
} from "lucide-react";

import InnerPage from "@/components/pages/inner-page";
import ColomboLifestyle from "@/components/sections/colombo-lifestyle";

import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title:
    "Short Stay Accommodation Colombo 06 | Location | SK Short Stays",
  description:
    "Discover Colombo 06 from SK Short Stays, a furnished accommodation option for business visits, family trips and city experiences in Colombo, Sri Lanka.",
  path: "/location",
});

const experiences = [
  {
    icon: TrainFront,
    title: "Public transport",
    description:
      "Explore Colombo using available railway and bus services. Confirm your route before travelling.",
  },
  {
    icon: CarFront,
    title: "City travel",
    description:
      "Arrange taxis, three-wheelers or private transport according to your travel plans.",
  },
  {
    icon: ShoppingBag,
    title: "Everyday essentials",
    description:
      "Discover shopping options and everyday services around the wider Colombo 06 neighbourhood.",
  },
  {
    icon: Utensils,
    title: "Local dining",
    description:
      "Experience Colombo's diverse restaurants, cafés and Sri Lankan food culture.",
  },
];

export default function LocationPage() {
  return (
    <InnerPage
      eyebrow="YOUR COLOMBO EXPERIENCE"
      title="A city to discover."
      accent="A home to return to."
      description="Experience the energy, culture and coastal character of Colombo while enjoying your own furnished accommodation in Colombo 06."
      breadcrumb="Discover Colombo"
    >
      <ColomboLifestyle />

      <section className="residence-facilities">
        <div className="section-kicker">
          <span />
          DISCOVER YOUR NEIGHBOURHOOD
        </div>

        <h2 className="inner-section-heading">
          Explore Colombo.
          <br />
          <em>At your own pace.</em>
        </h2>

        <div className="residence-facility-grid location-feature-grid">
          {experiences.map(
            ({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="residence-facility"
              >
                <Icon size={29} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            )
          )}
        </div>
      </section>

      <section className="location-information-panel">
        <MapPin size={38} strokeWidth={1.3} />

        <div>
          <span>OUR LOCATION</span>

          <h2>Colombo 06, Sri Lanka</h2>

          <p>
            Contact SK Short Stays directly for
            the property&apos;s precise location,
            arrival instructions and assistance
            with planning your visit.
          </p>

          <Link
            href="/contact"
            className="inner-text-link"
          >
            Request arrival information
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
