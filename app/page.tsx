import { CATALOG_DATA } from "@/lib/data";
import { CATEGORIES, CATEGORY_META } from "@/types";
import { CategorySection } from "@/components/CategorySection";
import { SearchBar } from "@/components/SearchBar";
import Link from "next/link";

export default function HomePage() {
  const categorizedData = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = CATALOG_DATA.filter((item) => item.category === cat);
      return acc;
    },
    {} as Record<string, typeof CATALOG_DATA>
  );

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 md:px-10 max-w-[1600px] mx-auto relative overflow-hidden">
        {/* Background large text */}
        <div
          className="absolute -top-4 -right-8 font-display text-[20vw] leading-none text-white/[0.02] pointer-events-none select-none"
          aria-hidden
        >
          KAT
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-accent" />
            <span className="font-mono text-[10px] tracking-[4px] uppercase text-accent">
              Curated Collection — 2025
            </span>
          </div>

          <h1 className="font-display text-[clamp(72px,12vw,160px)] leading-[0.88] tracking-[2px] mb-6">
            EVERY
            <br />
            <span className="text-accent">THING.</span>
          </h1>

          <p className="font-body text-text-secondary text-base max-w-lg leading-relaxed mb-10 font-light">
            A multi-category showcase of machines, devices, and vehicles.
            Browse by category or search the full collection.
          </p>

          {/* Search */}
          <div className="mb-10 max-w-md">
            <SearchBar />
          </div>

          {/* Category stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
            {CATEGORIES.map((cat) => {
              const meta = CATEGORY_META[cat];
              const count = categorizedData[cat]?.length ?? 0;
              return (
                <Link
                  key={cat}
                  href={`/category/${cat.toLowerCase()}`}
                  className="group bg-surface p-5 hover:bg-surface2 transition-colors relative overflow-hidden"
                >
                  <div
                    className="absolute inset-x-0 bottom-0 h-[2px] transition-all duration-500 opacity-0 group-hover:opacity-100"
                    style={{ background: meta.color }}
                  />
                  <div className="text-3xl mb-3">{meta.icon}</div>
                  <div className="font-display text-2xl tracking-[2px] mb-1">
                    {cat.toUpperCase()}
                  </div>
                  <div className="font-mono text-[10px] text-muted tracking-wider">
                    {count} ITEMS
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Marquee divider */}
      <div className="overflow-hidden border-y border-border py-3 mb-16 bg-surface">
        <div className="animate-marquee whitespace-nowrap flex gap-12 font-display text-sm tracking-[4px] text-muted">
          {Array(6)
            .fill(
              ["CARS", "BIKES", "PHONES", "COMPUTERS", "PREMIUM", "CATALOG"]
            )
            .flat()
            .map((word, i) => (
              <span key={i} className="inline-flex items-center gap-12">
                {word}
                <span className="text-accent">✦</span>
              </span>
            ))}
        </div>
      </div>

      {/* Category sections */}
      <div className="px-6 md:px-10 max-w-[1600px] mx-auto pb-24">
        {CATEGORIES.map((cat, i) => (
          <CategorySection
            key={cat}
            category={cat}
            items={categorizedData[cat] ?? []}
            index={i}
          />
        ))}
      </div>
    </>
  );
}
