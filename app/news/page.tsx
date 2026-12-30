import PageHero from "@/components/PageHero";
import { NewsCard } from "@/components/Cards";
import { getNews } from "@/lib/queries";

export const revalidate = 60;

export default async function NewsPage() {
  const items = await getNews();
  return (
    <>
      <PageHero title="News & Insights" sub="Market updates, buying guides and the latest developments across Mauritius." />
      <section className="content" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <div className="news-grid">
            {items.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
