import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DetailGallery from "@/components/DetailGallery";
import { PropertyLightCard } from "@/components/PropertyCard";
import ContactForm from "@/components/ContactForm";
import { getProperties, getPropertyBySlug } from "@/lib/queries";
import { priceLabel } from "@/lib/dummy";
import { AreaIcon, BathIcon, BedIcon, PinIcon } from "@/components/Icons";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  return {
    title: property ? property.title : "Property",
    description: property?.description,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const all = await getProperties();
  const related = all
    .filter((p) => p.id !== property.id && p.type === property.type)
    .concat(all.filter((p) => p.id !== property.id && p.type !== property.type))
    .slice(0, 3);

  return (
    <>
      <section className="content" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/properties">Properties</Link>
            <span className="sep">/</span>
            <span>{property.title}</span>
          </nav>

          <DetailGallery images={property.gallery} alt={property.title} />

          <div className="detail-layout">
            <div>
              <div className="detail-head">
                <div className="kicker">{property.region} &#8226; {property.status}</div>
                <h1>{property.title}</h1>
                <div className="loc">
                  <PinIcon /> {property.location}
                </div>
                <div className="price">{priceLabel(property.price)}</div>
              </div>

              <div className="detail-specs">
                <div className="detail-spec">
                  <span className="l">Type</span>
                  <span className="v">{property.type}</span>
                </div>
                <div className="detail-spec">
                  <span className="l">Beds</span>
                  <span className="v">
                    <BedIcon /> {property.beds}
                  </span>
                </div>
                <div className="detail-spec">
                  <span className="l">Baths</span>
                  <span className="v">
                    <BathIcon /> {property.baths}
                  </span>
                </div>
                <div className="detail-spec">
                  <span className="l">Area</span>
                  <span className="v">
                    <AreaIcon /> {property.area_sqm} m²
                  </span>
                </div>
              </div>

              <div className="detail-body">
                <h2>Overview</h2>
                <p>{property.description}</p>
                <p>
                  Located in {property.location} on the {property.region}, this property offers exceptional access to
                  amenities, beaches and transport links. Arrange a viewing with our team to experience it first-hand.
                </p>
              </div>

              {property.features.length > 0 && (
                <div className="detail-body">
                  <h2>Key Features</h2>
                  <ul className="features-list">
                    {property.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="detail-side">
              <div className="side-card">
                <h3>Enquire About This Property</h3>
                <ContactForm propertyParam={property.title} />
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="related">
              <h2>Similar Properties</h2>
              <div className="listing-grid">
                {related.map((p) => (
                  <PropertyLightCard key={p.id} p={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
