import { Lines } from "@/components/ui/Lines";
import { copy } from "@/content/copy";

const why = copy.why;

/**
 * Only verified figures are animated (14+ years). The other pillars are
 * qualitative by design — add numbers here only once they're confirmed.
 */
export function WhyBelit() {
  return (
    <section id="why" aria-labelledby="why-title" className="relative overflow-hidden bg-charcoal py-[clamp(5rem,3rem+6vw,9.5rem)]">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="t-small text-ash lg:col-span-3">{why.label}</p>
          <Lines id="why-title" lines={why.headline} className="t-h2 lg:col-span-9" indent="pl-[0.6em]" />
        </div>

        <div className="mt-16 grid gap-px bg-bone/10 md:mt-24 lg:grid-cols-12">
          {/* The stage: one number under a single beam of light */}
          <div className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden bg-charcoal p-8 md:p-12 lg:col-span-6 lg:row-span-3 lg:min-h-[36rem]">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-full w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_38%_70%_at_50%_0%,rgb(201_180_138/0.2),transparent_70%)]"
              aria-hidden="true"
            />
            <p className="relative font-serif leading-[0.78] tracking-[-0.05em] text-[clamp(8rem,5rem+14vw,17rem)]">
              <span data-count={why.stat.value}>{why.stat.value}</span>
              <span className="text-champagne">{why.stat.suffix}</span>
            </p>
            <div className="relative mt-8 flex items-baseline gap-4 border-t border-bone/15 pt-6">
              <p className="font-serif text-[1.75rem] leading-none">{why.stat.label}</p>
              <p className="text-bone/60">{why.stat.text}</p>
            </div>
          </div>

          {why.pillars.map((p) => (
            <div
              key={p.title}
              data-reveal="fade"
              className="group flex flex-col justify-between gap-10 bg-charcoal p-8 transition-colors duration-700 hover:bg-[#1b1a18] md:flex-row md:items-end md:p-12 lg:col-span-6"
            >
              <h3 className="t-h3 max-w-[12ch]">{p.title}</h3>
              <p className="flex items-center gap-3 text-bone/60 transition-colors duration-500 group-hover:text-bone">
                <span className="h-1.5 w-1.5 rounded-full bg-champagne/70 transition-shadow duration-500 group-hover:shadow-[0_0_12px_3px_rgba(201,180,138,0.55)]" aria-hidden="true" />
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
