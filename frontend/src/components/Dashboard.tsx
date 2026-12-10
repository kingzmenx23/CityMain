import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard",
};

/* ----------------------------- Types & data ----------------------------- */

type Feature = {
  title: string;
  text: string;
  href: string;
  cta: string;
  emoji: string;
  image: string;
  theme: "event" | "salon" | "store" | "dining";
};

type Place = {
  name: string;
  kind: string;
  image: string;
};

type Highlight = {
  name: string;
  sub: string;
  image: string;
};

type QuickLink = {
  href: string;
  icon: string;
  label: string;
};

type DiningTile = {
  title: string;
  sub: string;
  image: string;
};

const FEATURES: readonly Feature[] = [
  {
    title: "Event Booking",
    text: "Discover music, art and local experiences in Kochi.",
    href: "/events",
    cta: "Browse events",
    emoji: "▣",
    image: "/images/feature-event.webp",
    theme: "event",
  },
  {
    title: "Salon Booking",
    text: "Choose a salon, a service and your preferred time.",
    href: "/salons",
    cta: "Find salons",
    emoji: "✂",
    image: "/images/feature-salon.webp",
    theme: "salon",
  },
  {
    title: "Local Store Booking",
    text: "Arrange store visits, consultations and pickup slots.",
    href: "/stores",
    cta: "Explore stores",
    emoji: "▤",
    image: "/images/feature-store.webp",
    theme: "store",
  },
  {
    title: "Restaurants & Hotels",
    text: "Explore places to dine or stay and try demo table requests.",
    href: "/restaurants-hotels",
    cta: "Explore stays & dining",
    emoji: "♨",
    image: "/images/restaurant.webp",
    theme: "dining",
  },
];

const PLACES: readonly Place[] = [
  {
    name: "Fort Kochi",
    kind: "Historic streets",
    image: "/images/place-fort-kochi.webp",
  },
  {
    name: "Chinese Fishing Nets",
    kind: "Waterfront landmark",
    image: "/images/place-nets.webp",
  },
  {
    name: "Mattancherry Palace",
    kind: "Heritage site",
    image: "/images/place-palace.webp",
  },
];

const HIGHLIGHTS: readonly Highlight[] = [
  {
    name: "Kochi Music Evening",
    sub: "Sample event · Dec 12",
    image: "/images/highlight-music.webp",
  },
  {
    name: "Kochi Art Walk",
    sub: "Sample event · Dec 19",
    image: "/images/highlight-art.webp",
  },
  {
    name: "Harbour Gallery Day",
    sub: "Sample event · Dec 26",
    image: "/images/highlight-boat.webp",
  },
];

const QUICK_LINKS: readonly QuickLink[] = [
  { href: "/bookings", icon: "▦", label: "My Bookings" },
  { href: "/events", icon: "🎟", label: "Events" },
  { href: "/salons", icon: "✂", label: "Salons" },
  { href: "/stores", icon: "▤", label: "Local Stores" },
  { href: "/restaurants-hotels", icon: "♨", label: "Restaurants & Hotels" },
  { href: "/places", icon: "◎", label: "Explore Kochi" },
];

const DINING_TILES: readonly DiningTile[] = [
  {
    title: "Restaurants",
    sub: "Find dining options",
    image: "/images/restaurant.webp",
  },
  {
    title: "Hotels",
    sub: "Explore places to stay",
    image: "/images/hotel.webp",
  },
];

const TRANSPORT_MODES = [
  { emoji: "🚌", label: "Bus" },
  { emoji: "🚇", label: "Metro" },
  { emoji: "⛴️", label: "Ferry" },
  { emoji: "🚕", label: "Taxi" },
] as const;

const PROMISE_TAGS = [
  "Events",
  "Salons",
  "Local stores",
  "Restaurants & Hotels",
] as const;

/* ------------------------------ Small parts ----------------------------- */

type PanelHeadProps = {
  title: string;
  href?: string;
  linkLabel?: string;
};

function PanelHead({ title, href, linkLabel }: PanelHeadProps) {
  return (
    <div className="panel-head">
      <h2>{title}</h2>
      {href && linkLabel && <Link href={href}>{linkLabel}</Link>}
    </div>
  );
}

/* --------------------------------- Page --------------------------------- */

export default function Dashboard() {
  return (
    <div className="dashboard">
      <section className="hero" aria-label="Welcome to City Main">
        <div className="hero-copy">
          <span className="eyebrow dark-blue">
            WELCOME TO CITY MAIN{" "}
            <span className="pill-light">📍 Kochi first</span>
          </span>
          <h1>
            Your Kochi.
            <br />
            <span>All in one place.</span>
          </h1>
          <p>
            Discover events, book services, explore neighbourhoods, restaurants
            and hotels — all in one city dashboard.
          </p>
          <Link href="/places" className="primary-btn">
            Explore Kochi <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div
          className="hero-art"
          role="img"
          aria-label="Illustration of Kochi waterfront and Chinese fishing nets"
        />
      </section>

      <div className="section-heading">
        <div>
          <span className="eyebrow">START HERE</span>
          <h2>What would you like to book?</h2>
        </div>
        <span className="section-helper">Four main experiences in the city</span>
      </div>

      <section className="feature-grid" aria-label="Core booking categories">
        {FEATURES.map((feature) => (
          <article
            key={feature.href}
            className={`feature-card ${feature.theme}`}
          >
            <div className="feature-copy">
              <span className="feature-icon" aria-hidden="true">
                {feature.emoji}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <Link href={feature.href} className="feature-button">
                {feature.cta}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <Image
              className="feature-illustration"
              src={feature.image}
              alt=""
              width={245}
              height={215}
            />
          </article>
        ))}
      </section>

      <nav className="quick-actions" aria-label="Quick access">
        <span>Quick access</span>
        <div className="quick-links">
          {QUICK_LINKS.map(({ href, icon, label }) => (
            <Link key={href} href={href}>
              <span aria-hidden="true">{icon}</span> {label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="dashboard-bottom">
        <div className="panel places-panel">
          <PanelHead
            title="📍 Places to visit in Kochi"
            href="/places"
            linkLabel="View all →"
          />
          <div className="place-list">
            {PLACES.map((place) => (
              <Link href="/places" className="place-tile" key={place.name}>
                <div className="place-thumb">
                  <Image
                    src={place.image}
                    alt=""
                    fill
                    sizes="200px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <strong>{place.name}</strong>
                <span>{place.kind}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="panel dining-panel">
          <PanelHead
            title="🍽️ Restaurants & Hotels"
            href="/restaurants-hotels"
            linkLabel="View all →"
          />
          <div className="dining-cards">
            {DINING_TILES.map((tile) => (
              <Link
                href="/restaurants-hotels"
                className="dining-tile"
                key={tile.title}
              >
                <Image
                  src={tile.image}
                  alt=""
                  fill
                  sizes="220px"
                  style={{ objectFit: "cover" }}
                />
                <div>
                  <strong>{tile.title}</strong>
                  <span>{tile.sub}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="side-panels">
          <div className="panel mini-panel">
            <PanelHead title="🌤️ Kochi Weather" />
            <p className="stat-placeholder">Weather data not connected</p>
            <Link href="/weather" className="tiny-link">
              Weather &amp; notices →
            </Link>
          </div>

          <div className="panel mini-panel">
            <PanelHead
              title="🚌 Transport in Kochi"
              href="/transport"
              linkLabel="See more →"
            />
            <div className="transport-icons">
              {TRANSPORT_MODES.map(({ emoji, label }) => (
                <span key={label}>
                  <span aria-hidden="true">{emoji}</span>
                  <small>{label}</small>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="panel highlights-panel">
          <PanelHead
            title="📅 Upcoming highlights"
            href="/events"
            linkLabel="Browse events →"
          />
          <div className="highlight-row">
            {HIGHLIGHTS.map((highlight) => (
              <Link href="/events" key={highlight.name} className="highlight">
                <div className="highlight-image">
                  <Image
                    src={highlight.image}
                    alt=""
                    fill
                    sizes="90px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <strong>{highlight.name}</strong>
                  <span>{highlight.sub}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="panel promise-panel">
          <h2>Explore more of Kochi</h2>
          <p>
            City Main brings discovery and booking into one place. We&apos;re
            building the full product one working feature at a time.
          </p>
          <ul className="promise-tags">
            {PROMISE_TAGS.map((tag) => (
              <li key={tag}>
                <span aria-hidden="true">✓</span> {tag}
              </li>
            ))}
          </ul>
          <p className="small muted">
            All current reservations are demo-only and are not accepted by real
            businesses.
          </p>
        </div>
      </section>
    </div>
  );
}