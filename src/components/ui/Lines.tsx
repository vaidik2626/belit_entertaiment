import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Renders a headline from explicit lines, each inside its own mask so it
 * can rise into view (see ScrollEffects `data-reveal="lines"`). Line breaks
 * are editorial decisions, so they come from content rather than from
 * the browser's wrapping.
 */
export function Lines({
  as: Tag = "h2",
  lines,
  className,
  lineClassName,
  indent,
  reveal = true,
  id,
}: {
  as?: ElementType;
  lines: readonly ReactNode[];
  className?: string;
  lineClassName?: string;
  /** Indent every second line — an editorial stagger */
  indent?: string;
  reveal?: boolean;
  id?: string;
}) {
  return (
    <Tag id={id} className={className} data-reveal={reveal ? "lines" : undefined}>
      {lines.map((line, i) => (
        <span key={i} className={cn("line-mask block", lineClassName)}>
          <span data-line className={cn("block", indent && i % 2 === 1 && indent)}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
