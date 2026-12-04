import type {
  StructuredData,
} from "@/config/structured-data";

interface JsonLdProps {
  data: StructuredData | null;
}

export default function JsonLd({
  data,
}: JsonLdProps) {
  if (!data) {
    return null;
  }

  const serializedData = JSON.stringify(data).replace(
    /</g,
    "\\u003c"
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializedData,
      }}
    />
  );
}
