export const siteConfig = {
  name: "SK Short Stays",
  shortName: "SK Stays",
  location: "Colombo 06, Sri Lanka",
  dailyRate: 12000,
  currency: "LKR",
  phone: "+94777956449",
  secondaryPhone: "+94752963460",
  // Official client WhatsApp number.
// Used when no temporary override is configured.
whatsapp:
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
  "94777956449",

  description:
    "Discover a thoughtfully furnished short-stay home in Colombo 06 with two bedrooms, Wi-Fi and kitchen facilities.",

 images: {
  hero: "/images/premium/sk-colombo-hero.webp",
  livingRoom: "/images/premium/sk-colombo-living-room.webp",
  bedroom: "/images/premium/sk-colombo-ac-bedroom.webp",
  secondBedroom: "/images/premium/sk-colombo-second-bedroom.webp",
  kitchen: "/images/premium/sk-colombo-kitchen.webp",
  diningArea: "/images/premium/sk-colombo-dining-area.webp",
  dining: "/images/premium/sk-colombo-living-dining.webp",
  welcome: "/images/premium/sk-colombo-welcome.webp",
},

  navigation: [
  { label: "Home", href: "/#home" },
  { label: "The Residence", href: "/#the-stay" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Location", href: "/#location" },
  { label: "Contact", href: "/#contact" },
],

  showcase: {
    eyebrow: "FURNISHED SHORT STAY · COLOMBO 06",
    heroTitleLine1: "Stay somewhere",
    heroTitleLine2: "that feels like",
    heroTitleLine3: "home.",
    heroDescription:
      "A thoughtfully furnished home in Colombo 06 designed for comfort, convenience and a more personal city stay. Ideal for family visits, business trips and short urban escapes.",

    highlights: [
      "Colombo 06 convenience",
      "Two-bedroom furnished stay",
      "Wi‑Fi and kitchen facilities",
      "Direct WhatsApp enquiries",
    ],

    locationPoints: [
      "Convenient access to Galle Road",
      "Close to restaurants and everyday essentials",
      "Suitable for family visits and business stays",
      "A more private alternative to a standard room stay",
    ],

    faq: [
      {
        question: "What is the daily rate?",
        answer:
          "The current displayed rate starts from LKR 12,000 per day. Final pricing and availability can be confirmed directly with SK Short Stays.",
      },
      {
        question: "Where is SK Short Stays located?",
        answer:
          "The property is located in Colombo 06, Sri Lanka, with convenient access to the surrounding city area.",
      },
      {
        question: "How can I enquire about a stay?",
        answer:
          "Guests can enquire directly through WhatsApp or by phone for dates, pricing and additional details.",
      },
      {
        question: "What facilities are available?",
        answer:
          "The stay includes a furnished living area, kitchen, Wi‑Fi, two bedrooms and one washroom.",
      },
    ],
  },
} as const;

export const whatsappUrl =
  `https://wa.me/${siteConfig.whatsapp}?text=` +
  encodeURIComponent(
    "Hello SK Short Stays! I would like to enquire about accommodation in Colombo."
  );
