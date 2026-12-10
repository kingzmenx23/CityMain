"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";

type NavLink = {
  href: string;
  icon: string;
  label: string;
};

const NAV_LINKS: readonly NavLink[] = [
  { href: "/", icon: "⌂", label: "Dashboard" },
  { href: "/bookings", icon: "▦", label: "My Bookings" },
  { href: "/places", icon: "◉", label: "Places to Visit" },
  { href: "/events", icon: "▣", label: "Events" },
  { href: "/salons", icon: "✂", label: "Salons" },
  { href: "/stores", icon: "▤", label: "Local Stores" },
  { href: "/restaurants-hotels", icon: "♧", label: "Restaurants & Hotels" },
  { href: "/transport", icon: "▥", label: "Transport" },
  { href: "/weather", icon: "☁", label: "Weather & Notices" },
];

type AppShellProps = {
  children: ReactNode;
};

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeNav = useCallback(() => setMobileOpen(false), []);
  const toggleNav = useCallback(() => setMobileOpen((open) => !open), []);

  // Close the drawer with the Escape key.
  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNav();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeNav]);

  return (
    <div className="app-layout">
      <aside
        id="sidebar"
        className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}
      >
        <Link href="/" className="brand" onClick={closeNav}>
          <span className="brand-mark" aria-hidden="true">
            ▥
          </span>
          <span>City Main</span>
        </Link>

        <div className="sidebar-title">EXPLORE CITY MAIN</div>

        <nav aria-label="Main navigation" className="side-nav">
          {NAV_LINKS.map(({ href, icon, label }) => {
            const active = isActivePath(pathname, href);

            return (
              <Link
                key={href}
                href={href}
                onClick={closeNav}
                className={`side-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="nav-icon" aria-hidden="true">
                  {icon}
                </span>
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-scope">
          <span className="mini-pill">Version 1</span>
          <strong>Built for Kochi</strong>
          <p>
            Plan your city, explore local places and try sample booking
            journeys.
          </p>
        </div>

        <div className="sidebar-footer">Frontend prototype · Demo data</div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="mobile-overlay"
          onClick={closeNav}
        />
      )}

      <div className="main-column">
        <header className="topbar">
          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="sidebar"
            onClick={toggleNav}
          >
            ☰
          </button>

          <form
            className="top-search"
            role="search"
            action="/search"
            method="get"
          >
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              name="q"
              aria-label="Search City Main"
              placeholder="Search events, salons, stores, restaurants, hotels and places..."
            />
          </form>

          <div className="location-pill">
            <span aria-hidden="true">📍</span> <strong>Kochi</strong>
            <small>V1</small>
          </div>

          <Link
            href="/bookings"
            className="profile-bubble"
            aria-label="My demo bookings"
          >
            <span aria-hidden="true">◯</span>
          </Link>
        </header>

        <div className="demo-banner" role="note">
          <span className="demo-dot" aria-hidden="true" /> Development
          prototype — listings, availability and bookings are examples, not
          live services.
        </div>

        <main className="page-container">{children}</main>

        <footer className="app-footer">
          City Main · Kochi-first city guide · Frontend demo only
        </footer>
      </div>
    </div>
  );
}