// MAA Global Tech's own products. Add a new entry here (plus its page under
// src/app/products/<slug>/) and it appears on /products/ and the home page.
export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  icon: string;
  status: string;
  platforms: string[];
};

export const APP_STORE_URL = "https://apps.apple.com/us/app/texsy/id6817709744";

export const products: Product[] = [
  {
    slug: "texsy",
    name: "Texsy",
    tagline: "Texsy – Venue-Based Social Discovery",
    category: "Proprietary Technology",
    summary:
      "A proprietary technology product initiative from MAA Global Tech. Texsy is a venue-based social discovery platform that helps people discover and connect with others in the same real-world venues, such as cafés, hotels and lounges.",
    icon: "/products/texsy/texsy-icon.png",
    status: "Now live in New York",
    platforms: ["iPhone (App Store)", "Android (coming soon)", "Web (texsy.app)"],
  },
];
