"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";

import BookingDialog from "@/components/BookingDialog";
import {
  directoryMeta,
  items,
  type Category,
  type DirectoryItem,
} from "@/lib/content";

/* ------------------------------ Info dialog ----------------------------- */

type InfoDialogProps = {
  item: DirectoryItem;
  onClose: () => void;
};

function InfoDialog({ item, onClose }: InfoDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Escape to close, lock background scroll, manage focus.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  function handleBackdropMouseDown(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <div className="modal-backdrop" onMouseDown={handleBackdropMouseDown}>
      <div
        ref={panelRef}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-title"
        tabIndex={-1}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>
        <span className="eyebrow">INFORMATIONAL LISTING</span>
        <h2 id="info-title">{item.title}</h2>
        <p>{item.description}</p>
        <p className="muted">{item.detail}</p>
        <button type="button" className="secondary-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- Page --------------------------------- */

type DirectoryPageProps = {
  category: Category;
};

export default function DirectoryPage({ category }: DirectoryPageProps) {
  const meta = directoryMeta[category];
  const [selected, setSelected] = useState<DirectoryItem | null>(null);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return items.filter(
      (item) =>
        item.category === category &&
        `${item.title} ${item.subtitle} ${item.area}`
          .toLowerCase()
          .includes(needle),
    );
  }, [category, query]);

  const closeDialog = () => setSelected(null);

  return (
    <>
      <header className="inner-header">
        <Link href="/" className="back-link">
          ← Dashboard
        </Link>
        <div className="eyebrow">DISCOVER KOCHI</div>
        <h1>
          <span className="heading-emoji" aria-hidden="true">
            {meta.emoji}
          </span>{" "}
          {meta.title}
        </h1>
        <p>{meta.intro}</p>
      </header>

      <div className="directory-toolbar">
        <label className="directory-search">
          <span aria-hidden="true">⌕</span>{" "}
          <input
            type="search"
            aria-label={`Filter ${meta.title}`}
            placeholder="Filter by name or area..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <span className="muted small" role="status" aria-live="polite">
          {filtered.length} sample {filtered.length === 1 ? "result" : "results"}
        </span>
      </div>

      <section className="directory-grid" aria-label={meta.title}>
        {filtered.map((item) => (
          <article key={item.id} className="listing-card">
            <div className="listing-image">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 700px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className="listing-content">
              <span className="content-tag">{item.tag}</span>
              <h2>{item.title}</h2>
              <p className="small muted">
                <span aria-hidden="true">📍</span> {item.area} ·{" "}
                {item.subtitle}
              </p>
              <p>{item.description}</p>

              <div className="listing-actions">
                <button
                  type="button"
                  className={item.bookable ? "primary-btn" : "secondary-btn"}
                  onClick={() => setSelected(item)}
                >
                  {item.bookable ? meta.action : "View details"} →
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {filtered.length === 0 && (
        <div className="empty-state" role="status">
          No sample listings match your search. Try another keyword.
        </div>
      )}

      {selected &&
        (selected.bookable ? (
          <BookingDialog
            key={selected.id}
            item={selected}
            onClose={closeDialog}
          />
        ) : (
          <InfoDialog key={selected.id} item={selected} onClose={closeDialog} />
        ))}
    </>
  );
}