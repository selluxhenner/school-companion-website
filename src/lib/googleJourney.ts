// Fixed labels only. No grade, subject, search term, session ID or free text leaves the browser.
const calculators = ["notenrechner", "zeugnisrechner", "notenschluessel", "pluspunkterechner", "matura", "promotion"];
const key = "sc_google_v1";
const timeout = 30 * 60 * 1000;
type Visit = { landing: string; at: number; used: boolean; clicked: boolean };
let visit: Visit | undefined;
let initialized = false;
function save() {
  try {
    if (visit) sessionStorage.setItem(key, JSON.stringify(visit));
    else sessionStorage.removeItem(key);
  } catch { /* In-memory attribution still works on this page. */ }
}

export function googleJourney(step: "entry" | "use" | "ios" | "android") {
  const page = location.pathname.replace(/^\//, "").replace(/\/$/, "");
  const now = Date.now();
  if (!initialized) {
    initialized = true;
    const params = new URLSearchParams(location.search);
    const ref = document.referrer ? new URL(document.referrer).hostname : "";
    const nav = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming)?.type;
    const continuation = nav === "reload" || nav === "back_forward" || /(^|\.)schoolcompanion\.ch$/.test(ref);
    const paid = ["gclid", "gbraid", "wbraid", "dclid", "gad_source", "gad_campaignid"].some(k => params.has(k));
    const campaign = (params.get("utm_source") || "").toLowerCase();
    const medium = (params.get("utm_medium") || "").toLowerCase();
    const organic = !paid && (!campaign || campaign === "google") && (!medium || medium === "organic");
    if (continuation && organic) {
      try {
        const previous = JSON.parse(sessionStorage.getItem(key) || "null");
        if (previous && calculators.includes(previous.landing) && Number.isFinite(previous.at)) visit = previous;
      } catch { /* Ignore missing or inaccessible storage. */ }
    } else if (organic && calculators.includes(page) &&
      (/^(www\.)?google\.(?:[a-z]{2,3}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(ref) ||
        ref === "com.google.android.googlequicksearchbox" || (campaign === "google" && medium === "organic"))) {
      visit = { landing: page, at: now, used: false, clicked: false };
      send("sc_google_entry", page);
    }
    save();
  }
  if (!visit || now - visit.at >= timeout || visit.clicked) return;
  visit.at = now;
  if (step === "use" && page === visit.landing && !visit.used) {
    visit.used = true;
    send("sc_google_use", visit.landing);
  }
  if (step === "ios" || step === "android") {
    visit.clicked = true;
    send("sc_google_" + step, visit.landing + (visit.used ? "_used" : "_direct"));
  }
  save();
}

type Tracker = { track: (event: string, data: { journey: string }) => unknown };
function send(event: string, journey: string, attempt = 0) {
  try {
    const tracker = (window as Window & { umami?: Tracker }).umami;
    if (tracker) void Promise.resolve(tracker.track(event, { journey })).catch(() => {});
    else if (attempt < 50) window.setTimeout(() => send(event, journey, attempt + 1), 200);
  } catch { /* Tracking must never block the store link. */ }
}

// Share the exact Umami landing choice with the store badges, including follow-up pages.
export function googleLanding() {
  if (!initialized) googleJourney("entry");
  return visit && Date.now() - visit.at < timeout ? visit.landing : null;
}
