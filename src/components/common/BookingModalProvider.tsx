"use client";

import {
  createContext,
  FormEvent,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { HiOutlineX } from "react-icons/hi";
import { RESORT_INFO } from "@/data/resort";
import { trackResortEvent } from "@/lib/seo/analytics";

export interface BookingModalPreset {
  roomCategory?: string;
  enquiryType?: string;
}

interface BookingModalContextValue {
  openBookingModal: (preset?: BookingModalPreset) => void;
  closeBookingModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function useBookingModal(): BookingModalContextValue {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error("useBookingModal must be used inside BookingModalProvider");
  }
  return ctx;
}

interface QuickFormState {
  fullName: string;
  mobile: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  rooms: string;
  enquiryType: string;
  message: string;
  honeypot: string;
}

type ValidatedField = Exclude<keyof QuickFormState, "honeypot" | "message">;

const ROOM_OR_ENQUIRY_OPTIONS = [
  "Room Booking",
  "Standard Double Bed Room Non AC",
  "Deluxe Double Bed Room AC",
  "Deluxe Double Bed Room AC with Mattress",
  "Family Stay",
  "Group Booking",
] as const;

const GUEST_OPTIONS = Array.from({ length: 12 }, (_, i) => String(i + 1)).concat(["13+"]);
const ROOM_COUNT_OPTIONS = Array.from({ length: 8 }, (_, i) => String(i + 1));

const INITIAL_FORM_STATE: QuickFormState = {
  fullName: "",
  mobile: "",
  checkIn: "",
  checkOut: "",
  guests: "2",
  rooms: "1",
  enquiryType: "Room Booking",
  message: "",
  honeypot: "",
};

function isValidIndianMobile(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, "");
  const normalized = digits.startsWith("+91")
    ? digits.slice(3)
    : digits.startsWith("91") && digits.length === 12
    ? digits.slice(2)
    : digits.startsWith("0") && digits.length === 11
    ? digits.slice(1)
    : digits;

  return /^[6-9]\d{9}$/.test(normalized);
}

function validateField(field: ValidatedField, state: QuickFormState): string | undefined {
  switch (field) {
    case "fullName":
      if (!state.fullName.trim() || state.fullName.trim().length < 2) {
        return "Enter full name (min 2 chars).";
      }
      return undefined;
    case "mobile":
      if (!state.mobile.trim()) {
        return "Enter mobile number.";
      }
      if (!isValidIndianMobile(state.mobile)) {
        return "Enter a valid 10-digit Indian number.";
      }
      return undefined;
    case "checkIn":
      if (!state.checkIn) {
        return "Select check-in date.";
      }
      return undefined;
    case "checkOut":
      if (!state.checkOut) {
        return "Select check-out date.";
      }
      if (state.checkIn && state.checkOut <= state.checkIn) {
        return "Check-out must be after check-in.";
      }
      return undefined;
    case "guests":
      return !state.guests ? "Select guests." : undefined;
    case "rooms":
      return !state.rooms ? "Select rooms." : undefined;
    case "enquiryType":
      return !state.enquiryType ? "Select stay option." : undefined;
    default:
      return undefined;
  }
}

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState<QuickFormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<Partial<Record<ValidatedField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<ValidatedField, boolean>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const todayIso = useMemo(() => new Date().toISOString().split("T")[0], []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.body.style.overflow = "";
    };
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("close", onClose);
      document.body.style.overflow = "";
    };
  }, []);

  const openBookingModal = useCallback((preset?: BookingModalPreset) => {
    setForm((prev) => ({
      ...prev,
      enquiryType: preset?.roomCategory || preset?.enquiryType || prev.enquiryType || "Room Booking",
    }));
    setFormError(null);
    setSubmittedUrl(null);
    const dialog = dialogRef.current;
    if (!dialog) return;
    document.body.style.overflow = "hidden";
    if (!dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeBookingModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    document.body.style.overflow = "";
  }, []);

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
      closeBookingModal();
    }
  };

  const updateField = (field: ValidatedField | "message", value: string) => {
    const nextState: QuickFormState = { ...form, [field]: value };
    setForm(nextState);

    if (field !== "message" && (touched[field] || errors[field])) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, nextState) }));
    }

    if (field === "checkIn" && (touched.checkOut || errors.checkOut)) {
      setErrors((prev) => ({ ...prev, checkOut: validateField("checkOut", nextState) }));
    }
  };

  const handleBlur = (field: ValidatedField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form) }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedUrl(null);

    if (form.honeypot.trim() !== "") {
      setFormError("Unable to process submission.");
      return;
    }

    const fieldsToCheck: ValidatedField[] = [
      "fullName",
      "mobile",
      "checkIn",
      "checkOut",
      "guests",
      "rooms",
      "enquiryType",
    ];

    const nextErrors: Partial<Record<ValidatedField, string>> = {};
    const nextTouched: Partial<Record<ValidatedField, boolean>> = {};
    let firstInvalid: ValidatedField | undefined;

    for (const f of fieldsToCheck) {
      nextTouched[f] = true;
      const err = validateField(f, form);
      if (err) {
        nextErrors[f] = err;
        if (!firstInvalid) firstInvalid = f;
      }
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (firstInvalid) {
      setFormError("Please complete the highlighted required fields.");
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }

    const noteText = form.message.trim() || "Not provided";
    const whatsappMessage = [
      "NEW BOOKING ENQUIRY — ANNAPURNA RESORT BY PML",
      "",
      "Hello Annapurna Resort Team,",
      "",
      "I would like to book / enquire about a stay.",
      "",
      "Guest Details:",
      `Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      "",
      "Stay Details:",
      `Room / Enquiry: ${form.enquiryType}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      `Rooms: ${form.rooms}`,
      "",
      "Special Request:",
      noteText,
      "",
      "Source: Annapurna Resort Website (Quick Booking Popup)",
      "",
      "Please share current availability and tariff.",
      "Thank you.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setSubmittedUrl(whatsappUrl);
    trackResortEvent("enquiry_submit", {
      channel: "whatsapp_modal",
      enquiry_type: form.enquiryType,
      guests: form.guests,
      rooms: form.rooms,
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputClass = (field?: ValidatedField) =>
    `w-full min-h-[42px] px-3 py-2 rounded-[9px] bg-[var(--white)] border text-sm text-[var(--navy)] placeholder:text-[var(--slate)]/70 transition-colors focus:outline-2 focus:outline-[var(--teal)] focus:border-[var(--teal)] ${
      field && errors[field]
        ? "border-[var(--jagannath-red)] bg-[rgba(158,43,37,0.03)]"
        : "border-[var(--sand-border)] hover:border-[var(--teal)]/60"
    }`;

  return (
    <BookingModalContext.Provider value={{ openBookingModal, closeBookingModal }}>
      {children}

      <dialog
        ref={dialogRef}
        id="quick-booking-modal"
        aria-labelledby="quick-booking-title"
        onClick={handleBackdropClick}
        className="m-auto w-[calc(100%-1.5rem)] max-w-lg max-h-[92dvh] rounded-2xl bg-[var(--white)] text-[var(--navy)] p-0 border border-[var(--sand-border)] shadow-2xl overflow-hidden"
      >
        {/* Compact Modal Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-[var(--sand)] border-b border-[var(--sand-border)]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
              Quick Reservation Enquiry
            </p>
            <h2
              id="quick-booking-title"
              className="font-serif text-xl sm:text-2xl font-semibold text-[var(--navy)] leading-tight"
            >
              Book Your Stay
            </h2>
          </div>

          <button
            type="button"
            onClick={closeBookingModal}
            aria-label="Close booking form"
            className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] text-[var(--navy)] hover:bg-[var(--white)] active:scale-95 transition-all cursor-pointer shrink-0"
          >
            <HiOutlineX className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Compact Form Body */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[calc(92dvh-70px)]"
        >
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="modal-hp">Website</label>
            <input
              id="modal-hp"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.honeypot}
              onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
            />
          </div>

          {formError && (
            <div
              role="alert"
              className="px-3 py-2.5 rounded-[9px] bg-[rgba(158,43,37,0.08)] border border-[var(--jagannath-red)] text-xs text-[var(--jagannath-red)] font-medium flex items-center gap-2"
            >
              <FaExclamationCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {submittedUrl && (
            <div
              role="status"
              className="p-3 rounded-[9px] bg-[rgba(52,127,122,0.1)] border border-[var(--teal)] text-xs text-[var(--navy)] space-y-2"
            >
              <div className="flex items-start gap-2">
                <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Enquiry ready in WhatsApp.</strong> Review and send the message in WhatsApp to complete your booking request.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] text-white font-semibold px-3.5 py-1.5 text-xs"
                >
                  <FaWhatsapp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="inline-flex items-center rounded-full border border-[var(--sand-border)] bg-[var(--white)] px-3.5 py-1.5 text-xs font-medium text-[var(--navy)] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {/* Row 1: Full Name + Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="modal-fullName" className="block text-xs font-semibold text-[var(--navy)] mb-1">
                Full Name <span className="text-[var(--jagannath-red)]">*</span>
              </label>
              <input
                id="modal-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                onBlur={() => handleBlur("fullName")}
                className={inputClass("fullName")}
              />
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-[var(--jagannath-red)]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="modal-mobile" className="block text-xs font-semibold text-[var(--navy)] mb-1">
                Mobile Number <span className="text-[var(--jagannath-red)]">*</span>
              </label>
              <input
                id="modal-mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit mobile"
                value={form.mobile}
                onChange={(e) => updateField("mobile", e.target.value)}
                onBlur={() => handleBlur("mobile")}
                className={inputClass("mobile")}
              />
              {errors.mobile && (
                <p className="mt-1 text-[11px] text-[var(--jagannath-red)]">{errors.mobile}</p>
              )}
            </div>
          </div>

          {/* Row 2: Check-in + Check-out (Side-by-side even on mobile) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="modal-checkIn" className="block text-xs font-semibold text-[var(--navy)] mb-1">
                Check-in <span className="text-[var(--jagannath-red)]">*</span>
              </label>
              <input
                id="modal-checkIn"
                name="checkIn"
                type="date"
                min={todayIso}
                value={form.checkIn}
                onChange={(e) => updateField("checkIn", e.target.value)}
                onBlur={() => handleBlur("checkIn")}
                className={inputClass("checkIn")}
              />
              {errors.checkIn && (
                <p className="mt-1 text-[11px] text-[var(--jagannath-red)]">{errors.checkIn}</p>
              )}
            </div>

            <div>
              <label htmlFor="modal-checkOut" className="block text-xs font-semibold text-[var(--navy)] mb-1">
                Check-out <span className="text-[var(--jagannath-red)]">*</span>
              </label>
              <input
                id="modal-checkOut"
                name="checkOut"
                type="date"
                min={form.checkIn || todayIso}
                value={form.checkOut}
                onChange={(e) => updateField("checkOut", e.target.value)}
                onBlur={() => handleBlur("checkOut")}
                className={inputClass("checkOut")}
              />
              {errors.checkOut && (
                <p className="mt-1 text-[11px] text-[var(--jagannath-red)]">{errors.checkOut}</p>
              )}
            </div>
          </div>

          {/* Row 3: Guests + Rooms + Room Category */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label htmlFor="modal-guests" className="block text-xs font-semibold text-[var(--navy)] mb-1">
                Guests <span className="text-[var(--jagannath-red)]">*</span>
              </label>
              <select
                id="modal-guests"
                name="guests"
                value={form.guests}
                onChange={(e) => updateField("guests", e.target.value)}
                className={inputClass("guests")}
              >
                {GUEST_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="modal-rooms" className="block text-xs font-semibold text-[var(--navy)] mb-1">
                Rooms <span className="text-[var(--jagannath-red)]">*</span>
              </label>
              <select
                id="modal-rooms"
                name="rooms"
                value={form.rooms}
                onChange={(e) => updateField("rooms", e.target.value)}
                className={inputClass("rooms")}
              >
                {ROOM_COUNT_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label htmlFor="modal-enquiryType" className="block text-xs font-semibold text-[var(--navy)] mb-1">
                Room / Stay Type <span className="text-[var(--jagannath-red)]">*</span>
              </label>
              <select
                id="modal-enquiryType"
                name="enquiryType"
                value={form.enquiryType}
                onChange={(e) => updateField("enquiryType", e.target.value)}
                className={inputClass("enquiryType")}
              >
                {ROOM_OR_ENQUIRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 4: Compact Optional Request */}
          <div>
            <label htmlFor="modal-message" className="block text-xs font-semibold text-[var(--navy)] mb-1">
              Special Request <span className="text-[var(--slate)] font-normal">(Optional)</span>
            </label>
            <textarea
              id="modal-message"
              name="message"
              rows={2}
              placeholder="E.g. Extra mattress, arrival time, or family preference"
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              className={`${inputClass()} resize-none min-h-[60px]`}
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full justify-center min-h-[46px] text-sm group"
          >
            <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Send Booking Enquiry</span>
            <FaArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <p className="text-center text-xs text-[var(--slate)] pt-0.5">
            Prefer calling?{" "}
            <a
              href={`tel:${RESORT_INFO.phone.primaryRaw}`}
              onClick={() => trackResortEvent("phone_click", { placement: "booking_modal" })}
              className="inline-flex items-center gap-1 font-semibold text-[var(--navy)] hover:text-[var(--teal)]"
            >
              <FaPhoneAlt className="w-3 h-3 text-[var(--teal)]" aria-hidden="true" />
              <span>{RESORT_INFO.phone.primary}</span>
            </a>
          </p>
        </form>
      </dialog>
    </BookingModalContext.Provider>
  );
}
