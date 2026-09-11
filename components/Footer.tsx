import Link from "next/link";

import { navLinks, site, telHref } from "@/lib/site";
import { enquiryHref } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="relative border-t border-cream-100/10 bg-cocoa-950">
      <div className="shell py-20 md:py-24">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl text-cream-50">{site.brand}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/55">
              {site.tagline} Every box is made the day it ships — no shelves, no
              preservatives, no shortcuts.
            </p>
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-8"
            >
              Order on WhatsApp
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Pages</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-100/65 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Contact</p>
            <ul className="mt-5 space-y-3 text-cream-100/65">
              <li>
                <a
                  href={telHref}
                  className="transition-colors hover:text-gold-400"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-gold-400"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-400"
                >
                  Instagram
                </a>
              </li>
              <li className="pt-2 text-sm text-cream-100/40">
                {site.addressLines.join(" · ")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream-100/10 pt-8 text-[11px] uppercase tracking-[0.16em] text-cream-100/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand}
          </p>
          <p>Made in Mumbai</p>
        </div>
      </div>
    </footer>
  );
}
