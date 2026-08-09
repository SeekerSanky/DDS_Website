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
    fbq?: (
      command: "track" | "trackCustom" | "init",
      eventName: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}

/**
 * Events that map onto a Meta STANDARD event.
 *
 * Standard events are the ones Meta can optimise delivery against and build
 * lookalike audiences from; anything else has to be sent as a custom event,
 * which still records but carries less weight in the auction. Only the three
 * form completions are a genuine `Lead` — a quote estimate being *shown* is
 * not a lead, and counting it as one would teach the algorithm to find people
 * who browse calculators rather than people who enquire.
 */
const META_STANDARD_EVENT: Partial<Record<AnalyticsEvent, string>> = {
  consultation_submit: "Lead",
  quote_submit: "Lead",
  contact_submit: "Lead",
  whatsapp_click: "Contact",
};

export function trackEvent(
  event: AnalyticsEvent,
  params?: Record<string, unknown>,
) {
  if (typeof window === "undefined") return;

  window.gtag?.("event", event, params);

  const standard = META_STANDARD_EVENT[event];
  if (standard) {
    window.fbq?.("track", standard, params);
  } else {
    window.fbq?.("trackCustom", event, params);
  }

  if (process.env.NODE_ENV === "development") {
    console.debug(`[analytics] ${event}`, params ?? {});
  }
}
