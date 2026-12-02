import type { Img } from "./types";

/**
 * Image library.
 *
 * All photographs in /public/images are royalty-free stock placeholders
 * (Unsplash licence) used to set the art direction. Replace each file with
 * BeLit's own approved photography — keep the same filename, or update the
 * entry below (src, width, height, alt).
 */
const img = (name: string, width: number, height: number, alt: string, position?: string): Img => ({
  src: `/images/${name}.jpg`,
  width,
  height,
  alt,
  position,
});

export const images = {
  heroStage: img("hero-stage", 2400, 1600, "A crowd facing a stage lit by a burst of warm concert light", "50% 40%"),

  introPerformer: img("intro-performer", 1600, 1067, "A performer raising one hand through stage haze", "55% 40%"),
  introMic: img("intro-mic", 1000, 667, "A vintage microphone in front of soft stage lights"),

  serviceSports: img("service-sports", 1400, 933, "An athlete in the starting blocks on a running track"),
  serviceArtist: img("service-artist", 1400, 933, "Guitars and instruments in a sunlit music studio"),
  serviceBrand: img("service-brand", 1200, 1797, "A model posing for a fashion shoot under a neon sign", "50% 35%"),
  serviceLive: img("service-live", 1400, 933, "Concert lights sweeping over a crowd with raised hands"),

  talent01: img("talent-01", 1000, 1500, "Portrait of a woman in a dark studio setting", "50% 25%"),
  talent02: img("talent-02", 1000, 1250, "Portrait of a woman lit in cool blue light", "50% 30%"),
  talent03: img("talent-03", 1000, 1384, "A woman in a yellow tracksuit posing outdoors", "50% 30%"),
  talent04: img("talent-04", 1000, 667, "A guitarist singing on stage under red light", "35% 40%"),
  talent05: img("talent-athlete", 1000, 667, "A swimmer mid-stroke in a lit pool lane", "50% 45%"),
  talent06: img("talent-dancer", 1000, 1500, "A dancer performing under a single stage light", "50% 35%"),
  talent07: img("talent-07", 1000, 1500, "Portrait of a man in a knit sweater against a dark background", "50% 25%"),
  talent08: img("talent-08", 1000, 1498, "Portrait of a woman in a striped shirt outdoors", "50% 25%"),

  brandWall: img("brand-wall", 1400, 933, "A woman in sunglasses posing against a yellow wall", "60% 40%"),
  brandWatch: img("brand-watch", 1200, 872, "Two white smartwatches arranged for a product shoot"),
  brandHeadphones: img("brand-headphones", 1200, 800, "Black headphones on a bright yellow background"),
  brandStreet: img("brand-street", 1200, 1800, "A fashion creator posing in a city square", "50% 35%"),
  brandBoombox: img("brand-boombox", 1200, 799, "A person lying beside a retro boombox in a minimal set"),

  workCampaign: img("work-campaign", 2000, 1333, "Headphones styled on a yellow backdrop for a campaign shoot"),
  workCelebrity: img("work-celebrity", 1600, 2400, "A fashion personality photographed in a historic city square", "50% 30%"),
  workArtist: img("work-artist", 2000, 1325, "A guitarist performing on a stage washed in blue light"),
  workLive: img("work-live-crowd", 2000, 1500, "A crowd with raised hands under purple stage lights", "50% 50%"),
  workConcert: img("work-concert", 2000, 1335, "Confetti falling over a concert crowd"),
  workExperience: img("work-experience", 2000, 1333, "Silhouettes of performers dancing before a red theatre curtain"),

  liveCrowd: img("live-crowd", 2400, 1600, "A crowd with raised hands silhouetted against warm stage light", "50% 55%"),
  liveStage: img("live-stage", 1600, 1067, "A band performing to a crowd under coloured lights"),
  liveDj: img("live-dj", 1600, 1068, "A dark venue with a performer on a lit stage"),
  liveSinger: img("live-singer", 1600, 1067, "A singer with a guitar performing under red stage lights"),

  social01: img("social-01", 1000, 667, "Confetti over a crowd at a live show"),
  social02: img("social-02", 1000, 668, "A microphone in front of a blurred, blue-lit crowd"),
  social03: img("social-vocalist", 1000, 667, "A vocalist in silhouette singing into a microphone"),
  social04: img("social-04", 1000, 667, "A microphone on a stand in a dark room"),
  social05: img("social-ballet", 1000, 1335, "A ballet dancer in a flowing dress on a dark stage"),
  social06: img("social-06", 1000, 667, "A film projector casting a beam of light"),
  social07: img("social-07", 1000, 667, "Close-up of piano keys in warm light"),
  social08: img("social-08", 1000, 750, "A crowd under bright multicoloured festival lights"),

  // Talent worlds (illustrative — not represented talent)
  catActors: img("cat-actors", 1600, 1067, "A cinema audience watching a film in red velvet seats", "50% 60%"),
  catCelebrities: img("cat-celebrities", 1600, 1067, "A microphone in front of a crowd at an event", "45% 40%"),
  catCreators: img("cat-creators", 1600, 1067, "A video editing timeline on a monitor", "55% 50%"),

  // Brand collaborations (illustrative campaign imagery)
  collabStudio: img("collab-studio", 2000, 1125, "A photo studio set up with softbox lights and a white backdrop", "50% 45%"),
  collabProduct: img("collab-product", 1400, 2100, "An unbranded glass bottle on a pedestal in soft window light", "50% 55%"),
  collabCreator: img("collab-creator", 1400, 933, "A woman posing against a pink backdrop for a shoot", "50% 30%"),
  collabFashion: img("collab-fashion", 1400, 933, "A woman in sunglasses carrying shopping bags for a fashion shoot", "60% 35%"),
} satisfies Record<string, Img>;
