import PageHero from "@/components/PageHero";
import ContactForm, { ContactInfoCards } from "@/components/ContactForm";
import { getSiteSettings } from "@/lib/queries";

export const revalidate = 60;

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        title="Contact Us"
        sub="Speak to a specialist. We respond to every enquiry within 24 hours."
      />
      <section className="content" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <div className="contact-grid" style={{ display: "grid", gap: 48, gridTemplateColumns: "1fr" }}>
            <div style={{ maxWidth: 360 }}>
              <ContactInfoCards phone={settings.phone} email={settings.email} address={settings.address} />
              <div className="value-card">
                <h3 style={{ margin: "0 0 6px" }}>Head Office</h3>
                <p>{settings.address}</p>
                <p>
                  Opening hours: Mon–Sat, 9:00–18:00
                  <br />
                  Sunday: By appointment
                </p>
              </div>
            </div>
            <div className="value-card" style={{ padding: 32 }}>
              <h3 style={{ marginTop: 0 }}>Send an Enquiry</h3>
              <p style={{ marginBottom: 20 }}>Tell us what you are looking for and we will get back to you.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
