import Link from "next/link";
import { RESORT_INFO } from "@/data/resort";

const QUICK_FACTS = [
  {
    label: "Official Property Name",
    value: RESORT_INFO.name,
  },
  {
    label: "Location & Address",
    value: RESORT_INFO.address.full,
  },
  {
    label: "Distance to Puri Sea Beach (Golden Beach)",
    value: (
      <>
        Approximately 100–200 m (2–3 minute walk) &mdash;{" "}
        <Link
          href="/things-to-do-in-puri#places-near-resort"
          className="text-[var(--teal)] font-medium hover:underline"
        >
          Explore nearby attractions
        </Link>
      </>
    ),
  },
  {
    label: "Distance to Sri Jagannath Temple",
    value: "Approximately 2 km (short auto-rickshaw or cab ride)",
  },
  {
    label: "Verified Rooms & Amenities",
    value: (
      <>
        <Link
          href="/room-prices"
          className="text-[var(--teal)] font-medium hover:underline"
        >
          AC &amp; Non-AC rooms
        </Link>{" "}
        with Wi-Fi, TV, electric kettle, geyser, 24-hour front desk, power backup, CCTV security, and in-room dining
      </>
    ),
  },
  {
    label: "Direct Reservations & Front Desk",
    value: (
      <Link
        href="/contact"
        className="text-[var(--teal)] font-medium hover:underline"
      >
        {RESORT_INFO.phone.primary} ({RESORT_INFO.hours})
      </Link>
    ),
  },
] as const;

export function QuickFactsTable({ bgWhite = false }: { bgWhite?: boolean }) {
  return (
    <div
      className={`resort-panel p-6 sm:p-8 ${
        bgWhite ? "!bg-[var(--white)]" : "!bg-[var(--sand)]"
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)] mb-2">
        Quick Resort Summary
      </p>
      <h3 className="text-2xl font-semibold text-[var(--navy)] mb-5">
        Key Facts at a Glance
      </h3>
      <dl className="divide-y divide-[var(--sand-border)]">
        {QUICK_FACTS.map((fact) => (
          <div
            key={fact.label}
            className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
          >
            <dt className="sm:col-span-4 text-xs sm:text-sm font-semibold uppercase tracking-wide text-[var(--navy)]">
              {fact.label}
            </dt>
            <dd className="sm:col-span-8 text-sm sm:text-base text-[var(--slate)]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
