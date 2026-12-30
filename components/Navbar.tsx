"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDownIcon } from "./Icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/projects", label: "Projects" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className={`site-nav${scrolled ? " is-scrolled" : ""}`} id="siteHeader" aria-label="Main navigation">
        <div className="nav-inner">
          <nav className="nav-pill" role="navigation">
            <Link className="brand" href="/" aria-label="Pancha Tatva home">
              <img className="brand-logo" src="/img/logo.svg" alt="Pancha Tatva" />
              <span className="brand-word">
                Pancha<em>Tatva</em>
              </span>
            </Link>
            <div className="nav-menu">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} className={isActive(l.href) ? "is-active" : undefined}>
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="nav-right">
              <button type="button" className="nav-select" aria-label="MUR: Select currency">
                MUR <ChevronDownIcon />
              </button>
              <button type="button" className="nav-select" aria-label="EN: Select language">
                EN <ChevronDownIcon />
              </button>
              <Link className="nav-cta" href="/contact">
                Get Started
              </Link>
              <button
                className="nav-toggle"
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-controls="mobileMenu"
                aria-expanded={open}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div className={`mobile-menu${open ? " is-open" : ""}`} id="mobileMenu" onClick={() => setOpen(false)}>
        <div className="mobile-menu-panel">
          <div className="mobile-menu-card">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "is-active" : undefined}>
                {l.label} <span>&#8594;</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
