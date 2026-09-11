"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

import { WhatsAppIcon, PhoneIcon } from "./FloatingActions";
import { useCart } from "@/lib/cart";
import { getProduct, priceFor, VARIANTS } from "@/lib/products";
import { site, telHref } from "@/lib/site";
import { inr } from "@/lib/utils";
import { orderHref } from "@/lib/whatsapp";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CartDrawer() {
  const {
    lines,
    open,
    setOpen,
    setQty,
    remove,
    clear,
    count,
    subtotal,
    delivery,
    total,
  } = useCart();

  // Escape closes the drawer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const href = orderHref(lines, { subtotal, delivery, total });
  const toFreeDelivery = site.freeDeliveryAbove - subtotal;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-ink/70 backdrop-blur-sm"
            aria-hidden
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your order"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed right-0 top-0 z-[70] flex h-[100dvh] w-full max-w-[460px] flex-col border-l border-cream-100/10 bg-cocoa-950"
          >
            <header className="flex items-center justify-between border-b border-cream-100/10 px-6 py-5">
              <div>
                <p className="eyebrow">Your order</p>
                <p className="mt-1 font-display text-2xl text-cream-50">
                  {count} {count === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-cream-100/20 text-cream-100 transition-colors hover:border-gold-500 hover:text-gold-400"
                aria-label="Close cart"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
                <div
                  className="h-20 w-20 rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(140deg,#4E3123 0%,#1D120C 60%,#0B0706 100%)",
                  }}
                  aria-hidden
                />
                <div>
                  <p className="font-display text-2xl text-cream-50">
                    Nothing in the box yet
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cream-100/60">
                    Everything is baked to order, so the box you build is the box
                    that goes in the oven.
                  </p>
                </div>
                <Link href="/menu" onClick={() => setOpen(false)} className="btn-gold">
                  Browse the menu
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  <ul className="space-y-5">
                    {lines.map((line) => {
                      const product = getProduct(line.slug);
                      if (!product) return null;
                      const unit = priceFor(product, line.variant);
                      return (
                        <li
                          key={`${line.slug}-${line.variant}`}
                          className="flex gap-4 border-b border-cream-100/10 pb-5 last:border-0"
                        >
                          <div
                            className="h-20 w-20 shrink-0 rounded-xl"
                            style={{
                              background: `linear-gradient(140deg, ${product.swatch[0]} 0%, ${product.swatch[1]} 100%)`,
                            }}
                            aria-hidden
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="truncate font-display text-lg text-cream-50">
                                  {product.name}
                                </p>
                                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-cream-100/50">
                                  {VARIANTS[line.variant].label} ·{" "}
                                  {VARIANTS[line.variant].pieces} pc
                                </p>
                              </div>
                              <p className="shrink-0 text-sm tabular-nums text-gold-400">
                                {inr(unit * line.qty)}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center rounded-full border border-cream-100/20">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setQty(line.slug, line.variant, line.qty - 1)
                                  }
                                  className="grid h-8 w-9 place-items-center text-cream-100 transition-colors hover:text-gold-400"
                                  aria-label={`Decrease ${product.name}`}
                                >
                                  −
                                </button>
                                <span className="w-6 text-center text-sm tabular-nums">
                                  {line.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setQty(line.slug, line.variant, line.qty + 1)
                                  }
                                  className="grid h-8 w-9 place-items-center text-cream-100 transition-colors hover:text-gold-400"
                                  aria-label={`Increase ${product.name}`}
                                >
                                  +
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => remove(line.slug, line.variant)}
                                className="text-[11px] uppercase tracking-[0.16em] text-cream-100/40 transition-colors hover:text-velvet"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <button
                    type="button"
                    onClick={clear}
                    className="mt-6 text-[11px] uppercase tracking-[0.16em] text-cream-100/35 transition-colors hover:text-cream-100/70"
                  >
                    Clear box
                  </button>
                </div>

                <footer className="border-t border-cream-100/10 bg-cocoa-900/60 px-6 py-6">
                  {toFreeDelivery > 0 && (
                    <p className="mb-4 rounded-lg bg-gold-500/10 px-3 py-2 text-[12px] text-gold-400">
                      Add {inr(toFreeDelivery)} more for free delivery.
                    </p>
                  )}

                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between text-cream-100/70">
                      <dt>Subtotal</dt>
                      <dd className="tabular-nums">{inr(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between text-cream-100/70">
                      <dt>Delivery</dt>
                      <dd className="tabular-nums">
                        {delivery === 0 ? "Free" : inr(delivery)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-cream-100/10 pt-3 font-display text-xl text-cream-50">
                      <dt>Total</dt>
                      <dd className="tabular-nums">{inr(total)}</dd>
                    </div>
                  </dl>

                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa mt-5 w-full"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Order on WhatsApp
                  </a>

                  <a href={telHref} className="btn-ghost mt-3 w-full">
                    <PhoneIcon className="h-4 w-4" />
                    Call {site.phoneDisplay}
                  </a>

                  <p className="mt-4 text-center text-[11px] leading-relaxed text-cream-100/40">
                    Tapping the button opens WhatsApp with your order already
                    written out. Payment is confirmed on chat — UPI or cash on
                    delivery.
                  </p>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
