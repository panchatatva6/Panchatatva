import PageHero from "@/components/PageHero";
import ListingToolbar from "@/components/ListingToolbar";
import { PropertyLightCard } from "@/components/PropertyCard";
import { getProperties } from "@/lib/queries";
import { sortProperties, type PropertySortKey } from "@/lib/sorting";

export const dynamic = "force-dynamic";

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; beds?: string; baths?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? "").toLowerCase().trim();
  const type = params.type ?? "";
  const beds = params.beds ? parseInt(params.beds, 10) : 0;
  const baths = params.baths ? parseInt(params.baths, 10) : 0;
  const sort = params.sort ?? "";

  const all = await getProperties();

  const list = sortProperties(
    all.filter((p) => {
      if (type && p.type.toLowerCase() !== type.toLowerCase()) return false;
      if (beds && p.beds < beds) return false;
      if (baths && p.baths < baths) return false;
      if (q && !`${p.title} ${p.location} ${p.type} ${p.region}`.toLowerCase().includes(q)) return false;
      return true;
    }),
    sort as PropertySortKey
  );

  return (
    <>
      <PageHero title="Properties" sub="Browse homes, villas and investments across all five coasts of Mauritius." />
      <section className="content" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <div className="listing-toolbar">
            <ListingToolbar type={type} beds={params.beds ?? ""} baths={params.baths ?? ""} q={params.q ?? ""} sort={sort} />
          </div>
          <p className="listing-count" id="listingCount">
            {list.length} {list.length === 1 ? "property" : "properties"}
          </p>
          {list.length ? (
            <div className="listing-grid" id="listingGrid">
              {list.map((p) => (
                <PropertyLightCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="big">&#8986;</div>
              No properties match your filters.
              <br />
              Try widening your search criteria.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
