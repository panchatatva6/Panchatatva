"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SearchIcon } from "./Icons";

const TYPES = ["Villa", "Apartment", "House", "Land", "Penthouse", "Commercial"];

export default function ListingToolbar({
  type,
  beds,
  baths,
  q,
  sort,
}: {
  type: string;
  beds: string;
  baths: string;
  q: string;
  sort: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState({ type, beds, baths, q, sort });

  useEffect(() => {
    setFilters({ type, beds, baths, q, sort });
  }, [type, beds, baths, q, sort]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (filters.q.trim()) params.set("q", filters.q.trim());
    if (filters.type) params.set("type", filters.type);
    if (filters.beds) params.set("beds", filters.beds);
    if (filters.baths) params.set("baths", filters.baths);
    if (filters.sort) params.set("sort", filters.sort);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <form id="listingForm" onSubmit={submit}>
      <div className="tb-field">
        <label htmlFor="lf-q">Keyword / Area</label>
        <input
          id="lf-q"
          name="q"
          type="text"
          placeholder="Search by name, town or coast"
          value={filters.q}
          onChange={(e) => setFilters({ ...filters, q: e.target.value })}
        />
      </div>
      <div className="tb-field">
        <label htmlFor="lf-type">Type</label>
        <select
          id="lf-type"
          name="type"
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="">All Types</option>
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="tb-field">
        <label htmlFor="lf-beds">Beds</label>
        <select
          id="lf-beds"
          name="beds"
          value={filters.beds}
          onChange={(e) => setFilters({ ...filters, beds: e.target.value })}
        >
          <option value="">Any</option>
          {[1, 2, 3, 4, 5].map((b) => (
            <option key={b} value={b}>
              {b}+
            </option>
          ))}
        </select>
      </div>
      <div className="tb-field">
        <label htmlFor="lf-baths">Baths</label>
        <select
          id="lf-baths"
          name="baths"
          value={filters.baths}
          onChange={(e) => setFilters({ ...filters, baths: e.target.value })}
        >
          <option value="">Any</option>
          {[1, 2, 3, 4].map((b) => (
            <option key={b} value={b}>
              {b}+
            </option>
          ))}
        </select>
      </div>
      <div className="tb-field">
        <label htmlFor="lf-sort">Sort</label>
        <select
          id="lf-sort"
          name="sort"
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
        >
          <option value="">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="area">Largest Area</option>
          <option value="beds">Most Beds</option>
        </select>
      </div>
      <button type="submit" className="tb-submit">
        <SearchIcon size={16} />
        Search
      </button>
    </form>
  );
}
