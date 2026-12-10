"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";

import type { DirectoryItem } from "@/lib/content";
import { saveDemoBooking } from "@/lib/demo-bookings";

type BookingDialogProps = {
  item: DirectoryItem;
  onClose: () => void;
};

type Category = DirectoryItem["category"];

const SERVICE_OPTIONS: Partial<Record<Category, readonly string[]>> = {
  salons: [
    "Haircut / service consultation",
    "Styling consultation",
    "Beauty service consultation",
  ],
  stores: ["Store visit / consultation", "Pickup appointment", "Personal shopping"],
  "restaurants-hotels": ["Table request", "Dining inquiry"],
};

const DEFAULT_SERVICE = "Free event seat";
const QUANTITY_OPTIONS = [1, 2, 3, 4] as const;

const QUANTITY_LABEL: Partial<Record<Category, string>> = {
  events: "Demo seats",
  "restaurants-hotels": "Guests",
};

/** Today's date as YYYY-MM-DD in the user's local timezone. */
function getLocalToday(): string {
  const offsetMs = new Date().getTimezoneOffset() * 60_000;
  return new Date(Date.now() - offsetMs).toISOString().slice(0, 10);
}

export default function BookingDialog({ item, onClose }: BookingDialogProps) {
  const serviceOptions = SERVICE_OPTIONS[item.category];
  const showServiceField = item.category !== "events" && !!serviceOptions;
  const timeOptions = item.times?.length ? item.times : ["10:00"];

  const [date, setDate] = useState(item.demoDate ?? "");
  const [time, setTime] = useState(timeOptions[0]);
  const [quantity, setQuantity] = useState(1);
  const [service, setService] = useState(
    serviceOptions?.[0] ?? DEFAULT_SERVICE,
  );
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  const panelRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);

  // Keep the latest onClose without re-attaching listeners on every render.
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Escape to close, lock background scroll, move focus into the dialog,
  // and restore focus to the trigger on unmount.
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!date || !time) {
      setError("Choose a date and time to continue.");
      return;
    }
    if (item.demoDate && date !== item.demoDate) {
      setError("Use the sample event date shown for this demo.");
      return;
    }

    const booking = saveDemoBooking({
      itemId: item.id,
      itemTitle: item.title,
      category: item.category,
      date,
      time,
      quantity,
      service,
    });
    setReference(booking.id);
  }

  return (
    <div className="modal-backdrop" onMouseDown={handleBackdropMouseDown}>
      <section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        tabIndex={-1}
        className="modal-panel"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        {reference ? (
          <div className="confirmation">
            <div className="confirm-icon" aria-hidden="true">
              ✓
            </div>
            <h2 id="booking-title">Demo booking saved</h2>
            <p>Your sample booking appears in My Bookings on this browser.</p>
            <div className="reference">{reference}</div>
            <p className="muted small">
              No real ticket, appointment, table or availability was reserved.
            </p>
            <Link href="/bookings" className="primary-btn" onClick={onClose}>
              View My Bookings →
            </Link>
          </div>
        ) : (
          <>
            <span className="eyebrow">BROWSER-ONLY BOOKING DEMO</span>
            <h2 id="booking-title">{item.title}</h2>
            <p className="muted">{item.detail}</p>

            <form onSubmit={handleSubmit} className="booking-fields">
              {showServiceField && (
                <label>
                  Service or request
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <div className="form-grid">
                <label>
                  Date
                  <input
                    required
                    type="date"
                    min={item.demoDate ?? getLocalToday()}
                    max={item.demoDate ?? undefined}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </label>

                <label>
                  Time
                  <select value={time} onChange={(e) => setTime(e.target.value)}>
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                {QUANTITY_LABEL[item.category] ?? "People"}
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                >
                  {QUANTITY_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>

              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}

              <div className="privacy-note">
                This prototype does not verify availability, collect payments or
                contact a provider. Demo reservations are stored locally in your
                browser.
              </div>

              <button className="primary-btn full-width" type="submit">
                Save demo booking →
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}