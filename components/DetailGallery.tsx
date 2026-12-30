"use client";

import { useState } from "react";

export default function DetailGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const list = images.length ? images : ["/img/banner1.jpg"];

  return (
    <>
      <div className="detail-hero">
        <span className="prop-tag">Featured</span>
        <img src={list[active]} alt={alt} />
      </div>
      {list.length > 1 && (
        <div className="detail-thumbs">
          {list.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              loading="lazy"
              style={{ borderColor: i === active ? "var(--gold-500)" : "transparent" }}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </>
  );
}
