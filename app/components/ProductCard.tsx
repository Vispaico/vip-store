import Image from "next/image";
import Link from "next/link";
import type { AgentProduct } from "@/lib/agent";

type ProductCardProps = {
  product: AgentProduct;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const isExternal = product.url.startsWith("http");

  const content = (
    <>
      <div className="relative h-44 w-full overflow-hidden rounded-2xl">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-white">{product.name}</h3>
          <span className="rounded-full bg-amber-300/15 px-2.5 py-1 text-xs font-semibold text-amber-200">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] uppercase tracking-wide text-white/60"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-amber-200">
          View details
          <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </>
  );

  const className =
    "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 p-4 transition hover:border-amber-300/50 hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)]";

  if (isExternal) {
    return (
      <a href={product.url} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={product.url} className={className}>
      {content}
    </Link>
  );
};
