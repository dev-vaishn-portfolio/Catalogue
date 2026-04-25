"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { CATALOG_DATA } from "@/lib/data";
import { CatalogItem } from "@/types";
import { encodeItemSlug } from "@/lib/utils";
import { CATEGORY_META } from "@/types";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CatalogItem[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = CATALOG_DATA.filter(
      (item) =>
        item.itemname.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.itemprops.some(
          (p) =>
            p.label.toLowerCase().includes(q) ||
            p.value.toLowerCase().includes(q)
        )
    ).slice(0, 6);
    setResults(filtered);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (item: CatalogItem) => {
    router.push(`/item/${encodeItemSlug(item.itemname)}`);
    setQuery("");
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <svg
          className="absolute left-3 w-4 h-4 text-muted"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search items, specs..."
          className="w-full bg-surface border border-border text-text-primary font-mono text-xs
                     pl-9 pr-4 py-2.5 outline-none focus:border-accent/50 transition-colors
                     placeholder:text-muted tracking-wide"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setResults([]); }}
            className="absolute right-3 text-muted hover:text-text-primary"
          >
            ✕
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-border z-50 shadow-2xl">
          {results.map((item) => {
            const meta = CATEGORY_META[item.category];
            return (
              <button
                key={item.itemname}
                onClick={() => handleSelect(item)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface2 transition-colors text-left border-b border-border last:border-0"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: meta.color }}
                />
                <div>
                  <div className="font-display text-sm tracking-wider">
                    {item.itemname.toUpperCase()}
                  </div>
                  <div
                    className="font-mono text-[9px] tracking-widest mt-0.5"
                    style={{ color: meta.color }}
                  >
                    {item.category}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
