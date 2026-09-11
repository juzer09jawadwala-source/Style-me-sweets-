import { mapDirectionsHref, mapEmbedSrc, site, telHref } from "@/lib/site";
import { enquiryHref } from "@/lib/whatsapp";

/**
 * Google Maps without an API key or billing account — the free embed endpoint.
 * Change `site.mapQuery` to move the pin.
 */
export default function MapEmbed() {
  return (
    <section id="visit" className="shell py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow">Find us</p>
          <h2 className="display mt-5 text-[clamp(2.2rem,5vw,3.6rem)] text-cream-50">
            Baked in Mumbai,
            <br />
            delivered the same day.
          </h2>

          <dl className="mt-10 space-y-7">
            <div>
              <dt className="eyebrow">Kitchen</dt>
              <dd className="mt-2 text-cream-100/70">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Hours</dt>
              <dd className="mt-2 space-y-1 text-cream-100/70">
                {site.hours.map((h) => (
                  <span key={h.day} className="flex justify-between gap-6 sm:max-w-xs">
                    <span>{h.day}</span>
                    <span className="tabular-nums text-cream-100/50">{h.time}</span>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Direct line</dt>
              <dd className="mt-2">
                <a
                  href={telHref}
                  className="font-display text-2xl text-cream-50 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
                >
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa"
            >
              WhatsApp us
            </a>
            <a
              href={mapDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Get directions
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-cream-100/10">
          <iframe
            title={`Map to ${site.brand}`}
            src={mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full lg:h-full lg:min-h-[520px]"
            style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) saturate(0.7)" }}
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
