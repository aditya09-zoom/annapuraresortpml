"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBed, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { RESORT_INFO } from "@/data/resort";
import { trackResortEvent } from "@/lib/seo/analytics";

export function FloatingWidgets() {
  const pathname = usePathname();
  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;
  const isRoomsActive = pathname === "/room-prices";

  return (
    <>
      {/* Desktop / Tablet Floating Quick-Contact Icons (Unchanged) */}
      <div
        className="hidden md:flex fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex-col items-end gap-2.5"
        aria-label="Quick contact floating actions"
      >
        <a
          href={`tel:${RESORT_INFO.phone.primaryRaw}`}
          onClick={() => trackResortEvent("phone_click", { placement: "floating_widget" })}
          aria-label={`Call ${RESORT_INFO.name} at ${RESORT_INFO.phone.primary}`}
          className="group inline-flex items-center justify-center h-12 w-12 rounded-full bg-[var(--navy)] text-[var(--white)] border border-[var(--sand-border)] shadow-lg hover:bg-[var(--teal)] hover:border-[var(--teal)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--coral)]"
        >
          <FaPhoneAlt
            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackResortEvent("whatsapp_click", { placement: "floating_widget" })}
          aria-label="Chat on WhatsApp for booking enquiry"
          className="group inline-flex items-center justify-center h-12 w-12 rounded-full bg-[#25D366] text-[var(--white)] border border-[rgba(255,255,255,0.4)] shadow-lg hover:brightness-95 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)]"
        >
          <FaWhatsapp
            className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Mobile-Native Sticky 3-Button Bottom Bar (< 768px only) */}
      <nav
        aria-label="Mobile quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[rgba(255,253,249,0.96)] backdrop-blur-md border-t border-[var(--sand-border)] shadow-[0_-6px_22px_rgba(18,54,74,0.12)] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={`tel:${RESORT_INFO.phone.primaryRaw}`}
            onClick={() => trackResortEvent("phone_click", { placement: "mobile_bottom_bar" })}
            aria-label={`Call ${RESORT_INFO.name}`}
            className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-2.5 rounded-full bg-[var(--white)] text-[var(--navy)] border border-[var(--sand-border)] text-xs font-semibold whitespace-nowrap shadow-[0_2px_8px_rgba(18,54,74,0.08)] active:scale-[0.97] transition-all"
          >
            <FaPhoneAlt className="w-3.5 h-3.5 text-[var(--teal)] shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>

          <Link
            href="/room-prices"
            aria-label="View room prices"
            className={`inline-flex items-center justify-center gap-1.5 min-h-[46px] px-2.5 rounded-full text-xs font-semibold whitespace-nowrap active:scale-[0.97] transition-all ${
              isRoomsActive
                ? "bg-[var(--teal)] text-[var(--white)] shadow-[0_4px_12px_rgba(52,127,122,0.28)]"
                : "bg-[var(--navy)] text-[var(--white)] shadow-[0_4px_12px_rgba(18,54,74,0.2)] hover:bg-[var(--teal)]"
            }`}
          >
            <FaBed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Room Prices</span>
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackResortEvent("whatsapp_click", { placement: "mobile_bottom_bar" })}
            aria-label="Book or enquire on WhatsApp"
            className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-2.5 rounded-full bg-[#25D366] text-[var(--white)] text-xs font-semibold whitespace-nowrap shadow-[0_4px_12px_rgba(37,211,102,0.28)] hover:brightness-95 active:scale-[0.97] transition-all"
          >
            <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </nav>
    </>
  );
}
