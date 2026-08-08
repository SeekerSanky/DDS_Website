import type { MDXComponents } from "mdx/types";
import Link from "next/link";

/**
 * Global MDX component mapping.
 *
 * REQUIRED at the project root — `@next/mdx` will not work with the App Router
 * without this file.
 *
 * Article bodies are mapped onto the site's existing type scale by hand rather
 * than through a prose plugin. The scale (font-display, text-ink,
 * text-ink-muted, border-line) is already defined in app/globals.css, and a
 * typography plugin would introduce a second, competing one.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 className="mt-14 font-display text-3xl leading-tight text-ink md:text-4xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-10 font-display text-2xl leading-snug text-ink">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="mt-5 text-base leading-relaxed text-ink-muted">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="mt-5 space-y-2.5 text-base leading-relaxed text-ink-muted">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mt-5 list-decimal space-y-2.5 pl-5 text-base leading-relaxed text-ink-muted">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="marker:text-accent-soft">{children}</li>,
    strong: ({ children }) => (
      <strong className="font-normal text-ink">{children}</strong>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-8 border-l-2 border-accent-soft pl-6 font-display text-xl leading-relaxed text-ink">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="mt-12 border-line" />,
    // Internal links go through next/link so navigation stays client-side.
    a: ({ href = "", children }) =>
      href.startsWith("/") ? (
        <Link href={href} className="text-accent underline underline-offset-4 hover:text-ink">
          {children}
        </Link>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-4 hover:text-ink"
        >
          {children}
        </a>
      ),
    ...components,
  };
}
