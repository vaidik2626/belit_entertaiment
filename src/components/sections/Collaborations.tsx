import { ButtonLink } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { copy } from "@/content/copy";

const c = copy.collaborations;

/**
 * Brand collaborations — written for marketing teams and brand owners:
 * the idea (brand & talent), the formats, the process and a direct ask.
 * All imagery is illustrative; no partner brands are implied.
 */
export function Collaborations() {
  const [fashion, product, lifestyle] = c.gallery;

  return (
    <section id="brands" aria-labelledby="collab-title" className="relative bg-bone py-[clamp(5rem,3rem+6vw,9.5rem)] text-ink">
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="t-small text-ink/65 lg:col-span-3">{c.label}</p>
          <div className="lg:col-span-9">
            <Lines id="collab-title" lines={c.headline} className="t-h1" indent="pl-[0.6em]" />
            <div data-reveal="fade" className="mt-10 grid gap-8 md:mt-14 md:grid-cols-9 md:items-end">
              <p className="t-lead max-w-[52ch] text-ink/75 md:col-span-6">{c.body}</p>
              <div className="md:col-span-3 md:justify-self-end">
                <ButtonLink href={c.cta.href} inquiry={c.cta.inquiry} variant="dark">
                  {c.cta.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        {/* The idea: brand & talent */}
        <div className="mt-20 md:mt-32">
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3 sm:gap-6 lg:gap-10">
            <figure data-drift-x="-8" className="lg:mb-24">
              <div data-reveal="image" className="relative aspect-[4/5] overflow-hidden bg-ink/10">
                <Photo image={c.board.brand.image} sizes="(min-width: 1024px) 40vw, 45vw" />
              </div>
              <figcaption className="mt-4 sm:mt-6">
                <span className="block font-serif text-[clamp(1.25rem,1rem+1.2vw,2.25rem)] leading-tight tracking-[-0.015em]">
                  {c.board.brand.label}
                </span>
                <span className="mt-1.5 hidden max-w-[34ch] text-[0.9375rem] text-ink/65 sm:block">{c.board.brand.text}</span>
              </figcaption>
            </figure>

            <span
              data-spin
              aria-hidden="true"
              className="self-center font-serif text-[clamp(4.5rem,2rem+10vw,13rem)] leading-none text-champagne-deep"
            >
              &amp;
            </span>

            <figure data-drift-x="8">
              <div data-reveal="image" data-from="right" className="relative aspect-[4/5] overflow-hidden bg-ink/10">
                <Photo image={c.board.talent.image} sizes="(min-width: 1024px) 40vw, 45vw" />
              </div>
              <figcaption className="mt-4 sm:mt-6">
                <span className="block font-serif text-[clamp(1.25rem,1rem+1.2vw,2.25rem)] leading-tight tracking-[-0.015em]">
                  {c.board.talent.label}
                </span>
                <span className="mt-1.5 hidden max-w-[34ch] text-[0.9375rem] text-ink/65 sm:block">{c.board.talent.text}</span>
              </figcaption>
            </figure>
          </div>
          <p data-reveal="fade" className="t-h3 mt-12 max-w-[20ch] lg:mt-10">
            {c.board.result}
          </p>
        </div>

        {/* Formats */}
        <div className="mt-24 grid gap-8 border-t border-ink/15 pt-10 md:mt-32 lg:grid-cols-12">
          <h3 className="t-small text-ink/65 lg:col-span-3">How brands work with talent</h3>
          <ul data-reveal="stagger" className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-9">
            {c.formats.map((f) => (
              <li key={f.title} data-reveal-item className="border-l border-ink/15 pl-5">
                <h4 className="font-serif text-[1.75rem] leading-tight tracking-[-0.015em]">{f.title}</h4>
                <p className="mt-2 max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink/70">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Campaign imagery */}
        <div className="mt-20 grid grid-cols-12 gap-3 md:mt-28 md:gap-5">
          <div data-reveal="image" className="relative col-span-7 aspect-[4/3] overflow-hidden bg-ink/10 md:col-span-5">
            <Photo image={fashion} sizes="(min-width: 768px) 40vw, 58vw" parallax={0.12} />
          </div>
          <div data-reveal="image" className="relative col-span-5 mt-[30%] aspect-[3/4] overflow-hidden bg-ink/10 md:col-span-3 md:mt-[18%]">
            <Photo image={product} sizes="(min-width: 768px) 25vw, 42vw" />
          </div>
          <div data-reveal="image" className="relative col-span-12 aspect-[16/9] overflow-hidden bg-ink/10 md:col-span-4 md:aspect-[4/5]">
            <Photo image={lifestyle} sizes="(min-width: 768px) 33vw, 100vw" parallax={0.12} />
          </div>
          <p className="col-span-12 text-right t-small text-ink/60">Illustrative campaign imagery</p>
        </div>
      </div>

      {/* Process, over the studio */}
      <div className="relative mt-20 overflow-hidden bg-ink text-bone md:mt-28">
        <div className="absolute inset-0 opacity-50">
          <Photo image={c.processImage} sizes="100vw" parallax={0.15} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#080808_15%,rgb(8_8_8/0.6)_60%,rgb(8_8_8/0.35))]" />
        <div className="container-x relative py-[clamp(5rem,3rem+8vw,11rem)]">
          <Lines as="h3" lines={["From brief", "to campaign."]} className="t-h2" indent="pl-[0.6em]" />
          <ol data-reveal="stagger" className="relative mt-14 grid gap-10 md:mt-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span className="absolute inset-x-0 top-0 hidden h-px bg-bone/20 lg:block" aria-hidden="true">
              <span data-progress-x className="block h-full w-full origin-left bg-champagne" />
            </span>
            {c.process.map((step, i) => (
              <li key={step.title} data-reveal-item className="border-t border-bone/20 pt-6 lg:border-t-0 lg:pt-8">
                <p className="font-sans text-xs tabular-nums text-champagne">0{i + 1}</p>
                <h4 className="mt-3 font-serif text-[1.75rem] leading-tight tracking-[-0.015em]">{step.title}</h4>
                <p className="mt-2 max-w-[30ch] text-[0.9375rem] leading-relaxed text-bone/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* The ask */}
      <div className="container-x">
        <div className="grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-24">
          <p data-reveal="fade" className="t-h3 max-w-[26ch] md:col-span-8">
            {c.ctaPrompt}
          </p>
          <div data-reveal="fade" className="md:col-span-4 md:justify-self-end">
            <ButtonLink href={c.cta.href} inquiry={c.cta.inquiry} variant="dark">
              {c.cta.label}
            </ButtonLink>
          </div>
        </div>

        {/* Partner logos — typographic placeholders until real logos are approved */}
        <div className="flex flex-col gap-6 border-t border-ink/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="t-small max-w-[30ch] text-ink/65">{c.partnersNote}</p>
          <ul
            className="grid flex-1 grid-cols-2 border-ink/15 sm:grid-cols-3 lg:max-w-[52rem] lg:grid-cols-5 lg:border-l"
            aria-label="Partner logo placeholders"
          >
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
