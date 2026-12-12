"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { FaArrowRight, FaCheckCircle, FaExclamationCircle, FaWhatsapp } from "react-icons/fa";
import { RESORT_INFO } from "@/data/resort";
import { trackResortEvent } from "@/lib/seo/analytics";

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  rooms: string;
  enquiryType: string;
  message: string;
  honeypot: string;
}

type ValidatedField = Exclude<keyof FormState, "honeypot">;

const ENQUIRY_TYPES = [
  "Room Booking",
  "Group Booking",
  "Family Stay",
  "General Enquiry",
  "Other",
] as const;

const GUEST_OPTIONS = Array.from({ length: 15 }, (_, i) => String(i + 1)).concat(["16+"]);
const ROOM_OPTIONS = Array.from({ length: 10 }, (_, i) => String(i + 1));

const INITIAL_STATE: FormState = {
  fullName: "",
  mobile: "",
  email: "",
  checkIn: "",
  checkOut: "",
  guests: "2",
  rooms: "1",
  enquiryType: "",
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

function validateField(field: ValidatedField, state: FormState): string | undefined {
  switch (field) {
    case "fullName":
      if (!state.fullName.trim() || state.fullName.trim().length < 2) {
        return "Please enter your full name (at least 2 characters).";
      }
      return undefined;
    case "mobile":
      if (!state.mobile.trim()) {
        return "Please enter your 10-digit Indian mobile number.";
      }
      if (!isValidIndianMobile(state.mobile)) {
        return "Enter a valid 10-digit Indian mobile number (starting with 6–9, optional +91).";
      }
      return undefined;
    case "email":
      if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
        return "Enter an email address in the format you@example.com.";
      }
      return undefined;
    case "checkIn":
      if (!state.checkIn) {
        return "Please choose your check-in date.";
      }
      return undefined;
    case "checkOut":
      if (!state.checkOut) {
        return "Please choose your check-out date.";
      }
      if (state.checkIn && state.checkOut <= state.checkIn) {
        return "Check-out date must be after your check-in date.";
      }
      return undefined;
    case "guests":
      if (!state.guests) {
        return "Please select the number of guests.";
      }
      return undefined;
    case "rooms":
      if (!state.rooms) {
        return "Please select the number of rooms.";
      }
      return undefined;
    case "enquiryType":
      if (!state.enquiryType) {
        return "Please select an enquiry type.";
      }
      return undefined;
    default:
      return undefined;
  }
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<ValidatedField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<ValidatedField, boolean>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const todayIso = useMemo(() => new Date().toISOString().split("T")[0], []);

  const updateField = (field: ValidatedField, value: string) => {
    const nextState: FormState = { ...form, [field]: value };
    setForm(nextState);

    if (touched[field] || errors[field]) {
      const nextErr = validateField(field, nextState);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }

    // Re-check checkOut automatically when checkIn changes
    if (field === "checkIn" && (touched.checkOut || errors.checkOut)) {
      const checkOutErr = validateField("checkOut", nextState);
      setErrors((prev) => ({ ...prev, checkOut: checkOutErr }));
    }
  };

  const handleBlur = (field: ValidatedField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const validateAll = (): { valid: boolean; firstInvalidField?: ValidatedField } => {
    const fieldsToCheck: ValidatedField[] = [
      "fullName",
      "mobile",
      "enquiryType",
      "checkIn",
      "checkOut",
      "guests",
      "rooms",
      "email",
    ];
    const nextErrors: Partial<Record<ValidatedField, string>> = {};
    const nextTouched: Partial<Record<ValidatedField, boolean>> = {};
    let firstInvalidField: ValidatedField | undefined;

    for (const field of fieldsToCheck) {
      nextTouched[field] = true;
      const err = validateField(field, form);
      if (err) {
        nextErrors[field] = err;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);
    return { valid: !firstInvalidField, firstInvalidField };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedUrl(null);

    if (form.honeypot.trim() !== "") {
      setFormError("Unable to process submission.");
      return;
    }

    const { valid, firstInvalidField } = validateAll();
    if (!valid) {
      setFormError("Please review the highlighted fields before preparing your WhatsApp enquiry.");
      if (firstInvalidField) {
        const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`);
        el?.focus();
      }
      return;
    }

    const emailValue = form.email.trim() || "Not provided";
    const messageValue = form.message.trim() || "Not provided";

    const whatsappMessage = [
      "NEW ENQUIRY — ANNAPURNA RESORT BY PML",
      "",
      "Hello Annapurna Resort Team,",
      "",
      "I would like to enquire about a stay.",
      "",
      "Guest Details:",
      `Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Email: ${emailValue}`,
      "",
      "Booking Details:",
      `Enquiry Type: ${form.enquiryType}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Number of Guests: ${form.guests}`,
      `Number of Rooms: ${form.rooms}`,
      "",
      "Special Request:",
      messageValue,
      "",
      "Source: Annapurna Resort Website",
      "",
      "Please contact me regarding availability and booking details.",
      "",
      "Thank you.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setSubmittedUrl(whatsappUrl);
    trackResortEvent("enquiry_submit", {
      channel: "whatsapp",
      enquiry_type: form.enquiryType,
      guests: form.guests,
      rooms: form.rooms,
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputBaseClass =
    "w-full min-h-[48px] px-4 py-2.5 rounded-[10px] bg-[var(--white)] border text-base text-[var(--navy)] placeholder:text-[var(--slate)]/70 transition-colors duration-200 focus:outline-2 focus:outline-[var(--teal)] focus:border-[var(--teal)]";

  const getFieldClass = (field: ValidatedField) =>
    `${inputBaseClass} ${
      errors[field]
        ? "border-[var(--jagannath-red)] bg-[rgba(158,43,37,0.03)]"
        : "border-[var(--sand-border)] hover:border-[var(--teal)]/60"
    }`;

  return (
    <form
      ref={formRef}
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="enquiry-form-heading"
      className="resort-panel p-6 sm:p-8 lg:p-9 space-y-5 scroll-mt-24"
    >
      <div className="border-b border-[var(--sand-border)] pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
          Stay Enquiry
        </p>
        <h2
          id="enquiry-form-heading"
          className="text-2xl sm:text-3xl font-semibold text-[var(--navy)] mt-1"
        >
          Send a Stay Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-[var(--slate)] leading-relaxed">
          Complete your stay details below to prepare a prefilled WhatsApp message directly for our Puri front desk. Fields marked{" "}
          <span className="text-[var(--jagannath-red)] font-semibold">*</span> are required.
        </p>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
          className="p-4 rounded-[10px] bg-[rgba(158,43,37,0.08)] border border-[var(--jagannath-red)] text-sm text-[var(--jagannath-red)] font-medium flex items-start gap-2.5"
        >
          <FaExclamationCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      {submittedUrl && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 sm:p-5 rounded-[12px] bg-[rgba(52,127,122,0.1)] border border-[var(--teal)] text-sm text-[var(--navy)] space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <FaCheckCircle className="w-5 h-5 text-[var(--teal)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-semibold leading-relaxed">
              Your enquiry is ready in WhatsApp. Please review and send your message to complete your enquiry.
            </p>
          </div>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[8px] bg-[#25D366] text-[var(--white)] font-semibold text-sm hover:brightness-95 transition-all"
          >
            <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
            <span>Open WhatsApp Enquiry</span>
          </a>
        </div>
      )}

      {/* Guest Name & Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Full Name <span className="text-[var(--jagannath-red)]" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={getFieldClass("fullName")}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="mobile" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Mobile Number <span className="text-[var(--jagannath-red)]" aria-hidden="true">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={form.mobile}
            onChange={(e) => updateField("mobile", e.target.value)}
            onBlur={() => handleBlur("mobile")}
            aria-invalid={errors.mobile ? "true" : "false"}
            aria-describedby={errors.mobile ? "mobile-error" : undefined}
            className={getFieldClass("mobile")}
            placeholder="+91 98765 43210"
          />
          {errors.mobile && (
            <p id="mobile-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.mobile}</span>
            </p>
          )}
        </div>
      </div>

      {/* Email (Optional) & Enquiry Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Email Address <span className="text-xs font-normal text-[var(--slate)]">(Optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={getFieldClass("email")}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiryType" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Enquiry Type <span className="text-[var(--jagannath-red)]" aria-hidden="true">*</span>
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            required
            value={form.enquiryType}
            onChange={(e) => updateField("enquiryType", e.target.value)}
            onBlur={() => handleBlur("enquiryType")}
            aria-invalid={errors.enquiryType ? "true" : "false"}
            aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}
            className={getFieldClass("enquiryType")}
          >
            <option value="">Select enquiry type</option>
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p id="enquiryType-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.enquiryType}</span>
            </p>
          )}
        </div>
      </div>

      {/* Check-in & Check-out Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label htmlFor="checkIn" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Check-in Date <span className="text-[var(--jagannath-red)]" aria-hidden="true">*</span>
          </label>
          <input
            id="checkIn"
            name="checkIn"
            type="date"
            min={todayIso}
            required
            value={form.checkIn}
            onChange={(e) => updateField("checkIn", e.target.value)}
            onBlur={() => handleBlur("checkIn")}
            aria-invalid={errors.checkIn ? "true" : "false"}
            aria-describedby={errors.checkIn ? "checkIn-error" : undefined}
            className={getFieldClass("checkIn")}
          />
          {errors.checkIn && (
            <p id="checkIn-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.checkIn}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="checkOut" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Check-out Date <span className="text-[var(--jagannath-red)]" aria-hidden="true">*</span>
          </label>
          <input
            id="checkOut"
            name="checkOut"
            type="date"
            min={form.checkIn || todayIso}
            required
            value={form.checkOut}
            onChange={(e) => updateField("checkOut", e.target.value)}
            onBlur={() => handleBlur("checkOut")}
            aria-invalid={errors.checkOut ? "true" : "false"}
            aria-describedby={errors.checkOut ? "checkOut-error" : undefined}
            className={getFieldClass("checkOut")}
          />
          {errors.checkOut && (
            <p id="checkOut-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.checkOut}</span>
            </p>
          )}
        </div>
      </div>

      {/* Guests & Rooms */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label htmlFor="guests" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Number of Guests <span className="text-[var(--jagannath-red)]" aria-hidden="true">*</span>
          </label>
          <select
            id="guests"
            name="guests"
            required
            value={form.guests}
            onChange={(e) => updateField("guests", e.target.value)}
            onBlur={() => handleBlur("guests")}
            aria-invalid={errors.guests ? "true" : "false"}
            aria-describedby={errors.guests ? "guests-error" : undefined}
            className={getFieldClass("guests")}
          >
            {GUEST_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === "1" ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <p id="guests-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.guests}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rooms" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
            Number of Rooms <span className="text-[var(--jagannath-red)]" aria-hidden="true">*</span>
          </label>
          <select
            id="rooms"
            name="rooms"
            required
            value={form.rooms}
            onChange={(e) => updateField("rooms", e.target.value)}
            onBlur={() => handleBlur("rooms")}
            aria-invalid={errors.rooms ? "true" : "false"}
            aria-describedby={errors.rooms ? "rooms-error" : undefined}
            className={getFieldClass("rooms")}
          >
            {ROOM_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === "1" ? "Room" : "Rooms"}
              </option>
            ))}
          </select>
          {errors.rooms && (
            <p id="rooms-error" className="mt-1.5 text-xs text-[var(--jagannath-red)] flex items-center gap-1">
              <FaExclamationCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.rooms}</span>
            </p>
          )}
        </div>
      </div>

      {/* Special Request / Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-[var(--navy)] mb-1.5">
          Special Request / Message <span className="text-xs font-normal text-[var(--slate)]">(Optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          className="w-full px-4 py-3 rounded-[10px] bg-[var(--white)] border border-[var(--sand-border)] text-base text-[var(--navy)] placeholder:text-[var(--slate)]/70 transition-colors duration-200 hover:border-[var(--teal)]/60 focus:outline-2 focus:outline-[var(--teal)] focus:border-[var(--teal)]"
          placeholder="Preferred AC / Non-AC room, expected arrival time, or family requirements..."
        />
      </div>

      <div className="pt-1">
        <button
          type="submit"
          className="btn-primary w-full sm:w-auto min-h-[50px] group"
        >
          <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Submit Enquiry via WhatsApp</span>
          <FaArrowRight
            className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  );
}
