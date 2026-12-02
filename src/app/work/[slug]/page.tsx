import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { ButtonLink } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { getProject, projects } from "@/content/projects";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: p.title,
      description: p.summary,
      images: [{ url: p.hero.src, alt: p.hero.alt }],
    },
    // Placeholder case studies are not indexed until replaced with real work.
    robots: p.placeholder ? { index: false, follow: true } : undefined,
  };
}

/** Placeholder while the URL-specific content streams in after a client navigation. */
const Fallback = () => (
  <div className="min-h-[92svh] bg-ink" aria-hidden="true" />
);

/**
 * The App Shell is shared by every /work/* link, so the params read lives
 * inside a Suspense boundary. Each project is still prerendered in full.
 */
export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<Fallback />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({
  params,
}: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <article>
      {/* Cover */}
      <header className="relative flex h-[92svh] min-h-[560px] items-end overflow-hidden">
        <div data-reveal="image" className="absolute inset-0">
          <Photo image={p.hero} sizes="100vw" priority />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#080808_0%,rgb(8_8_8/0.5)_45%,rgb(8_8_8/0.45)_100%)]" />
        <div className="container-x relative pb-12 md:pb-16">
          <Link
            href="/#work"
            className="link-line mb-10 inline-flex items-center gap-2 pb-0.5 t-small text-bone/70 hover:text-bone"
          >
            <ArrowLeft size={14} aria-hidden="true" /> All work
          </Link>
          {p.placeholder && (
            <div className="mb-6">
              <PlaceholderTag>Placeholder case study</PlaceholderTag>
            </div>
          )}
          <Lines as="h1" lines={[p.title]} className="t-display max-w-[14ch]" />
          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-bone/15 pt-6">
            <div>
              <dt className="t-small text-ash">Category</dt>
              <dd className="mt-1">{p.category}</dd>
            </div>
            <div>
              <dt className="t-small text-ash">Year</dt>
              <dd className="mt-1">{p.year}</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Story */}
      <section className="container-x grid gap-10 py-[clamp(5rem,3rem+6vw,10rem)] lg:grid-cols-12">
        <p data-reveal="fade" className="t-h3 lg:col-span-5">
          {p.summary}
        </p>
        <div
          data-reveal="fade"
          className="space-y-6 text-bone/70 lg:col-span-6 lg:col-start-7"
        >
          {p.description.map((para, k) => (
            <p key={k} className="t-lead">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Video, when supplied */}
      {p.video && (
        <section className="container-x pb-16">
          <video
            className="aspect-video w-full bg-charcoal object-cover"
            src={p.video}
            poster={p.hero.src}
            controls
            playsInline
            preload="none"
          />
        </section>
      )}

      {/* Gallery */}
      <section
        aria-label="Gallery"
        className="container-x grid gap-3 pb-[clamp(5rem,3rem+6vw,10rem)] md:grid-cols-12 md:gap-4"
      >
        {p.gallery.map((img, k) => (
          <figure
            key={img.src + k}
            data-reveal="image"
            className={cn(
              "relative overflow-hidden bg-charcoal",
              k === 0 && "aspect-[4/3] md:col-span-7",
              k === 1 && "aspect-[4/5] md:col-span-5 md:mt-24",
              k >= 2 && "aspect-[21/9] md:col-span-10 md:col-start-2",
            )}
          >
            <Photo image={img} sizes="(min-width: 768px) 60vw, 100vw" />
          </figure>
        ))}
      </section>

      {/* Next */}
      <section className="border-t border-bone/10">
        <Link
          href={`/work/${next.slug}`}
          data-cursor="Next"
          className="group container-x grid items-center gap-8 py-16 md:grid-cols-12 md:py-24"
        >
          <div className="md:col-span-7">
            <p className="t-small text-ash">Next project</p>
            <p className="t-h1 mt-3 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-4">
              {next.title}
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-charcoal md:col-span-4 md:col-start-9">
            <Image
              src={next.hero.src}
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="grade object-cover group-hover:scale-105"
              style={{ objectPosition: next.hero.position }}
            />
          </div>
        </Link>
        <div className="container-x flex flex-wrap items-center justify-between gap-6 border-t border-bone/10 py-12">
          <p className="max-w-[40ch] text-bone/65">
            Have a campaign, show or collaboration in mind?
          </p>
          <ButtonLink href="/#contact">Start a Conversation</ButtonLink>
        </div>
      </section>
      <ScrollEffects />
    </article>
  );
}
