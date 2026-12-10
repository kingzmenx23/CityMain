import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Weather & City Notices | Kochi",
  description: "Check useful updates before going out in Kochi.",
};

type InfoCard = {
  id: string;
  emoji: string;
  title: string;
  description: string;
  tag: string;
};

const INFO_CARDS: InfoCard[] = [
  {
    id: "weather",
    emoji: "🌤️",
    title: "Weather for Kochi",
    description:
      "Weather integration is not connected yet. We will show a source, timestamp and forecast when verified data is available.",
    tag: "Data pending",
  },
  {
    id: "notices",
    emoji: "📢",
    title: "Closures & Restrictions",
    description:
      "No verified advisory feed is connected. A future notice will identify the affected place, source, posted date and validity.",
    tag: "Source verification required",
  },
];

export default function WeatherPage() {
  return (
    <main>
      <header className="inner-header">
        <Link className="back-link" href="/">
          ← Dashboard
        </Link>
        <div className="eyebrow">CITY INFORMATION</div>
        <h1>🌤️ Weather &amp; City Notices</h1>
        <p>Check useful updates before going out in Kochi.</p>
      </header>

      <section className="info-grid" aria-label="City information">
        {INFO_CARDS.map(({ id, emoji, title, description, tag }) => (
          <article key={id} className="panel info-card">
            <div className="large-emoji" aria-hidden="true">
              {emoji}
            </div>
            <h2>{title}</h2>
            <p>{description}</p>
            <span className="content-tag">{tag}</span>
          </article>
        ))}
      </section>

      <aside className="notice-note" role="note">
        For time-sensitive safety or travel information, check official
        authorities directly. Do not treat absence of notices here as
        confirmation that there are no restrictions.
      </aside>
    </main>
  );
}