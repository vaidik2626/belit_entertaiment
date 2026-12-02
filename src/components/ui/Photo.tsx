import Image from "next/image";
import type { Img } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Fill-mode image with the house grade applied (see `.grade` in globals.css)
 * so stock and real photography sit together as one series.
 * Parent must be positioned and sized.
 */
export function Photo({
  image,
  sizes,
  priority,
  className,
  grade = true,
  parallax,
}: {
  image: Img;
  sizes: string;
  priority?: boolean;
  className?: string;
  grade?: boolean;
  /** Adds a scroll-scrubbed vertical drift (oversized to hide edges). */
  parallax?: number;
}) {
  const img = (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", grade && "grade", className)}
      style={{ objectPosition: image.position }}
    />
  );
  if (!parallax) return img;
  return (
    <div data-parallax={parallax} className="absolute inset-x-0 -inset-y-[12%]">
      {img}
    </div>
  );
}
