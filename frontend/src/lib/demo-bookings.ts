import { isCategory, type Category } from "@/lib/content";

export type BookingStatus = "demo" | "cancelled";

export type DemoBooking = {
  id: string;
  itemId: string;
  itemTitle: string;
  category: Category;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** 24-hour "HH:mm". */
  time: string;
  quantity: number;
  service: string;
  status: BookingStatus;
  /** ISO timestamp. */
  createdAt: string;
};

export type NewDemoBooking = Omit<DemoBooking, "id" | "status" | "createdAt">;

const STORAGE_KEY = "city-main-demo-bookings-v1";

/* ------------------------------ Validation ------------------------------ */

function isDemoBooking(value: unknown): value is DemoBooking {
  if (typeof value !== "object" || value === null) return false;
  const b = value as Record<string, unknown>;

  return (
    typeof b.id === "string" &&
    typeof b.itemId === "string" &&
    typeof b.itemTitle === "string" &&
    typeof b.category === "string" &&
    isCategory(b.category) &&
    typeof b.date === "string" &&
    typeof b.time === "string" &&
    typeof b.quantity === "number" &&
    typeof b.service === "string" &&
    (b.status === "demo" || b.status === "cancelled") &&
    typeof b.createdAt === "string"
  );
}

/* ------------------------------- Storage -------------------------------- */

function writeBookings(bookings: readonly DemoBooking[]): void {
  if (typeof window === "undefined") {
    throw new Error("Demo bookings can only be saved in the browser.");
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Quota exceeded, storage disabled, private mode, etc.
    throw new Error("Could not save the demo booking in this browser.");
  }
}

function createBookingId(): string {
  const time = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DEMO-${time}-${random}`;
}

/* ------------------------------ Public API ------------------------------ */

export function getDemoBookings(): DemoBooking[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? data.filter(isDemoBooking) : [];
  } catch {
    return [];
  }
}

export function saveDemoBooking(booking: NewDemoBooking): DemoBooking {
  const result: DemoBooking = {
    ...booking,
    id: createBookingId(),
    status: "demo",
    createdAt: new Date().toISOString(),
  };

  writeBookings([result, ...getDemoBookings()]);
  return result;
}

export function cancelDemoBooking(id: string): void {
  const updated = getDemoBookings().map((booking) =>
    booking.id === id ? { ...booking, status: "cancelled" as const } : booking,
  );

  writeBookings(updated);
}