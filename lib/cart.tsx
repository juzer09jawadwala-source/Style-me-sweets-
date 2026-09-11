"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProduct, priceFor, VARIANTS, type Variant } from "./products";
import { site } from "./site";

export type CartLine = {
  slug: string;
  variant: Variant;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: string, variant: Variant, qty?: number) => void;
  setQty: (slug: string, variant: Variant, qty: number) => void;
  remove: (slug: string, variant: Variant) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  delivery: number;
  total: number;
  /** Set once the cart has been read from localStorage — avoids hydration flicker. */
  hydrated: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "brownie-atelier.cart.v1";

const sameLine = (a: CartLine, slug: string, variant: Variant) =>
  a.slug === slug && a.variant === variant;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: CartLine[] = JSON.parse(raw);
        // Drop anything whose product no longer exists on the menu.
        setLines(parsed.filter((l) => getProduct(l.slug) && VARIANTS[l.variant]));
      }
    } catch {
      /* corrupt or unavailable storage — start empty */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* private mode / quota — the cart still works for this session */
    }
  }, [lines, hydrated]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const add = useCallback((slug: string, variant: Variant, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => sameLine(l, slug, variant));
      if (existing) {
        return prev.map((l) =>
          sameLine(l, slug, variant) ? { ...l, qty: Math.min(l.qty + qty, 99) } : l
        );
      }
      return [...prev, { slug, variant, qty }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, variant: Variant, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !sameLine(l, slug, variant))
        : prev.map((l) =>
            sameLine(l, slug, variant) ? { ...l, qty: Math.min(qty, 99) } : l
          )
    );
  }, []);

  const remove = useCallback((slug: string, variant: Variant) => {
    setLines((prev) => prev.filter((l) => !sameLine(l, slug, variant)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const { count, subtotal } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const line of lines) {
      const product = getProduct(line.slug);
      if (!product) continue;
      count += line.qty;
      subtotal += priceFor(product, line.variant) * line.qty;
    }
    return { count, subtotal };
  }, [lines]);

  const delivery =
    subtotal === 0 || subtotal >= site.freeDeliveryAbove ? 0 : site.deliveryFee;

  const value: CartContextValue = {
    lines,
    open,
    setOpen,
    add,
    setQty,
    remove,
    clear,
    count,
    subtotal,
    delivery,
    total: subtotal + delivery,
    hydrated,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
