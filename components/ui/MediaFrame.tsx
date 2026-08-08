import Image from "next/image";
import { cn } from "@/lib/utils";

type Ratio = "3/2" | "4/5" | "1/1" | "16/9" | "3/4" | "21/9";

const ratioClass: Record<Ratio, string> = {
  "3/2": "aspect-3/2",
  "4/5": "aspect-4/5",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
  "3/4": "aspect-3/4",
  "21/9": "aspect-21/9",
};

/** Minimum pixel width we want for each aspect ratio, shown as a dev-only spec hint. */
const minWidth: Record<Ratio, string> = {
  "3/2": "2400 × 1600",
  "4/5": "1600 × 2000",
  "1/1": "1600 × 1600",
  "16/9": "2560 × 1440",
  "3/4": "1600 × 2133",
  "21/9": "2800 × 1200",
};

interface MediaFrameProps {
  /**
   * Leave undefined until real photography exists. The frame renders a
   * considered placeholder at the exact final aspect ratio, so dropping in a
   * real `src` later changes nothing about the layout.
   */
  src?: string;
  /** Required whenever `src` is set. Decorative placeholders are hidden from AT. */
  alt?: string;
  ratio?: Ratio;
  /** Set on the LCP image only (the hero). */
  priority?: boolean;
  /** Responsive hint for next/image. Defaults to full viewport width. */
  sizes?: string;
  className?: string;
  /** Short caption shown inside the placeholder, e.g. "Whitefield residence". */
  caption?: string;
  /**
   * Ignore `ratio` and fill the parent instead. The parent must establish its
   * own height (the hero does this with a dvh unit).
   */
  fitParent?: boolean;
}

/**
 * A fixed-ratio media frame.
 *
 * Always reserves its space, so it contributes zero CLS whether or not an
 * image is present.
 */
export function MediaFrame({
  src,
  alt,
  ratio = "3/2",
  priority = false,
  sizes = "100vw",
  className,
  caption,
  fitParent = false,
}: MediaFrameProps) {
  const isDev = process.env.NODE_ENV === "development";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-surface",
        fitParent ? "h-full" : ratioClass[ratio],
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div
          className="texture-grain absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          {caption && (
            <span className="px-6 text-center font-display text-lg text-ink-muted/70 italic">
              {caption}
            </span>
          )}

          {/* Dev-only spec hint so you know exactly what to supply. Never ships to production. */}
          {isDev && (
            <span className="absolute bottom-2 right-2 rounded-xs bg-teal/75 px-2 py-1 label-caps text-[10px] text-ivory tabular-nums">
              {ratio} · min {minWidth[ratio]}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
