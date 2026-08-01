import { Product, products } from "@/lib/products";

type SearchFilters = {
  vibes?: string[];
};

const vibeMappings: Record<string, string[]> = {
  edgy: ["dark", "graffiti", "edgy"],
  minimal: ["minimal", "neutral", "tonal"],
  bold: ["colorful", "loud", "bold"],
  loud: ["colorful", "graffiti"],
  dark: ["dark", "gritty"],
};

const normalizeInput = (value: string) => value.trim().toLowerCase();

const scoreProduct = (
  product: Product,
  normalizedQuery: string,
  filters?: SearchFilters
) => {
  let score = 0;

  if (filters?.vibes) {
    const matchedVibes = product.vibe.filter((v) =>
      filters.vibes?.includes(v)
    );
    score += matchedVibes.length * 2;
  }

  const normalizedName = normalizeInput(product.name);
  if (normalizedName.includes(normalizedQuery)) {
    score += 1;
  }

  const normalizedTags = product.tags.map((tag) => normalizeInput(tag));
  if (normalizedTags.some((tag) => normalizedQuery.includes(tag))) {
    score += 1;
  }

  return score;
};

export const searchProducts = (query: string, filters?: SearchFilters) => {
  const normalizedQuery = normalizeInput(query);
  const keywordVibes = Object.entries(vibeMappings).reduce<string[]>(
    (acc, [keyword, vibes]) => {
      if (normalizedQuery.includes(keyword)) {
        return [...acc, ...vibes];
      }
      return acc;
    },
    []
  );

  const appliedFilters: SearchFilters = {
    vibes: filters?.vibes
      ? [...new Set([...filters.vibes, ...keywordVibes])]
      : keywordVibes,
  };

  return [...products]
    .map((product) => ({
      product,
      score: scoreProduct(product, normalizedQuery, appliedFilters),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ product }) => product);
};
