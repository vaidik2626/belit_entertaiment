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
| [copy.ts](src/content/copy.ts) | Headlines and text for every homepage section, contact inquiry types |
| [services.ts](src/content/services.ts) | The four service categories |
| [talent.ts](src/content/talent.ts) | Talent roster (cards, filters and `/talent/[slug]` profile pages) |
| [projects.ts](src/content/projects.ts) | Selected work (gallery and `/work/[slug]` case-study pages, optional `video`) |
| [images.ts](src/content/images.ts) | Every photograph: path, size, alt text and focal point |
| [types.ts](src/content/types.ts) | Shapes of the above — keep to these when moving content into a CMS |

Each talent or project entry has a `placeholder` flag. While `true`, the item is visibly labelled "Placeholder" on the site, its page is `noindex`, and it is left out of `sitemap.xml`. Set it to `false` once real, approved content is in.

Adding a talent profile: copy an entry in `talent.ts`, give it a unique `slug`, fill in the approved name, category, summary, bio, photo and optional `instagram` / `links`, and set `placeholder: false`. The card, filter count and profile page are generated automatically. Projects work the same way.

### Moving to a CMS later

The content files export plain typed arrays. To use Sanity, Contentful, Payload etc., replace each export with a fetch that returns the same type — the components don't need to change.

---

## Placeholders still to replace

Nothing below is presented as real; each is labelled on the site.

- **Business email and phone** — `email` and `phone` in [site.ts](src/content/site.ts) are `null`, so the site shows "Business email to be confirmed". Once set, they appear in the contact section, footer and Organization structured data.
- **Talent roster** — all 8 profiles in [talent.ts](src/content/talent.ts) are placeholders using stock photography of models, not BeLit talent. Replace with approved names, photographs, bios and social links.
- **Selected work** — all 6 projects in [projects.ts](src/content/projects.ts) are placeholder slots. Replace with real case studies; the year currently reads "Year to be confirmed".
- **Partner logos** — the Brand Collaborations section shows five typographic "Partner" slots ([Collaborations.tsx](src/components/sections/Collaborations.tsx)). Replace with approved partner logos (SVG) only when partners agree to be listed.
- **Instagram grid** — the eight tiles in [copy.ts](src/content/copy.ts) → `social.images` are curated stock images, labelled as such, and link to the profile rather than to posts. For live posts, connect the Instagram Graph API and map results into the same shape.
- **Photography** — every image in [public/images/](public/images/) is royalty-free stock (Unsplash licence) chosen for art direction, and none shows a real client, event or brand. Swap in BeLit's own approved photography: add the new file and point its entry in [images.ts](src/content/images.ts) at it (path, width, height, alt). Prefer a new filename over overwriting an old one — optimized images are cached by URL, so an overwritten file can keep showing the old picture locally (delete `.next/cache/images` if that happens; Vercel deployments start fresh).
- **Logo** — the wordmark is typographic ([Wordmark.tsx](src/components/ui/Wordmark.tsx)) with a champagne "lit" dot over the i. Replace with an official SVG logo if one exists, and update [src/app/icon.svg](src/app/icon.svg).
- **Hero video (optional)** — the hero uses a still photograph. A short, muted, compressed loop (≤ 4 MB, H.264/WebM) can be added later without changing the layout.

---

## How it's built

```
src/
  app/                 routes, metadata, sitemap, robots, OG image, /api/contact
  content/             all editable content (see above)
  components/
    layout/            Header (desktop nav + mobile menu), Footer
    sections/          one component per homepage section
    motion/            SmoothScroll (Lenis), Preloader, Cursor, Magnetic, ScrollEffects
    ui/                Button, SmartLink, Lines, Photo, Wordmark, tags and icons
  lib/                 GSAP registration, media queries, contact schema
```

**Motion system.** Lenis drives smooth scrolling from GSAP's ticker so ScrollTrigger and Lenis share one frame. Most sections are server components that describe motion with data attributes (`data-reveal`, `data-parallax`, `data-count`, `data-expand`…); one client component, [ScrollEffects](src/components/motion/ScrollEffects.tsx), wires them up per page. Bespoke pieces (hero spotlight, services cursor preview, pinned work reel, talent filtering) live in their own components.

**Accessibility & performance.**
- `prefers-reduced-motion` turns off smooth scrolling, the preloader sequence, parallax, pinning and the cursor; all content renders statically.
- The custom cursor, magnetic buttons, spotlight-follow and hover previews only run on precise pointers (mouse/trackpad). Touch devices get native scrolling and simplified layouts.
- Pages are statically prerendered; images are served through `next/image` as AVIF/WebP at responsive sizes; fonts are self-hosted via `next/font`.
- Semantic landmarks, a skip link, visible focus styles, labelled form fields with inline errors, and `aria-live` status messages.

**Fonts.** Bodoni Moda (display) and Manrope (text), both SIL Open Font License. `assets/BodoniModa-Display.woff` (a static display-size instance) is used only to render the Open Graph image.
