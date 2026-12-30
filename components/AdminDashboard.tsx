"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchRows } from "@/lib/adminStore";
import { browserSupabase } from "@/lib/supabase";
import type { Property, Project, NewsItem, Agent, Testimonial, ContactRequest } from "@/lib/types";

export default function AdminDashboard() {
  const [counts, setCounts] = useState<Record<string, number | string>>({});
  const [messages, setMessages] = useState<ContactRequest[]>([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const supabase = browserSupabase();
    setLive(!!supabase);
    Promise.all([
      fetchRows<Property>("properties", "properties"),
      fetchRows<Project>("projects", "projects"),
      fetchRows<NewsItem>("news", "news"),
      fetchRows<Agent>("agents", "agents"),
      fetchRows<Testimonial>("testimonials", "testimonials"),
    ]).then(([props, projs, news, agents, tests]) => {
      setCounts({
        properties: props.length,
        projects: projs.length,
        news: news.length,
        agents: agents.length,
        testimonials: tests.length,
      });
    });
    if (supabase) {
      supabase
        .from("contact_requests")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5)
        .then(({ data, error }) => {
          if (error) {
            console.error("[admin] recent enquiries read failed:", error);
            return;
          }
          setMessages((data ?? []) as ContactRequest[]);
        });
    }
  }, []);

  const cards = [
    { key: "properties", label: "Properties", href: "/admin/properties" },
    { key: "projects", label: "Projects", href: "/admin/projects" },
    { key: "news", label: "News Articles", href: "/admin/news" },
    { key: "agents", label: "Agents", href: "/admin/agents" },
    { key: "testimonials", label: "Testimonials", href: "/admin/testimonials" },
  ];

  return (
    <>
      <h1>Dashboard</h1>
      <p className="sub">
        {live ? "Connected to Supabase — changes are live." : "Demo mode — changes are saved locally in your browser. Configure Supabase to go live."}
      </p>

      <div className="admin-cards">
        {cards.map((c) => (
          <Link key={c.key} href={c.href} style={{ textDecoration: "none" }}>
            <div className="admin-card">
              <div className="n">{counts[c.key] ?? "…"}</div>
              <div className="l">{c.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="admin-panel">
        <h2 style={{ fontSize: 16, fontWeight: 800, margin: "0 0 16px", color: "#0d1f2d" }}>Recent Enquiries</h2>
        {messages.length === 0 ? (
          <p style={{ color: "#6b7683", fontSize: 13.5 }}>
            {live ? "No enquiries yet (or read was blocked by RLS — check the console / Messages page)." : "Connect Supabase to collect contact form enquiries."}
          </p>
        ) : (
          <div style={{ display: "grid", gap: 10 }}>
            {messages.map((m) => (
              <div key={m.id} style={{ border: "1px solid #e6e8ec", borderRadius: 12, padding: "12px 14px", fontSize: 13.5 }}>
                <strong>{m.name}</strong>
                <span style={{ color: "#6b7683" }}> &middot; {m.phone}</span>
                {m.property && <span className="admin-pill gold" style={{ marginLeft: 8 }}>{m.property}</span>}
                <p style={{ margin: "6px 0 0", color: "#3a4a5c" }}>{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
