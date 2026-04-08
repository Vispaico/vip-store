import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "@/app/data/seedProducts";

type ProductModalProps = {
  product: Product;
  onClose: () => void;
};

export const ProductModal = ({ product, onClose }: ProductModalProps) => (
  <motion.div
    className="fixed inset-0 z-40 flex items-end justify-center pb-10 sm:items-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <div className="absolute inset-0 bg-slate-950/70 backdrop-blur" onClick={onClose} />
    <motion.div
      layoutId={product.id}
      className="relative z-10 mx-4 flex max-w-4xl flex-col gap-6 rounded-3xl bg-white/90 p-6 shadow-2xl shadow-slate-900/40 ring-1 ring-slate-900/10 backdrop-blur-lg sm:flex-row"
    >
      <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-96 sm:w-1/2">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500">
              Spotlight
            </p>
            <h3 className="text-2xl font-semibold text-slate-900">
              {product.name}
            </h3>
          </div>
          <button
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <p className="text-lg text-slate-600">{product.description}</p>
        <div className="flex items-center justify-between text-base font-semibold">
          <span>${product.price.toFixed(2)}</span>
          <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  </motion.div>
);
