export type ResortEventName =
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "enquiry_submit"
  | "booking_modal_open";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}


export function trackResortEvent(
  eventName: ResortEventName,
  params: Record<string, string> = {}
) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}
