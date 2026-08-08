export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "dds-theme";

/**
 * The theme bootstrap, as a string injected into <head>.
 *
 * This MUST run before first paint, synchronously, ahead of any stylesheet
 * work — otherwise the page renders in the default theme and then snaps to
 * the visitor's choice. That flash is the single most noticeable defect a
 * theme toggle can have, and it cannot be fixed from React: by the time a
 * component mounts, the wrong colours have already been painted.
 *
 * Resolution order:
 *   1. A choice the visitor made here before.
 *   2. The operating system, but only if it explicitly asks for light.
 *   3. Dark — the site's default.
 *
 * Wrapped in try/catch because localStorage throws outright in Safari private
 * browsing. A visitor with cookies disabled still gets a working site in the
 * default theme rather than a blank page.
 */
export const THEME_SCRIPT = `
(function(){
  try {
    var stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    var theme = stored === "light" || stored === "dark"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`.trim();
