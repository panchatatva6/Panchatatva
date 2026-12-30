"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteRow, fetchRows, isLive } from "@/lib/adminStore";
import type { NewsItem } from "@/lib/types";

export default function AdminNewsList() {
  const router = useRouter();
  const [rows, setRows] = useState<NewsItem[] | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    setLive(isLive());
    fetchRows<NewsItem>("news", "news").then(setRows).catch(() => setRows([]));
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete this article?")) return;
    await deleteRow("news", "news", id);
    setRows((r) => (r ?? []).filter((x) => x.id !== id));
  }

  return (
    <>
      <div className="admin-head-row">
        <div>
          <h1>News</h1>
          <p className="sub" style={{ marginBottom: 0 }}>
            {live ? "Live via Supabase" : "Demo mode (localStorage)"} &middot; {rows?.length ?? "…"} articles
          </p>
        </div>
        <Link href="/admin/news/new" className="admin-btn solid">
          + New Article
        </Link>
      </div>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th></th>
              <th>Title</th>
              <th>Date</th>
              <th>Featured</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows?.map((x) => (
              <tr key={x.id}>
                <td>
                  <img src={x.image} alt="" className="thumb" />
                </td>
                <td style={{ fontWeight: 700 }}>{x.title}</td>
                <td>{x.date.slice(0, 10)}</td>
                <td>{x.featured ? <span className="admin-pill gold">Featured</span> : <span className="admin-pill">No</span>}</td>
                <td>
                  <div className="actions">
                    <Link href={`/admin/news/edit/${x.id}`} className="admin-btn">
                      Edit
                    </Link>
                    <button className="admin-btn danger" onClick={() => remove(x.id)}>
                      Delete
                    </button>
                  </div>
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
