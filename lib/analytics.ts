/**
 * Conversion event tracking.
 *
 * Deliberately a thin shim wired in from day one: retrofitting call sites
 * later is how tracking ends up half-covered. Today it forwards to gtag if a
 * provider is present and no-ops otherwise, so nothing breaks before GA4 is
 * connected in Phase 3.
 */

/** The complete set of events that indicate progress toward the site's one goal. */
export type AnalyticsEvent =
  | "consultation_start"
  | "consultation_step_2"
  | "consultation_step_3"
  | "consultation_submit"
  | "quote_start"
  | "quote_estimate_shown"
  | "quote_submit"
  | "contact_submit"
  | "whatsapp_click"
  | "instagram_click";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}

export function trackEvent(
  event: AnalyticsEvent,
  params?: Record<string, unknown>,
) {
  if (typeof window === "undefined") return;

  window.gtag?.("event", event, params);

  if (process.env.NODE_ENV === "development") {
    console.debug(`[analytics] ${event}`, params ?? {});
  }
}
