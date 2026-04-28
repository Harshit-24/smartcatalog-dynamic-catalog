import { CatalogItem } from "@/types/catalog";
import catalogData from "@/data/data.json";

export const getAllItems = (): CatalogItem[] => {
  return catalogData as CatalogItem[];
};

export const getUniqueCategories = (): string[] => {
  const items = getAllItems();
  const categories = items.map((item) => item.category);
  return Array.from(new Set(categories));
};

export const getItemsByCategory = (category: string): CatalogItem[] => {
  const items = getAllItems();
  return items.filter((item) => item.category === category);
};

export const getItemByName = (name: string): CatalogItem | undefined => {
  const items = getAllItems();
  return items.find((item) => item.itemname === name);
};

export const getRelatedItems = (
  currentItemName: string,
  category: string,
  limit: number = 3,
): CatalogItem[] => {
  const items = getItemsByCategory(category);
  return items
    .filter((item) => item.itemname !== currentItemName)
    .slice(0, limit);
};
