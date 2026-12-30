import PageHero from "@/components/PageHero";
import { ProjectCard } from "@/components/Cards";
import { getProjects } from "@/lib/queries";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero
        title="Signature Projects"
        sub="Bespoke developments designed to blend luxury living with the natural beauty of Mauritius."
      />
      <section className="content" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <div className="proj-grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
