"use client";

import { useState } from "react";
import { browserSupabase } from "@/lib/supabase";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    const supabase = browserSupabase();
    if (!supabase) {
      setDone(true);
      return;
    }
    const { error } = await supabase.from("subscribers").insert({ email: email.trim() });
    if (error) {
      if (error.code === "23505") {
        setDone(true);
      } else {
        setMsg("Could not subscribe right now. Please try again later.");
      }
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <form onSubmit={(e) => e.preventDefault()} className="newsletter">
        <h4 style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".15em", marginBottom: 14 }}>
          Stay Updated
        </h4>
        <p>Thank you for subscribing. Watch your inbox for the latest property updates.</p>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="newsletter">
      <h4 style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".15em", marginBottom: 14 }}>
        Stay Updated
      </h4>
      <p>Get the latest property updates and market insights.</p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        aria-label="Email address"
        required
      />
      <button type="submit">Subscribe</button>
      {msg && <p style={{ fontSize: 12, color: "#991b1b", marginTop: 8 }}>{msg}</p>}
    </form>
  );
}
