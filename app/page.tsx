import Link from "next/link";

import HeroSequence from "@/components/HeroSequence";
import MapEmbed from "@/components/MapEmbed";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { Reveal, RevealWords } from "@/components/Reveal";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

const process = [
  {
    step: "01",
    title: "You order",
    body: "Build a box on the menu and send it over WhatsApp. No account, no checkout form, no card details on a stranger's server.",
  },
  {
    step: "02",
    title: "We bake",
    body: "Your box goes into the oven the same day it ships. Couverture chocolate, cultured butter, nothing from a premix bag.",
  },
  {
    step: "03",
    title: "It arrives warm",
    body: "Delivered across Mumbai the same evening, boxed with a butter-paper lining and a card if you're gifting it.",
  },
];

const proof = [
  {
    quote:
      "I've ordered from every bakery in a five-kilometre radius. This is the only walnut brownie I've re-ordered the same week.",
    name: "Aditi R.",
    place: "Byculla",
  },
  {
    quote:
      "Ordered the milk chocolate box for my mother's birthday. The white chocolate drizzle got its own photo on the family group.",
    name: "Faiz M.",
    place: "Colaba",
  },
  {
    quote:
      "The eggless one is genuinely as good as the regular. I've stopped explaining that it's eggless.",
    name: "Sneha K.",
    place: "Dadar",
  },
];

export default function HomePage() {
  const signatures = products.filter((p) => p.bestseller || p.slug === "red-velvet");

  return (
    <>
      <HeroSequence />

      <Marquee
        items={[
          "Baked to order",
          "Couverture chocolate",
          "No preservatives",
          "Same-day Mumbai delivery",
          "Eggless options",
        ]}
      />

      {/* Manifesto */}
      <section className="shell py-28 md:py-40">
        <div className="grid gap-14 lg:grid-cols-[0.4fr_1fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">The idea</p>
          </Reveal>
          <div>
            <h2 className="display text-[clamp(2rem,5.2vw,4rem)] text-cream-50">
              <RevealWords text="One person, one oven, and a refusal to bake anything that has to sit on a shelf." />
            </h2>
            <Reveal delay={1}>
              <p className="mt-10 max-w-2xl text-base leading-relaxed text-cream-100/60 md:text-lg">
                {site.brand} started the way most good kitchens do — with one
                recipe, tested far too many times. We began with the chocolate
                walnut brownie and refused to add a second flavour until the
                first one was right. Today there are six. Cakes, cookies and
                celebration bakes are next, and they&apos;ll arrive the same way:
                only when they&apos;re ready.
              </p>
            </Reveal>
            <Reveal delay={2}>
              <Link href="/about" className="btn-ghost mt-10">
                Read the full story
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Signatures */}
      <section className="border-y border-cream-100/10 bg-cocoa-950/50 py-28 md:py-36">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="eyebrow">Signatures</p>
              </Reveal>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.8rem)] text-cream-50">
                <RevealWords text="The three we're known for." />
              </h2>
            </div>
            <Reveal delay={1}>
              <Link href="/menu" className="btn-ghost">
                All six flavours
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {signatures.map((product, i) => (
              <ProductCard key={product.slug} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="shell py-28 md:py-36">
        <Reveal>
          <p className="eyebrow">How it works</p>
        </Reveal>
        <h2 className="display mt-5 max-w-2xl text-[clamp(2rem,5vw,3.8rem)] text-cream-50">
          <RevealWords text="Three steps. No checkout maze." />
        </h2>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-cream-100/10 bg-cream-100/10 md:grid-cols-3">
          {process.map((item, i) => (
            <Reveal as="li" key={item.step} delay={i} className="bg-ink p-8 md:p-10">
              <span className="font-display text-5xl text-gold-500/40">
                {item.step}
              </span>
              <h3 className="mt-6 font-display text-2xl text-cream-50">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-100/60">
                {item.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Proof */}
      <section className="border-t border-cream-100/10 bg-cocoa-950/50 py-28 md:py-36">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">What people say</p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {proof.map((item, i) => (
              <Reveal
                key={item.name}
                delay={i}
                className="flex flex-col justify-between rounded-2xl border border-cream-100/10 p-8"
              >
                <p className="font-display text-xl leading-snug text-cream-50">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-gold-500">
                  {item.name} · {item.place}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MapEmbed />

      {/* Closing CTA */}
      <section className="relative overflow-hidden border-t border-cream-100/10 grain">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(100% 120% at 50% 100%, #4E3123 0%, #1D120C 50%, #0B0706 100%)",
          }}
        />
        <div className="shell relative py-32 text-center md:py-44">
          <h2 className="display mx-auto max-w-4xl text-[clamp(2.4rem,7vw,5.5rem)] text-cream-50">
            <RevealWords text="Order today. Eat it tonight." />
          </h2>
          <Reveal delay={1}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <Link href="/menu" className="btn-gold">
                Build your box
              </Link>
              <a href={`tel:+${site.phoneE164}`} className="btn-ghost">
                Call {site.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
