import { searchProducts } from "@/lib/searchProducts";
import type { Product as RawProduct } from "@/lib/products";

export type AgentProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  url: string;
  tags: string[];
};

const storeBaseUrl = (process.env.NEXT_PUBLIC_STORE_BASE_URL ?? "").replace(
  /\/$/,
  ""
);

const joinStoreUrl = (path: string) =>
  storeBaseUrl
    ? `${storeBaseUrl}${path.startsWith("/") ? "" : "/"}${path}`
    : path;

const buildProductUrl = (product: RawProduct) => {
  if (product.url?.startsWith("http")) {
    return product.url;
  }
  if (product.url?.startsWith("/shop/")) {
    return joinStoreUrl(product.url);
  }
  if (storeBaseUrl) {
    return `${storeBaseUrl}/shop/${product.id}`;
  }
  return `/shop/${product.id}`;
};

export type AgentResponse = {
  reply: string;
  products: AgentProduct[];
};

const toAgentProduct = (p: RawProduct): AgentProduct => ({
  id: p.id,
  name: p.name,
  price: p.price,
  image: p.image,
  url: buildProductUrl(p),
  tags: p.tags,
});

const buildReply = (query: string, products: AgentProduct[]) => {
  if (products.length === 0) {
    return "Hmm, still hunting. Tell me more about the vibe you have in mind.";
  }
  if (!query.trim()) {
    return `Here are a few fresh drops you might like.`;
  }
  return `Got it—${products[0].name} and a few others line up with that vibe.`;
};

export const processAgentMessage = (_sessionId: string, message: string) => {
  const raw = searchProducts(message);
  const products = raw.slice(0, 4).map(toAgentProduct);
  return {
    reply: buildReply(message, products),
    products,
  } as AgentResponse;
};
