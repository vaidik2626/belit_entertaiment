import { cn } from "@/lib/cn";

/**
 * Typographic wordmark. The tittle of the "i" is drawn as a small point of
 * champagne light — the "lit" in BeLit — so the mark works at any size
 * without an image file. Replace with an official SVG logo if one exists.
 */
export function Wordmark({
  className,
  withDescriptor = true,
  dotClassName,
}: {
  className?: string;
  withDescriptor?: boolean;
  dotClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-[0.45em] leading-none", className)}>
      <span className="font-serif tracking-[-0.02em]" aria-hidden="true">
        BeL
        <span className="relative inline-block">
          {"ı"}
          <span
            className={cn(
              "absolute left-1/2 top-[0.02em] h-[0.17em] w-[0.17em] -translate-x-1/2 rounded-full bg-champagne shadow-[0_0_0.5em_0.08em_rgba(201,180,138,0.75)]",
              dotClassName,
            )}
          />
        </span>
        t
      </span>
      {withDescriptor && (
        <span className="font-sans text-[0.34em] font-medium tracking-[0.02em] text-ash" aria-hidden="true">
          Entertainment
        </span>
      )}
      <span className="sr-only">BeLit Entertainment</span>
    </span>
  );
}
