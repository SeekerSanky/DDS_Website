/**
 * ─────────────────────────────────────────────────────────────
 *  CAMPAIGN ATTRIBUTION
 *
 *  Answers the only question that matters once ad spend starts: which ad
 *  produced this enquiry?
 *
 *  FIRST-TOUCH, not last-touch. The visitor lands on /?utm_campaign=kitchens,
 *  reads three pages, and submits from /contact — by which point the query
 *  string is long gone. So the parameters are captured once, on the first page
 *  of the session, and every lead submitted later in that session carries
 *  them.
 *
 *  sessionStorage, not localStorage or a cookie: it dies with the tab, is
 *  never sent to any third party, and is not cross-site tracking. Nothing here
 *  identifies a person — it is the campaign label the visitor arrived with.
 * ─────────────────────────────────────────────────────────────
 */

export interface Attribution {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
  /** Meta's click identifier, appended automatically to every ad click. */
  fbclid?: string;
  /** Google's equivalent, in case the same site later runs Search ads. */
  gclid?: string;
  /** Where they came from, for the traffic that carries no parameters at all. */
  referrer?: string;
  /** The page the session started on — the actual ad landing page. */
  landingPath?: string;
}

const STORAGE_KEY = "dds.attribution";

/** Ceiling per field. These end up in an email; unbounded input does not. */
const MAX_LEN = 200;

function clean(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().slice(0, MAX_LEN);
  return trimmed || undefined;
}

/** Drops undefined values so an all-empty visit stores nothing at all. */
function compact(attribution: Attribution): Attribution | null {
  const entries = Object.entries(attribution).filter(
    ([, value]) => value !== undefined,
  );
  return entries.length > 0 ? (Object.fromEntries(entries) as Attribution) : null;
}

/**
 * Record how this session arrived. Safe to call on every mount — it writes
 * only once per session, so an internal navigation can never overwrite the
 * campaign the visitor actually came in on.
 */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;

  try {
    if (window.sessionStorage.getItem(STORAGE_KEY)) return;

    const params = new URLSearchParams(window.location.search);

    const captured = compact({
      source: clean(params.get("utm_source")),
      medium: clean(params.get("utm_medium")),
      campaign: clean(params.get("utm_campaign")),
      content: clean(params.get("utm_content")),
      term: clean(params.get("utm_term")),
      fbclid: clean(params.get("fbclid")),
      gclid: clean(params.get("gclid")),
      // Only external referrers are worth recording.
      referrer:
        document.referrer && !document.referrer.startsWith(window.location.origin)
          ? clean(document.referrer)
          : undefined,
      landingPath: clean(window.location.pathname),
    });

    if (captured) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
    }
  } catch {
    // Private browsing and storage-blocked contexts throw on access. An
    // untracked lead is a smaller loss than a form that will not submit.
  }
}

/** The attribution for this session, if any was recorded. */
export function getAttribution(): Attribution | undefined {
  if (typeof window === "undefined") return undefined;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : undefined;
  } catch {
    return undefined;
  }
}
