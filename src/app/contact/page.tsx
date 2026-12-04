import {
  Phone,
  MessageCircle,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import InnerPage from "@/components/pages/inner-page";
import BookingForm from "@/components/booking/booking-form";

import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title:
    "Reservations & Contact | Book Your Colombo Stay | SK Short Stays",
  description:
    "Contact SK Short Stays to enquire about furnished accommodation in Colombo 06. Select your dates, calculate an estimated stay price and enquire directly through WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl =
    `https://wa.me/${siteConfig.whatsapp}?text=` +
    encodeURIComponent(
      "Hello SK Short Stays! I would like to enquire about accommodation."
    );

  return (
    <InnerPage
      eyebrow="RESERVATIONS AND ENQUIRIES"
      title="Your next stay."
      accent="Starts with a hello."
      description="Plan your Colombo visit with us. Send your preferred dates and requirements directly to SK Short Stays for availability and final booking confirmation."
      breadcrumb="Reservations"
      showCTA={false}
    >
      <section
        className="contact-methods"
        aria-label="Contact options"
      >
        <a
          href={`tel:${siteConfig.phone}`}
          className="contact-method"
        >
          <Phone size={28} strokeWidth={1.4} />

          <span>CALL US</span>

          <strong>+94 77 795 6449</strong>

          <p>
            Speak directly with the property.
          </p>

          <ArrowUpRight size={19} />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-method"
        >
          <MessageCircle size={28} strokeWidth={1.4} />

          <span>WHATSAPP</span>

          <strong>Start a conversation</strong>

          <p>
            Send your booking requirements.
          </p>

          <ArrowUpRight size={19} />
        </a>

        <div className="contact-method">
          <MapPin size={28} strokeWidth={1.4} />

          <span>OUR LOCATION</span>

          <strong>Colombo 06</strong>

          <p>
            Sri Lanka. Contact us for arrival details.
          </p>
        </div>
      </section>

      <BookingForm />

      <section className="contact-booking-note">
        <div className="section-kicker">
          <span />
          BEFORE YOUR STAY
        </div>

        <h2 className="inner-section-heading">
          A few things
          <br />
          <em>to keep in mind.</em>
        </h2>

        <div className="contact-note-grid">
          <article>
            <h3>Availability</h3>

            <p>
              Sending an enquiry does not automatically
              confirm a reservation. Availability must be
              confirmed directly with the property.
            </p>
          </article>

          <article>
            <h3>Pricing</h3>

            <p>
              Website calculations provide an estimated
              accommodation cost. Confirm your final rate
              and payment arrangements before booking.
            </p>
          </article>

          <article>
            <h3>Arrival arrangements</h3>

            <p>
              Contact the property to arrange arrival,
              departure and any special requirements
              before your visit.
            </p>
          </article>
        </div>
      </section>
    </InnerPage>
  );
}
