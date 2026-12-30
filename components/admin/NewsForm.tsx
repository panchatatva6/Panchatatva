"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchRows, saveRow, uid } from "@/lib/adminStore";
import { Field } from "./Field";
import { slugify } from "@/lib/slugify";
import type { NewsItem } from "@/lib/types";

export default function NewsForm({ id }: { id?: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState<{ text: string; ok: boolean } | null>(null);
  const [n, setN] = useState<Partial<NewsItem>>({ featured: false });

  useEffect(() => {
    if (!id) return;
    fetchRows<NewsItem>("news", "news")
      .then((rows) => {
        const found = rows.find((r) => r.id === id);
        if (found) setN({ ...found });
      })
      .catch(() => {});
  }, [id]);

  function set<K extends keyof NewsItem>(key: K, value: NewsItem[K]) {
    setN((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!n.title?.trim() || !n.body?.trim()) {
      setAlert({ text: "Title and body are required.", ok: false });
      return;
    }
    setSaving(true);
    const record: NewsItem = {
      id: n.id ?? uid(),
      slug: n.slug || slugify(n.title),
      title: n.title.trim(),
      date: n.date ?? new Date().toISOString().slice(0, 10),
      excerpt: n.excerpt?.trim() ?? "",
      body: n.body.trim(),
      image: n.image?.trim() ?? "/img/banner1.jpg",
      featured: !!n.featured,
      created_at: n.created_at ?? new Date().toISOString(),
    };
    try {
      await saveRow("news", "news", record);
      setAlert({ text: "Article saved.", ok: true });
      setTimeout(() => router.push("/admin/news"), 600);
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
          <input value={n.title ?? ""} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Slug" hint="Leave blank to auto-generate.">
          <input value={n.slug ?? ""} onChange={(e) => set("slug", e.target.value)} />
        </Field>
      </div>
      <div className="row-2">
        <Field label="Date">
          <input type="date" value={n.date?.slice(0, 10) ?? ""} onChange={(e) => set("date", e.target.value)} />
        </Field>
        <Field label="Image" hint="Path relative to /public">
          <input value={n.image ?? ""} onChange={(e) => set("image", e.target.value)} />
        </Field>
      </div>
      <Field label="Excerpt" hint="Shown on the news grid.">
        <textarea style={{ minHeight: 60 }} value={n.excerpt ?? ""} onChange={(e) => set("excerpt", e.target.value)} />
      </Field>
      <Field label="Body *" hint="Supports basic HTML (h2, p, ul, li, a).">
        <textarea style={{ minHeight: 220 }} value={n.body ?? ""} onChange={(e) => set("body", e.target.value)} />
      </Field>
      <div className="admin-field">
        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <input type="checkbox" style={{ width: "auto" }} checked={!!n.featured} onChange={(e) => set("featured", e.target.checked)} />
          Featured
        </label>
      </div>
      <div>
        <button type="submit" className="admin-btn gold" disabled={saving}>
          {saving ? "Saving…" : "Save Article"}
        </button>
      </div>
    </form>
  );
}
