"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Property } from "@/lib/types";
import { priceLabel } from "@/lib/dummy";
import { ChevronLeftIcon, ChevronRightIcon, SearchIcon } from "./Icons";

const PROPERTY_TYPES = ["Villa", "Apartment", "House", "Land", "Penthouse", "Commercial"];
const BEDS = [1, 2, 3, 4, 5];
const BATHS = [1, 2, 3, 4];

export default function HeroSlider({
  slides,
  featured,
}: {
  slides: { image: string }[];
  featured: Property | null;
}) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (i: number) => setIndex((i + slides.length) % slides.length),
    [slides.length]
  );

  const restart = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => go(index + 1), 6000);
  }, [go, index]);

  useEffect(() => {
    restart();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [restart]);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        if (timer.current) clearInterval(timer.current);
      } else restart();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [restart]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const q: string[] = [];
    const type = fd.get("type");
    const beds = fd.get("beds");
    const baths = fd.get("baths");
    if (type && type !== "all") q.push(`type=${encodeURIComponent(String(type))}`);
    if (beds && beds !== "any") q.push(`beds=${encodeURIComponent(String(beds))}`);
    if (baths && baths !== "any") q.push(`baths=${encodeURIComponent(String(baths))}`);
    router.push(q.length ? `/properties?${q.join("&")}` : "/properties");
  }

  return (
    <section className="hero" id="hero" aria-label="Hero section">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={i} className={`hero-slide${i === index ? " is-active" : ""}`}>
            <img src={s.image} alt="" />
          </div>
        ))}
      </div>
      <div className="hero-overlay" aria-hidden="true"></div>

      <div className="hero-content container">
        <span className="hero-badge reveal">Premium Quality</span>
        <div className="hero-stars" aria-label="Rated 5 stars">
          {[0, 1, 2, 3, 4].map((s) => (
            <svg key={s} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
            </svg>
          ))}
        </div>
        <h1>
          Built on legacy.
          <br />
          Designed for life.
        </h1>
        <p className="hero-sub">
          With over 30 years of family heritage in Mauritian development, we don&apos;t just build properties — we
          curate lasting investments. From beachfront villas to strategic commercial hubs, discover the security of
          buying with the island&apos;s most trusted experts.
        </p>

        <form className="hero-search" id="homeSearch" onSubmit={onSubmit}>
          <div className="search-grid">
            <div className="search-field">
              <label htmlFor="hs-type">Type</label>
              <select id="hs-type" name="type">
                <option value="all">All</option>
                {PROPERTY_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="search-field">
              <label htmlFor="hs-beds">Beds</label>
              <select id="hs-beds" name="beds">
                <option value="any">Any</option>
                {BEDS.map((b) => (
                  <option key={b} value={b}>
                    {b}+
                  </option>
                ))}
              </select>
            </div>
            <div className="search-field">
              <label htmlFor="hs-baths">Baths</label>
              <select id="hs-baths" name="baths">
                <option value="any">Any</option>
                {BATHS.map((b) => (
                  <option key={b} value={b}>
                    {b}+
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="search-btn">
              <SearchIcon size={17} />
              Search
            </button>
          </div>
        </form>
      </div>

      <div className="hero-arrows">
        <button className="hero-arrow" aria-label="Previous property" onClick={() => go(index - 1)}>
          <ChevronLeftIcon />
        </button>
        <button className="hero-arrow" aria-label="Next property" onClick={() => go(index + 1)}>
          <ChevronRightIcon />
        </button>
      </div>

      {featured && (
        <div className="hero-float">
          <span className="tag">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 15.5c-2.5 0-4.5 2-4.5 4.5v4h9v-4c0-2.5-2-4.5-4.5-4.5Z" />
              <path d="M7 4c0-1.1.9-2 2-2h6a2 2 0 0 1 2 2v3.5l4 4v11.5h-4v-6a4 4 0 0 0-8 0v6H3V11.5l4-4V4Z" />
            </svg>
            Just Listed
          </span>
          <div className="eyebrow">Featured</div>
          <h3>{featured.title}</h3>
          <div className="price">{priceLabel(featured.price)}</div>
          <Link className="link" href={`/properties/${featured.slug}`}>
            View Details &#8594;
          </Link>
        </div>
      )}

      <div className="hero-dots" role="group" aria-label="Property carousel dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`hero-dot${i === index ? " is-active" : ""}`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => {
              go(i);
              restart();
            }}
          />
        ))}
      </div>
    </section>
  );
}
