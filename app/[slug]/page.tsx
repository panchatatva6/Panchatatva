import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { getContentPage } from "@/lib/queries";

export const revalidate = 60;

const SLUGS = ["privacy-policy", "terms-conditions", "cookies"];

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SLUGS.includes(slug)) notFound();

  const page = await getContentPage(slug);
  if (!page) notFound();

  const date = new Date(page.updated_at).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <PageHero title={page.title} sub="Please read carefully before using our services." />
      <section className="content">
        <div className="container">
          <div className="article-wrap" style={{ padding: "8px 0 24px" }}>
            <span className="date">Last updated: {date}</span>
            <div className="article-body" style={{ marginTop: 20 }} dangerouslySetInnerHTML={{ __html: page.body_html }} />
          </div>
        </div>
      </section>
    </>
  );
}
