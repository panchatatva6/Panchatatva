"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteRow, fetchRows, isLive } from "@/lib/adminStore";
import type { Property } from "@/lib/types";
import { priceLabel } from "@/lib/dummy";

export default function AdminPropertiesList() {
  const router = useRouter();
  const [rows, setRows] = useState<Property[] | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    setLive(isLive());
    fetchRows<Property>("properties", "properties").then(setRows).catch(() => setRows([]));
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete this property?")) return;
    await deleteRow("properties", "properties", id);
    setRows((r) => (r ?? []).filter((p) => p.id !== id));
  }

  return (
    <>
      <div className="admin-head-row">
        <div>
          <h1>Properties</h1>
          <p className="sub" style={{ marginBottom: 0 }}>
            {live ? "Live via Supabase" : "Demo mode (localStorage)"} &middot; {rows?.length ?? "…"} listings
          </p>
        </div>
        <Link href="/admin/properties/new" className="admin-btn solid">
          + New Property
        </Link>
      </div>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th></th>
              <th>Title</th>
              <th>Type</th>
              <th>Location</th>
              <th>Price</th>
              <th>Beds</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows === null && (
              <tr>
                <td colSpan={8} style={{ color: "#6b7683" }}>Loading…</td>
              </tr>
            )}
            {rows?.map((p) => (
              <tr key={p.id}>
                <td>
                  <img src={p.gallery[0]} alt="" className="thumb" />
                </td>
                <td style={{ fontWeight: 700 }}>{p.title}</td>
                <td>{p.type}</td>
                <td>{p.location}</td>
                <td>{priceLabel(p.price)}</td>
                <td>{p.beds}</td>
                <td>
                  <span className={`admin-pill ${p.status === "For Sale" ? "gold" : ""}`}>{p.status}</span>
                </td>
                <td>
                  <div className="actions">
                    <Link href={`/admin/properties/edit/${p.id}`} className="admin-btn">
                      Edit
                    </Link>
                    <button className="admin-btn danger" onClick={() => remove(p.id)}>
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
        <button className="admin-btn" style={{ marginRight: 8 }} onClick={() => router.refresh()}>
          Refresh
        </button>
        Editing in demo mode only affects this browser.
      </p>
    </>
  );
}
