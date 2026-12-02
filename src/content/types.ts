/**
 * Shared content types.
 *
 * Every repeated piece of content on the site is described here so it can be
 * moved into a headless CMS (Sanity, Contentful, Payload…) later without
 * touching the components — swap the static arrays for fetched data of the
 * same shape.
 */

export type Img = {
  /** Path under /public or a remote URL allowed in next.config images.remotePatterns */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, e.g. "50% 30%", for art-directed cropping */
  position?: string;
};

export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  image: Img;
};

export const talentCategories = [
  "Actors",
  "Celebrities",
  "Digital Creators",
  "Musicians",
  "Sports Personalities",
  "Performers",
] as const;

export type TalentCategory = (typeof talentCategories)[number];

export type Talent = {
  slug: string;
  name: string;
  category: TalentCategory;
  /** One-line description shown on the card */
  summary: string;
  /** Longer biography for the profile page */
  bio: string[];
  image: Img;
  instagram?: string;
  /** Extra social links: label + url */
  links?: { label: string; href: string }[];
  /**
   * true = demo content. Placeholder entries are visibly labelled on the
   * site and excluded from structured data. Set to false (or remove) once
   * the talent and BeLit have approved the real profile.
   */
  placeholder: boolean;
};

export type ProjectCategory =
  | "Brand Campaigns"
  | "Celebrity Collaborations"
  | "Artist Projects"
  | "Live Shows"
  | "Concerts"
  | "Special Experiences";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** The brand or artist the project was for, e.g. "Brand name × Artist name". */
  client: string;
  /** e.g. "2025". Use "Year to be confirmed" for placeholders. */
  year: string;
  summary: string;
  description: string[];
  hero: Img;
  /** Optional hero video (mp4/webm under /public). Poster = hero image. */
  video?: string;
  gallery: Img[];
  placeholder: boolean;
};

/** Editorial introduction to one area of talent (shown while no approved roster is published). */
export type TalentWorld = {
  category: TalentCategory;
  /** One or two sentences, in BeLit's voice, about this kind of talent */
  intro: string;
  /** Illustrative image — not a photo of represented talent */
  image: Img;
};
