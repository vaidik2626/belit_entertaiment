import { images } from "./images";
import type { Talent, TalentWorld } from "./types";

/**
 * TALENT ROSTER
 *
 * Only approved, real profiles belong here. The list is empty on purpose:
 * BeLit's site never presents fictional people as represented talent.
 *
 * While it's empty, the Talent section shows an editorial introduction to
 * the kinds of talent BeLit works with (`talentWorlds` below). As soon as
 * at least one profile with `placeholder: false` is added, the section
 * switches to the filterable roster grid and each profile gets its own page
 * at /talent/[slug].
 *
 * Template — copy, fill in with approved details, and add to the array:
 *
 *   {
 *     slug: "firstname-lastname",          // unique, lowercase, used in the URL
 *     name: "Firstname Lastname",
 *     category: "Actors",                  // one of talentCategories in types.ts
 *     summary: "One line shown on the card.",
 *     bio: ["Paragraph one.", "Paragraph two."],
 *     image: {
 *       src: "/images/talent/firstname-lastname.jpg",
 *       width: 1200, height: 1600,         // the file's real pixel size
 *       alt: "Portrait of Firstname Lastname",
 *       position: "50% 25%",               // optional focal point
 *     },
 *     instagram: "https://www.instagram.com/handle/",   // optional
 *     links: [{ label: "IMDb", href: "https://…" }],    // optional
 *     placeholder: false,
 *   },
 */
export const talent: Talent[] = [];

/** Profiles that are approved for publication. */
export const roster = talent.filter((t) => !t.placeholder);

export const getTalent = (slug: string) => roster.find((t) => t.slug === slug);

/**
 * Editorial introduction shown while the roster is unpublished.
 * Images are illustrative atmosphere, not photographs of BeLit talent.
 */
export const talentWorlds: TalentWorld[] = [
  {
    category: "Actors",
    intro: "Screen and stage talent, guided through roles, appearances and the partnerships that come with them.",
    image: images.catActors,
  },
  {
    category: "Celebrities",
    intro: "Public personalities whose presence opens doors for brands, events and causes.",
    image: images.catCelebrities,
  },
  {
    category: "Digital Creators",
    intro: "Creators with engaged communities, matched with brands that suit their voice.",
    image: images.catCreators,
  },
  {
    category: "Musicians",
    intro: "Artists building careers through releases, live shows and the right collaborations.",
    image: images.talent04,
  },
  {
    category: "Sports Personalities",
    intro: "Athletes whose discipline and following carry credibility on and off the field.",
    image: images.talent05,
  },
  {
    category: "Performers",
    intro: "Live performers for stages, shows and special experiences.",
    image: images.talent06,
  },
];
