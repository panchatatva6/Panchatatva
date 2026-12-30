import Link from "next/link";
import type { Area, SiteSettings } from "@/lib/types";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";
import NewsletterForm from "./NewsletterForm";

const PROPERTY_TYPES = [
  { type: "Villa", label: "Luxury Villas" },
  { type: "Apartment", label: "Apartments" },
  { type: "House", label: "Residential" },
  { type: "Commercial", label: "Commercial" },
  { type: "Land", label: "Land" },
  { type: "Penthouse", label: "Penthouse" },
];

const COMPANY = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/resources", label: "Currency Converter" },
];

const POPULAR = [
  "Property for Sale Mauritius",
  "Luxury Villas Mauritius",
  "Beachfront Properties",
  "IRS Properties",
  "RES Scheme Mauritius",
  "Real Estate Investment",
  "Mauritius Property Market",
  "Expat Properties",
  "Retirement Homes",
  "Holiday Homes Mauritius",
  "Waterfront Properties",
  "Golf Course Properties",
  "Smart City Mauritius",
  "PDS Properties",
  "Property Management",
];

export default function Footer({ settings, areas }: { settings: SiteSettings; areas: Area[] }) {
  const regions = Array.from(new Set(areas.map((a) => a.region)));

  return (
    <footer className="footer" role="contentinfo" aria-label="Site footer">
      <div className="footer-watermark" aria-hidden="true">
        <img src="/img/logo.svg" alt="" />
      </div>

      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <img className="brand-logo" src="/img/logo.svg" alt={settings.site_name} />
            <p>{settings.tagline}</p>
            <div className="footer-socials">
              <a href={settings.socials.facebook} aria-label="Facebook" className="fb">
                <FacebookIcon />
              </a>
              <a href={settings.socials.instagram} aria-label="Instagram" className="ig">
                <InstagramIcon />
              </a>
              <a
                href={`https://wa.me/${settings.socials.whatsapp}`}
                aria-label="WhatsApp"
                className="wa"
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Property Types</h4>
            <ul>
              {PROPERTY_TYPES.map((p) => (
                <li key={p.type}>
                  <Link href={`/properties?type=${p.type}`}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                {COMPANY.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ marginTop: 32 }}>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="footer-areas">
          {regions.map((region) => (
            <div className="footer-col" key={region}>
              <h4>{region}</h4>
              <ul>
                {areas
                  .filter((a) => a.region === region)
                  .map((a) => (
                    <li key={a.id}>
                      <Link href={`/properties?q=${encodeURIComponent(a.name)}`}>{a.name}</Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="popular">
          <h4>Discover Your Dream Property</h4>
          <div className="pills">
            {POPULAR.map((p) => (
              <Link key={p} href="/properties">
                {p}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} {settings.site_name}. All rights reserved.</p>
          <p>{settings.tagline}</p>
          <div className="legal">
            <Link href="/terms-conditions">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
