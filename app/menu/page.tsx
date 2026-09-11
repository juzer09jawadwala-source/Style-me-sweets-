import type { Metadata } from "next";

import MapEmbed from "@/components/MapEmbed";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { Reveal, RevealWords } from "@/components/Reveal";
import { products } from "@/lib/products";
import { site, telHref } from "@/lib/site";
import { inr } from "@/lib/utils";
import { enquiryHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Six small-batch brownies: chocolate walnut, Belgian milk with white chocolate drizzle, red velvet, triple chocolate fudge, Biscoff cheesecake and an eggless classic. Order on WhatsApp.",
};

const faqs = [
  {
    q: "How do I actually pay?",
    a: "Build your box, tap “Order on WhatsApp”, and the itemised order opens in your chat. We confirm the slot and send a UPI link — or you can pay cash on delivery.",
  },
  {
    q: "How fresh is it?",
    a: "Nothing is baked in advance. Your box goes into the oven after the order is confirmed, and brownies are at their best within three days at room temperature.",
  },
  {
    q: "Do you deliver across Mumbai?",
    a: `Yes, same-day where the slot allows. Delivery is ${inr(site.deliveryFee)}, and free on orders above ${inr(site.freeDeliveryAbove)}.`,
  },
  {
    q: "Can I mix flavours in one box?",
    a: "Always. Add the pieces you want and mention the split in the WhatsApp message — we pack mixed boxes at no extra cost.",
  },
  {
    q: "Do you take bulk and corporate orders?",
    a: "Yes — hampers, festival gifting and event boxes. Call or WhatsApp at least 48 hours ahead so we can block oven time.",
  },
];

export default function MenuPage() {
  return (
    <>
      <section className="relative overflow-hidden grain">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(110% 90% at 30% 0%, #5A3520 0%, #1D120C 45%, #0B0706 100%)",
          }}
        />
        <div className="shell relative pb-20 pt-40 md:pb-28 md:pt-56">
          <Reveal>
            <p className="eyebrow">The menu</p>
          </Reveal>
          <h1 className="display mt-6 max-w-4xl text-[clamp(2.6rem,8vw,6.5rem)] text-cream-50">
            <RevealWords text="Six brownies. Build any box you like." />
          </h1>
          <Reveal delay={2}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-cream-100/60">
              Pick a size, add to your box, and send it over WhatsApp. Mixed
              boxes cost the same as single-flavour ones.
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={[
          `Free delivery above ${inr(site.freeDeliveryAbove)}`,
          "Mixed boxes at no extra cost",
          "Eggless available",
          "Same-day Mumbai delivery",
        ]}
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </div>

        <Reveal delay={1}>
          <div className="mt-16 flex flex-col items-center gap-5 rounded-2xl border border-cream-100/10 bg-cocoa-950/60 p-10 text-center md:p-14">
            <p className="eyebrow">Something bigger?</p>
            <h2 className="display max-w-2xl text-[clamp(1.8rem,4.5vw,3rem)] text-cream-50">
              Hampers, corporate gifting and celebration orders.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-cream-100/60">
              Tell us the headcount and the date. We&apos;ll put together a box,
              a price and a delivery slot — usually within the hour.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <a
                href={enquiryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                WhatsApp for a quote
              </a>
              <a href={telHref} className="btn-ghost">
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="border-t border-cream-100/10 bg-cocoa-950/50 py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.4fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">Good to know</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="display mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] text-cream-50">
                Questions we get every week.
              </h2>
            </Reveal>
          </div>

          <div>
            {faqs.map((faq, i) => (
              <Reveal key={faq.q} delay={i}>
                <details className="group border-b border-cream-100/10 py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                    <span className="font-display text-xl text-cream-50 md:text-2xl">
                      {faq.q}
                    </span>
                    <span
                      className="shrink-0 text-gold-500 transition-transform duration-300 group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream-100/60">
                    {faq.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MapEmbed />
    </>
  );
}
