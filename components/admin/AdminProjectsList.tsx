"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteRow, fetchRows, isLive } from "@/lib/adminStore";
import type { Project } from "@/lib/types";
import { priceLabel } from "@/lib/dummy";

export default function AdminProjectsList() {
  const router = useRouter();
  const [rows, setRows] = useState<Project[] | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    setLive(isLive());
    fetchRows<Project>("projects", "projects").then(setRows).catch(() => setRows([]));
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete this project?")) return;
    await deleteRow("projects", "projects", id);
    setRows((r) => (r ?? []).filter((x) => x.id !== id));
  }

  return (
    <>
      <div className="admin-head-row">
        <div>
          <h1>Projects</h1>
          <p className="sub" style={{ marginBottom: 0 }}>
            {live ? "Live via Supabase" : "Demo mode (localStorage)"} &middot; {rows?.length ?? "…"} projects
          </p>
        </div>
        <Link href="/admin/projects/new" className="admin-btn solid">
          + New Project
        </Link>
      </div>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th></th>
              <th>Title</th>
              <th>Location</th>
              <th>Price From</th>
              <th>Units</th>
              <th>Completion</th>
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
                <td>{x.location}</td>
                <td>{priceLabel(x.price_from)}</td>
                <td>{x.units}</td>
                <td>{x.completion}</td>
                <td>
                  <div className="actions">
                    <Link href={`/admin/projects/edit/${x.id}`} className="admin-btn">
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
