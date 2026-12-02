import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { SmartLink } from "@/components/ui/SmartLink";
import { getTalent, roster } from "@/content/talent";

/**
 * Only approved profiles get pages. Cache Components needs at least one
 * param at build time, so while the roster is empty a sentinel slug is
 * returned — it resolves to a 404 like any unknown profile.
 */
export function generateStaticParams() {
  return roster.length
    ? roster.map((t) => ({ slug: t.slug }))
    : [{ slug: "__no-profiles__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/talent/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTalent(slug);
  if (!t) return {};
  return {
    title: `${t.name}, ${t.category}`,
    description: t.summary,
    alternates: { canonical: `/talent/${t.slug}` },
    // Placeholder profiles are not indexed until replaced with approved talent.
    robots: t.placeholder ? { index: false, follow: true } : undefined,
  };
}

/** Placeholder while the URL-specific content streams in after a client navigation. */
const Fallback = () => (
  <div className="min-h-[92svh] bg-ink" aria-hidden="true" />
);

/**
 * The App Shell is shared by every /talent/* link, so the params read lives
 * inside a Suspense boundary. Each profile is still prerendered in full.
 */
export default function TalentPage({ params }: PageProps<"/talent/[slug]">) {
  return (
    <Suspense fallback={<Fallback />}>
      <TalentDetail params={params} />
    </Suspense>
  );
}

async function TalentDetail({
  params,
}: Pick<PageProps<"/talent/[slug]">, "params">) {
  const { slug } = await params;
  const t = getTalent(slug);
  if (!t) notFound();

  const more = roster.filter((x) => x.slug !== t.slug).slice(0, 4);

  return (
    <article className="pt-28 md:pt-32">
      <div className="container-x">
        <SmartLink
          href="/#talent"
          className="link-line inline-flex items-center gap-2 pb-0.5 t-small text-bone/70 hover:text-bone"
        >
          <ArrowLeft size={14} aria-hidden="true" /> All talent
        </SmartLink>
      </div>

      <div className="container-x mt-10 grid gap-12 pb-[clamp(5rem,3rem+6vw,10rem)] lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            {/* Portrait is the page's main image: no reveal wipe, so it paints immediately */}
            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
              <Photo
                image={{
                  ...t.image,
                  alt: t.placeholder
                    ? `Placeholder image: ${t.image.alt}`
                    : t.image.alt,
                }}
                sizes="(min-width: 1024px) 40vw, 100vw"
                priority
              />
              {t.placeholder && (
                <PlaceholderTag className="absolute left-3 top-3">
                  Placeholder profile
                </PlaceholderTag>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
          <p className="t-small text-champagne">{t.category}</p>
          <Lines as="h1" lines={[t.name]} className="t-h1 mt-3" />
          <p data-reveal="fade" className="t-lead mt-8 text-bone/80">
            {t.summary}
          </p>

          <div
            data-reveal="fade"
            className="mt-10 space-y-5 border-t border-bone/10 pt-10 text-bone/65"
          >
            {t.bio.map((para, k) => (
              <p key={k}>{para}</p>
            ))}
          </div>

          <div data-reveal="fade" className="mt-12">
            <h2 className="t-small text-ash">Social</h2>
            {t.instagram || t.links?.length ? (
              <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                {t.instagram && (
                  <li>
                    <a
                      href={t.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line inline-flex items-center gap-2 pb-0.5"
                    >
                      <InstagramIcon size={16} /> Instagram
                    </a>
                  </li>
                )}
                {t.links?.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line inline-flex items-center gap-1.5 pb-0.5"
                    >
                      {l.label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-bone/55">
                Social links will be added with the approved profile.
              </p>
            )}
          </div>

          <div
            data-reveal="fade"
            className="mt-14 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href="/#contact" inquiry="Brand Collaboration">
              Enquire About This Talent
            </ButtonLink>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section
          aria-labelledby="more-talent"
          className="border-t border-bone/10 py-16 md:py-24"
        >
          <div className="container-x">
            <h2 id="more-talent" className="t-h3">
              More talent
            </h2>
            <ul
              data-reveal="stagger"
              className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6"
            >
              {more.map((m) => (
                <li key={m.slug} data-reveal-item>
                  <SmartLink
                    href={`/talent/${m.slug}`}
                    data-cursor="View"
                    className="group block"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                      <Image
                        src={m.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 23vw, 50vw"
                        className="grade object-cover group-hover:scale-105"
                        style={{ objectPosition: m.image.position }}
                      />
                      {m.placeholder && (
                        <PlaceholderTag className="absolute left-2 top-2" />
                      )}
                    </div>
                    <p className="mt-3 t-small text-champagne">{m.category}</p>
                    <p className="font-serif text-xl">{m.name}</p>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <ScrollEffects />
    </article>
  );
}
