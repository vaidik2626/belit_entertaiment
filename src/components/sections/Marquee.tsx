import { copy } from "@/content/copy";

/** The supporting headline, travelling slowly between hero and story. */
export function Marquee() {
  const items = [...copy.hero.sub, ...copy.hero.sub];
  return (
    <div className="relative overflow-hidden border-y border-bone/[0.08] bg-ink py-5 md:py-7">
      <p className="sr-only">{copy.hero.sub.join(" ")}</p>
      <div className="marquee-track flex w-max" aria-hidden="true">
        {[0, 1].map((dup) => (
          <ul key={dup} className="flex shrink-0 items-center">
            {items.map((t, i) => (
              <li key={i} className="flex items-center font-serif text-[clamp(1.75rem,1.2rem+2.4vw,3.75rem)] italic leading-none tracking-[-0.02em] text-bone/85">
                <span className="px-6 md:px-10">{t}</span>
                <span className="h-2 w-2 rounded-full bg-champagne shadow-[0_0_14px_3px_rgba(201,180,138,0.45)]" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
