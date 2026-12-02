import { images } from "./images";
import type { Project } from "./types";

/**
 * SELECTED WORK — PLACEHOLDER PROJECTS
 *
 * These are layout placeholders, not completed BeLit projects. Each one is
 * labelled on the site. Replace with real case studies (title, year, copy,
 * approved photography, optional video) and set `placeholder: false`.
 */
const pending = "Year to be confirmed";

export const projects: Project[] = [
  {
    slug: "brand-campaign",
    title: "Brand Campaign",
    category: "Brand Campaigns",
    year: pending,
    summary: "A slot for a talent-led brand campaign case study.",
    description: [
      "Placeholder project. Describe the brand, the brief and the talent BeLit brought in.",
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
    year: pending,
    summary: "A slot for a celebrity-led collaboration case study.",
    description: [
      "Placeholder project. Introduce the personality and the partner brand, and why the pairing made sense.",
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
    year: pending,
    summary: "A slot for an artist development story.",
    description: [
      "Placeholder project. Tell the story of an artist BeLit has supported — where they started, the direction set together and the opportunities that followed.",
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
    year: pending,
    summary: "A slot for a live show or touring production.",
    description: [
      "Placeholder project. Name the show, the venue or city and the artists on the bill.",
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
    year: pending,
    summary: "A slot for a concert BeLit produced or partnered on.",
    description: [
      "Placeholder project. Describe the concert, the performers and BeLit's role in bringing it together.",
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
    year: pending,
    summary: "A slot for a private event or bespoke experience.",
    description: [
      "Placeholder project. Use this for private performances, artist appearances or one-off brand experiences.",
      "Share only what the client is comfortable making public.",
    ],
    hero: images.workExperience,
    gallery: [images.social06, images.introMic, images.liveDj],
    placeholder: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
