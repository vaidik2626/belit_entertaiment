import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Lines } from "@/components/ui/Lines";
import { SmartLink } from "@/components/ui/SmartLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { copy } from "@/content/copy";
import { nav, site } from "@/content/site";
import { FooterMotion } from "./FooterMotion";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();

  return (
    <footer id="site-footer" className="relative bg-ink">
      <FooterMotion>
        <div className="container-x pt-[clamp(6rem,4rem+8vw,12rem)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Lines as="p" lines={copy.footer.headline} className="t-h1 lg:col-span-9" indent="pl-[0.8em]" reveal={false} />
            <div className="lg:col-span-3 lg:justify-self-end">
              <ButtonLink href="/#contact">{copy.contact.cta}</ButtonLink>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-bone/10 pt-12 md:mt-28 lg:grid-cols-12 lg:gap-8">
            <div className="col-span-2 lg:col-span-4">
              <SmartLink href="/#top" className="text-[2rem]">
                <Wordmark />
              </SmartLink>
              <p className="mt-6 max-w-[38ch] text-[0.9375rem] leading-relaxed text-bone/55">{copy.footer.blurb}</p>
            </div>

            <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
              <h2 className="t-small text-ash">Navigate</h2>
              <ul className="mt-5 space-y-2.5">
                {nav.map((n) => (
                  <li key={n.id}>
                    <SmartLink href={n.href} className="link-line pb-0.5 text-bone/80 hover:text-bone">
                      {n.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-3">
              <h2 className="t-small text-ash">Services</h2>
              <ul className="mt-5 space-y-2.5 text-bone/80">
                {site.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-3">
              <h2 className="t-small text-ash">Contact</h2>
              <ul className="mt-5 space-y-2.5 text-bone/80">
                <li>{site.location.label}</li>
                <li>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 pb-0.5 hover:text-bone">
                    <InstagramIcon size={16} />
                    {site.instagram.handle}
                  </a>
                </li>
                <li>
                  {site.email ? (
                    <a href={`mailto:${site.email}`} className="link-line pb-0.5 hover:text-bone">
                      {site.email}
                    </a>
                  ) : (
                    <span className="text-bone/55">Email to be confirmed</span>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized mark, cropped by the page edge */}
        <div data-footer-mark aria-hidden="true" className="pointer-events-none mt-16 flex select-none justify-center overflow-hidden leading-none md:mt-20">
          {["B", "e", "L", "ı", "t"].map((l, i) => (
            <span key={i} className="relative inline-block font-serif text-[31vw] leading-[0.78] tracking-[-0.04em] text-smoke">
              {l}
              {i === 3 && (
                <span className="absolute left-1/2 top-[0.03em] h-[0.17em] w-[0.17em] -translate-x-1/2 rounded-full bg-champagne" />
              )}
            </span>
          ))}
        </div>

        <div className="container-x flex flex-col gap-3 border-t border-bone/10 py-7 t-small text-bone/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <SmartLink href="#top" className="link-line self-start pb-0.5 hover:text-bone sm:self-auto">
            Back to top
          </SmartLink>
        </div>
      </FooterMotion>
    </footer>
  );
}
