export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  url: string;
  tags: string[];
  vibe: string[];
};

export const products: Product[] = [
  {
    id: "midnight-stencil-crew",
    name: "Midnight Stencil Crewneck",
    price: 89.0,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/midnight-stencil-crew",
    tags: ["crewneck", "heavy fabric", "street"],
    vibe: ["dark", "graffiti", "edgy"],
  },
  {
    id: "rainbow-tag-tee",
    name: "Rainbow Tag Tee",
    price: 54.0,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/rainbow-tag-tee",
    tags: ["t-shirt", "prints", "bold"],
    vibe: ["colorful", "loud", "graffiti"],
  },
  {
    id: "paste-up-longline",
    name: "Paste-Up Longline Shirt",
    price: 92.5,
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/paste-up-longline",
    tags: ["longline", "minimal", "layering"],
    vibe: ["minimal", "neutral"],
  },
  {
    id: "noir-letterman",
    name: "Noir Letterman Jacket",
    price: 168.0,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/noir-letterman",
    tags: ["jacket", "embroidery", "patchwork"],
    vibe: ["dark", "retro", "edgy"],
  },
  {
    id: "clean-block-hoodie",
    name: "Clean Block Hoodie",
    price: 110.0,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/clean-block-hoodie",
    tags: ["hoodie", "block color", "soft"],
    vibe: ["minimal"],
  },
  {
    id: "signal-bomber",
    name: "Signal Bomber Jacket",
    price: 209.0,
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/signal-bomber",
    tags: ["bomber", "reflective", "utility"],
    vibe: ["bold", "colorful"],
  },
  {
    id: "storm-drip-tee",
    name: "Storm Drip Tee",
    price: 62.0,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/storm-drip-tee",
    tags: ["drip", "oversized", "graffiti"],
    vibe: ["bold", "graffiti"],
  },
  {
    id: "neutral-letterman",
    name: "Neutral Cut Letterman",
    price: 150.0,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/neutral-letterman",
    tags: ["letterman", "hardware", "stitched"],
    vibe: ["minimal", "retro"],
  },
  {
    id: "chartreuse-doodle-hat",
    name: "Chartreuse Doodle Hat",
    price: 48.0,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/chartreuse-doodle-hat",
    tags: ["cap", "stitching", "vibrant"],
    vibe: ["colorful", "bold"],
  },
  {
    id: "shattered-canvas-snap",
    name: "Shattered Canvas Snapback",
    price: 58.0,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/shattered-canvas-snap",
    tags: ["cap", "graffiti", "contrast"],
    vibe: ["edgy", "loud"],
  },
  {
    id: "tonal-static-tee",
    name: "Tonal Static Tee",
    price: 54.0,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/tonal-static-tee",
    tags: ["tee", "tonal", "soft"],
    vibe: ["minimal"],
  },
  {
    id: "night-drive-utility",
    name: "Night Drive Utility Vest",
    price: 134.0,
    image:
      "https://images.unsplash.com/photo-1499696015813-7d30e2cc5b0e?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/night-drive-utility",
    tags: ["vest", "pockets", "reflective"],
    vibe: ["bold", "gritty"],
  },
  {
    id: "sun-bleached-stencil",
    name: "Sun-Bleached Stencil Tee",
    price: 68.0,
    image:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/products/sun-bleached-stencil",
    tags: ["tee", "sun fading", "wear"],
    vibe: ["colorful", "graffiti"],
  },
];
