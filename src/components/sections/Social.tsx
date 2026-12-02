import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Lines } from "@/components/ui/Lines";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const social = copy.social;

/** Mosaic placement per tile (desktop 4-col grid). */
const tiles = [
  "md:col-span-2 md:row-span-2",
  "md:row-span-2",
  "",
  "",
  "",
  "",
  "",
  "",
];

/**
 * Instagram presence. The tiles are curated placeholders, not real posts —
 * every tile links to the profile itself. To show live posts, connect the
 * Instagram Graph API and map the results into the same tile shape.
 */
export function Social() {
  return (
    <section id="instagram" aria-labelledby="social-title" className="relative bg-ink py-[clamp(5rem,3rem+6vw,9.5rem)]">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-small text-ash">{social.label}</p>
            <Lines id="social-title" lines={social.headline} className="t-h2 mt-6" indent="pl-[0.6em]" />
          </div>
          <div data-reveal="fade" className="flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line flex items-center gap-2.5 pb-1 text-lg"
            >
              <InstagramIcon size={20} />
              {site.instagram.handle}
            </a>
            <ButtonLink href={site.instagram.url} variant="outline">
              {social.cta}
            </ButtonLink>
          </div>
        </div>

        <ul data-reveal="stagger" className="mt-14 grid auto-rows-[clamp(9rem,22vw,20rem)] grid-cols-2 gap-2 md:mt-20 md:grid-cols-4 md:gap-3">
          {social.images.map((img, i) => (
            <li key={img.src} data-reveal-item className={cn("relative", tiles[i])}>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                className="group absolute inset-0 overflow-hidden bg-charcoal"
                aria-label={`Open ${site.instagram.handle} on Instagram`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="grade object-cover group-hover:scale-105 group-hover:[filter:saturate(1)_contrast(1.04)_brightness(0.75)]"
                />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <InstagramIcon size={28} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 t-small text-ash">{social.note}</p>
      </div>
    </section>
  );
}
