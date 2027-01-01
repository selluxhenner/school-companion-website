"use client";

import Image from "next/image";
import { trackStoreClick, type StorePlace } from "@/lib/analytics";
import { useEffect, useState } from "react";
import { currentLinks, storeLinks } from "@/lib/storeCampaign";

/**
 * Official store badges. Per branding guidelines they keep their original
 * proportions (App Store 120×40, Google Play 646×250 incl. built-in padding)
 * and are never recolored. Both render at a matching visual height.
 */
export default function StoreBadges({
  className = "",
  place,
}: {
  className?: string;
  /** Where the badges sit; every click is counted per place and store. */
  place: StorePlace;
}) {
  const [links, setLinks] = useState(() => storeLinks(place));
  useEffect(() => {
    const refresh = () => setLinks(currentLinks(place));
    refresh();
    window.addEventListener("pageshow", refresh);
    return () => window.removeEventListener("pageshow", refresh);
  }, [place]);

  function select(link: HTMLAnchorElement, store: "ios" | "android") {
    link.href = currentLinks(place)[store];
    trackStoreClick(place, store);
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${className}`}>
      <a href={links.ios} aria-label="School Companion im App Store laden" onClick={(event) => select(event.currentTarget, "ios")}>
        <Image
          src="/badges/app-store-badge.svg"
          alt="Laden im App Store"
          width={162}
          height={54}
          className="h-[54px] w-auto"
        />
      </a>
      <a href={links.android} aria-label="School Companion bei Google Play laden" onClick={(event) => select(event.currentTarget, "android")}>
        {/* Google's badge PNG ships with ~15% internal clear space, so it
            renders slightly taller to visually match the Apple badge. */}
        <Image
          src="/badges/google-play-badge.png"
          alt="Jetzt bei Google Play"
          width={186}
          height={72}
          className="h-[72px] w-auto"
        />
      </a>
    </div>
  );
}
