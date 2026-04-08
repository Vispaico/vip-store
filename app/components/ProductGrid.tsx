import { ProductCard } from "@/app/components/ProductCard";
import type { AgentProduct } from "@/lib/agent";

type ProductGridProps = {
  products: AgentProduct[];
};

export const ProductGrid = ({ products }: ProductGridProps) => {
  return (
    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {products.slice(0, 5).map((p) => (
        <ProductCard key={p.url} product={p} />
      ))}
    </div>
  );
};
