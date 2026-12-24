"use client";

import { useEffect } from "react";
import { rememberLanding } from "@/lib/leadOrigin";

/** Remembers the ad values of the address the visitor arrived at, for the consultation form. Shows nothing. */
export default function LandingMemory() {
  useEffect(() => rememberLanding(() => window.sessionStorage, window.location.href), []);
  return null;
}
