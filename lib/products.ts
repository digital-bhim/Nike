export type Product = {
  slug: string;
  name: string;
  image: string;
  regularPrice: number;
  price: number;
  eyebrow: string;
  description: string;
};

export const products: Product[] = [
  {
    slug: "air-jordan-1-mid",
    name: "Nike Air Jordan 1 Mid",
    image: "/products/air-jordan-1-studio.png",
    regularPrice: 21500,
    price: 19350,
    eyebrow: "Classic. Timeless. Iconic.",
    description: "Legendary court-inspired style in a crisp black-and-white finish.",
  },
  {
    slug: "air-max-270",
    name: "Nike Air Max 270",
    image: "/products/air-max-270-studio.png",
    regularPrice: 22000,
    price: 19800,
    eyebrow: "All-day air comfort.",
    description: "A modern everyday silhouette with visible Air cushioning.",
  },
  {
    slug: "dunk-low-retro",
    name: "Nike Dunk Low Retro",
    image: "/products/dunk-low-studio.png",
    regularPrice: 19500,
    price: 17550,
    eyebrow: "Retro vibes. Modern style.",
    description: "A clean low-profile classic that works with almost anything.",
  },
  {
    slug: "pegasus-41",
    name: "Nike Pegasus 41",
    image: "/products/pegasus-41-studio.png",
    regularPrice: 28000,
    price: 25200,
    eyebrow: "Run further.",
    description: "Responsive cushioning and breathable comfort for active days.",
  },
  {
    slug: "air-force-1-07",
    name: "Nike Air Force 1 '07",
    image: "/products/air-force-1-studio.png",
    regularPrice: 18500,
    price: 16650,
    eyebrow: "Legendary style. Everyday.",
    description: "The unmistakable all-white icon, ready for daily rotation.",
  },
];

export const getProduct = (slug?: string | null) =>
  products.find((product) => product.slug === slug) ?? products[0];

export const money = (value: number) => `NPR ${new Intl.NumberFormat("en-NP").format(value)}`;
