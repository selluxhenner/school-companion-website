import { googleLanding } from "./googleJourney";
import { APP_STORE_URL, PLAY_STORE_URL } from "./site";
import type { StorePlace } from "./analytics";

const places = {
  zeugnis: "zeugnisrechner", matura: "matura", promotion: "promotion",
  notenrechner: "notenrechner", pluspunkterechner: "pluspunkterechner",
  notenschluessel: "notenschluessel", hero: "", download: "",
} satisfies Record<StorePlace, string>;

export function storeLinks(place: StorePlace, google: string | null = null) {
  const landing = google && Object.values(places).includes(google) ? google : null;
  const slug = landing || places[place];
  if (!slug) return { ios: APP_STORE_URL, android: PLAY_STORE_URL };
  const campaign = (landing ? "scg_" : "scw_") + slug;
  // Public provider token from App Store Connect's campaign link generator.
  const ios = "https://apps.apple.com/app/apple-store/id6760979206?pt=128690146&ct=" + campaign + "&mt=8";
  const tags = new URLSearchParams({
    utm_source: "schoolcompanion", utm_medium: landing ? "organic" : "website", utm_campaign: campaign,
  });
  const android = PLAY_STORE_URL + "&" + tags + "&referrer=" + encodeURIComponent(tags.toString());
  return { ios, android };
}

export function currentLinks(place: StorePlace) {
  try { return storeLinks(place, googleLanding()); }
  catch { return storeLinks(place); }
}
