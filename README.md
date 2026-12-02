# BeLit Entertainment — website

Marketing site for BeLit Entertainment, a Mumbai-based celebrity & sports management, artist development, brand collaboration and live entertainment company.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP 3 (ScrollTrigger, SplitText), Lenis, Framer Motion, React Hook Form and Zod.

---

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional — see "Environment variables"
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Other scripts: `npm run lint`.

## Environment variables

All optional. See [.env.example](.env.example).

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical links, Open Graph, sitemap and robots. On Vercel the production domain is used automatically when this is empty. |
| `CONTACT_WEBHOOK_URL` | Contact form option A: each enquiry is POSTed here as JSON (Zapier, Make, Slack, CRM…). |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form option B: each enquiry is emailed via [Resend](https://resend.com). `CONTACT_FROM_EMAIL` must be a sender verified in Resend. |

### Connecting the contact form to email (Resend)

1. Create a free account at [resend.com](https://resend.com) and an **API key** (API Keys → Create, "Sending access").
2. In Vercel → Project → **Settings → Environment Variables**, add for Production (and Preview if wanted):
   - `RESEND_API_KEY` = the key
   - `CONTACT_TO_EMAIL` = the inbox that should receive enquiries (comma-separate several)
3. Redeploy (Deployments → ⋯ → Redeploy).
4. **Sending domain.** Until you verify a domain in Resend, mail is sent from `onboarding@resend.dev`, and Resend only delivers it to **the email address your Resend account was created with**, so use that address as `CONTACT_TO_EMAIL` to start. After verifying your own domain in Resend (Domains → Add, then the DNS records), set `CONTACT_FROM_EMAIL`, e.g. `BeLit Website <web@yourdomain.com>`, and any inbox works.

Each email has the inquiry type and sender in the subject, and **Reply** goes straight to the person who wrote in. Test it once from the live site; if delivery fails, visitors see "Your message couldn't be sent" and the error appears in Vercel → Logs.

**Contact form behaviour.** The form validates in the browser and again on the server ([src/app/api/contact/route.ts](src/app/api/contact/route.ts)). It only shows "Message sent" when a configured channel actually accepted the enquiry. With no channel configured, visitors are told their message was *not* sent and are pointed to Instagram. There's a honeypot field against bots and a basic per-IP rate limit.

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Vercel, **Add New → Project**, import the repository. The framework preset (Next.js) is detected automatically; no build settings need changing.
3. Under **Settings → Environment Variables**, add the variables above (at minimum a contact delivery channel, and `NEXT_PUBLIC_SITE_URL` once a custom domain is attached).
4. Deploy. Attach the custom domain under **Settings → Domains**, then redeploy so canonical URLs and the sitemap use it.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod`.

---

## Editing content

All copy, images and links live in [src/content/](src/content/) — components only render it.

| File | What it holds |
| --- | --- |
| [site.ts](src/content/site.ts) | Company name, description, location, Instagram, **email and phone**, navigation |
| [copy.ts](src/content/copy.ts) | Headlines and text for every homepage section, the hero headline options, contact inquiry types |
| [services.ts](src/content/services.ts) | The four service categories |
| [talent.ts](src/content/talent.ts) | Approved talent roster (cards, filters, `/talent/[slug]` pages) and the "talent worlds" introduction |
| [projects.ts](src/content/projects.ts) | Selected work: title, category, brand/artist, year, copy, gallery, optional `video`, `/work/[slug]` pages |
| [images.ts](src/content/images.ts) | Every photograph: path, size, alt text and focal point |
| [types.ts](src/content/types.ts) | Shapes of the above — keep to these when moving content into a CMS |

**Talent.** The roster in `talent.ts` is intentionally empty: the site never presents fictional people as BeLit talent. While it's empty, the Talent section shows an editorial introduction to six worlds of talent (illustrative imagery, labelled as such). Add one approved profile (a template is in the file) and the section switches automatically to the filterable roster grid, and the profile gets its own page.

**Projects.** Each project has a `placeholder` flag. While `true`, it's labelled "Demonstration" on the site, its page is `noindex`, and it's left out of `sitemap.xml`. Replace the copy, `client` (brand or artist), `year` and images with approved details, then set `placeholder: false`.

**Hero headline.** `copy.ts` holds two options: `story` ("Behind Every Great Name, There's a Story.", the default) and `classic` ("Where Talent Meets Opportunity."). Change `headline: heroHeadlines.story` to `heroHeadlines.classic` to switch. Setting `copy.hero.video` to a short muted loop under `/public` replaces the photograph with film.

**Calls to action.** Buttons and links can pre-select the contact form's inquiry type with an `inquiry` prop (e.g. `<ButtonLink href="/#contact" inquiry="Brand Collaboration">`). It works from any page.

### Moving to a CMS later

The content files export plain typed arrays. To use Sanity, Contentful, Payload etc., replace each export with a fetch that returns the same type — the components don't need to change.

---

## Placeholders still to replace

Nothing below is presented as real; each is labelled on the site.

- **Business email and phone** — `email` and `phone` in [site.ts](src/content/site.ts) are `null`, so the site shows "Business email to be confirmed". Once set, they appear in the contact section, footer and Organization structured data.
- **Contact form delivery**: not connected until the Resend variables are set (see "Connecting the contact form to email"). Until then, visitors are told their message wasn't sent.
- **Talent roster**: empty until approved profiles are added to [talent.ts](src/content/talent.ts). The editorial "talent worlds" introduction shows meanwhile.
- **Selected work**: all 6 projects in [projects.ts](src/content/projects.ts) are demonstration case studies. Replace with real work (brand/artist, year, copy, photography).
- **Partner logos** — the Brand Collaborations section shows five typographic "Partner" slots ([Collaborations.tsx](src/components/sections/Collaborations.tsx)). Replace with approved partner logos (SVG) only when partners agree to be listed.
- **Instagram grid** — the eight tiles in [copy.ts](src/content/copy.ts) → `social.images` are curated stock images, labelled as such, and link to the profile rather than to posts. For live posts, connect the Instagram Graph API and map results into the same shape.
- **Photography** — every image in [public/images/](public/images/) is royalty-free stock (Unsplash licence) chosen for art direction, and none shows a real client, event or brand. Swap in BeLit's own approved photography: add the new file and point its entry in [images.ts](src/content/images.ts) at it (path, width, height, alt). Prefer a new filename over overwriting an old one — optimized images are cached by URL, so an overwritten file can keep showing the old picture locally (delete `.next/cache/images` if that happens; Vercel deployments start fresh).
- **Logo** — the wordmark is typographic ([Wordmark.tsx](src/components/ui/Wordmark.tsx)) with a champagne "lit" dot over the i. Replace with an official SVG logo if one exists, and update [src/app/icon.svg](src/app/icon.svg).
- **Hero video (optional)**: the hero uses a still photograph. Set `copy.hero.video` to a short, muted, compressed loop (≤ 4 MB, H.264/WebM) and it plays under a cursor-led vignette; reduced-motion visitors see it paused.

---

## How it's built

```
src/
  app/                 routes, metadata, sitemap, robots, OG image, /api/contact
  proxy.ts             returns real 404s for unknown /work and /talent slugs
  content/             all editable content (see above)
  components/
    layout/            Header (desktop nav + mobile menu), Footer
    sections/          one component per homepage section
    motion/            SmoothScroll (Lenis), PageTransition, Preloader, Cursor, Magnetic, ScrollEffects
    ui/                Button, SmartLink, Gallery (lightbox), Lines, Photo, ScrollToTop, Wordmark, tags and icons
  lib/                 GSAP registration, media queries, contact schema
```

**Motion system.** Lenis drives smooth scrolling from GSAP's ticker so ScrollTrigger and Lenis share one frame. Most sections are server components that describe motion with data attributes (`data-reveal`, `data-parallax`, `data-count`, `data-expand`…); one client component, [ScrollEffects](src/components/motion/ScrollEffects.tsx), wires them up per page. Bespoke pieces (hero spotlight, services cursor preview, pinned work reel, talent filtering) live in their own components.

**Accessibility & performance.**
- `prefers-reduced-motion` turns off smooth scrolling, the preloader sequence, parallax, pinning and the cursor; all content renders statically.
- The custom cursor, magnetic buttons, spotlight-follow and hover previews only run on precise pointers (mouse/trackpad). Touch devices get native scrolling and simplified layouts.
- Pages are statically prerendered; images are served through `next/image` as AVIF/WebP at responsive sizes; fonts are self-hosted via `next/font`.
- Semantic landmarks, a skip link, visible focus styles, labelled form fields with inline errors, and `aria-live` status messages.

**Fonts.** Bodoni Moda (display) and Manrope (text), both SIL Open Font License. `assets/BodoniModa-Display.woff` (a static display-size instance) is used only to render the Open Graph image.
