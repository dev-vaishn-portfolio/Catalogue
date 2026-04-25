import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getItemBySlug, getRelatedItems, encodeItemSlug } from "@/lib/utils";
import { CATALOG_DATA } from "@/lib/data";
import { CATEGORY_META } from "@/types";
import { ItemCard } from "@/components/ItemCard";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return CATALOG_DATA.map((item) => ({
    slug: encodeItemSlug(item.itemname),
  }));
}

export function generateMetadata({ params }: PageProps) {
  const item = getItemBySlug(params.slug);
  if (!item) return { title: "Not Found" };
  return {
    title: `${item.itemname} — KATALOG`,
    description: `${item.category} · ${item.itemprops.map((p) => `${p.label}: ${p.value}`).join(" · ")}`,
  };
}

export default function ItemPage({ params }: PageProps) {
  const item = getItemBySlug(params.slug);
  if (!item) notFound();

  const meta = CATEGORY_META[item.category];
  const related = getRelatedItems(item);
  const itemIndex = CATALOG_DATA.indexOf(item) + 1;

  return (
    <div className="pt-16 min-h-screen">
      {/* Breadcrumb */}
      <div className="px-6 md:px-10 max-w-[1600px] mx-auto pt-8 pb-4">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-muted">
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/category/${item.category.toLowerCase()}`}
            className="hover:text-accent transition-colors"
            style={{ color: meta.color }}
          >
            {item.category}
          </Link>
          <span>/</span>
          <span className="text-text-secondary truncate max-w-[150px]">
            {item.itemname}
          </span>
        </div>
      </div>

      {/* Main layout: image + info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left: Image */}
        <div className="relative bg-surface2 overflow-hidden min-h-[50vh] lg:min-h-[80vh]">
          <Image
            src={item.image}
            alt={item.itemname}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/40" />

          {/* Large index number */}
          <div
            className="absolute bottom-6 left-6 font-display text-[100px] leading-none pointer-events-none select-none"
            style={{ color: `${meta.color}12` }}
          >
            {String(itemIndex).padStart(2, "0")}
          </div>

          {/* Category badge on image */}
          <div className="absolute top-6 left-6">
            <span
              className="font-mono text-[10px] tracking-[3px] uppercase px-3 py-1.5"
              style={{
                background: meta.color,
                color: "#000",
              }}
            >
              {item.category}
            </span>
          </div>
        </div>

        {/* Right: Details */}
        <div
          className="bg-surface border-l border-border flex flex-col justify-center
                        px-8 md:px-12 py-12"
        >
          {/* Item name */}
          <h1 className="font-display text-[clamp(40px,5vw,72px)] leading-[0.92] tracking-[2px] mb-6">
            {item.itemname.toUpperCase()}
          </h1>

          {/* Tagline */}
          <p
            className="font-mono text-xs italic mb-8"
            style={{ color: meta.color }}
          >
            {meta.tagline}
          </p>

          <div
            className="w-10 h-px mb-8"
            style={{ background: meta.color }}
          />

          {/* Specs */}
          <div className="mb-2">
            <p className="font-mono text-[10px] tracking-[3px] uppercase text-muted mb-4">
              Specifications
            </p>

            <div className="divide-y divide-border">
              {item.itemprops.map((prop, i) => (
                <div
                  key={prop.label}
                  className="flex items-center py-4 group/row animate-slide-right"
                  style={{ animationDelay: `${i * 0.07}s`, animationFillMode: "both" }}
                >
                  <div className="w-2/5 font-mono text-xs tracking-widest uppercase text-muted group-hover/row:text-text-secondary transition-colors">
                    {prop.label}
                  </div>
                  <div className="w-px h-4 bg-border mx-4" />
                  <div className="flex-1 font-body text-base text-text-primary font-medium">
                    {prop.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-6 pt-6 border-t border-border flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: meta.color }}
            />
            <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
              {item.itemprops.length} spec
              {item.itemprops.length !== 1 ? "s" : ""} listed
            </span>
          </div>

          {/* Back button */}
          <div className="mt-8">
            <Link
              href={`/category/${item.category.toLowerCase()}`}
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase
                         px-5 py-3 border border-border text-muted hover:border-accent hover:text-accent
                         transition-all duration-200 group/btn"
            >
              <svg
                className="w-3 h-3 transition-transform group-hover/btn:-translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              More {item.category}
            </Link>
          </div>
        </div>
      </div>

      {/* Related items */}
      {related.length > 0 && (
        <section className="px-6 md:px-10 max-w-[1600px] mx-auto py-16 border-t border-border">
          <div className="flex items-baseline gap-4 mb-8">
            <h2 className="font-display text-3xl tracking-[3px] text-muted">
              MORE {item.category.toUpperCase()}
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {related.map((relItem, i) => (
              <div key={relItem.itemname} className="bg-bg">
                <ItemCard item={relItem} index={i} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
