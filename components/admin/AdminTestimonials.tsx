"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteRow, fetchRows, isLive, saveRow, uid } from "@/lib/adminStore";
import { Field } from "./Field";
import type { Testimonial } from "@/lib/types";

export default function AdminTestimonials() {
  const router = useRouter();
  const [rows, setRows] = useState<Testimonial[] | null>(null);
  const [live, setLive] = useState(false);
  const [draft, setDraft] = useState({ name: "", location: "", text: "", rating: 5 });

  useEffect(() => {
    setLive(isLive());
    fetchRows<Testimonial>("testimonials", "testimonials").then(setRows).catch(() => setRows([]));
  }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.name.trim() || !draft.text.trim()) return;
    const row: Testimonial = {
      id: uid(),
      name: draft.name.trim(),
      location: draft.location.trim(),
      text: draft.text.trim(),
      rating: Number(draft.rating) || 5,
      created_at: new Date().toISOString(),
    };
    await saveRow("testimonials", "testimonials", row);
    setRows((r) => (r ? [row, ...r] : [row]));
    setDraft({ name: "", location: "", text: "", rating: 5 });
  }

  async function remove(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    await deleteRow("testimonials", "testimonials", id);
    setRows((r) => (r ?? []).filter((x) => x.id !== id));
  }

  return (
    <>
      <div className="admin-head-row">
        <div>
          <h1>Testimonials</h1>
          <p className="sub" style={{ marginBottom: 0 }}>
            {live ? "Live via Supabase" : "Demo mode (localStorage)"} &middot; {rows?.length ?? "…"} testimonials
          </p>
        </div>
      </div>

      <div className="admin-panel" style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, margin: "0 0 16px", color: "#0d1f2d" }}>Add Testimonial</h2>
        <form className="admin-form" onSubmit={add}>
          <div className="row-2">
            <Field label="Name">
              <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </Field>
            <Field label="Location">
              <input value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} />
            </Field>
          </div>
          <Field label="Quote">
            <textarea value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} />
          </Field>
          <Field label="Rating (1-5)">
            <select value={draft.rating} onChange={(e) => setDraft({ ...draft, rating: Number(e.target.value) })}>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {"★".repeat(r)}
                </option>
              ))}
            </select>
          </Field>
          <div>
            <button type="submit" className="admin-btn gold">
              Add Testimonial
            </button>
          </div>
        </form>
      </div>

      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Quote</th>
              <th>Rating</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows?.map((x) => (
              <tr key={x.id}>
                <td style={{ fontWeight: 700 }}>{x.name}</td>
                <td>{x.location}</td>
                <td style={{ maxWidth: 360 }}>{x.text}</td>
                <td>{"★".repeat(x.rating)}</td>
                <td>
                  <button className="admin-btn danger" onClick={() => remove(x.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 13, color: "#8b94a1", marginTop: 16 }}>
        <button className="admin-btn" onClick={() => router.refresh()}>
          Refresh
        </button>
      </p>
    </>
  );
}
