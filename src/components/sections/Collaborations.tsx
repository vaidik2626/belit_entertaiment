import { ButtonLink } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { copy } from "@/content/copy";

const c = copy.collaborations;

export function Collaborations() {
  const [street, headphones, wall, watch, boombox] = c.collage;

  return (
    <section aria-labelledby="collab-title" className="relative bg-bone py-[clamp(6rem,4rem+8vw,12rem)] text-ink">
      <div className="container-x grid gap-20 lg:grid-cols-12 lg:gap-8">
        {/* Narrative + process */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Lines id="collab-title" lines={c.headline} className="t-h2" indent="pl-[0.6em]" />
            <p data-reveal="fade" className="t-lead mt-10 max-w-[48ch] text-ink/70">
              {c.body}
            </p>

            <ol className="relative mt-14 space-y-8 pl-10" data-reveal="stagger">
              <span className="absolute left-[0.4rem] top-1 bottom-1 w-px bg-ink/15" aria-hidden="true">
                <span data-progress className="block h-full w-full origin-top bg-ink" />
              </span>
              {c.process.map((step, i) => (
                <li key={step.title} data-reveal-item className="relative">
                  <span
                    className="absolute -left-10 top-[0.35rem] flex h-[0.85rem] w-[0.85rem] items-center justify-center rounded-full border border-ink bg-bone"
                    aria-hidden="true"
                  />
                  <p className="font-sans text-xs tabular-nums text-ink/60">0{i + 1}</p>
                  <h3 className="mt-1 font-serif text-[1.625rem] leading-tight tracking-[-0.015em]">{step.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] text-ink/60">{step.text}</p>
                </li>
              ))}
            </ol>

            <div data-reveal="fade" className="mt-14">
              <ButtonLink href={c.cta.href} variant="dark">
                {c.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Collage */}
        <div className="relative lg:col-span-6 lg:col-start-7">
          <div data-reveal="image" className="relative aspect-[3/4] w-[64%] overflow-hidden bg-ink/10">
            <Photo image={street} sizes="(min-width: 1024px) 30vw, 64vw" parallax={0.16} />
          </div>
          <div className="relative -mt-[38%] ml-auto w-[48%]" data-parallax="-0.4">
            <div data-reveal="image" data-from="right" className="relative aspect-[4/3] overflow-hidden border-8 border-bone bg-ink/10">
              <Photo image={headphones} sizes="(min-width: 1024px) 24vw, 48vw" />
            </div>
          </div>
          <div data-reveal="image" className="relative ml-[12%] mt-[14%] aspect-[16/10] w-[76%] overflow-hidden bg-ink/10">
            <Photo image={wall} sizes="(min-width: 1024px) 36vw, 76vw" parallax={0.14} />
          </div>
          <div className="relative -mt-[16%] w-[38%]" data-parallax="-0.5">
            <div data-reveal="image" data-from="left" className="relative aspect-square overflow-hidden border-8 border-bone bg-ink/10">
              <Photo image={watch} sizes="(min-width: 1024px) 18vw, 38vw" />
            </div>
          </div>
          <div data-reveal="image" className="relative -mt-[6%] ml-auto aspect-[3/2] w-[56%] overflow-hidden bg-ink/10">
            <Photo image={boombox} sizes="(min-width: 1024px) 26vw, 56vw" />
          </div>
          <p className="mt-4 text-right t-small text-ink/60">Illustrative imagery</p>
        </div>
      </div>

      {/* Partner logos — typographic placeholders until real logos are approved */}
      <div className="container-x mt-[clamp(5rem,3rem+6vw,9rem)]">
        <div className="flex flex-col gap-6 border-t border-ink/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="t-small max-w-[30ch] text-ink/65">{c.partnersNote}</p>
          <ul className="grid flex-1 grid-cols-2 border-ink/15 sm:grid-cols-3 lg:max-w-[52rem] lg:grid-cols-5 lg:border-l" aria-label="Partner logo placeholders">
            {Array.from({ length: c.partnerSlots }, (_, i) => (
              <li
                key={i}
                className="flex h-20 items-center justify-center border-ink/15 font-serif text-lg italic text-ink/60 max-lg:border-b lg:border-r"
              >
                Partner {i + 1}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
