import { images } from "./images";
import type { Talent } from "./types";

/**
 * TALENT ROSTER — PLACEHOLDER PROFILES
 *
 * These entries are demo profiles. They do NOT represent real people
 * managed by BeLit Entertainment; the photographs are stock images.
 * Every placeholder is labelled on the site.
 *
 * To add a real profile: copy an entry, set `placeholder: false`, fill in
 * the approved name, category, copy, photograph and social links.
 */
const placeholderBio = (role: string) => [
  `This is a placeholder profile for a ${role}. The approved biography, career highlights and representation details will appear here once the talent and BeLit Entertainment sign off on them.`,
  "Use this space for a short story about the talent's work, the audiences they reach and the kind of collaborations they are open to.",
];

export const talent: Talent[] = [
  {
    slug: "featured-actor-01",
    name: "Featured Actor",
    category: "Actors",
    summary: "Screen and stage roles. Approved profile coming soon.",
    bio: placeholderBio("screen and stage actor"),
    image: images.talent01,
    placeholder: true,
  },
  {
    slug: "featured-creator-01",
    name: "Featured Creator",
    category: "Digital Creators",
    summary: "Lifestyle and fashion content. Approved profile coming soon.",
    bio: placeholderBio("digital creator"),
    image: images.talent03,
    placeholder: true,
  },
  {
    slug: "featured-musician-01",
    name: "Featured Musician",
    category: "Musicians",
    summary: "Live and recorded music. Approved profile coming soon.",
    bio: placeholderBio("musician"),
    image: images.talent04,
    placeholder: true,
  },
  {
    slug: "featured-celebrity-01",
    name: "Featured Personality",
    category: "Celebrities",
    summary: "Appearances and endorsements. Approved profile coming soon.",
    bio: placeholderBio("public personality"),
    image: images.talent02,
    placeholder: true,
  },
  {
    slug: "featured-athlete-01",
    name: "Featured Athlete",
    category: "Sports Personalities",
    summary: "Professional sport and endorsements. Approved profile coming soon.",
    bio: placeholderBio("sports personality"),
    image: images.talent05,
    placeholder: true,
  },
  {
    slug: "featured-performer-01",
    name: "Featured Performer",
    category: "Performers",
    summary: "Live sets and stage appearances. Approved profile coming soon.",
    bio: placeholderBio("live performer"),
    image: images.talent06,
    placeholder: true,
  },
  {
    slug: "featured-actor-02",
    name: "Featured Actor",
    category: "Actors",
    summary: "Film, web series and theatre. Approved profile coming soon.",
    bio: placeholderBio("film and web-series actor"),
    image: images.talent07,
    placeholder: true,
  },
  {
    slug: "featured-creator-02",
    name: "Featured Creator",
    category: "Digital Creators",
    summary: "Short-form video and storytelling. Approved profile coming soon.",
    bio: placeholderBio("digital creator"),
    image: images.talent08,
    placeholder: true,
  },
];

export const getTalent = (slug: string) => talent.find((t) => t.slug === slug);
