"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/**
 * Records the campaign this session arrived on, once, as early as possible.
 *
 * Separate from MetaPixel deliberately: attribution has to work whether or not
 * a Pixel ID is configured, and it is useful for Google, email and organic
 * traffic too. Renders nothing.
 */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);

  return null;
}
