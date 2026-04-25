import Link from "next/link";
import { CatalogItem, Category, CATEGORY_META } from "@/types";
import { ItemCard } from "./ItemCard";

interface CategorySectionProps {
  category: Category;
  items: CatalogItem[];
  index?: number;
}

export function CategorySection({
  category,
  items,
  index = 0,
}: CategorySectionProps) {
  const meta = CATEGORY_META[category];

  return (
    <section
      className="mb-20 animate-fade-up"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "both" }}
    >
      {/* Section header */}
      <div className="flex items-end justify-between mb-6 pb-4 border-b border-border relative">
        {/* Accent line */}
        <div
          className="absolute bottom-[-1px] left-0 w-16 h-[1px]"
          style={{ background: meta.color }}
        />

        <div className="flex items-baseline gap-4">
          <h2
            className="font-display text-5xl md:text-6xl tracking-[3px] leading-none"
          >
            {category.toUpperCase()}
          </h2>
          <span className="font-mono text-xs text-muted tracking-widest">
            {items.length} ITEMS
          </span>
        </div>

        <div className="flex items-center gap-4">
          <p
            className="hidden md:block font-mono text-xs italic"
            style={{ color: meta.color }}
          >
            {meta.tagline}
          </p>
          <Link
            href={`/category/${category.toLowerCase()}`}
            className="font-mono text-[10px] tracking-widest uppercase px-4 py-2 border border-border text-muted hover:border-accent hover:text-accent transition-colors"
          >
            View All →
          </Link>
        </div>
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
        {items.map((item, i) => (
          <div key={item.itemname} className="bg-bg">
            <ItemCard item={item} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
