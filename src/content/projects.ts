import { images } from "./images";
import type { Project } from "./types";

/**
 * SELECTED WORK — DEMONSTRATION CASE STUDIES
 *
 * These are layout demonstrations, not completed BeLit projects. Each one is
 * labelled "Demonstration" on the site and kept out of search engines.
 * Replace with real case studies (title, brand or artist, year, copy,
 * approved photography, optional video) and set `placeholder: false`.
 */
const pending = "Year to be confirmed";

export const projects: Project[] = [
  {
    slug: "brand-campaign",
    title: "Brand Campaign",
    category: "Brand Campaigns",
    client: "Brand to be confirmed",
    year: pending,
    summary: "A talent-led campaign, from the first brief to launch day.",
    description: [
      "Demonstration case study. A published version names the brand, the brief and the talent BeLit brought in.",
      "Follow with how the collaboration came together — the shoot, the content, the launch — and what it achieved, using only figures the brand has approved for publication.",
    ],
    hero: images.workCampaign,
    gallery: [images.brandWatch, images.brandBoombox, images.brandWall],
    placeholder: true,
  },
  {
    slug: "celebrity-collaboration",
    title: "Celebrity Collaboration",
    category: "Celebrity Collaborations",
    client: "Brand × personality to be confirmed",
    year: pending,
    summary: "When a personality and a brand share a story worth telling.",
    description: [
      "Demonstration case study. A published version introduces the personality and the partner brand, and why the pairing made sense.",
      "Show how the idea moved from conversation to campaign, with approved imagery from the shoot or activation.",
    ],
    hero: images.workCelebrity,
    gallery: [images.brandStreet, images.talent03, images.brandWall],
    placeholder: true,
  },
  {
    slug: "artist-project",
    title: "Artist Project",
    category: "Artist Projects",
    client: "Artist to be confirmed",
    year: pending,
    summary: "Shaping an artist's next chapter: direction, releases and stages.",
    description: [
      "Demonstration case study. A published version tells the story of an artist BeLit has supported: where they started, the direction set together and the opportunities that followed.",
      "Releases, performances and milestones can be listed here once confirmed.",
    ],
    hero: images.workArtist,
    gallery: [images.serviceArtist, images.liveSinger, images.social07],
    placeholder: true,
  },
  {
    slug: "live-show",
    title: "Live Show",
    category: "Live Shows",
    client: "Artists and venue to be confirmed",
    year: pending,
    summary: "A night built around the artist, the room and the audience.",
    description: [
      "Demonstration case study. A published version names the show, the venue or city and the artists on the bill.",
      "Add production details and approved photographs from the night.",
    ],
    hero: images.workLive,
    gallery: [images.liveStage, images.liveDj, images.social03],
    placeholder: true,
  },
  {
    slug: "concert",
    title: "Concert",
    category: "Concerts",
    client: "Headliner to be confirmed",
    year: pending,
    summary: "Bringing an artist and their audience into the same moment.",
    description: [
      "Demonstration case study. A published version describes the concert, the performers and BeLit's role in bringing it together.",
      "Add the approved gallery and, if available, a short highlight video.",
    ],
    hero: images.workConcert,
    gallery: [images.liveCrowd, images.social01, images.social08],
    placeholder: true,
  },
  {
    slug: "special-experience",
    title: "Special Experience",
    category: "Special Experiences",
    client: "Client to be confirmed",
    year: pending,
    summary: "Private performances and one-off moments, made personal.",
    description: [
      "Demonstration case study. A published version covers a private performance, an artist appearance or a one-off brand experience.",
      "Share only what the client is comfortable making public.",
    ],
    hero: images.workExperience,
    gallery: [images.social06, images.introMic, images.liveDj],
    placeholder: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
