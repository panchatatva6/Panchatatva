import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ServicesAccordion from "@/components/ServicesAccordion";
import { PropertyDarkCard } from "@/components/PropertyCard";
import AgentsGrid from "@/components/AgentsGrid";
import Reveal from "@/components/Reveal";
import { getAgents, getFeaturedProperties, getSiteSettings } from "@/lib/queries";
import { SearchIcon, MailIcon } from "@/components/Icons";

export const revalidate = 60;

export default async function Home() {
  const [settings, featured, agents] = await Promise.all([
    getSiteSettings(),
    getFeaturedProperties(2),
    getAgents(),
  ]);

  return (
    <>
      <HeroSlider slides={settings.hero_slides} featured={featured[0] ?? null} />

      <section className="section services section-pad" aria-label="Our services">
        <div className="container">
          <Reveal>
            <span className="eyebrow-line">
              <span className="dot"></span> Our Services
            </span>
          </Reveal>
          <Reveal>
            <h2 className="h2">What We Offer?</h2>
          </Reveal>
          <Reveal>
            <p className="section-sub">Buying or selling a property can be overwhelming — we make it effortless.</p>
          </Reveal>
          <ServicesAccordion settings={settings} />
        </div>
      </section>

      <section className="featured" aria-label="Featured properties">
        <div className="featured-head">
          <div className="gold-rule">
            <span className="l"></span>
            <span className="d"></span>
            <span className="r"></span>
          </div>
          <h2 className="h2">Featured Properties</h2>
          <p className="section-sub">Explore our curated selection of exceptional properties across Mauritius</p>
          <div className="gold-divider"></div>
        </div>
        <div className="prop-grid">
          {featured.map((p) => (
            <PropertyDarkCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="section agents section-pad" aria-label="Expert agents">
        <div className="container">
          <div className="agents-head">
            <Reveal>
              <span className="eyebrow-line">
                <span className="dot"></span> Our Team
              </span>
            </Reveal>
            <Reveal>
              <h2 className="h2">Meet Our Expert Agents</h2>
            </Reveal>
            <Reveal>
              <p className="section-sub">Dedicated professionals ready to help you find your perfect property</p>
            </Reveal>
          </div>
          <AgentsGrid agents={agents} />
        </div>
      </section>

      <section className="cta" aria-label="Find your dream property">
        <div className="container">
          <div className="cta-inner reveal">
            <span className="cta-goldbar"></span>
            <div className="cta-copy">
              <h2>{settings.cta.title}</h2>
              <p>{settings.cta.text}</p>
              <div className="cta-actions">
                <Link className="btn btn-primary" href="/properties">
                  <SearchIcon size={17} />
                  {settings.cta.button}
                </Link>
                <Link className="btn btn-outline" href="/contact">
                  <MailIcon size={17} />
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="cta-media">
              <img src="/img/guest-room.jpg" alt="Luxury interior in Mauritius" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
