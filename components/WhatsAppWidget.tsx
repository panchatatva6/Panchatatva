"use client";

import { useEffect, useRef, useState } from "react";
import type { Agent, SiteSettings } from "@/lib/types";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppWidget({
  settings,
  agents,
}: {
  settings: SiteSettings;
  agents: Agent[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const initials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className={`wa-widget${open ? " is-open" : ""}`} id="waWidget" ref={ref}>
      <button
        className="wa-btn"
        onClick={() => setOpen(!open)}
        aria-label="Chat with us on WhatsApp"
        aria-expanded={open}
      >
        <WhatsAppIcon size={30} />
      </button>
      <div className="wa-pop">
        <div className="wa-pop-head">Chat with us</div>
        <div className="wa-pop-body">
          {agents.slice(0, 3).map((a, i) => (
            <a
              key={a.id}
              className="wa-agent"
              href={`https://wa.me/${(a.phone || settings.whatsapp).replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener"
            >
              <span className={`wa-ava${i % 2 ? " b" : ""}`}>{initials(a.name)}</span>
              <span>
                <span className="nm">{a.name}</span>
                <span className="rl">{a.role}</span>
                <span className="st">
                  <i></i> Typically replies within 1 hour
                </span>
              </span>
            </a>
          ))}
        </div>
        <div className="wa-pop-foot">Powered by WhatsApp</div>
      </div>
    </div>
  );
}
