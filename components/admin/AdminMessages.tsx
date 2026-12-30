"use client";

import { useEffect, useState } from "react";
import { browserSupabase } from "@/lib/supabase";
import type { ContactRequest } from "@/lib/types";

export default function AdminMessages() {
  const [rows, setRows] = useState<ContactRequest[]>([]);
  const [state, setState] = useState<"loading" | "live" | "demo" | "error">("loading");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    const supabase = browserSupabase();
    if (!supabase) {
      setState("demo");
      return;
    }
    (async () => {
      try {
        const { data, error } = await supabase.from("contact_requests").select("*").order("created_at", { ascending: false });
        if (error) {
          setErrorText(error.message);
          setState("error");
          return;
        }
        setRows((data ?? []) as ContactRequest[]);
        setState("live");
      } catch (err) {
        setErrorText(err instanceof Error ? err.message : String(err));
        setState("error");
      }
    })();
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete this enquiry?")) return;
    const supabase = browserSupabase();
    if (!supabase) return;
    await supabase.from("contact_requests").delete().eq("id", id);
    setRows((r) => r.filter((x) => x.id !== id));
  }

  return (
    <>
      <h1>Messages</h1>
      <p className="sub">Enquiries submitted through the website contact and property forms.</p>

      {state === "demo" && (
        <div className="admin-panel">
          <p style={{ color: "#6b7683", fontSize: 13.5 }}>
            Demo mode: no Supabase connection configured, so no messages can be collected yet. Add your Supabase keys to
            <code style={{ background: "#f0f1f4", padding: "2px 6px", borderRadius: 6 }}>.env.local</code> and messages
            will appear here in real time.
          </p>
        </div>
      )}

      {state === "error" && (
        <div className="admin-panel">
          <p style={{ color: "#a33737", fontSize: 13.5 }}>
            <strong>Could not read enquiries:</strong> {errorText}
            <br />
            <span style={{ color: "#6b7683" }}>
              RLS now blocks anonymous reads. The admin must read/delete messages server-side with the service-role key
              (the unauthenticated CMS auth rework is still pending).
            </span>
          </p>
        </div>
      )}

      {state === "live" && (
        <div className="admin-panel">
          {rows.length === 0 ? (
            <p style={{ color: "#6b7683", fontSize: 13.5 }}>No enquiries yet.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Property</th>
                  <th>Message</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.id}>
                    <td style={{ fontWeight: 700 }}>{m.name}</td>
                    <td>{m.phone}</td>
                    <td>{m.email || "—"}</td>
                    <td>{m.property || "—"}</td>
                    <td style={{ maxWidth: 320 }}>{m.message}</td>
                    <td>
                      <button className="admin-btn danger" onClick={() => remove(m.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </>
  );
}
