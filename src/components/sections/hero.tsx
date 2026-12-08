import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  BedDouble,
  Wifi,
  CookingPot,
} from "lucide-react";

import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="signature-hero v2-hero"
      aria-labelledby="hero-title"
    >
      <div className="v2-hero-photo">
        <Image
          src={siteConfig.images.hero}
          alt="Furnished living room with traditional wooden seating, arched doorways and dining area at SK Short Stays"
          fill
          preload
          sizes="(max-width: 760px) 100vw, 78vw"
          className="signature-hero-image"
        />
      </div>

      <div className="v2-hero-content">
        <div className="signature-hero-copy">

          <div className="hero-eyebrow entrance entrance-1">
            <span className="eyebrow-line" />
            A PRIVATE CITY RETREAT · COLOMBO 06
          </div>

          <h1
            id="hero-title"
            className="signature-title cinematic-title"
          >
            <span className="cinematic-title-line">
              <span>Stay somewhere</span>
            </span>

            <span className="cinematic-title-line">
              <em>that feels like home.</em>
            </span>
          </h1>

          <p className="signature-description entrance entrance-3">
            Your own furnished residence in the heart of Colombo.
            Traditional charm, everyday comforts and the freedom
            to enjoy the city at your own pace.
          </p>

          <div className="signature-actions entrance entrance-4">
            <a
              href="#booking-enquiry"
              className="primary-button v2-gold-button"
            >
              Plan your stay
              <ArrowUpRight size={20} />
            </a>

            <a
              href="#gallery"
              className="secondary-button v2-explore"
            >
              Explore the residence
              <ArrowDown size={18} />
            </a>
          </div>

          <div className="signature-facilities">
            <span>
              <BedDouble size={20} />
              2 Bedrooms
            </span>

            <span>
              <Wifi size={20} />
              Free Wi-Fi
            </span>

            <span>
              <CookingPot size={20} />
              Kitchen
            </span>
          </div>

          <div className="v2-hero-price">
            <div>
              <small>YOUR STAY FROM</small>
              <strong>
                LKR {siteConfig.dailyRate.toLocaleString("en-LK")}
              </strong>
              <span> / day</span>
            </div>
          </div>

        </div>
      </div>

      <div className="v2-hero-location">
        <MapPin size={15} />
        COLOMBO 06, SRI LANKA
      </div>
    </section>
  );
}
