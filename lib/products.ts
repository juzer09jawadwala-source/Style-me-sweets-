export type Variant = "single" | "box4" | "box9";

export type Product = {
  slug: string;
  name: string;
  short: string;
  description: string;
  /** Tasting notes — rendered as small caps chips. */
  notes: string[];
  /** Price per single piece, in ₹. Box prices are derived below. */
  price: number;
  eggless: boolean;
  bestseller?: boolean;
  /**
   * Optional photo in /public/products. If omitted the card renders a
   * gradient built from `swatch` — so the site never shows a broken image.
   */
  image?: string;
  swatch: [string, string];
};

export const VARIANTS: Record<
  Variant,
  { label: string; pieces: number; multiplier: number }
> = {
  // Buying a box is cheaper per piece — standard bakery pricing psychology.
  single: { label: "Single", pieces: 1, multiplier: 1 },
  box4: { label: "Box of 4", pieces: 4, multiplier: 3.7 },
  box9: { label: "Box of 9", pieces: 9, multiplier: 8 },
};

export function priceFor(product: Product, variant: Variant) {
  return Math.round((product.price * VARIANTS[variant].multiplier) / 5) * 5;
}

export const products: Product[] = [
  {
    slug: "chocolate-walnut",
    name: "Chocolate Walnut",
    short: "The one that started it all.",
    description:
      "54% dark couverture folded into a slow-whipped batter, then loaded with California walnuts toasted the same morning. Crackle-top, fudge centre, never cakey.",
    notes: ["54% dark", "Toasted walnut", "Fudge centre"],
    price: 150,
    eggless: false,
    bestseller: true,
    swatch: ["#3B2418", "#0F0907"],
  },
  {
    slug: "milk-white-drizzle",
    name: "Belgian Milk & White Drizzle",
    short: "Premium milk chocolate, white chocolate finish.",
    description:
      "Built on Belgian milk couverture for a softer, creamier crumb, then hand-drizzled with tempered white chocolate. The most gifted box on the menu.",
    notes: ["Belgian milk", "White drizzle", "Creamy crumb"],
    price: 170,
    eggless: false,
    bestseller: true,
    swatch: ["#8A5A32", "#2A1710"],
  },
  {
    slug: "red-velvet",
    name: "Red Velvet",
    short: "Cocoa, buttermilk, cream cheese.",
    description:
      "A true red velvet — buttermilk and a whisper of cocoa, not food colour pretending to be flavour. Swirled with real cream cheese before it hits the oven.",
    notes: ["Buttermilk", "Cream cheese swirl", "Mild cocoa"],
    price: 160,
    eggless: false,
    swatch: ["#8E1F2F", "#2A0A10"],
  },
  {
    slug: "triple-chocolate-fudge",
    name: "Triple Chocolate Fudge",
    short: "Dark, milk and chocolate chunks.",
    description:
      "Three chocolates in one square: dark in the batter, milk chunks through the middle, and a dark ganache lid set overnight. For people who say 'not too sweet'.",
    notes: ["Ganache lid", "Chocolate chunks", "Intense"],
    price: 180,
    eggless: false,
    swatch: ["#241109", "#0B0504"],
  },
  {
    slug: "biscoff-cheesecake",
    name: "Biscoff Cheesecake",
    short: "Speculoos meets baked cheesecake.",
    description:
      "A baked cheesecake layer marbled into the brownie, finished with warm Biscoff spread and a rubble of caramelised biscuit.",
    notes: ["Baked cheesecake", "Speculoos", "Caramel"],
    price: 200,
    eggless: false,
    swatch: ["#B07A3E", "#33200F"],
  },
  {
    slug: "classic-fudgy-eggless",
    name: "Classic Fudgy — Eggless",
    short: "No egg. No compromise.",
    description:
      "Our house brownie rebuilt without egg using cultured yoghurt and a longer rest. Same crackle top, same dense centre — genuinely indistinguishable.",
    notes: ["Eggless", "Crackle top", "Dense"],
    price: 140,
    eggless: true,
    swatch: ["#4E3123", "#150C08"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
