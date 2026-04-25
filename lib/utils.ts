import { Category, CatalogItem } from "@/types";
import { CATALOG_DATA } from "./data";

export function getAllItems(): CatalogItem[] {
  return CATALOG_DATA;
}

export function getItemsByCategory(category: Category): CatalogItem[] {
  return CATALOG_DATA.filter((item) => item.category === category);
}

export function getItemBySlug(slug: string): CatalogItem | undefined {
  return CATALOG_DATA.find(
    (item) => encodeItemSlug(item.itemname) === slug
  );
}

export function encodeItemSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function getRelatedItems(item: CatalogItem, limit = 4): CatalogItem[] {
  return CATALOG_DATA.filter(
    (i) => i.category === item.category && i.itemname !== item.itemname
  ).slice(0, limit);
}

export function getCategoryCounts(): Record<string, number> {
  return CATALOG_DATA.reduce(
    (acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
}
