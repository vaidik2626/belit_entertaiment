import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

const { intro } = copy;

export function Intro() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-ink pb-[clamp(4rem,2.5rem+5vw,7.5rem)] pt-[clamp(5rem,3rem+7vw,10rem)]">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:pt-10">
          <Lines id="about-title" lines={intro.headline} className="t-h2" indent="pl-[0.6em]" />

          <p data-reveal="fade" className="t-lead mt-10 max-w-[50ch] text-bone/70 md:mt-14">
            {intro.body}
          </p>

          <div data-reveal="fade" className="mt-14 flex items-end gap-6 border-t border-bone/10 pt-8 md:mt-20">
            <p className="font-serif leading-[0.8] tracking-[-0.04em] text-[clamp(5.5rem,4rem+8vw,11rem)]">
              <span data-count={site.yearsOfPartnerships}>{site.yearsOfPartnerships}</span>
              <span className="text-champagne">+</span>
            </p>
            <p className="max-w-[12rem] pb-2 text-[0.9375rem] leading-snug text-bone/65">{intro.statLabel}</p>
          </div>
        </div>

        {/* Layered editorial composition */}
        <div className="relative lg:col-span-5 lg:col-start-8">
          <div data-reveal="image" className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden bg-charcoal">
            <Photo image={intro.images.primary} sizes="(min-width: 1024px) 38vw, 88vw" parallax={0.18} />
          </div>
          <div className="relative -mt-[34%] w-[52%]" data-parallax="-0.35">
            <div data-reveal="image" data-from="left" className="relative aspect-[4/3] overflow-hidden border-[6px] border-ink bg-charcoal md:border-8">
              <Photo image={intro.images.secondary} sizes="(min-width: 1024px) 22vw, 52vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
