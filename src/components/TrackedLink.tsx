"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/**
 * A next/link that counts its click. Not `data-umami-event` on the link: Umami's tracker
 * then cancels the click and reloads the whole page once its request is done.
 */
export default function TrackedLink({
  event,
  data,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { event: AnalyticsEvent; data?: Record<string, string> }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        track(event, data);
        onClick?.(e);
      }}
    />
  );
}
