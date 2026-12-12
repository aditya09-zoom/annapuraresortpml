"use client";

import type { ReactNode } from "react";
import { useBookingModal, type BookingModalPreset } from "@/components/common/BookingModalProvider";
import { trackResortEvent } from "@/lib/seo/analytics";

interface BookingTriggerButtonProps {
  children: ReactNode;
  className?: string;
  preset?: BookingModalPreset;
  placement?: string;
  ariaLabel?: string;
}

export function BookingTriggerButton({
  children,
  className = "btn-primary",
  preset,
  placement = "cta_button",
  ariaLabel,
}: BookingTriggerButtonProps) {
  const { openBookingModal } = useBookingModal();

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => {
        trackResortEvent("booking_modal_open", { placement });
        openBookingModal(preset);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
