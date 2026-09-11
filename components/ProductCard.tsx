"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { useCart } from "@/lib/cart";
import { priceFor, VARIANTS, type Product, type Variant } from "@/lib/products";
import { cn, inr } from "@/lib/utils";

const ORDER: Variant[] = ["single", "box4", "box9"];

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add } = useCart();
  const [variant, setVariant] = useState<Variant>("box4");
  const price = priceFor(product, variant);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-cream-100/10 bg-cocoa-950/60 transition-colors duration-500 hover:border-gold-500/40"
    >
      {/* Product visual. Drop a photo at product.image and it replaces the gradient. */}
      <div className="relative aspect-[4/3] overflow-hidden grain">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            loading="lazy"
          />
        ) : (
          <div
            className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            style={{
              background: `radial-gradient(120% 100% at 30% 20%, ${product.swatch[0]} 0%, ${product.swatch[1]} 70%)`,
            }}
            aria-hidden
          />
        )}

        <div className="absolute left-4 top-4 flex gap-2">
          {product.bestseller && (
            <span className="rounded-full bg-gold-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
              Bestseller
            </span>
          )}
          {product.eggless && (
            <span className="rounded-full border border-cream-100/40 bg-ink/60 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-cream-100 backdrop-blur">
              Eggless
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl leading-tight text-cream-50">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-gold-500/80">{product.short}</p>
        <p className="mt-4 text-sm leading-relaxed text-cream-100/60">
          {product.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {product.notes.map((note) => (
            <li
              key={note}
              className="rounded-full border border-cream-100/12 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-cream-100/55"
            >
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <div className="flex gap-2" role="group" aria-label="Choose box size">
            {ORDER.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setVariant(key)}
                aria-pressed={variant === key}
                className={cn(
                  "flex-1 rounded-lg border px-2 py-2.5 text-[11px] uppercase tracking-[0.12em] transition-all duration-300",
                  variant === key
                    ? "border-gold-500 bg-gold-500/10 text-gold-400"
                    : "border-cream-100/12 text-cream-100/55 hover:border-cream-100/30"
                )}
              >
                {VARIANTS[key].label}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-3xl text-cream-50 tabular-nums">
                {inr(price)}
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream-100/40">
                {inr(Math.round(price / VARIANTS[variant].pieces))} per piece
              </p>
            </div>
            <button
              type="button"
              onClick={() => add(product.slug, variant)}
              className="btn-gold !px-6 !py-3"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
