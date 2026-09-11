"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useCart } from "@/lib/cart";
import { navLinks, site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const { count, setOpen, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-cream-100/10 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent"
        )}
      >
        <nav className="shell flex h-[72px] items-center justify-between">
          <Link
            href="/"
            className="group flex items-baseline gap-2"
            aria-label={`${site.brand} — home`}
          >
            <span className="font-display text-lg tracking-[-0.01em] text-cream-50">
              {site.brand}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-gold-500 transition-transform duration-300 group-hover:scale-150 sm:block" />
          </Link>

          <ul className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative text-[12px] uppercase tracking-[0.2em] transition-colors duration-300",
                      active
                        ? "text-gold-400"
                        : "text-cream-100/70 hover:text-cream-50"
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1.5 left-0 h-px w-full bg-gold-500"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className="hidden text-[12px] uppercase tracking-[0.2em] text-cream-100/70 transition-colors hover:text-gold-400 lg:block"
            >
              {site.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative ml-2 flex h-11 items-center gap-2.5 rounded-full border border-cream-100/20 px-5 text-[12px] uppercase tracking-[0.18em] text-cream-100 transition-colors hover:border-gold-500 hover:text-gold-400"
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            >
              Cart
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold-500 px-1 text-[10px] font-semibold text-ink tabular-nums">
                {hydrated ? count : 0}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="ml-1 grid h-11 w-11 place-items-center rounded-full border border-cream-100/20 md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={cn(
                    "absolute left-0 h-px w-4 bg-cream-100 transition-transform duration-300",
                    menuOpen ? "top-1.5 rotate-45" : "top-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-px w-4 bg-cream-100 transition-transform duration-300",
                    menuOpen ? "top-1.5 -rotate-45" : "top-3"
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink/97 backdrop-blur-xl md:hidden"
          >
            <div className="shell flex h-full flex-col justify-center gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                >
                  <Link
                    href={link.href}
                    className="display block py-3 text-[13vw] text-cream-50"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <a
                href={telHref}
                className="mt-10 text-[12px] uppercase tracking-[0.2em] text-gold-400"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
