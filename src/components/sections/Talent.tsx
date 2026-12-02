import { ButtonLink } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { copy } from "@/content/copy";
import { roster } from "@/content/talent";
import { RosterGrid } from "./RosterGrid";
import { TalentWorlds } from "./TalentWorlds";

const t = copy.talent;

/**
 * Talent. Shows the filterable roster once approved profiles exist;
 * until then, an editorial introduction — never fictional people
 * presented as represented talent.
 */
export function Talent() {
  const hasRoster = roster.length > 0;

  return (
    <section id="talent" aria-labelledby="talent-title" className="relative bg-charcoal py-[clamp(5rem,3rem+6vw,9.5rem)]">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="t-small text-ash lg:col-span-3">{t.label}</p>
          <div className="lg:col-span-9">
            <Lines id="talent-title" lines={t.headline} className="t-h1" indent="pl-[0.8em]" />
            <div data-reveal="fade" className="mt-10 grid gap-8 md:mt-12 md:grid-cols-9 md:items-end">
              <div className="md:col-span-5">
                <p className="t-lead max-w-[40ch] text-bone/75">{t.body}</p>
                {!hasRoster && <p className="mt-4 max-w-[44ch] t-small text-ash">{t.worldsIntro}</p>}
              </div>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <ButtonLink href="/#contact" inquiry={t.forBrands.inquiry}>
                  {t.forBrands.label}
                </ButtonLink>
                <ButtonLink href="/#contact" inquiry={t.forTalent.inquiry} variant="outline">
                  {t.forTalent.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          {hasRoster ? (
            <RosterGrid />
          ) : (
            <>
              <TalentWorlds />
              <p className="mt-5 t-small text-ash">{t.worldsNote}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
