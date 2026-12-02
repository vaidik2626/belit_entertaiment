import { images } from "./images";
import { site } from "./site";

/**
 * Section copy for the homepage. Edit text here — components only render it.
 */
export const copy = {
  hero: {
    headline: ["Where Talent", "Meets Opportunity."],
    sub: ["Creating Connections.", "Building Careers.", "Making Moments."],
    description:
      "BeLit Entertainment brings artists, creators, brands and audiences together through meaningful partnerships, talent development and unforgettable entertainment experiences.",
    primaryCta: { label: "Explore Our World", href: "/#about" },
    secondaryCta: { label: "Work With Us", href: "/#contact" },
    credibility: `${site.yearsOfPartnerships}+ Years of Trusted Partnerships`,
    image: images.heroStage,
  },

  intro: {
    headline: ["More Than Management.", "We Build Possibilities."],
    body: "At BeLit Entertainment, we believe that great entertainment begins with the right connections. From nurturing talent and developing artists to creating meaningful brand collaborations and producing live experiences, we bring people, ideas and opportunities together.",
    statLabel: "Years of trusted partnerships",
    images: { primary: images.introPerformer, secondary: images.introMic },
  },

  services: {
    headline: ["Creating Opportunities.", "Delivering Experiences."],
  },

  talent: {
    headline: ["Talent That", "Moves Culture."],
    body: "Discover the personalities, creators and performers shaping entertainment and culture.",
    placeholderNote:
      "Profiles shown are placeholders. Approved talent profiles will be published here.",
    empty: "No profiles in this category yet. Check back soon, or ask us about representation.",
  },

  collaborations: {
    headline: ["Bringing Brands", "And Talent Together."],
    body: "We create connections between brands and the personalities who can bring their stories to life. Through strategic collaborations, creator partnerships and celebrity-led campaigns, we help turn ideas into meaningful experiences.",
    process: [
      { title: "Understand the Brand", text: "Audience, goals, tone and what success looks like." },
      { title: "Identify the Right Talent", text: "Personalities whose voice and following genuinely fit." },
      { title: "Build the Collaboration", text: "Scope, content, timelines and terms agreed on both sides." },
      { title: "Bring the Campaign to Life", text: "Shoots, launches and activations, managed end to end." },
    ],
    cta: { label: "Discuss a Brand Partnership", href: "/#contact" },
    collage: [images.brandStreet, images.brandHeadphones, images.brandWall, images.brandWatch, images.brandBoombox],
    /** Replace with real partner logos (SVG) once approved for public use. */
    partnersNote: "Partner logos appear here once approved for publication.",
    partnerSlots: 5,
  },

  work: {
    headline: ["Work That", "Speaks."],
    body: "From brand collaborations to live entertainment, every project begins with a vision.",
    placeholderNote: "Case studies shown are placeholders until project details are approved.",
  },

  live: {
    headline: ["Creating Moments", "That Bring People Together."],
    image: images.liveCrowd,
    capabilities: [
      { title: "Concerts", text: "Headline shows built around the artist and the audience." },
      { title: "Live Performances", text: "Sets and showcases for venues, festivals and private stages." },
      { title: "Entertainment Shows", text: "Multi-artist evenings, from line-up to curtain call." },
      { title: "Special Events", text: "Launches, celebrations and brand moments with live talent." },
      { title: "Artist Appearances", text: "Personal appearances coordinated with care for talent and host." },
    ],
    cta: { label: "Plan Your Next Experience", href: "/#contact" },
  },

  why: {
    headline: ["Built on Relationships.", "Driven by Possibilities."],
    pillars: [
      { title: "Artist Development", text: "Strategic Talent Growth" },
      { title: "Brand Connections", text: "Meaningful Collaborations" },
      { title: "Live Entertainment", text: "Experiences That Connect" },
    ],
    stat: { value: site.yearsOfPartnerships, suffix: "+", label: "Years", text: "Trusted Partnerships" },
  },

  social: {
    headline: ["Inside the World", "of BeLit."],
    cta: "Follow Our Journey",
    note: "Preview images are placeholders, not published posts. See the latest on Instagram.",
    images: [
      images.social01,
      images.social05,
      images.social02,
      images.social06,
      images.social03,
      images.social08,
      images.social04,
      images.social07,
    ],
  },

  contact: {
    headline: ["Have Something", "Extraordinary in Mind?"],
    body: "Whether you're a brand looking for the right talent, an artist exploring new opportunities or a partner planning an unforgettable experience, we'd love to hear from you.",
    inquiryTypes: [
      "Brand Collaboration",
      "Talent Representation",
      "Artist Development",
      "Live Shows & Concerts",
      "General Business Inquiry",
    ],
    cta: "Start a Conversation",
  },

  footer: {
    headline: ["Let's Create Something", "Worth Remembering."],
    blurb:
      "A Mumbai-based entertainment and talent management company for celebrity and sports management, artist development, brand collaborations, live shows and concerts.",
  },
} as const;
