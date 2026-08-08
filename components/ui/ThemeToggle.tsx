"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * The `data-theme` attribute on <html> IS the state.
 *
 * The inline script in app/layout.tsx sets it before React exists, so React
 * cannot be the owner — it can only subscribe. `useSyncExternalStore` is the
 * primitive for exactly that, and it is why this component does not read the
 * DOM in an effect: `getServerSnapshot` returns null, so the server and the
 * first client render agree, and the real value arrives without a mismatch.
 */
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

/** The server cannot know the visitor's theme — see the note above. */
function getServerSnapshot(): null {
  return null;
}

function setTheme(next: Theme) {
  document.documentElement.setAttribute("data-theme", next);

  // Safari private browsing throws here; the theme still applies for this
  // page view, it simply will not be remembered.
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    /* not fatal — see above */
  }

  for (const listener of listeners) listener();
}

/**
 * Light / dark switch.
 *
 * The inline script in app/layout.tsx has already set the theme before this
 * component exists. So it does NOT decide the theme on mount — it reads what
 * the document is already showing and takes over from there. Deciding again
 * here would fight the script and reintroduce the flash it prevents.
 *
 * Rendered as a real switch: `aria-pressed` rather than a bare icon button,
 * and a persistent visible label on the control's own tooltip text, so its
 * purpose is not carried by the icon alone.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // `null` on the server and during hydration; the real theme arrives
  // immediately after. The button reserves its space either way, so nothing
  // shifts when the icon appears.
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  const label =
    theme === null
      ? "Switch theme"
      : theme === "light"
        ? "Switch to dark theme"
        : "Switch to light theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={theme === "dark"}
      className={cn(
        "flex size-11 cursor-pointer items-center justify-center rounded-xs",
        "text-ink-muted transition-colors duration-200 hover:text-ink",
        className,
      )}
    >
      {/* Both icons render; only one is shown. Swapping the element itself
          would make the icon pop in after hydration. */}
      <Sun
        aria-hidden="true"
        className={cn("size-4.5", theme === "dark" ? "block" : "hidden")}
      />
      <Moon
        aria-hidden="true"
        className={cn("size-4.5", theme === "light" ? "block" : "hidden")}
      />
    </button>
  );
}
