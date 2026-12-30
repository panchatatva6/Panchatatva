import Link from "next/link";
import type { Project, NewsItem } from "@/lib/types";
import { priceLabel } from "@/lib/dummy";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="proj-card reveal">
      <img src={project.image} alt={project.title} loading="lazy" />
      <div className="cap">
        <span className="l">
          {project.location} &#8226; {project.region}
        </span>
        <h3>{project.title}</h3>
        <p>
          {project.units} units{project.price_from ? ` from ${priceLabel(project.price_from)}` : ""} &#8226;
          Completion {project.completion}
        </p>
      </div>
    </article>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  const date = new Date(item.date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return (
    <article className="news-card reveal">
      <div className="media">
        <img src={item.image} alt="" loading="lazy" />
      </div>
      <div className="body">
        <span className="date">{date}</span>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
        <Link className="more" href={`/news/${item.slug}`}>
          Read More &#8594;
        </Link>
      </div>
    </article>
  );
}
