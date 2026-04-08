export type ProductCategory = "bikes" | "kids" | "accessories";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  tags: string[];
  image_url: string;
  stock: number;
};

export const seedProducts: Product[] = [
  {
    id: "urban-commuter-bike",
    name: "Urban Commuter Bike",
    description:
      "Lightweight aluminum frame with responsive handling and a relaxed geometry made for walking through the city.",
    price: 1299.0,
    category: "bikes",
    tags: ["city", "commute", "lightweight"],
    image_url:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
    stock: 12,
  },
  {
    id: "gravel-sprinter",
    name: "Gravel Sprinter",
    description:
      "Carbon fork, wide tires, and progressive gearing make it perfect for gravel paths and weekend escapes.",
    price: 2199.0,
    category: "bikes",
    tags: ["gravel", "adventure", "carbon"],
    image_url:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80",
    stock: 6,
  },
  {
    id: "city-ebike",
    name: "City E-Bike",
    description:
      "Smooth pedal assist, integrated battery, and a built-in rack to make commuting effortless.",
    price: 3399.0,
    category: "bikes",
    tags: ["electric", "city", "commute"],
    image_url:
      "https://images.unsplash.com/photo-1507636648389-4e1d69a0fe37?auto=format&fit=crop&w=900&q=80",
    stock: 4,
  },
  {
    id: "kids-rider-16",
    name: "Kid's Rider 16\"",
    description:
      "Super-light frame, training wheels, and playful colors to get little riders excited about the first ride.",
    price: 499.0,
    category: "kids",
    tags: ["kids", "training", "safety"],
    image_url:
      "https://images.unsplash.com/photo-1507494913113-3cb0c3b6b8f0?auto=format&fit=crop&w=900&q=80",
    stock: 8,
  },
  {
    id: "trail-kid-pro",
    name: "Trail Kid Pro",
    description:
      "16-inch trail-ready kids bike with disc brakes, wide tires, and protective bash guard.",
    price: 799.0,
    category: "kids",
    tags: ["kids", "trail", "disc-brakes"],
    image_url:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=900&q=80",
    stock: 3,
  },
  {
    id: "leather-saddle",
    name: "Leather Touring Saddle",
    description:
      "Hand-stitched leather cushion molds to your shape over time while staying durable mile after mile.",
    price: 199.0,
    category: "accessories",
    tags: ["saddle", "comfort", "touring"],
    image_url:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
    stock: 27,
  },
  {
    id: "cargo-pannier-set",
    name: "Cargo Pannier Set",
    description:
      "Weatherproof, magnetic-mount panniers with reflective trim keep your laptop and groceries protected.",
    price: 249.0,
    category: "accessories",
    tags: ["cargo", "storage", "commute"],
    image_url:
      "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=900&q=80",
    stock: 14,
  },
  {
    id: "helmet-stealth",
    name: "Stealth Commuter Helmet",
    description:
      "Aerodynamic shell, MIPS protection, and magnetic light system for high visibility at night.",
    price: 169.0,
    category: "accessories",
    tags: ["helmet", "safety", "lights"],
    image_url:
      "https://images.unsplash.com/photo-1499468092520-592d3f0f77b1?auto=format&fit=crop&w=900&q=80",
    stock: 22,
  },
  {
    id: "glove-grip-pro",
    name: "Grip Pro Gloves",
    description:
      "Layered palms, touchscreen-friendly tips, and a dash of insulation for chilly morning rides.",
    price: 110.0,
    category: "accessories",
    tags: ["gloves", "warmth", "touchscreen"],
    image_url:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80",
    stock: 30,
  },
  {
    id: "coffee-run-roller",
    name: "Coffee Run Roller",
    description:
      "Compact folding bike with sturdy grips and quick-folding hinges to stash under the desk.",
    price: 1049.0,
    category: "bikes",
    tags: ["folding", "commute", "compact"],
    image_url:
      "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=900&q=80",
    stock: 5,
  },
];
