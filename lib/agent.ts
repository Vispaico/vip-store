import { searchProducts } from "@/lib/searchProducts";
import type { Product as RawProduct } from "@/lib/products";

export type AgentProduct = {
  name: string;
  price: number;
  image: string;
  url: string;
};

export type AgentResponse = {
  reply: string;
  products: AgentProduct[];
};

const toAgentProduct = (p: RawProduct): AgentProduct => ({
  name: p.name,
  price: p.price,
  image: p.image,
  url: p.url,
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
  const products = raw.slice(0, 5).map(toAgentProduct);
  return {
    reply: buildReply(message, products),
    products,
  } as AgentResponse;
};
