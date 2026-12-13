"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBed, FaPhoneAlt, FaRegCalendarCheck, FaWhatsapp } from "react-icons/fa";
import { FiHome, FiPhone } from "react-icons/fi";
import { RESORT_INFO } from "@/data/resort";
import { trackResortEvent } from "@/lib/seo/analytics";
import { useBookingModal } from "@/components/common/BookingModalProvider";

export function FloatingWidgets() {
  const pathname = usePathname();
  const { openBookingModal } = useBookingModal();
  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;
  const isHomeActive = pathname === "/";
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

      {/* Mobile-Native 5-Tab Bottom Bar with Elevated Center Book Now FAB (< 768px only) */}
      <nav
        aria-label="Mobile quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--white)] border-t border-[var(--sand-border)] shadow-[0_-6px_24px_rgba(18,54,74,0.1)] pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-5 items-end max-w-lg mx-auto px-1 pt-2">
          <Link
            href="/"
            aria-current={isHomeActive ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-1 min-h-[46px] py-0.5 transition-colors active:scale-95 ${
              isHomeActive
                ? "text-[var(--teal)] font-semibold"
                : "text-[var(--slate)] hover:text-[var(--navy)] font-medium"
            }`}
          >
            <FiHome className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="text-[11px] leading-none">Home</span>
          </Link>

          <Link
            href="/room-prices"
            aria-current={isRoomsActive ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-1 min-h-[46px] py-0.5 transition-colors active:scale-95 ${
              isRoomsActive
                ? "text-[var(--teal)] font-semibold"
                : "text-[var(--slate)] hover:text-[var(--navy)] font-medium"
            }`}
          >
            <FaBed className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="text-[11px] leading-none">Rooms</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              trackResortEvent("booking_modal_open", { placement: "mobile_bottom_bar" });
              openBookingModal();
            }}
            aria-label="Book Now"
            className="flex flex-col items-center justify-end pb-0.5 cursor-pointer group active:scale-95 transition-transform"
          >
            <span className="w-13 h-13 -mt-6 rounded-full bg-gradient-to-br from-[var(--navy)] to-[var(--teal)] text-[var(--white)] ring-4 ring-[var(--white)] shadow-[0_6px_18px_rgba(18,54,74,0.28)] flex items-center justify-center group-hover:brightness-110 transition-all">
              <FaRegCalendarCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-semibold text-[var(--navy)] mt-1 leading-none whitespace-nowrap">
              Book Now
            </span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackResortEvent("whatsapp_click", { placement: "mobile_bottom_bar" })}
            aria-label="Chat on WhatsApp"
            className="flex flex-col items-center justify-center gap-1 min-h-[46px] py-0.5 text-[#1F9D55] hover:brightness-90 font-medium transition-all active:scale-95"
          >
            <FaWhatsapp className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
            <span className="text-[11px] leading-none">WhatsApp</span>
          </a>

          <a
            href={`tel:${RESORT_INFO.phone.primaryRaw}`}
            onClick={() => trackResortEvent("phone_click", { placement: "mobile_bottom_bar" })}
            aria-label={`Call ${RESORT_INFO.name}`}
            className="flex flex-col items-center justify-center gap-1 min-h-[46px] py-0.5 text-[var(--navy)] hover:text-[var(--teal)] font-medium transition-colors active:scale-95"
          >
            <FiPhone className="w-[18px] h-[18px] text-[var(--teal)] shrink-0" aria-hidden="true" />
            <span className="text-[11px] leading-none">Call</span>
          </a>
        </div>
      </nav>
    </>
  );
}
