"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchRows, saveRow, uid } from "@/lib/adminStore";
import { Field } from "./Field";
import { slugify } from "@/lib/slugify";
import type { Project } from "@/lib/types";

const REGIONS = ["North Coast", "East Coast", "South Coast", "West Coast", "Central Mauritius"];

export default function ProjectForm({ id }: { id?: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState<{ text: string; ok: boolean } | null>(null);
  const [p, setP] = useState<Partial<Project>>({
    region: "North Coast",
    units: 0,
    price_from: 0,
    featured: false,
  });

  useEffect(() => {
    if (!id) return;
    fetchRows<Project>("projects", "projects")
      .then((rows) => {
        const found = rows.find((r) => r.id === id);
        if (found) setP({ ...found });
      })
      .catch(() => {});
  }, [id]);

  function set<K extends keyof Project>(key: K, value: Project[K]) {
    setP((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!p.title?.trim() || !p.description?.trim()) {
      setAlert({ text: "Title and description are required.", ok: false });
      return;
    }
    setSaving(true);
    const record: Project = {
      id: p.id ?? uid(),
      slug: p.slug || slugify(p.title),
      title: p.title.trim(),
      location: p.location?.trim() ?? "",
      region: p.region ?? "North Coast",
      price_from: p.price_from ? Number(p.price_from) : null,
      units: Number(p.units) || 0,
      completion: p.completion ?? "",
      image: p.image?.trim() ?? "/img/banner1.jpg",
      description: p.description.trim(),
      featured: !!p.featured,
      created_at: p.created_at ?? new Date().toISOString(),
    };
    try {
      await saveRow("projects", "projects", record);
      setAlert({ text: "Project saved.", ok: true });
      setTimeout(() => router.push("/admin/projects"), 600);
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
          <input value={p.title ?? ""} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Slug" hint="Leave blank to auto-generate.">
          <input value={p.slug ?? ""} onChange={(e) => set("slug", e.target.value)} />
        </Field>
      </div>
      <div className="row-3">
        <Field label="Location">
          <input value={p.location ?? ""} onChange={(e) => set("location", e.target.value)} />
        </Field>
        <Field label="Region">
          <select value={p.region} onChange={(e) => set("region", e.target.value)}>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field label="Units">
          <input type="number" min={0} value={p.units ?? 0} onChange={(e) => set("units", Number(e.target.value))} />
        </Field>
      </div>
      <div className="row-2">
        <Field label="Price From (MUR)">
          <input type="number" min={0} value={p.price_from ?? 0} onChange={(e) => set("price_from", Number(e.target.value))} />
        </Field>
        <Field label="Completion">
          <input value={p.completion ?? ""} onChange={(e) => set("completion", e.target.value)} placeholder="e.g. Q4 2026" />
        </Field>
      </div>
      <Field label="Image" hint="Path relative to /public, e.g. /img/banner1.jpg">
        <input value={p.image ?? ""} onChange={(e) => set("image", e.target.value)} />
      </Field>
      <Field label="Description *">
        <textarea value={p.description ?? ""} onChange={(e) => set("description", e.target.value)} />
      </Field>
      <div className="admin-field">
        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <input type="checkbox" style={{ width: "auto" }} checked={!!p.featured} onChange={(e) => set("featured", e.target.checked)} />
          Featured
        </label>
      </div>
      <div>
        <button type="submit" className="admin-btn gold" disabled={saving}>
          {saving ? "Saving…" : "Save Project"}
        </button>
      </div>
    </form>
  );
}
