import { property, photos, photoPath } from "./property";
import { siteDescription, siteTitle } from "./seo";

export type StructuredData = Record<string, unknown>;
const home = new URL("/", property.url).href;
const ref = (id: string) => ({ "@id": `${home}#${id}` });
const asset = (path: string) => new URL(path, home).href;
const address = {
  "@type": "PostalAddress",
  streetAddress: "4 Canal Lane, Ground Floor, Wellawatte",
  addressLocality: "Colombo",
  addressRegion: "Western Province",
  postalCode: "00600",
  addressCountry: "LK",
};
const residence: StructuredData = {
  "@type": "Accommodation",
  ...ref("residence"),
  name: property.name,
  url: home,
  description: siteDescription,
  address,
  image: photos.map(photo => asset(photoPath(photo))),
  numberOfBedrooms: 2,
  numberOfBathroomsTotal: 1,
  floorSize: { "@type": "QuantitativeValue", value: property.area, unitCode: "MTK" },
  occupancy: { "@type": "QuantitativeValue", maxValue: property.maxGuests, unitText: "guests" },
  amenityFeature: [
    "Private kitchen", "Refrigerator", "Electric kettle", "Dishwasher", "Washing machine",
    "Private bathroom", "Bath", "Shower", "Flat-screen TV", "Private entrance",
    "Air conditioning in main bedroom only", "Ground-floor unit", "Dining area", "Iron", "Clothes rack",
  ].map(name => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  subjectOf: { "@type": "WebPage", url: property.bookingComUrl, name: "SK Short Stays on Booking.com" },
};

export function getHomeStructuredData(): StructuredData {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", ...ref("organization"), name: property.name, url: home,
        description: siteDescription, logo: asset("/sk-property/logo.webp"),
        address, telephone: property.phone,
        contactPoint: { "@type": "ContactPoint", telephone: property.phone, contactType: "reservations", availableLanguage: "English" },
      },
      {
        "@type": "WebSite", ...ref("website"), name: property.name, url: home,
        inLanguage: "en-LK", publisher: ref("organization"),
      },
      {
        "@type": "WebPage", ...ref("webpage"), name: siteTitle, url: home,
        description: siteDescription, inLanguage: "en-LK", isPartOf: ref("website"),
        mainEntity: ref("residence"), primaryImageOfPage: { "@type": "ImageObject", url: asset(photoPath(photos[0])) },
      },
      residence,
    ],
  };
}

// Keep the old exported helpers compatible with unused legacy components.
export function getAccommodationStructuredData(): StructuredData {
  return { "@context": "https://schema.org", ...residence };
}
export function getBreadcrumbStructuredData(_pageName: string): StructuredData | null {
  void _pageName;
  return null;
}
