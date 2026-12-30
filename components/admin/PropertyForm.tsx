"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchRows, saveRow, uid } from "@/lib/adminStore";
import { Field } from "./Field";
import { slugify } from "@/lib/slugify";
import type { Property, PropertyType } from "@/lib/types";

const TYPES: PropertyType[] = ["Villa", "Apartment", "House", "Penthouse", "Commercial", "Land"];
const REGIONS = ["North Coast", "East Coast", "South Coast", "West Coast", "Central Mauritius"];
const STATUSES = ["For Sale", "Sold", "New", "Off-Plan"];

export default function PropertyForm({ id }: { id?: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState<{ text: string; ok: boolean } | null>(null);
  const [p, setP] = useState<Partial<Property>>({
    type: "Villa",
    status: "For Sale",
    region: "North Coast",
    beds: 2,
    baths: 2,
    area_sqm: 200,
    price: 0,
    featured: false,
    gallery: [],
    features: [],
  });

  useEffect(() => {
    if (!id) return;
    fetchRows<Property>("properties", "properties")
      .then((rows) => {
        const found = rows.find((r) => r.id === id);
        if (found) setP({ ...found });
      })
      .catch(() => {});
  }, [id]);

  function set<K extends keyof Property>(key: K, value: Property[K]) {
    setP((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!p.title?.trim() || !p.location?.trim() || !p.description?.trim()) {
      setAlert({ text: "Title, location and description are required.", ok: false });
      return;
    }
    setSaving(true);
    const record: Property = {
      id: p.id ?? uid(),
      slug: p.slug || slugify(p.title),
      title: p.title.trim(),
      type: p.type ?? "Villa",
      location: p.location.trim(),
      region: p.region ?? "North Coast",
      price: p.price ? Number(p.price) : null,
      beds: Number(p.beds) || 0,
      baths: Number(p.baths) || 0,
      area_sqm: Number(p.area_sqm) || 0,
      description: p.description.trim(),
      image: p.image?.trim() || (p.gallery?.[0] ?? ""),
      gallery: (p.gallery ?? []).filter(Boolean),
      features: (p.features ?? []).filter(Boolean),
      status: p.status ?? "For Sale",
      featured: !!p.featured,
      created_at: p.created_at ?? new Date().toISOString(),
    };
    try {
      await saveRow("properties", "properties", record);
      setAlert({ text: "Property saved.", ok: true });
      setTimeout(() => router.push("/admin/properties"), 600);
    } catch (err) {
      setAlert({ text: err instanceof Error ? err.message : "Failed to save.", ok: false });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      {alert && <div className={`form-alert ${alert.ok ? "ok" : "err"}`}>{alert.text}</div>}
      <div className="row-2">
        <Field label="Title *">
          <input value={p.title ?? ""} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Bayside Villa 12" />
        </Field>
        <Field label="Slug" hint="Leave blank to auto-generate from title.">
          <input value={p.slug ?? ""} onChange={(e) => set("slug", e.target.value)} placeholder="auto" />
        </Field>
      </div>
      <div className="row-3">
        <Field label="Type">
          <select value={p.type} onChange={(e) => set("type", e.target.value as PropertyType)}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Status">
          <select value={p.status} onChange={(e) => set("status", e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Region">
          <select value={p.region} onChange={(e) => set("region", e.target.value)}>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="row-3">
        <Field label="Location *">
          <input value={p.location ?? ""} onChange={(e) => set("location", e.target.value)} placeholder="e.g. Grand Baie" />
        </Field>
        <Field label="Price (MUR)" hint="Leave 0 for POA.">
          <input type="number" min={0} value={p.price ?? 0} onChange={(e) => set("price", Number(e.target.value))} />
        </Field>
        <Field label="Area (m²)">
          <input type="number" min={0} value={p.area_sqm ?? 0} onChange={(e) => set("area_sqm", Number(e.target.value))} />
        </Field>
      </div>
      <div className="row-2">
        <Field label="Beds">
          <input type="number" min={0} value={p.beds ?? 0} onChange={(e) => set("beds", Number(e.target.value))} />
        </Field>
        <Field label="Baths">
          <input type="number" min={0} value={p.baths ?? 0} onChange={(e) => set("baths", Number(e.target.value))} />
        </Field>
      </div>
      <Field label="Description *">
        <textarea value={p.description ?? ""} onChange={(e) => set("description", e.target.value)} />
      </Field>
      <Field label="Features" hint="One per line.">
        <textarea
          value={(p.features ?? []).join("\n")}
          onChange={(e) => set("features", e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
          placeholder={"Private pool\nSea view\nGated community"}
        />
      </Field>
      <Field label="Gallery" hint="Image paths, one per line. Relative to /public, e.g. /img/property-1.jpg">
        <textarea
          value={(p.gallery ?? []).join("\n")}
          onChange={(e) => set("gallery", e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
        />
      </Field>
      <div className="admin-field">
        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <input
            type="checkbox"
            style={{ width: "auto" }}
            checked={!!p.featured}
            onChange={(e) => set("featured", e.target.checked)}
          />
          Featured on home page
        </label>
      </div>
      <div>
        <button type="submit" className="admin-btn gold" disabled={saving}>
          {saving ? "Saving…" : "Save Property"}
        </button>
      </div>
    </form>
  );
}
