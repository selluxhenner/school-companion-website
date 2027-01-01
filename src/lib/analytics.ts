import { googleJourney } from "./googleJourney";
/**
 * Umami custom events (self-hosted at umami.serviweb.ch, cookieless).
 * The admin dashboard (school-companion-dashboard, Website workspace) reads them by name;
 * keep src/lib/website-stats/catalog.ts there in step when adding one.
 *
 * Never pass grades or anything a student typed: `data` carries ruleset, moment, store and
 * source ids only. Blocked or not yet loaded → a silent no-op, so the pages never depend on it.
 */
export type AnalyticsEvent =
  | "hero_store_click"
  | "download_store_click"
  | "matura_first_grade"
  | "matura_share"
  | "matura_store_click"
  | "promotion_first_grade"
  | "promotion_share"
  | "promotion_store_click"
  | "zeugnis_store_click"
  | "notenschluessel_store_click"
  | "pluspunkterechner_store_click"
  | "notenschluessel_first_result"
  | "pluspunkterechner_first_result"
  | "zeugnis_first_result"
  | "notenrechner_first_result"
  | "notenrechner_store_click"
  | "feedback_sent"
  | "teaser_matura_click"
  | "teaser_promotion_click"
  | "feature_link_click"
  | "header_app_click";

/** Where a store badge sits. Matches the event name prefix. */
export type StorePlace = "hero" | "download" | "matura" | "promotion" | "notenrechner" | "zeugnis" | "notenschluessel" | "pluspunkterechner";

type Umami = { track: (event: string, data?: Record<string, string>) => void };

const SOURCE_KEY = "sc_src";
const REFERRER_KEY = "sc_ref";
const OWN_HOST = /(^|\.)schoolcompanion\.ch$/;

const HOSTS: [RegExp, string][] = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)google\.[a-z.]+$/, "google"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)snapchat\.com$/, "snapchat"],
  [/(^|\.)whatsapp\.(com|net)$/, "whatsapp"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "facebook"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)ecosia\.org$/, "ecosia"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, "x"],
];

/**
 * Where this visit came from: the `utm_source` of the landing link, else the site that
 * linked here, else "direct". Kept per browser tab, so a store click on the third page
 * still counts for the TikTok video that brought the visitor.
 */
export function visitSource(): string {
  try {
    const stored = sessionStorage.getItem(SOURCE_KEY);
    const referrer = document.referrer;
    // document.referrer stays the landing referrer for the whole page life (and on reload),
    // so it only counts as a new arrival when it differs from the one already seen.
    const newReferrer = referrer !== "" && referrer !== sessionStorage.getItem(REFERRER_KEY);
    const utm = new URLSearchParams(location.search).get("utm_source");
    let source: string | null = null;
    if (utm) {
      source = utm.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40) || null;
    } else if (newReferrer) {
      const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
      if (!OWN_HOST.test(host)) source = HOSTS.find(([pattern]) => pattern.test(host))?.[1] ?? "other";
    }
    if (referrer) sessionStorage.setItem(REFERRER_KEY, referrer);
    // A new outside link wins; moving around the site keeps what brought the visitor.
    if (source) {
      sessionStorage.setItem(SOURCE_KEY, source);
      return source;
    }
    return stored ?? "direct";
  } catch {
    return "direct";
  }
}

export function track(event: AnalyticsEvent, data?: Record<string, string>): void {
  try {
    if (event.endsWith("_first_grade") || event.endsWith("_first_result")) googleJourney("use");
    if (event.endsWith("_store_click") && (data?.store === "ios" || data?.store === "android")) googleJourney(data.store);
    (window as Window & { umami?: Umami }).umami?.track(event, { ...data, src: visitSource() });
  } catch {
    // analytics must never break the page
  }
}

export function trackStoreClick(place: StorePlace, store: "ios" | "android"): void {
  track(`${place}_store_click`, { store });
}
