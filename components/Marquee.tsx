export default function Marquee({ items }: { items: string[] }) {
  // Rendered twice so the -50% translate loops seamlessly.
  const loop = [...items, ...items];

  return (
    <div className="hairline border-b border-cream-100/10 py-6">
      <div className="relative flex overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-14 pr-14">
          {loop.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex shrink-0 items-center gap-14 text-[12px] uppercase tracking-widest2 text-cream-100/45"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-gold-500" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
