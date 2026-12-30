"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteRow, fetchRows, isLive } from "@/lib/adminStore";
import type { Agent } from "@/lib/types";

export default function AdminAgentsList() {
  const router = useRouter();
  const [rows, setRows] = useState<Agent[] | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    setLive(isLive());
    fetchRows<Agent>("agents", "agents").then(setRows).catch(() => setRows([]));
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete this agent?")) return;
    await deleteRow("agents", "agents", id);
    setRows((r) => (r ?? []).filter((x) => x.id !== id));
  }

  return (
    <>
      <div className="admin-head-row">
        <div>
          <h1>Agents</h1>
          <p className="sub" style={{ marginBottom: 0 }}>
            {live ? "Live via Supabase" : "Demo mode (localStorage)"} &middot; {rows?.length ?? "…"} agents
          </p>
        </div>
        <Link href="/admin/agents/new" className="admin-btn solid">
          + New Agent
        </Link>
      </div>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Sort</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows?.map((x) => (
              <tr key={x.id}>
                <td style={{ fontWeight: 700 }}>{x.name}</td>
                <td>{x.role}</td>
                <td>{x.phone}</td>
                <td>{x.email}</td>
                <td>{x.sort_order}</td>
                <td>
                  <div className="actions">
                    <Link href={`/admin/agents/edit/${x.id}`} className="admin-btn">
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
