import type { Property } from "./types";

export type PropertySortKey = "" | "price-asc" | "price-desc" | "area" | "beds";

export function sortProperties(list: Property[], key: PropertySortKey): Property[] {
  const arr = list.slice();
  if (key === "price-asc") arr.sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
  else if (key === "price-desc") arr.sort((a, b) => (b.price || -1) - (a.price || -1));
  else if (key === "area") arr.sort((a, b) => b.area_sqm - a.area_sqm);
  else if (key === "beds") arr.sort((a, b) => b.beds - a.beds);
  return arr;
}
