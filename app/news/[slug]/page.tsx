import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsBySlug } from "@/lib/queries";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  return { title: item?.title ?? "News", description: item?.excerpt };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  if (!item) notFound();

  const date = new Date(item.date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="content" style={{ background: "var(--gray-50)" }}>
      <div className="container">
        <div className="article-wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/news">News</Link>
            <span className="sep">/</span>
            <span>{item.title}</span>
          </nav>
          <span className="date">{date}</span>
          <h1>{item.title}</h1>
          <div className="article-hero">
            <img src={item.image} alt="" />
          </div>
          <div className="article-body" dangerouslySetInnerHTML={{ __html: item.body }} />
        </div>
      </div>
    </section>
  );
}
