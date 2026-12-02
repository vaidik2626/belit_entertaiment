import { ButtonLink } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { copy } from "@/content/copy";

const live = copy.live;

export function Live() {
  return (
    <section id="live" aria-labelledby="live-title" className="relative bg-ink pb-[clamp(5rem,3rem+6vw,9.5rem)]">
      {/* Full-bleed frame that opens up as it scrolls in */}
      <div data-expand className="relative h-[88svh] min-h-[520px] overflow-hidden lg:h-[112vh]">
        <Photo image={live.image} sizes="100vw" parallax={0.22} />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#080808_0%,rgb(8_8_8/0.55)_38%,rgb(8_8_8/0.15)_70%,rgb(8_8_8/0.5)_100%)]" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-[clamp(3rem,2rem+5vw,7rem)]">
          <Lines id="live-title" lines={live.headline} className="t-h1 max-w-[16ch]" indent="pl-[0.8em]" />
        </div>
      </div>

      <div className="container-x mt-16 md:mt-24">
        <ul data-reveal="stagger" className="grid gap-x-8 gap-y-10 border-t border-bone/10 pt-10 sm:grid-cols-2 lg:grid-cols-5">
          {live.capabilities.map((c) => (
            <li key={c.title} data-reveal-item className="lg:border-l lg:border-bone/10 lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
              <h3 className="font-serif text-[1.75rem] leading-tight tracking-[-0.015em]">{c.title}</h3>
              <p className="mt-2 max-w-[30ch] text-[0.9375rem] leading-relaxed text-bone/60">{c.text}</p>
            </li>
          ))}
        </ul>
        <div data-reveal="fade" className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[46ch] text-bone/60">
            Planning a concert, a show or an appearance? Tell us the date, the city and the audience, and we&apos;ll take it from there.
          </p>
          <ButtonLink href={live.cta.href} inquiry={live.cta.inquiry}>
            {live.cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
