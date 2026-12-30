import Link from "next/link";
import type { Property } from "@/lib/types";
import { priceLabel } from "@/lib/dummy";
import { AreaIcon, ArrowIcon, BathIcon, BedIcon, PinIcon } from "./Icons";

export function PropertyLightCard({ p }: { p: Property }) {
  return (
    <article className="card-light reveal">
      <div className="media">
        <img src={p.image} alt={p.title} loading="lazy" />
        <span className="prop-tag">{p.status}</span>
      </div>
      <div className="body">
        <h3>{p.title}</h3>
        <div className="loc">
          <PinIcon /> {p.location}
        </div>
        <div className="specs">
          {p.beds > 0 && (
            <span>
              <b>{p.beds}</b> Beds
            </span>
          )}
          {p.baths > 0 && (
            <span>
              <b>{p.baths}</b> Baths
            </span>
          )}
          {p.area_sqm > 0 && (
            <span>
              <b>{p.area_sqm.toLocaleString("en-US")}</b> m²
            </span>
          )}
        </div>
        <div className="price">{priceLabel(p.price)}</div>
        <div className="foot">
          <Link className="view" href={`/properties/${p.slug}`}>
            View Details
          </Link>
          <Link className="save" href={`/contact?property=${encodeURIComponent(p.title)}`}>
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PropertyDarkCard({ p }: { p: Property }) {
  return (
    <article className="prop-card reveal">
      <div className="prop-media">
        <img src={p.image} alt={p.title} loading="lazy" />
        <span className="prop-tag">{p.type}</span>
      </div>
      <div className="prop-body">
        <div className="prop-type">
          <span className="r"></span>
          <span>{p.type}</span>
        </div>
        <h3 className="prop-title">{p.title}</h3>
        <div className="prop-loc">
          <PinIcon /> {p.location}
        </div>
        <p className="prop-desc">{p.description}</p>
        <div className="prop-specs">
          <div className="prop-spec">
            <span className="l">Beds</span>
            <span className="v">
              <BedIcon /> {p.beds}
            </span>
          </div>
          <div className="prop-spec">
            <span className="l">Baths</span>
            <span className="v">
              <BathIcon /> {p.baths}
            </span>
          </div>
          <div className="prop-spec">
            <span className="l">Area</span>
            <span className="v">
              <AreaIcon /> {p.area_sqm} m²
            </span>
          </div>
        </div>
        <div className="prop-foot">
          <span className="prop-price">{priceLabel(p.price)}</span>
        </div>
        <Link className="prop-cta" href={`/properties/${p.slug}`}>
          View Property <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}
