"use client";

import { useState } from "react";
import type { SiteSettings } from "@/lib/types";
import { PlusIcon } from "./Icons";

export default function ServicesAccordion({ settings }: { settings: SiteSettings }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="services-acc reveal">
      {settings.services.map((s, i) => (
        <div key={i} className={`svc-item${i === openIndex ? " is-open" : ""}`}>
          <button
            type="button"
            className="svc-head"
            aria-expanded={i === openIndex}
            onClick={() => setOpenIndex(i === openIndex ? -1 : i)}
          >
            <span className="svc-title">{s.title}</span>
            <span className="svc-meta">
              <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="svc-icon">
                <PlusIcon />
              </span>
            </span>
          </button>
          <div className="svc-body">
            <div className="svc-body-inner">
              <p>{s.text}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
