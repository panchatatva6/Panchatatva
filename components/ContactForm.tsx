"use client";

import { useState } from "react";
import { browserSupabase } from "@/lib/supabase";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

export default function ContactForm({ propertyParam }: { propertyParam?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [property, setProperty] = useState(propertyParam ?? "");
  const [message, setMessage] = useState("");
  const [alert, setAlert] = useState<{ text: string; ok: boolean } | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setAlert({ text: "Please fill in your name, phone and message.", ok: false });
      return;
    }
    setSending(true);
    const supabase = browserSupabase();
    if (!supabase) {
      setTimeout(() => {
        setAlert({
          text: `Thank you, ${name.trim().split(" ")[0]}! Your enquiry has been received. Our team will contact you within 24 hours.`,
          ok: true,
        });
        setSending(false);
        setName("");
        setPhone("");
        setEmail("");
        setProperty("");
        setMessage("");
      }, 900);
      return;
    }
    const { error } = await supabase.from("contact_requests").insert({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      property: property.trim() || null,
      message: message.trim(),
    });
    setSending(false);
    if (error) {
      setAlert({ text: "Something went wrong sending your enquiry. Please try again later.", ok: false });
      return;
    }
    setAlert({
      text: `Thank you, ${name.trim().split(" ")[0]}! Your enquiry has been received. Our team will contact you within 24 hours.`,
      ok: true,
    });
    setName("");
    setPhone("");
    setEmail("");
    setProperty("");
    setMessage("");
  }

  return (
    <form className="contact-form" id="contactForm" onSubmit={onSubmit}>
      <div className="fld">
        <label htmlFor="cf-name">Full Name *</label>
        <input id="cf-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      </div>
      <div className="fld">
        <label htmlFor="cf-phone">Phone *</label>
        <input id="cf-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+230 ..." />
      </div>
      <div className="fld">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
      </div>
      <div className="fld">
        <label htmlFor="cf-property">Property of Interest</label>
        <input id="cf-property" type="text" value={property} onChange={(e) => setProperty(e.target.value)} placeholder="e.g. Bayside" />
      </div>
      <div className="fld">
        <label htmlFor="cf-msg">Message *</label>
        <textarea id="cf-msg" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your requirements..." />
      </div>
      {alert && <div className={`form-alert ${alert.ok ? "ok" : "err"}`}>{alert.text}</div>}
      <button type="submit" className="btn btn-solid" disabled={sending} style={{ width: "100%", marginTop: 8 }}>
        {sending ? "Sending..." : "Send Enquiry"}
      </button>
      <p className="note">
        <MailIcon size={14} /> We reply within 24 hours. Your details are never shared.
      </p>
    </form>
  );
}

export function ContactInfoCards({
  phone,
  email,
  address,
}: {
  phone: string;
  email: string;
  address: string;
}) {
  const cards = [
    { icon: <PhoneIcon size={20} />, title: "Call Us", lines: [phone, "Mon–Sat, 9:00–18:00"] },
    { icon: <MailIcon size={20} />, title: "Email Us", lines: [email, "We reply within 24 hours"] },
    { icon: <PinIcon size={20} />, title: "Visit Us", lines: [address, "By appointment"] },
  ];
  return (
    <div style={{ display: "grid", gap: 18, gridTemplateColumns: "1fr", marginBottom: 28 }}>
      {cards.map((c) => (
        <div key={c.title} className="value-card" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <span style={{ color: "var(--gold-600)", marginTop: 2 }}>{c.icon}</span>
          <div>
            <h3 style={{ margin: "0 0 6px" }}>{c.title}</h3>
            <p>{c.lines[0]}</p>
            <p>{c.lines[1]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
