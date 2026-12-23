export type GalleryCategory = "All" | "Food" | "Restaurant" | "Events";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  imageAlt: string;
  /** Layout span hint for editorial masonry rhythm on desktop. */
  span?: "wide" | "tall" | "normal";
  isPlaceholder?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Food",
  "Restaurant",
  "Events",
];

/**
 * Replaceable temporary gallery photography.
 * Swap with verified Salem VS Biriyani photographs when supplied by the client.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-hero-biriyani",
    title: "Golden Saffron Dum Biriyani",
    caption: "Layered aromatic rice crowned with caramelized shallots and fresh mint.",
    category: "Food",
    image: "/images/hero-biriyani.jpg",
    imageAlt: "Close-up of saffron-kissed Dum Biriyani on a matte dark platter",
    span: "wide",
    isPlaceholder: true,
  },
  {
    id: "gal-interior",
    title: "Warm Evening Dining Room",
    caption: "Moody architectural lighting designed for relaxed dining and conversation.",
    category: "Restaurant",
    image: "/images/restaurant-interior.jpg",
    imageAlt: "Luxury dark restaurant interior with hammered brass pendant lighting and walnut tables",
    span: "tall",
    isPlaceholder: true,
  },
  {
    id: "gal-mutton",
    title: "Copper Handi Mutton Biriyani",
    caption: "Slow-steamed in sealed heat and accompanied by brinjal gravy and raita.",
    category: "Food",
    image: "/images/mutton-biriyani.jpg",
    imageAlt: "Steaming copper handi of Mutton Dum Biriyani",
    span: "normal",
    isPlaceholder: true,
  },
  {
    id: "gal-spices",
    title: "Aromatic Spice Craft",
    caption: "Whole saffron, star anise, cinnamon, and green cardamom before slow roasting.",
    category: "Events",
    image: "/images/spices-macro.jpg",
    imageAlt: "Whole South Indian biriyani spices on dark slate slab",
    span: "normal",
    isPlaceholder: true,
  },
  {
    id: "gal-grill",
    title: "Pepper Charcoal Grill",
    caption: "Char-grilled with cracked black pepper over glowing embers.",
    category: "Food",
    image: "/images/pepper-grill.jpg",
    imageAlt: "Sizzling charcoal grilled pepper chicken with charred lemon",
    span: "wide",
    isPlaceholder: true,
  },
  {
    id: "gal-starters",
    title: "Crispy Spiced Starters",
    caption: "Golden Chicken 65 and curry-leaf tossed favourites plated warm.",
    category: "Food",
    image: "/images/starters-chicken65.jpg",
    imageAlt: "Crispy Chicken 65 and pepper starters on dark stoneware",
    span: "normal",
    isPlaceholder: true,
  },
  {
    id: "gal-parotta",
    title: "Flaky Parotta & Salna",
    caption: "Layered pastry paired with rich slow-simmered South Indian salna.",
    category: "Events",
    image: "/images/parotta-salna.jpg",
    imageAlt: "Layered South Indian parotta served with brass bowl of salna",
    span: "normal",
    isPlaceholder: true,
  },
  {
    id: "gal-noodles",
    title: "Smoky Wok Favourites",
    caption: "High-flame tossed rice and noodles finishing with charred scallions.",
    category: "Food",
    image: "/images/rice-noodles.jpg",
    imageAlt: "Steaming bowl of wok-tossed noodles and fried rice",
    span: "normal",
    isPlaceholder: true,
  },
];
