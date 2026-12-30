import type { Agent } from "@/lib/types";
import Link from "next/link";
import Reveal from "./Reveal";
import { HomeIcon } from "./Icons";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function AgentsGrid({ agents }: { agents: Agent[] }) {
  return (
    <div className="agent-grid">
      {agents.map((a, i) => (
        <Reveal key={a.id}>
          <div className="agent-card">
            <div className="agent-inner">
              <div className="agent-face agent-front">
                <span className="agent-watermark">{initials(a.name)}</span>
                <div className="agent-avatar">
                  {a.image ? (
                    <img src={a.image} alt={a.name} />
                  ) : (
                    <span className={`avatar-disc ${i % 2 ? "b" : "a"}`}>{initials(a.name)}</span>
                  )}
                </div>
                <div className="agent-name">
                  <span className="role">{a.role}</span>
                  <h3>{a.name}</h3>
                  <div className="count">
                    <HomeIcon />
                    {a.bio ? "Contact for details" : "Contact for details"}
                  </div>
                </div>
              </div>
              <div className="agent-face agent-back">
                <h3>{a.name}</h3>
                <span className="role">{a.role}</span>
                <p className="bio">{a.bio}</p>
                <div className="contact-row">
                  <Link className="btn btn-primary" href="/contact">
                    Contact
                  </Link>
                  <a
                    className="btn btn-navy"
                    href={`https://wa.me/${(a.phone || "").replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
