"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CatalogItem } from "@/types";
import { CATEGORY_META } from "@/types";
import { encodeItemSlug } from "@/lib/utils";

interface ItemCardProps {
  item: CatalogItem;
  index?: number;
}

export function ItemCard({ item, index = 0 }: ItemCardProps) {
  const [imgError, setImgError] = useState(false);
  const meta = CATEGORY_META[item.category];
  const slug = encodeItemSlug(item.itemname);

  return (
    <Link
      href={`/item/${slug}`}
      className="group relative block overflow-hidden bg-surface border border-border
                 transition-all duration-300 hover:border-opacity-60"
      style={{
        animationDelay: `${index * 0.05}s`,
      }}
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface2">
        {!imgError ? (
          <Image
            src={item.image}
            alt={item.itemname}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: `${meta.color}10` }}
          >
            <span className="text-5xl opacity-30">{meta.icon}</span>
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Arrow icon on hover */}
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#000"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>

      {/* Card info */}
      <div className="p-4">
        {/* Category badge */}
        <div className="flex items-center gap-2 mb-2">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ background: meta.color }}
          />
          <span
            className="font-mono text-[10px] tracking-[2px] uppercase"
            style={{ color: meta.color }}
          >
            {item.category}
          </span>
        </div>

        {/* Item name */}
        <h3 className="font-display text-xl tracking-wider text-text-primary mb-3 leading-tight group-hover:text-accent transition-colors duration-200">
          {item.itemname.toUpperCase()}
        </h3>

        {/* Props preview */}
        <div className="flex flex-wrap gap-1.5">
          {item.itemprops.slice(0, 2).map((prop) => (
            <span
              key={prop.label}
              className="font-mono text-[9px] tracking-wide px-2 py-1 bg-surface2 border border-border text-text-secondary"
            >
              {prop.label}: {prop.value}
            </span>
          ))}
          {item.itemprops.length > 2 && (
            <span className="font-mono text-[9px] tracking-wide px-2 py-1 text-muted">
              +{item.itemprops.length - 2} more
            </span>
          )}
        </div>

        {/* Bottom accent line */}
        <div
          className="mt-4 h-px transition-all duration-500 cat-line"
          style={{ background: meta.color }}
        />
      </div>
    </Link>
  );
}
