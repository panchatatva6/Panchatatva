import PageHero from "@/components/PageHero";
import ResourcesTabs from "@/components/ResourcesTabs";

export const revalidate = 60;

export default function ResourcesPage() {
  return (
    <>
      <PageHero title="Resources" sub="Guides, answers and tools to help you buy and sell with confidence." />
      <section className="content" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <ResourcesTabs />
        </div>
      </section>
    </>
  );
}
