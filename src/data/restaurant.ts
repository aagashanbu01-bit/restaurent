export interface Branch {
  id: string;
  label: string;
  city: string;
  address: string;
  phone: string;
  whatsappNumber: string; // E.164 digits only without '+'
  hours: string;
  mapsQuery: string;
  mapsEmbedUrl: string;
  /** Whether the client has explicitly confirmed this branch as active / primary. */
  isVerified: boolean;
  /** Never assume a primary branch unless confirmed by client. */
  isPrimary?: boolean;
}

export interface VerifiedReview {
  id: string;
  author: string;
  source: "Google" | "Instagram" | "Zomato" | "Swiggy" | "Direct";
  rating: number;
  text: string;
  dateLabel?: string;
}

export const RESTAURANT_CONFIG = {
  brandName: "SALEM VS BIRIYANI",
  shortMark: "SVB",
  tagline: "AUTHENTIC TASTE. UNFORGETTABLE EXPERIENCE.",
  heroHeadingLines: ["THE ART OF", "PERFECT BIRIYANI"] as const,
  heroSubheading:
    "Discover the rich aroma, authentic flavours and unforgettable taste of Salem VS Biriyani.",
  aboutHeading: "MORE THAN JUST A MEAL.",
  aboutParagraphs: [
    "At Salem VS Biriyani, every plate begins long before it reaches your table. Whole roasted spices, slow-simmered gravies, fragrant long-grain rice, and attentive flame control come together to honour the depth of South Indian culinary tradition.",
    "Our kitchen is built on a simple conviction: honest ingredients, unhurried preparation, and warm hospitality create moments guests remember long after the last spoonful. From aromatic biriyanis and crisp starters to smoky charcoal grills and wok-tossed favourites, every dish is crafted to be shared.",
    "Please note: this brand story template is prepared for easy customization with Salem VS Biriyani’s own founding details, kitchen heritage, and verified milestones once supplied by the client.",
  ],
  aboutHighlights: [
    { label: "Whole Spices", detail: "Aromatic layers built from scratch" },
    { label: "Slow Dum Craft", detail: "Sealed heat for tender depth" },
    { label: "Warm Hospitality", detail: "Dine-in, takeaway & direct orders" },
  ],
  email: "salemvsbiriyani@gmail.com",
  instagramUrl: "https://www.instagram.com/salemvsbiriyani/",
  instagramHandle: "@salemvsbiriyani",
  /**
   * Default WhatsApp number for general ordering inquiries.
   * Digits only (country code + number). Listed in public directories — please confirm with client before launch.
   */
  defaultWhatsappNumber: "916380228936",
  defaultPhoneDisplay: "+91 63802 28936",
  defaultOrderMessage:
    "Hello Salem VS Biriyani! I would like to place an order / inquire about today's menu and availability.",
  /**
   * External delivery platform URLs — add verified links when provided by the client.
   * Left empty so no unverified or broken links appear.
   */
  deliveryLinks: {
    swiggy: "" as string,
    zomato: "" as string,
  },
  /**
   * Branch information sourced from public listings.
   * No branch is assumed to be primary. Confirm exact addresses, phone numbers, and opening hours with the client.
   */
  branches: [
    {
      id: "salem-seelanaickenpatti",
      label: "Seelanaickenpatti",
      city: "Salem, Tamil Nadu",
      address:
        "No. 9/8A, Trichy Main Road, G R Nagar, Velu Nagar, Seelanaickenpatti, Salem, Tamil Nadu – 636201",
      phone: "+91 63747 70597",
      whatsappNumber: "916374770597",
      hours: "Hours to be confirmed with branch",
      mapsQuery:
        "Salem VS Biriyani, Seelanaickenpatti, Trichy Main Road, Salem, Tamil Nadu 636201",
      mapsEmbedUrl:
        "https://www.openstreetmap.org/export/embed.html?bbox=78.1341%2C11.6155%2C78.1541%2C11.6295&layer=mapnik&marker=11.6225%2C78.1441",
      isVerified: false,
    },
    {
      id: "salem-swarnapuri",
      label: "Swarnapuri (New Bus Stand)",
      city: "Salem, Tamil Nadu",
      address:
        "Opposite New Bus Stand Road, Arthanari Nagar, Swarnapuri, Salem, Tamil Nadu – 636201",
      phone: "+91 63802 28936",
      whatsappNumber: "916380228936",
      hours: "Hours to be confirmed with branch",
      mapsQuery:
        "Salem VS Biriyani, Opposite New Bus Stand Road, Swarnapuri, Salem, Tamil Nadu",
      mapsEmbedUrl:
        "https://www.openstreetmap.org/export/embed.html?bbox=78.1285%2C11.6667%2C78.1485%2C11.6807&layer=mapnik&marker=11.6737%2C78.1385",
      isVerified: false,
    },
    {
      id: "coimbatore-gandhipuram",
      label: "Gandhipuram",
      city: "Coimbatore, Tamil Nadu",
      address:
        "29A, 10th Street, Cross Cut Road, Tatabad, Gandhipuram, Coimbatore, Tamil Nadu – 641020",
      phone: "+91 86374 22712",
      whatsappNumber: "918637422712",
      hours: "Hours to be confirmed with branch",
      mapsQuery:
        "Salem VS Biriyani, Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu 641020",
      mapsEmbedUrl:
        "https://www.openstreetmap.org/export/embed.html?bbox=76.9458%2C11.0098%2C76.9658%2C11.0238&layer=mapnik&marker=11.0168%2C76.9558",
      isVerified: false,
    },
  ] satisfies Branch[],

  /**
   * Verified customer reviews ONLY.
   * Deliberately left empty so no fabricated testimonials are ever displayed.
   * Add genuine Google, Instagram, or Zomato/Swiggy reviews supplied by the client below.
   */
  testimonials: [] as VerifiedReview[],
};

export function buildWhatsAppUrl(
  number = RESTAURANT_CONFIG.defaultWhatsappNumber,
  message = RESTAURANT_CONFIG.defaultOrderMessage
): string {
  const cleanNumber = number.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMapsLink(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
