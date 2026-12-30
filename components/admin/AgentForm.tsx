"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchRows, saveRow, uid } from "@/lib/adminStore";
import { Field } from "./Field";
import type { Agent } from "@/lib/types";

export default function AgentForm({ id }: { id?: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState<{ text: string; ok: boolean } | null>(null);
  const [a, setA] = useState<Partial<Agent>>({ sort_order: 0 });

  useEffect(() => {
    if (!id) return;
    fetchRows<Agent>("agents", "agents")
      .then((rows) => {
        const found = rows.find((r) => r.id === id);
        if (found) setA({ ...found });
      })
      .catch(() => {});
  }, [id]);

  function set<K extends keyof Agent>(key: K, value: Agent[K]) {
    setA((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!a.name?.trim() || !a.phone?.trim()) {
      setAlert({ text: "Name and phone are required.", ok: false });
      return;
    }
    setSaving(true);
    const record: Agent = {
      id: a.id ?? uid(),
      name: a.name.trim(),
      role: a.role?.trim() ?? "",
      phone: a.phone.trim(),
      email: a.email?.trim() ?? "",
      image: a.image?.trim() ?? "",
      bio: a.bio?.trim() ?? "",
      sort_order: Number(a.sort_order) || 0,
      created_at: a.created_at ?? new Date().toISOString(),
    };
    try {
      await saveRow("agents", "agents", record);
      setAlert({ text: "Agent saved.", ok: true });
      setTimeout(() => router.push("/admin/agents"), 600);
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
        <Field label="Name *">
          <input value={a.name ?? ""} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field label="Role">
          <input value={a.role ?? ""} onChange={(e) => set("role", e.target.value)} placeholder="e.g. Senior Consultant" />
        </Field>
      </div>
      <div className="row-2">
        <Field label="Phone *">
          <input value={a.phone ?? ""} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field label="Email">
          <input value={a.email ?? ""} onChange={(e) => set("email", e.target.value)} />
        </Field>
      </div>
      <div className="row-2">
        <Field label="Image" hint="Path relative to /public, or leave blank for initials avatar.">
          <input value={a.image ?? ""} onChange={(e) => set("image", e.target.value)} />
        </Field>
        <Field label="Sort Order">
          <input type="number" value={a.sort_order ?? 0} onChange={(e) => set("sort_order", Number(e.target.value))} />
        </Field>
      </div>
      <Field label="Bio">
        <textarea value={a.bio ?? ""} onChange={(e) => set("bio", e.target.value)} />
      </Field>
      <div>
        <button type="submit" className="admin-btn gold" disabled={saving}>
          {saving ? "Saving…" : "Save Agent"}
        </button>
      </div>
    </form>
  );
}
