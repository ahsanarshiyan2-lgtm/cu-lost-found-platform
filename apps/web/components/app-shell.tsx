import Link from "next/link";
import type { ReactNode } from "react";

import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/report", label: "Report Item" },
  { href: "/matches", label: "Matches" },
  { href: "/messages", label: "Messages" },
  { href: "/support", label: "Help Bot" },
  { href: "/admin", label: "Admin" }
];

export function AppShell({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="page">
      <div className="topbar">
        <div className="brand">
          <span className="brand-mark">CU</span>
          <div>
            <div>Lost & Found</div>
            <div className="muted">Chandigarh University</div>
          </div>
        </div>
        <div className="actions">
          <Link className="button-secondary" href="/">
            Public Home
          </Link>
          <ThemeToggle />
        </div>
      </div>

      <div className="shell">
        <aside className="card sidebar">
          <div className="eyebrow">Workspace</div>
          <h2 className="section-title">{title}</h2>
          <p className="muted">{description}</p>
          <nav className="grid" style={{ marginTop: 16 }}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="grid">{children}</main>
      </div>
    </div>
  );
}
