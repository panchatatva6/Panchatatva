"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/properties", label: "Properties" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/news", label: "News" },
  { href: "/admin/agents", label: "Agents" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/settings", label: "Site Settings" },
  { href: "/admin/pages", label: "Content Pages" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <Link href="/admin" className="brand">
          <span className="sq">PT</span> Pancha Tatva CMS
        </Link>
        <Link href="/" className="view-site">
          View site &rarr;
        </Link>
      </header>
      <div className="admin-body">
        <nav className="admin-nav">
          {NAV.map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={active ? "is-active" : ""}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
