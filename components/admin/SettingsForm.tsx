"use client";

import { useEffect, useState } from "react";
import { browserSupabase } from "@/lib/supabase";
import { dummySettings } from "@/lib/dummy";
import { Field } from "./Field";
import type { SiteSettings } from "@/lib/types";

const KEY = "pancha_admin_settings";

function loadDraft(): SiteSettings {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as SiteSettings;
  } catch {
    /* ignore */
  }
  return structuredClone(dummySettings);
}

export default function SettingsForm() {
  const [s, setS] = useState<SiteSettings>(dummySettings);
  const [alert, setAlert] = useState<{ text: string; ok: boolean } | null>(null);
  const [saving, setSaving] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const supabase = browserSupabase();
    setLive(!!supabase);
    if (supabase) {
      supabase
        .from("site_settings")
        .select("*")
        .limit(1)
        .then(({ data }) => {
          if (data?.[0]) {
            const row = data[0] as Record<string, unknown>;
            setS((prev) => ({
              ...prev,
              ...(row.site_name ? { site_name: row.site_name as string } : {}),
              ...(row.phone ? { phone: row.phone as string } : {}),
              ...(row.email ? { email: row.email as string } : {}),
              ...(row.address ? { address: row.address as string } : {}),
              ...(row.whatsapp ? { whatsapp: row.whatsapp as string } : {}),
              ...(row.hero_slides ? { hero_slides: row.hero_slides as SiteSettings["hero_slides"] } : {}),
              ...(row.services ? { services: row.services as SiteSettings["services"] } : {}),
              ...(row.stats ? { stats: row.stats as SiteSettings["stats"] } : {}),
              ...(row.values ? { values: row.values as SiteSettings["values"] } : {}),
              ...(row.cta ? { cta: row.cta as SiteSettings["cta"] } : {}),
              ...(row.socials ? { socials: row.socials as SiteSettings["socials"] } : {}),
            }));
          }
        });
    } else {
      setS(loadDraft());
    }
  }, []);

  function set<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setS((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const supabase = browserSupabase();
    if (supabase) {
      const { site_name, tagline, phone, email, address, whatsapp, hero_slides, services, stats, values, cta, socials } = s;
      const { error } = await supabase.from("site_settings").upsert(
        { id: 1, site_name, tagline, phone, email, address, whatsapp, hero_slides, services, stats, values, cta, socials },
        { onConflict: "id" },
      );
      if (error) {
        setAlert({ text: error.message, ok: false });
        setSaving(false);
        return;
      }
    } else {
      window.localStorage.setItem(KEY, JSON.stringify(s));
    }
    setAlert({ text: "Settings saved. Rebuild the site for public pages to reflect changes.", ok: true });
    setSaving(false);
  }

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      {alert && <div className={`form-alert ${alert.ok ? "ok" : "err"}`}>{alert.text}</div>}
      <div className="row-2">
        <Field label="Site Name">
          <input value={s.site_name} onChange={(e) => set("site_name", e.target.value)} />
        </Field>
        <Field label="Tagline">
          <input value={s.tagline} onChange={(e) => set("tagline", e.target.value)} />
        </Field>
      </div>
      <div className="row-3">
        <Field label="Phone">
          <input value={s.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field label="Email">
          <input value={s.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field label="WhatsApp (digits)">
          <input value={s.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} />
        </Field>
      </div>
      <Field label="Address">
        <input value={s.address} onChange={(e) => set("address", e.target.value)} />
      </Field>

      <div className="admin-field">
        <label>Hero Slides</label>
        <textarea
          style={{ minHeight: 110 }}
          value={s.hero_slides.map((x) => `${x.image}|${x.kicker}|${x.title}|${x.sub}`).join("\n")}
          onChange={(e) =>
            set(
              "hero_slides",
              e.target.value.split("\n").map((l) => {
                const [image = "", kicker = "", title = "", sub = ""] = l.split("|");
                return { image: image.trim(), kicker: kicker.trim(), title: title.trim(), sub: sub.trim() };
              }),
            )
          }
        />
        <div className="hint">One per line: image|kicker|title|sub. Image path relative to /public.</div>
      </div>

      <div className="admin-field">
        <label>Services</label>
        <textarea
          style={{ minHeight: 130 }}
          value={s.services.map((x) => `${x.title}|${x.text}`).join("\n")}
          onChange={(e) =>
            set(
              "services",
              e.target.value.split("\n").map((l) => {
                const [title = "", text = ""] = l.split("|");
                return { title: title.trim(), text: text.trim() };
              }),
            )
          }
        />
        <div className="hint">One per line: title|text</div>
      </div>

      <div className="row-2">
        <div className="admin-field">
          <label>Stats</label>
          <textarea
            style={{ minHeight: 90 }}
            value={s.stats.map((x) => `${x.value}|${x.label}`).join("\n")}
            onChange={(e) =>
              set(
                "stats",
                e.target.value.split("\n").map((l) => {
                  const [value = "", label = ""] = l.split("|");
                  return { value: value.trim(), label: label.trim() };
                }),
              )
            }
          />
          <div className="hint">One per line: value|label</div>
        </div>
        <div className="admin-field">
          <label>Values</label>
          <textarea
            style={{ minHeight: 90 }}
            value={s.values.map((x) => `${x.title}|${x.text}`).join("\n")}
            onChange={(e) =>
              set(
                "values",
                e.target.value.split("\n").map((l) => {
                  const [title = "", text = ""] = l.split("|");
                  return { title: title.trim(), text: text.trim() };
                }),
              )
            }
          />
          <div className="hint">One per line: title|text</div>
        </div>
      </div>

      <div className="row-2">
        <div className="admin-field">
          <label>CTA Title</label>
          <input value={s.cta.title} onChange={(e) => set("cta", { ...s.cta, title: e.target.value })} />
        </div>
        <div className="admin-field">
          <label>CTA Button</label>
          <input value={s.cta.button} onChange={(e) => set("cta", { ...s.cta, button: e.target.value })} />
        </div>
      </div>
      <Field label="CTA Text">
        <textarea style={{ minHeight: 60 }} value={s.cta.text} onChange={(e) => set("cta", { ...s.cta, text: e.target.value })} />
      </Field>

      <div className="row-3">
        <Field label="Facebook URL">
          <input value={s.socials.facebook} onChange={(e) => set("socials", { ...s.socials, facebook: e.target.value })} />
        </Field>
        <Field label="Instagram URL">
          <input value={s.socials.instagram} onChange={(e) => set("socials", { ...s.socials, instagram: e.target.value })} />
        </Field>
        <Field label="WhatsApp (digits)">
          <input value={s.socials.whatsapp} onChange={(e) => set("socials", { ...s.socials, whatsapp: e.target.value })} />
        </Field>
      </div>

      <div>
        <button type="submit" className="admin-btn gold" disabled={saving}>
          {saving ? "Saving…" : "Save Settings"}
        </button>
        {!live && (
          <span style={{ fontSize: 12, color: "#8b94a1", marginLeft: 12 }}>
            Demo mode: saved to this browser only.
          </span>
        )}
      </div>
    </form>
  );
}
