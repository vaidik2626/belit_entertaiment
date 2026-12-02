import { images } from "./images";
import { site } from "./site";

/**
 * Section copy for the homepage. Edit text here — components only render it.
 */

/** Contact inquiry types. CTAs across the site pre-select one of these. */
export const inquiryTypes = [
  "Brand Collaboration",
  "Talent Representation",
  "Artist Development",
  "Live Shows & Concerts",
  "General Business Inquiry",
] as const;
export type InquiryType = (typeof inquiryTypes)[number];

/** Hero headline options. Switch `copy.hero.headline` to compare. */
const heroHeadlines = {
  story: ["Behind Every", "Great Name,", "There's a Story."],
  classic: ["Where Talent", "Meets Opportunity."],
} as const;

export const copy = {
  hero: {
    headline: heroHeadlines.story as readonly string[],
    sub: ["Creating Connections.", "Building Careers.", "Making Moments."],
    description:
      "Connecting exceptional talent, ambitious brands and unforgettable entertainment experiences.",
    primaryCta: { label: "Discuss a Brand Partnership", href: "/#contact", inquiry: "Brand Collaboration" as InquiryType },
    secondaryCta: { label: "Explore Our World", href: "/#about" },
    credibility: `${site.yearsOfPartnerships}+ Years of Trusted Partnerships`,
    image: images.heroStage,
    /**
     * Optional background film: a short, muted, compressed loop under /public
     * (e.g. "/video/hero.mp4", ≤ 4 MB). The photograph is used as its poster
     * and for visitors who prefer reduced motion.
     */
    video: undefined as string | undefined,
  },

  intro: {
    headline: ["More Than Management.", "We Build Possibilities."],
    body: "At BeLit Entertainment, we believe that great entertainment begins with the right connections. From nurturing talent and developing artists to creating meaningful brand collaborations and producing live experiences, we bring people, ideas and opportunities together.",
    statLabel: "Years of trusted partnerships",
    images: { primary: images.introPerformer, secondary: images.introMic },
  },

  services: {
    label: "What we do",
    headline: ["Creating Opportunities.", "Delivering Experiences."],
  },

  talent: {
    label: "Talent",
    headline: ["Talent That", "Moves Culture."],
    body: "Discover the personalities, creators and performers shaping entertainment and culture.",
    worldsIntro: "BeLit works across six worlds of talent. Approved talent profiles will be published here.",
    worldsNote: "Images are illustrative and do not show represented talent.",
    forTalent: { label: "Explore Representation", inquiry: "Talent Representation" as InquiryType },
    forBrands: { label: "Find Talent for Your Brand", inquiry: "Brand Collaboration" as InquiryType },
    empty: "No profiles in this category yet. Ask us about representation.",
  },

  collaborations: {
    label: "Brand collaborations",
    headline: ["Bringing Brands", "And Talent Together."],
    body: "We create connections between brands and the personalities who can bring their stories to life. Through strategic collaborations, creator partnerships and celebrity-led campaigns, we help turn ideas into meaningful experiences.",
    board: {
      brand: { label: "Your brand", text: "The product, the audience and the story you want to tell.", image: images.collabProduct },
      talent: { label: "The right talent", text: "A personality whose voice and following genuinely fit.", image: images.collabCreator },
      result: "A campaign people remember.",
    },
    formats: [
      { title: "Celebrity Endorsements", text: "Personalities who lend credibility and reach to a brand's story." },
      { title: "Creator Partnerships", text: "Content-led collaborations with creators whose communities fit the brand." },
      { title: "Campaign Shoots", text: "Talent for photo and film campaigns, from casting to the day on set." },
      { title: "Launches & Activations", text: "Appearances and live moments that put a brand in front of people." },
    ],
    process: [
      { title: "Understand the Brand", text: "Audience, goals, tone and what success looks like." },
      { title: "Identify the Right Talent", text: "Personalities whose voice and following genuinely fit." },
      { title: "Build the Collaboration", text: "Scope, content, timelines and terms agreed on both sides." },
      { title: "Bring the Campaign to Life", text: "Shoots, launches and activations, managed end to end." },
    ],
    processImage: images.collabStudio,
    gallery: [images.collabFashion, images.brandHeadphones, images.brandWall],
    cta: { label: "Discuss a Brand Partnership", href: "/#contact", inquiry: "Brand Collaboration" as InquiryType },
    ctaPrompt: "Tell us about the brand, the audience and the timeline. We'll suggest how talent can bring it to life.",
    /** Replace with real partner logos (SVG) once approved for public use. */
    partnersNote: "Partner logos appear here once approved for publication.",
    partnerSlots: 5,
  },

  work: {
    label: "Our work",
    headline: ["Work That", "Speaks."],
    body: "From brand collaborations to live entertainment, every project begins with a vision.",
    placeholderNote:
      "Demonstration case studies: these show how BeLit's work will be presented until project details are approved for publication.",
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
    cta: { label: "Plan Your Next Experience", href: "/#contact", inquiry: "Live Shows & Concerts" as InquiryType },
  },

  why: {
    label: "Why BeLit",
    headline: ["Built on Relationships.", "Driven by Possibilities."],
    pillars: [
      { title: "Artist Development", text: "Strategic Talent Growth" },
      { title: "Brand Connections", text: "Meaningful Collaborations" },
      { title: "Live Entertainment", text: "Experiences That Connect" },
    ],
    stat: { value: site.yearsOfPartnerships, suffix: "+", label: "Years", text: "Trusted Partnerships" },
  },

  social: {
    label: "Instagram",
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
    inquiryTypes,
    cta: "Start a Conversation",
  },

  footer: {
    headline: ["Let's Create Something", "Worth Remembering."],
    blurb:
      "A Mumbai-based entertainment and talent management company for celebrity and sports management, artist development, brand collaborations, live shows and concerts.",
  },
} as const;
