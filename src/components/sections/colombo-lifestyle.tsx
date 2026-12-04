import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Coffee,
  TrainFront,
  Waves,
  House,
} from "lucide-react";

import { siteConfig } from "@/config/site";

const lifestyleFeatures = [
  {
    icon: MapPin,
    title: "Connected to the city",
    description:
      "Enjoy a Colombo 06 base with convenient access to Galle Road and the surrounding neighbourhood.",
  },
  {
    icon: Coffee,
    title: "Discover local flavours",
    description:
      "Explore the neighbourhood's restaurants, cafés and everyday shopping options during your stay.",
  },
  {
    icon: TrainFront,
    title: "Explore at your own pace",
    description:
      "Discover the wider Colombo area using the city's public transport and road connections.",
  },
  {
    icon: Waves,
    title: "A coastal city experience",
    description:
      "Experience Colombo's coastal character, urban energy and relaxing moments away from your daily routine.",
  },
];

export default function ColomboLifestyle() {
  return (
    <section
      id="location"
      className="lifestyle-section"
      aria-labelledby="lifestyle-title"
    >
      <div className="lifestyle-container">
        <div className="lifestyle-grid">
          <div className="lifestyle-media">
            <div className="lifestyle-image-frame">
              <Image
                src={siteConfig.images.dining}
                alt="Connected living and dining spaces at SK Short Stays in Colombo 06"
                fill
                sizes="(max-width: 980px) 100vw, 48vw"
                className="lifestyle-image"
              />
            </div>

            <div className="lifestyle-image-note">
              <House size={23} strokeWidth={1.4} />

              <div>
                <strong>Your own space in Colombo</strong>
                <span>Furnished short-stay accommodation</span>
              </div>
            </div>

            <div className="lifestyle-image-caption">
              <span>THE SK SHORT STAYS RESIDENCE</span>
              <span>COLOMBO 06</span>
            </div>
          </div>

          <div className="lifestyle-copy">
            <div className="section-kicker">
              <span />
              THE COLOMBO EXPERIENCE
            </div>

            <h2 id="lifestyle-title">
              Discover the city.
              <br />
              <em>Return to comfort.</em>
            </h2>

            <p className="lifestyle-lead">
              A city full of experiences.
              A welcoming space to call your own.
            </p>

            <p>
              Colombo brings together urban energy,
              coastal scenery, local culture and everyday
              convenience. SK Short Stays offers a furnished
              home setting from which to experience it all
              at your own pace.
            </p>

            <p>
              Spend your day visiting family, attending
              business meetings or exploring the city.
              Return to a familiar space where you can
              prepare a meal, relax and enjoy your own
              routine.
            </p>

            <div className="lifestyle-address">
              <MapPin size={21} strokeWidth={1.5} />

              <div>
                <strong>Colombo 06, Sri Lanka</strong>
                <span>A convenient urban base</span>
              </div>
            </div>

            <Link
  href="/contact#booking-enquiry"
  className="lifestyle-link"
>
  Plan your Colombo experience
  <ArrowUpRight size={19} />
</Link>
          </div>
        </div>

        <div className="lifestyle-features">
          {lifestyleFeatures.map(
            ({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="lifestyle-feature"
              >
                <div className="lifestyle-feature-top">
                  <Icon size={29} strokeWidth={1.35} />

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{title}</h3>

                <p>{description}</p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
