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
    tagline: "Meet people at the same place, right now",
    category: "Social & Dating App",
    summary:
      "Texsy shows you who is at the same café, bar, hotel or venue as you, right now. No endless swiping through a whole city: just real people in the same room, and chats that stay with you after you leave.",
    icon: "/products/texsy/texsy-icon.png",
    status: "Now live in New York",
    platforms: ["iPhone (App Store)", "Android (coming soon)", "Web (texsy.app)"],
  },
];
