import type { Metadata } from "next";
import Link from "next/link";

import MapEmbed from "@/components/MapEmbed";
import Marquee from "@/components/Marquee";
import { Reveal, RevealWords } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `The story behind ${site.brand} — a one-person Mumbai kitchen that started with a single brownie recipe and refused to add a second until the first was right.`,
};

const timeline = [
  {
    year: "The start",
    title: "One recipe, forty-one tries",
    body: "It began as a weekend obsession: getting a brownie that was fudgy in the centre without being raw, with a paper-thin crackle on top. Forty-one batches later, the chocolate walnut recipe stopped changing.",
  },
  {
    year: "The first orders",
    title: "Friends, then their friends",
    body: "The first boxes went to neighbours who insisted on paying. Word moved faster than any advertising could have. Within a few months the oven was running most days of the week.",
  },
  {
    year: "Today",
    title: "Six flavours, baked to order",
    body: "Nothing is baked in advance. Every box goes into the oven after the order lands, which is why we cap the number of boxes per day instead of stocking a display case.",
  },
  {
    year: "Next",
    title: "Cakes, cookies, celebration bakes",
    body: "The rest of the bakery is coming — tea cakes, cookies, and custom celebration bakes. Each one gets the same treatment: it goes on the menu only when it's better than what you can already buy nearby.",
  },
];

const values = [
  {
    title: "Couverture, not compound",
    body: "Real cocoa butter chocolate. It costs more and it behaves worse in Mumbai humidity, and it is the entire difference in how a brownie melts.",
  },
  {
    title: "Baked to order, always",
    body: "No preservatives, no shelf life padding, no day-old inventory quietly sold as fresh. If we're sold out for the day, we say so.",
  },
  {
    title: "A number, not a helpdesk",
    body: "You order from a person. Same number on the website, on WhatsApp, and on the box — and the person who bakes it is the person who answers it.",
  },
  {
    title: "Small on purpose",
    body: "Capacity is capped daily. Growing past what one oven can do properly is the fastest way to become every other bakery.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden grain">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(110% 90% at 70% 0%, #4E3123 0%, #1D120C 45%, #0B0706 100%)",
          }}
        />
        <div className="shell relative pb-24 pt-40 md:pb-32 md:pt-56">
          <Reveal>
            <p className="eyebrow">About</p>
          </Reveal>
          <h1 className="display mt-6 max-w-4xl text-[clamp(2.6rem,8vw,6.5rem)] text-cream-50">
            <RevealWords text="We only sell what we'd happily eat cold, standing at the counter." />
          </h1>
          <Reveal delay={2}>
            <p className="mt-10 max-w-xl text-base leading-relaxed text-cream-100/60 md:text-lg">
              {site.brand} is a small home kitchen in Mumbai run by one baker.
              Six brownies on the menu today, the rest of the bakery on its way.
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={[
          "One baker",
          "One oven",
          "Six flavours",
          "Capped daily capacity",
          "Nothing baked in advance",
        ]}
      />

      {/* Timeline */}
      <section className="shell py-28 md:py-36">
        <div className="grid gap-14 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">The story</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="display mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] text-cream-50">
                From a weekend habit to a waiting list.
              </h2>
            </Reveal>
          </div>

          <ol className="space-y-px">
            {timeline.map((item, i) => (
              <Reveal
                as="li"
                key={item.year}
                delay={i}
                className="border-t border-cream-100/10 py-9 last:border-b"
              >
                <div className="grid gap-4 md:grid-cols-[180px_1fr] md:gap-10">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-gold-500">
                    {item.year}
                  </p>
                  <div>
                    <h3 className="font-display text-2xl text-cream-50 md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream-100/60 md:text-base">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-cream-100/10 bg-cocoa-950/50 py-28 md:py-36">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">What we won&apos;t compromise on</p>
          </Reveal>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2rem,5vw,3.6rem)] text-cream-50">
            <RevealWords text="Four rules the kitchen runs on." />
          </h2>

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-cream-100/10 bg-cream-100/10 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i} className="bg-ink p-8 md:p-12">
                <h3 className="font-display text-2xl text-cream-50">
                  {value.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-cream-100/60">
                  {value.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="shell py-24 md:py-32">
        <dl className="grid gap-12 sm:grid-cols-3">
          {[
            { value: "41", label: "Test batches before flavour one" },
            { value: "6", label: "Flavours on the menu today" },
            { value: "0", label: "Preservatives, in anything" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i} className="text-center sm:text-left">
              <dt className="display text-[clamp(3.5rem,9vw,6rem)] text-gold-500">
                {stat.value}
              </dt>
              <dd className="mt-2 text-[11px] uppercase tracking-[0.16em] text-cream-100/50">
                {stat.label}
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <MapEmbed />

      <section className="border-t border-cream-100/10 py-24 text-center md:py-32">
        <div className="shell">
          <h2 className="display text-[clamp(2rem,5.5vw,4rem)] text-cream-50">
            <RevealWords text="Enough reading. Try one." />
          </h2>
          <Reveal delay={1}>
            <Link href="/menu" className="btn-gold mt-10">
              See the menu
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
