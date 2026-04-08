import Image from "next/image";

export type AgentProduct = {
  name: string;
  price: number;
  image: string;
  url: string;
};

type ProductCardProps = {
  product: AgentProduct;
};

export const ProductCard = ({ product }: ProductCardProps) => (
  <a
    href={product.url}
    target="_blank"
    rel="noreferrer"
    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-900/60 p-4 transition hover:border-white/40"
  >
    <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-white/5">
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
    <div className="mt-4 flex flex-col gap-1">
      <h3 className="text-base font-semibold text-white">{product.name}</h3>
      <p className="text-sm text-white/60">${product.price.toFixed(2)}</p>
    </div>
  </a>
);
