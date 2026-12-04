import InnerPage from "@/components/pages/inner-page";

import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy | SK Short Stays",
  description:
    "Learn how SK Short Stays handles information associated with website enquiries and direct accommodation reservations.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <InnerPage
      eyebrow="YOUR PRIVACY"
      title="Privacy matters."
      accent="So does transparency."
      description="Information about the SK Short Stays website and the handling of direct accommodation enquiries."
      breadcrumb="Privacy Policy"
      showCTA={false}
    >
      <article className="privacy-document">
        <h2>1. About this website</h2>

        <p>
          The SK Short Stays website provides information
          about furnished accommodation in Colombo 06,
          Sri Lanka, and allows prospective guests to
          prepare direct booking enquiries.
        </p>

        <h2>2. Booking enquiry information</h2>

        <p>
          When preparing an enquiry, visitors may enter
          their preferred arrival and departure dates,
          number of guests and optional special requests.
        </p>

        <p>
          The current enquiry form prepares a WhatsApp
          message using the information entered by the
          visitor. The form does not itself confirm
          reservations or process payments.
        </p>

        <h2>3. WhatsApp communications</h2>

        <p>
          Visitors who choose to continue through WhatsApp
          will be directed to a third-party communication
          service. Information sent through WhatsApp is
          also subject to its applicable privacy terms.
        </p>

        <p>
          Please avoid including payment card details
          or unnecessary sensitive personal information
          in an initial booking enquiry.
        </p>

        <h2>4. Website operation</h2>

        <p>
          Website hosting and infrastructure providers
          may process technical information required
          to deliver and maintain the website.
        </p>

        <h2>5. Payments and reservations</h2>

        <p>
          The current website does not provide an online
          payment checkout. Availability, final pricing
          and payment arrangements are confirmed directly
          with the property.
        </p>

        <h2>6. External services</h2>

        <p>
          This website may link to external services.
          Those services operate under their own terms
          and privacy policies.
        </p>

        <h2>7. Contact and privacy enquiries</h2>

        <p>
          For questions regarding your accommodation
          enquiry or personal information associated
          with communications with SK Short Stays,
          contact the property directly.
        </p>

        <a href={`tel:${siteConfig.phone}`}>
          +94 77 795 6449
        </a>

        <h2>8. Updates to this policy</h2>

        <p>
          This policy may be updated when website
          functionality or information-handling
          practices change.
        </p>
      </article>
    </InnerPage>
  );
}
