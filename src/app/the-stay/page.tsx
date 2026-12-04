import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/json-ld";

import {
  getAccommodationStructuredData,
} from "@/config/structured-data";
import {
  ArrowUpRight,
  BedDouble,
  Bath,
  Wifi,
  CookingPot,
  Sofa,
  Snowflake,
} from "lucide-react";

import InnerPage from "@/components/pages/inner-page";

import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title:
    "The Residence | Furnished Accommodation Colombo 06 | SK Short Stays",
  description:
    "Explore the SK Short Stays residence in Colombo 06, featuring two bedrooms, one air-conditioned bedroom, a furnished living area, kitchen, washroom and Wi-Fi.",
  path: "/the-stay",
});

const facilities = [
  {
    icon: BedDouble,
    title: "Two bedrooms",
    description: "Separate spaces for rest and privacy.",
  },
  {
    icon: Snowflake,
    title: "Air conditioning",
    description: "One air-conditioned bedroom.",
  },
  {
    icon: Bath,
    title: "Washroom",
    description: "One washroom within the residence.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi",
    description: "Stay connected throughout your visit.",
  },
  {
    icon: CookingPot,
    title: "Kitchen",
    description: "Facilities for everyday meal preparation.",
  },
  {
    icon: Sofa,
    title: "Furnished living area",
    description: "A welcoming space to relax and unwind.",
  },
];

const spaces = [
  {
    title: "The living room",
    image: siteConfig.images.livingRoom,
    description:
      "Traditional wooden furnishings and a welcoming atmosphere create a comfortable space for everyday moments.",
  },
  {
    title: "Air-conditioned bedroom",
    image: siteConfig.images.bedroom,
    description:
      "A separate bedroom with air conditioning, offering a comfortable environment to rest after a day in Colombo.",
  },
  {
    title: "The second bedroom",
    image: siteConfig.images.secondBedroom,
    description:
      "Additional sleeping space within the furnished residence.",
  },
  {
    title: "Kitchen and everyday living",
    image: siteConfig.images.kitchen,
    description:
      "Prepare everyday meals and enjoy the flexibility of having kitchen facilities during your stay.",
  },
];

export default function TheStayPage() {
  return (
    <InnerPage
      eyebrow="THE SK SHORT STAYS RESIDENCE"
      title="Space to unwind."
      accent="Room to feel at home."
      description="Discover a furnished Colombo residence that brings together traditional charm, comfortable living spaces and the freedom to enjoy your own routine."
      breadcrumb="The Residence"
>
  <JsonLd
    data={getAccommodationStructuredData()}
  />

  <section className="residence-feature">
        <div className="residence-main-image">
          <Image
            src={siteConfig.images.hero}
            alt="Furnished living area at SK Short Stays Colombo"
            fill
            preload
            sizes="100vw"
          />
        </div>

        <div className="residence-image-caption">
          <span>THE RESIDENCE</span>
          <span>COLOMBO 06, SRI LANKA</span>
        </div>
      </section>

      <section className="residence-facilities">
        <div className="section-kicker">
          <span />
          COMFORT IN EVERY DETAIL
        </div>

        <h2 className="inner-section-heading">
          Everything you need.
          <br />
          <em>Simply within reach.</em>
        </h2>

        <div className="residence-facility-grid">
          {facilities.map(
            ({ icon: Icon, title, description }) => (
              <article
                className="residence-facility"
                key={title}
              >
                <Icon size={29} strokeWidth={1.4} />

                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            )
          )}
        </div>
      </section>

      <section className="residence-spaces">
        <div className="section-kicker">
          <span />
          EXPLORE YOUR SURROUNDINGS
        </div>

        <h2 className="inner-section-heading">
          A closer look.
          <br />
          <em>At your Colombo home.</em>
        </h2>

        <div className="residence-space-grid">
          {spaces.map((space, index) => (
            <article
              key={space.title}
              className="residence-space-card"
            >
              <div className="residence-space-image">
                <Image
                  src={space.image}
                  alt={space.title}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>

              <div className="residence-space-copy">
                <span>
                  {String(index + 1).padStart(2, "0")}
                  {" / THE RESIDENCE"}
                </span>

                <h3>{space.title}</h3>
                <p>{space.description}</p>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/gallery"
          className="inner-text-link"
        >
          Explore the full property gallery
          <ArrowUpRight size={19} />
        </Link>
      </section>

      <section className="residence-rate-panel">
        <div>
          <span>DIRECT BOOKING ENQUIRIES</span>

          <h2>
            Your Colombo stay starts here.
          </h2>

          <p>
            Contact us to confirm dates,
            availability and final pricing.
          </p>
        </div>

        <div>
          <strong>
            LKR {siteConfig.dailyRate.toLocaleString("en-LK")}
          </strong>

          <small>Per day</small>

          <Link
            href="/contact"
            className="inner-cta-button"
          >
            Enquire now
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
