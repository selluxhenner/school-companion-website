"use client";

import { useEffect } from "react";
import { googleJourney } from "@/lib/googleJourney";
import { visitSource } from "@/lib/analytics";

/**
 * Notes the landing link's source as soon as a page opens. Moving on inside the site drops
 * `?utm_source=…` from the address, so a later store click could not see it otherwise.
 */
export default function RememberSource() {
  useEffect(() => {
    visitSource();
    try { googleJourney("entry"); } catch { /* Optional analytics */ }
  }, []);
  return null;
}
