import { notFound } from "next/navigation";
import { CATEGORIES, CATEGORY_META, Category } from "@/types";
import { getItemsByCategory } from "@/lib/utils";
import { ItemCard } from "@/components/ItemCard";
import Link from "next/link";

interface PageProps {
  params: { category: string };
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.toLowerCase() }));
}

export function generateMetadata({ params }: PageProps) {
  const cat = CATEGORIES.find((c) => c.toLowerCase() === params.category);
  if (!cat) return { title: "Not Found" };
  return {
    title: `${cat} — KATALOG`,
    description: CATEGORY_META[cat].tagline,
  };
}

export default function CategoryPage({ params }: PageProps) {
  const cat = CATEGORIES.find(
    (c) => c.toLowerCase() === params.category
  ) as Category | undefined;

  if (!cat) notFound();

  const items = getItemsByCategory(cat);
  const meta = CATEGORY_META[cat];

  return (
    <div className="pt-24 pb-24 px-6 md:px-10 max-w-[1600px] mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-muted mb-12">
        <Link href="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <span>/</span>
        <span style={{ color: meta.color }}>{cat}</span>
      </div>

      {/* Category hero header */}
      <div className="mb-12 relative overflow-hidden">
        <div
          className="absolute -top-6 -left-4 font-display text-[20vw] leading-none pointer-events-none select-none"
          style={{ color: `${meta.color}08` }}
          aria-hidden
        >
          {cat[0]}
        </div>

        <div className="relative z-10">
          <div className="text-5xl mb-4">{meta.icon}</div>
          <h1
            className="font-display text-[clamp(60px,10vw,120px)] leading-none tracking-[3px] mb-3"
          >
            {cat.toUpperCase()}
          </h1>
          <p
            className="font-mono text-sm italic mb-2"
            style={{ color: meta.color }}
          >
            {meta.tagline}
          </p>
          <p className="font-mono text-xs text-muted tracking-widest">
            {items.length} ITEMS IN COLLECTION
          </p>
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

      {/* Back */}
      <div className="mt-16 pt-8 border-t border-border">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-muted hover:text-accent transition-colors"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to All Categories
        </Link>
      </div>
    </div>
  );
}
