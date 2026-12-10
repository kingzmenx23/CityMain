
import Link from "next/link";

export default function TransportPage() {
  const transportOptions = [
    {
      icon: "🚌",
      title: "Bus",
      detail:
        "Local and regional bus services. Verified schedules and routes will be added through approved sources.",
    },
    {
      icon: "🚇",
      title: "Metro",
      detail:
        "Kochi Metro services. Refer to official operator channels for current routes and times.",
    },
    {
      icon: "⛴️",
      title: "Ferry & Water Metro",
      detail:
        "Explore water transport connections. Live timings are not available in this demo.",
    },
    {
      icon: "🚕",
      title: "Taxi",
      detail:
        "Local taxis and rides. Live availability and booking are not supported yet.",
    },
  ];

  return (
    <>
      <div className="inner-header">
        <Link className="back-link" href="/">
          ← Dashboard
        </Link>

        <div className="eyebrow">GETTING AROUND</div>

        <h1>🚌 Transport in Kochi</h1>

        <p>Explore options for getting around the city.</p>
      </div>

      <div className="info-grid">
        {transportOptions.map((option) => (
          <article
            className="panel info-card"
            key={option.title}
          >
            <div className="large-emoji">{option.icon}</div>

            <h2>{option.title}</h2>

            <p>{option.detail}</p>
          </article>
        ))}
      </div>

      <div className="notice-note">
        City Main does not currently track transport schedules,
        vehicles, or fares in real time.
      </div>
    </>
  );
}

