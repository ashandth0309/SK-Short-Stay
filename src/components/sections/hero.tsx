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
    <section id="home" className="signature-hero">
      <div className="signature-hero-copy">
        <div className="hero-eyebrow entrance entrance-1">
          <span className="eyebrow-line" />
          YOUR COLOMBO CITY RETREAT
        </div>

        <h1 className="signature-title cinematic-title">
  <span className="cinematic-title-line">
    <span>Your own space.</span>
  </span>

  <span className="cinematic-title-line">
    <em>In Colombo.</em>
  </span>
</h1>

        <p className="signature-description entrance entrance-3">
          Discover a welcoming furnished home in Colombo 06.
          Traditional charm, everyday comforts and the freedom
          to experience the city at your own pace.
        </p>

        <div className="signature-actions entrance entrance-4">
          <a href="#booking-enquiry" className="primary-button">
            Plan your stay
            <ArrowUpRight size={19} />
          </a>

          <a href="#gallery" className="secondary-button">
            Discover the home
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="signature-facilities">
          <span>
            <BedDouble size={19} strokeWidth={1.5} />
            2 Bedrooms
          </span>

          <span>
            <Wifi size={19} strokeWidth={1.5} />
            Free Wi-Fi
          </span>

          <span>
            <CookingPot size={19} strokeWidth={1.5} />
            Kitchen
          </span>
        </div>
      </div>

      <div className="signature-hero-media">
        <div className="signature-image-frame cinematic-frame">
          <Image
            src={siteConfig.images.hero}
            alt="Furnished living room with traditional wooden seating at SK Short Stays Colombo"
            fill
            preload
            sizes="(max-width: 980px) 100vw, 58vw"
            className="signature-hero-image"
          />
        </div>

        <div className="signature-image-caption">
          <span>
            <MapPin size={15} />
            COLOMBO 06, SRI LANKA
          </span>

          <span>01 — THE RESIDENCE</span>
        </div>

        <div className="signature-rate-card">
          <small>YOUR STAY FROM</small>

          <strong>
            LKR {siteConfig.dailyRate.toLocaleString("en-LK")}
          </strong>

          <span>Per day · Enquire for availability</span>

          <a href="#booking-enquiry">
            Plan your visit
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
