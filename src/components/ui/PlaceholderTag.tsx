import { cn } from "@/lib/cn";

/** Visible label for demo content that hasn't been replaced yet. */
export function PlaceholderTag({ className, children = "Placeholder" }: { className?: string; children?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border border-current/25 bg-ink/55 px-2 py-1 font-sans text-[0.6875rem] font-medium leading-none text-bone/80 backdrop-blur-sm",
        className,
      )}
    >
      <span className="h-1 w-1 rounded-full bg-champagne" aria-hidden="true" />
      {children}
    </span>
  );
}
