"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/utm";

/** Saves the campaign tags from the first landing URL. Renders nothing. */
export default function UtmCapture() {
  useEffect(() => {
    captureUtm();
  }, []);
  return null;
}
