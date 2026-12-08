"use client";

import { useEffect } from "react";
import { visitSource } from "@/lib/analytics";

/**
 * Notes the landing link's source as soon as a page opens. Moving on inside the site drops
 * `?utm_source=…` from the address, so a later store click could not see it otherwise.
 */
export default function RememberSource() {
  useEffect(() => {
    visitSource();
  }, []);
  return null;
}
