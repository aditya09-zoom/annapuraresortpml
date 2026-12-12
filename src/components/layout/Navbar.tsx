"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBars,
  FaBed,
  FaBookOpen,
  FaChevronRight,
  FaCompass,
  FaHome,
  FaImages,
  FaInfoCircle,
  FaPhoneAlt,
  FaRegCalendarAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { HiOutlineX } from "react-icons/hi";
import { RESORT_INFO } from "@/data/resort";
import { trackResortEvent } from "@/lib/seo/analytics";
import { useBookingModal } from "@/components/common/BookingModalProvider";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: FaHome },
  { href: "/about", label: "About", icon: FaInfoCircle },
  { href: "/gallery", label: "Gallery", icon: FaImages },
  { href: "/blog", label: "Blog", icon: FaBookOpen },
  { href: "/contact", label: "Contact", icon: FaPhoneAlt },
] as const;

const MOBILE_DRAWER_LINKS = [
  { href: "/", label: "Home", icon: FaHome },
  { href: "/about", label: "About", icon: FaInfoCircle },
  { href: "/room-prices", label: "Room Prices", icon: FaBed },
  { href: "/gallery", label: "Gallery", icon: FaImages },
  { href: "/things-to-do-in-puri", label: "Things to Do in Puri", icon: FaCompass },
  { href: "/blog", label: "Blog", icon: FaBookOpen },
  { href: "/contact", label: "Contact", icon: FaPhoneAlt },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { openBookingModal } = useBookingModal();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      setDrawerOpen(false);
      document.body.style.overflow = "";
    };
    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
      setDrawerOpen(false);
      document.body.style.overflow = "";
    }
  }, [pathname]);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.close();
    setDrawerOpen(false);
    document.body.style.overflow = "";
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) {
      closeDrawer();
    }
  };

  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;

  const hasDarkHero = !pathname.startsWith("/blog/");
  const useSolidLightNav = scrolled || !hasDarkHero;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          useSolidLightNav
            ? "bg-[rgba(255,253,249,0.96)] backdrop-blur-md shadow-sm border-b border-[var(--sand-border)]"
            : "bg-[rgba(18,54,74,0.28)] backdrop-blur-[2px] border-b border-[rgba(229,214,192,0.24)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sm:gap-6">
          {/* Left: Resort Logo & Wordmark */}
          <Link
            href="/"
            className={`flex items-center gap-2.5 sm:gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--coral)] ${
              useSolidLightNav ? "text-[var(--navy)]" : "text-[var(--white)]"
            }`}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className={`shrink-0 ${useSolidLightNav ? "text-[var(--teal)]" : "text-[var(--sand)]"}`}
            >
              <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.6" />
              <path
                d="M11 23L18 10L25 23M13.8 18.5H22.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 26.5C12 24.8 15 24.8 18 26.5C21 28.2 24 28.2 27 26.5"
                stroke="var(--coral)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span className="flex flex-col">
              <span
                className={`font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-semibold tracking-[0.06em] leading-none whitespace-nowrap ${
                  useSolidLightNav ? "text-[var(--navy)]" : "text-[var(--white)]"
                }`}
              >
                Annapurna Resort
              </span>
              <span
                className={`text-[9px] sm:text-[10px] uppercase tracking-[0.24em] mt-1 whitespace-nowrap ${
                  useSolidLightNav ? "text-[var(--teal)]" : "text-[var(--sand)]"
                }`}
              >
                by PML &bull; Puri
              </span>
            </span>
          </Link>

          {/* Center: Uppercase Desktop Navigation Links (Unchanged on Desktop) */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center justify-center gap-7 xl:gap-9">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-200 whitespace-nowrap ${
                    useSolidLightNav
                      ? isActive
                        ? "text-[var(--teal)] underline underline-offset-8 decoration-[var(--coral)] decoration-2"
                        : "text-[var(--navy)] hover:text-[var(--teal)]"
                      : isActive
                      ? "text-[var(--sand)] underline underline-offset-8 decoration-[var(--coral)] decoration-2"
                      : "text-[var(--white)] hover:text-[var(--sand)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop Book Your Stay CTA + Mobile-Only Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <button
                type="button"
                onClick={() => {
                  trackResortEvent("booking_modal_open", { placement: "navbar" });
                  openBookingModal();
                }}
                className="btn-primary !rounded-[6px] !py-3 !px-5 text-xs uppercase tracking-[0.14em] whitespace-nowrap"
              >
                <FaRegCalendarAlt className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book Your Stay</span>
              </button>
            </div>

            <button
              type="button"
              onClick={drawerOpen ? closeDrawer : openDrawer}
              aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] transition-colors duration-200 cursor-pointer active:scale-95 ${
                useSolidLightNav
                  ? "text-[var(--navy)] bg-[var(--sand)]/55 border border-[var(--sand-border)] hover:bg-[var(--sand)]"
                  : "text-[var(--white)] bg-[rgba(18,54,74,0.42)] border border-[rgba(245,235,221,0.3)] hover:bg-[rgba(18,54,74,0.65)]"
              }`}
            >
              {drawerOpen ? (
                <HiOutlineX className="w-6 h-6 transition-transform duration-200" aria-hidden="true" />
              ) : (
                <FaBars className="w-5 h-5 transition-transform duration-200" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (Ivory White, React Icons, WhatsApp & Call CTAs) */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClick={handleBackdropClick}
        className="mobile-drawer m-0 ml-auto h-dvh max-h-dvh w-[86vw] max-w-sm bg-[var(--white)] text-[var(--navy)] p-0 border-l border-[var(--sand-border)] shadow-2xl"
      >
        <div className="flex flex-col h-full justify-between overflow-hidden">
          {/* Drawer Header with Logo & Close Button */}
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--sand-border)] bg-[var(--sand)]">
              <Link
                href="/"
                onClick={closeDrawer}
                className="flex items-center gap-2.5 text-[var(--navy)]"
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="text-[var(--teal)] shrink-0"
                >
                  <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.65" />
                  <path
                    d="M11 23L18 10L25 23M13.8 18.5H22.2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 26.5C12 24.8 15 24.8 18 26.5C21 28.2 24 28.2 27 26.5"
                    stroke="var(--coral)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="flex flex-col">
                  <span className="font-[family-name:var(--font-cormorant)] text-lg font-semibold tracking-[0.06em] leading-none text-[var(--navy)]">
                    Annapurna Resort
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[var(--teal)] mt-1">
                    by PML &bull; Puri
                  </span>
                </span>
              </Link>

              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[8px] text-[var(--navy)] hover:bg-[var(--white)] active:scale-95 transition-all cursor-pointer"
              >
                <HiOutlineX className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            {/* Vertical Navigation Links with React Icons & Separators */}
            <nav aria-label="Drawer navigation links" className="px-4 py-3 divide-y divide-[var(--sand-border)] overflow-y-auto">
              {MOBILE_DRAWER_LINKS.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeDrawer}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between gap-3 px-3 py-3.5 min-h-[48px] text-base font-medium transition-colors rounded-[8px] my-0.5 ${
                      isActive
                        ? "bg-[var(--sand)] text-[var(--teal)] font-semibold border-l-4 border-[var(--coral)]"
                        : "text-[var(--navy)] hover:bg-[var(--sand)]/60"
                    }`}
                  >
                    <span className="flex items-center gap-3.5">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-[var(--teal)]" : "text-[var(--slate)]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                    <FaChevronRight
                      className={`w-3 h-3 shrink-0 ${
                        isActive ? "text-[var(--coral)]" : "text-[var(--slate)]/50"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Drawer Quick Contact CTAs: WhatsApp Us + Call Now */}
          <div className="p-5 border-t border-[var(--sand-border)] bg-[var(--sand)] space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--teal)] text-center">
              24-Hour Front Desk Assistance
            </p>
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackResortEvent("whatsapp_click", { placement: "mobile_drawer" });
                  closeDrawer();
                }}
                className="inline-flex items-center justify-center gap-1.5 w-full min-h-[48px] px-3 py-3 rounded-[8px] bg-[#25D366] text-[var(--white)] font-semibold text-[13px] sm:text-sm whitespace-nowrap shadow-xs hover:brightness-95 active:scale-[0.98] transition-all"
              >
                <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                onClick={() => {
                  trackResortEvent("phone_click", { placement: "mobile_drawer" });
                  closeDrawer();
                }}
                className="inline-flex items-center justify-center gap-1.5 w-full min-h-[48px] px-3 py-3 rounded-[8px] bg-[var(--navy)] text-[var(--white)] font-semibold text-[13px] sm:text-sm whitespace-nowrap shadow-xs hover:bg-[var(--teal)] active:scale-[0.98] transition-all"
              >
                <FaPhoneAlt className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
