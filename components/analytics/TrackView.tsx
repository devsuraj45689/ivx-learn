"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function TrackView({
  event,
  slug,
}: {
  event: "course_view" | "enrollment_intent" | "enquiry_view" | "join_view";
  slug?: string;
}) {
  useEffect(() => {
    track(event, slug ? { slug } : { course: "none" });
  }, [event, slug]);
  return null;
}
