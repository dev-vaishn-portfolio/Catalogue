export interface ItemProp {
  label: string;
  value: string;
}

export interface CatalogItem {
  itemname: string;
  category: Category;
  image: string;
  itemprops: ItemProp[];
}

export type Category = "Cars" | "Bikes" | "Phones" | "Computers";

export const CATEGORIES: Category[] = ["Cars", "Bikes", "Phones", "Computers"];

export const CATEGORY_META: Record<
  Category,
  { color: string; accent: string; icon: string; tagline: string }
> = {
  Cars: {
    color: "#FF6B2B",
    accent: "text-[#FF6B2B]",
    icon: "🚗",
    tagline: "Machines that move the world",
  },
  Bikes: {
    color: "#FF2B6B",
    accent: "text-[#FF2B6B]",
    icon: "🏍️",
    tagline: "Two wheels, infinite freedom",
  },
  Phones: {
    color: "#2BAAFF",
    accent: "text-[#2BAAFF]",
    icon: "📱",
    tagline: "Pocket-sized powerhouses",
  },
  Computers: {
    color: "#A855F7",
    accent: "text-[#A855F7]",
    icon: "💻",
    tagline: "Silicon minds at work",
  },
};
