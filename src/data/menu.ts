export type MenuCategory =
  | "All"
  | "Biriyani"
  | "Starters"
  | "Grills"
  | "Rice and Noodles"
  | "Other Specialities";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  description: string;
  image: string;
  imageAlt: string;
  /** Only populated once verified directly by the client. */
  price?: number | null;
  currency?: string;
  tag?: string;
  featured?: boolean;
  /** Marks image/listing as replaceable pending final client photography & menu sign-off. */
  isPlaceholderImage?: boolean;
}

export interface SlideshowDish {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  targetCategory: MenuCategory;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Biriyani",
  "Starters",
  "Grills",
  "Rice and Noodles",
  "Other Specialities",
];

/**
 * Editable restaurant menu catalogue.
 * Prices are intentionally omitted (null) until verified directly by the client.
 * Temporary art-directed photography lives in /public/images and can be swapped with real client photos anytime.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: "chicken-dum-biriyani",
    name: "Signature Chicken Biriyani",
    category: "Biriyani",
    description:
      "Fragrant long-grain rice layered with tender spiced chicken, caramelized shallots, and fresh mint — traditionally paired with brinjal gravy and raita.",
    image: "/images/hero-biriyani.jpg",
    imageAlt: "Signature Chicken Dum Biriyani served on a matte black ceramic platter with saffron rice and mint",
    price: null,
    tag: "House Favourite",
    featured: true,
    isPlaceholderImage: true,
  },
  {
    id: "mutton-dum-biriyani",
    name: "Mutton Dum Biriyani",
    category: "Biriyani",
    description:
      "Slow-cooked tender mutton folded through saffron-kissed rice and roasted whole spices, sealed for deep aroma and rich finish.",
    image: "/images/mutton-biriyani.jpg",
    imageAlt: "Mutton Dum Biriyani served in a hammered copper handi alongside brinjal gravy and raita",
    price: null,
    tag: "Chef Selection",
    featured: true,
    isPlaceholderImage: true,
  },
  {
    id: "chicken-65-biriyani",
    name: "Chicken 65 Biriyani",
    category: "Biriyani",
    description:
      "Aromatic biriyani rice topped with crisp, tangy Chicken 65 bites, crackling curry leaves, and cooling onion raita.",
    image: "/images/biriyani-feast.jpg",
    imageAlt: "Chicken 65 Biriyani feast served with traditional accompaniments on dark wood",
    price: null,
    tag: "Popular Pairing",
    featured: true,
    isPlaceholderImage: true,
  },
  {
    id: "chicken-65-starter",
    name: "Chicken 65",
    category: "Starters",
    description:
      "Crisp boneless chicken tossed in warm South Indian spices, roasted garlic, blistered green chillies, and fresh curry leaves.",
    image: "/images/starters-chicken65.jpg",
    imageAlt: "Crispy crimson-glazed Chicken 65 starter garnished with curry leaves on dark stoneware",
    price: null,
    tag: "Classic Starter",
    featured: true,
    isPlaceholderImage: true,
  },
  {
    id: "prawn-pepper-fry",
    name: "Prawn Pepper Fry",
    category: "Starters",
    description:
      "Juicy prawns seared in freshly cracked black pepper, caramelized shallots, and aromatic coastal spice masala.",
    image: "/images/prawn-pepper-fry.jpg",
    imageAlt: "South Indian Prawn Pepper Fry served in a matte black ceramic bowl",
    price: null,
    tag: "Spice Forward",
    isPlaceholderImage: true,
  },
  {
    id: "pepper-chicken-grill",
    name: "Pepper Charcoal Grill",
    category: "Grills",
    description:
      "Flame-charred chicken marinated overnight in cracked black pepper, ginger, and roasted herbs over glowing embers.",
    image: "/images/pepper-grill.jpg",
    imageAlt: "Pepper charcoal grilled chicken sizzling over warm embers with roasted garlic and charred lemon",
    price: null,
    tag: "From the Embers",
    featured: true,
    isPlaceholderImage: true,
  },
  {
    id: "wok-noodles-rice",
    name: "Wok-Tossed Rice & Noodles",
    category: "Rice and Noodles",
    description:
      "High-flame smoky fried rice and spiced noodles tossed with crisp vegetables, charred scallions, and house savoury sauces.",
    image: "/images/rice-noodles.jpg",
    imageAlt: "Smoky wok-tossed noodles and fried rice with scallions in a dark ceramic bowl",
    price: null,
    tag: "Wok Series",
    isPlaceholderImage: true,
  },
  {
    id: "parotta-salna",
    name: "Flaky Parotta & Salna",
    category: "Other Specialities",
    description:
      "Golden multi-layered parotta served warm with rich, deeply spiced South Indian salna gravy.",
    image: "/images/parotta-salna.jpg",
    imageAlt: "Stacked flaky South Indian parotta beside a steaming brass bowl of rich salna gravy",
    price: null,
    tag: "Evening Classic",
    isPlaceholderImage: true,
  },
];

export const SLIDESHOW_DISHES: SlideshowDish[] = [
  {
    id: "slide-mutton",
    eyebrow: "01 / Slow-Cooked Heritage",
    title: "Mutton Dum Biriyani",
    description:
      "Tender cuts braised with whole spices, layered beneath saffron-infused long-grain rice, and finished with caramelized shallots and aromatic steam.",
    image: "/images/mutton-biriyani.jpg",
    imageAlt: "Copper handi of steaming Mutton Dum Biriyani with raita and brinjal gravy",
    targetCategory: "Biriyani",
  },
  {
    id: "slide-grill",
    eyebrow: "02 / Live Charcoal Heat",
    title: "Pepper Charcoal Grill",
    description:
      "Smoky, crisp-edged, and brushed with freshly cracked black pepper masala — lifted straight from glowing embers to your table.",
    image: "/images/pepper-grill.jpg",
    imageAlt: "Sizzling Pepper Charcoal Grilled chicken over amber embers",
    targetCategory: "Grills",
  },
  {
    id: "slide-chicken",
    eyebrow: "03 / The House Signature",
    title: "Signature Chicken Biriyani",
    description:
      "Layered warmth, delicate saffron glow, toasted cashews, and bright fresh mint — crafted for unhurried dining and unforgettable gatherings.",
    image: "/images/hero-biriyani.jpg",
    imageAlt: "Royal South Indian Chicken Biriyani served on matte obsidian ceramic",
    targetCategory: "Biriyani",
  },
  {
    id: "slide-starters",
    eyebrow: "04 / Bold Openings",
    title: "Crisp Spiced Starters",
    description:
      "From crackling curry-leaf Chicken 65 to pepper-glazed seafood, every starter sets the pace for the feast ahead.",
    image: "/images/starters-chicken65.jpg",
    imageAlt: "Dark stoneware plating of Chicken 65 and spiced starters",
    targetCategory: "Starters",
  },
];

export interface FeaturedStory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  aspect: "wide" | "tall" | "square";
  category: MenuCategory;
}

export const FEATURED_STORIES: FeaturedStory[] = [
  {
    id: "feat-dum",
    index: "I",
    title: "The Copper Handi Ritual",
    subtitle: "Steam, saffron & patience",
    description:
      "Every pot of biriyani is sealed to hold delicate spice aromatics inside the grain, opening at the table with a gentle cloud of warmth.",
    image: "/images/mutton-biriyani.jpg",
    imageAlt: "Copper handi biriyani steaming beside brinjal gravy",
    aspect: "wide",
    category: "Biriyani",
  },
  {
    id: "feat-spice",
    index: "II",
    title: "Whole Spices, Ground Fresh",
    subtitle: "Star anise, cardamom & black pepper",
    description:
      "Balancing floral cardamom, earthy clove, toasted cinnamon, and warm Tellicherry pepper defines the signature aroma of our kitchen.",
    image: "/images/spices-macro.jpg",
    imageAlt: "Whole South Indian biriyani spices arranged on dark slate stone",
    aspect: "square",
    category: "All",
  },
  {
    id: "feat-embers",
    index: "III",
    title: "Kissed by Charcoal Embers",
    subtitle: "Smoky pepper grills",
    description:
      "Charred edges lock in savoury juices while roasted garlic and lemon brighten every bite from our grill section.",
    image: "/images/pepper-grill.jpg",
    imageAlt: "Pepper charcoal grilled chicken on sizzling cast iron",
    aspect: "wide",
    category: "Grills",
  },
];
