"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/**
 * Meta (Facebook/Instagram) Pixel.
 *
 * Renders nothing at all unless NEXT_PUBLIC_META_PIXEL_ID is set, so local
 * development and preview deploys never pollute the ad account with test
 * traffic. Being a `NEXT_PUBLIC_` variable it is inlined at build time — the
 * value ships to the browser, which is correct here: a Pixel ID is public by
 * design and visible in the network tab of every visitor anyway.
 *
 * ── The route-change problem ──────────────────────────────────────────────
 *
 * The base snippet fires exactly one PageView, on the hard page load. Every
 * navigation after that is client-side: all three forms finish with
 * `router.push("/thank-you")`, which never reloads the document. Without the
 * effect below, a conversion defined in Events Manager as "URL contains
 * /thank-you" would essentially never fire, and the ad account would conclude
 * the campaign produces no leads.
 *
 * `afterInteractive` rather than `beforeInteractive`: the Pixel is not needed
 * to render anything, and blocking first paint on an ad script is exactly the
 * landing-page experience Meta penalises.
 */
export function MetaPixel() {
  const pathname = usePathname();
  // The base snippet already counted the first view; skip it here or the
  // landing page is double-counted on every session.
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!PIXEL_ID) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    window.fbq?.("track", "PageView");
  }, [pathname]);

  if (!PIXEL_ID) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');
fbq('track','PageView');`}
      </Script>

      {/* Counts visitors with JavaScript disabled. Decorative, so alt="". */}
      <noscript>
        {/*
          eslint-disable-next-line @next/next/no-img-element --
          A 1×1 tracking beacon inside <noscript> must be a raw <img>:
          next/image renders a client component that cannot run here, and
          routing a beacon through the image optimiser would defeat its
          purpose. There is no LCP or bandwidth cost to a hidden 1×1.
        */}
        <img
          height="1"
          width="1"
          alt=""
          aria-hidden="true"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
