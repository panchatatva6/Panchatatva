import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getSiteSettings } from "@/lib/queries";

export const revalidate = 60;

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        title="About Us"
        sub="A family heritage of trusted development in Mauritius real estate."
      />
      <section className="content">
        <div className="container">
          <div className="content-grid">
            <div className="content-media reveal">
              <img src="/img/terrace.jpg" alt="Luxury estate in Mauritius" loading="lazy" />
            </div>
            <div className="content-copy reveal">
              <span className="eyebrow-line">
                <span className="dot"></span> Our Story
              </span>
              <h2 className="h2" style={{ fontSize: "clamp(28px,3.6vw,44px)" }}>
                A family heritage of trusted development
              </h2>
              <p className="lead">
                With over <b>30 years</b> of family heritage in Mauritian development, we don&apos;t just build
                properties — we curate lasting investments.
              </p>
              <p>
                From beachfront villas to strategic commercial hubs, every property we represent is selected with care,
                priced with transparency and supported by a team that lives and breathes the island.
              </p>
              <p>
                Today {settings.site_name} serves buyers, sellers and investors across all five coasts of Mauritius,
                backed by a growing team of specialist consultants and development experts.
              </p>
            </div>
          </div>

          <div className="stats-band reveal">
            {settings.stats.map((s) => (
              <div className="stat-cell" key={s.label}>
                <div className="n" dangerouslySetInnerHTML={{ __html: s.value.replace(/\+/g, "<em>+</em>") }} />
                <div className="l">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content" style={{ background: "var(--gray-50)", paddingTop: 0 }}>
        <div className="container">
          <div style={{ paddingTop: 80 }}>
            <Reveal>
              <span className="eyebrow-line">
                <span className="dot"></span> What Drives Us
              </span>
            </Reveal>
            <Reveal>
              <h2 className="h2" style={{ fontSize: "clamp(28px,3.6vw,44px)" }}>
                Clarity, integrity, results
              </h2>
            </Reveal>
          </div>
          <div className="value-grid">
            {settings.values.map((v, i) => (
              <Reveal key={v.title}>
                <div className="value-card">
                  <div className="num">{String(i + 1).padStart(2, "0")}</div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
