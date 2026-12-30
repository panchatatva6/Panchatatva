"use client";

import { useEffect, useState } from "react";
import { browserSupabase } from "@/lib/supabase";
import { dummyPages } from "@/lib/dummy";
import { Field } from "./Field";
import type { ContentPage } from "@/lib/types";

const KEY = "pancha_admin_pages";
const SLUGS = ["privacy-policy", "terms-conditions", "cookies"];

function loadPages(): Record<string, ContentPage> {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Record<string, ContentPage>;
  } catch {
    /* ignore */
  }
  return structuredClone(dummyPages);
}

export default function PagesForm() {
  const [pages, setPages] = useState<Record<string, ContentPage>>(dummyPages);
  const [active, setActive] = useState<string>(SLUGS[0]);
  const [alert, setAlert] = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => {
    const supabase = browserSupabase();
    if (supabase) {
      supabase
        .from("content_pages")
        .select("*")
        .then(({ data }) => {
          if (data?.length) {
            const map: Record<string, ContentPage> = {};
            for (const row of data as ContentPage[]) map[row.slug] = row;
            setPages(map);
          }
        });
    } else {
      setPages(loadPages());
    }
  }, []);

  const page = pages[active];

  function update(field: keyof ContentPage, value: string) {
    setPages((prev) => ({
      ...prev,
      [active]: { ...(prev[active] ?? { id: active, slug: active, title: active, body_html: "", updated_at: "" }), [field]: value },
    }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const supabase = browserSupabase();
    const updated: ContentPage = {
      ...page,
      id: page?.id ?? active,
      slug: active,
      title: page?.title?.trim() || active,
      body_html: page?.body_html ?? "",
      updated_at: new Date().toISOString(),
    };
    if (supabase) {
      const { error } = await supabase.from("content_pages").upsert(updated, { onConflict: "slug" });
      if (error) {
        setAlert({ text: error.message, ok: false });
        return;
      }
    } else {
      const next = { ...pages, [active]: updated };
      window.localStorage.setItem(KEY, JSON.stringify(next));
      setPages(next);
    }
    setAlert({ text: "Page saved.", ok: true });
    setTimeout(() => setAlert(null), 2500);
  }

  return (
    <form className="admin-form" onSubmit={save}>
      <div className="admin-field">
        <label>Page</label>
        <select value={active} onChange={(e) => setActive(e.target.value)}>
          {SLUGS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="hint">Public URL: /{active}</div>
      </div>
      {alert && <div className={`form-alert ${alert.ok ? "ok" : "err"}`}>{alert.text}</div>}
      <Field label="Title">
        <input value={page?.title ?? ""} onChange={(e) => update("title", e.target.value)} />
      </Field>
      <Field label="Body" hint="Supports HTML (h2, p, ul, li, a).">
        <textarea
          style={{ minHeight: 420, fontFamily: "monospace", fontSize: 13 }}
          value={page?.body_html ?? ""}
          onChange={(e) => update("body_html", e.target.value)}
        />
      </Field>
      <div>
        <button type="submit" className="admin-btn gold">
          Save Page
        </button>
        <a className="admin-btn" style={{ marginLeft: 8 }} href={`/${active}`} target="_blank" rel="noreferrer">
          View live page
        </a>
      </div>
    </form>
  );
}
