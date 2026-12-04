import InnerPage from "@/components/pages/inner-page";
import PropertyGallery from "@/components/gallery/property-gallery";

import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title:
    "Property Gallery | SK Short Stays Colombo",
  description:
    "Explore photographs of the furnished living areas, bedrooms, dining space and kitchen at SK Short Stays in Colombo 06, Sri Lanka.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <InnerPage
      eyebrow="A VISUAL JOURNEY"
      title="Every room."
      accent="Every little detail."
      description="Discover the spaces, textures and welcoming atmosphere of our furnished Colombo residence. Explore each photograph for a closer look."
      breadcrumb="Property Gallery"
    >
      <PropertyGallery />
    </InnerPage>
  );
}
