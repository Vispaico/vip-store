import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 py-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-semibold text-white/70 transition hover:text-white"
          >
            ← Back to chat
          </Link>
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            Vispea drop
          </span>
        </div>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </div>

          <div className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold">{product.name}</h1>
              <p className="text-sm text-white/70">
                Limited-run streetwear with bold graffiti energy and gallery-grade
                print quality.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-wide text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-2xl font-semibold">
                ${product.price.toFixed(2)}
              </span>
              <span className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-semibold text-amber-200">
                In stock
              </span>
            </div>

            <div className="mt-auto flex flex-col gap-3">
              <button className="rounded-2xl bg-amber-300 px-4 py-3 text-sm font-semibold text-slate-900">
                Add to cart
              </button>
              <Link
                href="/"
                className="text-center text-sm font-semibold text-white/70 transition hover:text-white"
              >
                Keep browsing
              </Link>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold">Style notes</h2>
          <ul className="mt-3 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
            <li>• Oversized cut with comfortable weight</li>
            <li>• Photo-real graffiti print on premium cotton</li>
            <li>• Pairs well with neutral cargos or statement sneakers</li>
            <li>• Limited to this season’s capsule drop</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
