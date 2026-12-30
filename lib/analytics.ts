export type AnalyticsEventName =
  | "page_view"
  | "hero_video_play"
  | "hero_cta_click"
  | "infrastructure_section_view"
  | "plot_offer_view"
  | "location_cta_click"
  | "lead_form_start"
  | "lead_form_error"
  | "lead_form_submit"
  | "lead_form_success"
  | "whatsapp_click"
  | "phone_click";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const firedOnce = new Set<string>();

export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {},
  options?: { once?: boolean }
): void {
  if (typeof window === "undefined") return;

  if (options?.once) {
    if (firedOnce.has(event)) return;
    firedOnce.add(event);
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...params,
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}
