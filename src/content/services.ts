import { images } from "./images";
import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "celebrity-sports-management",
    number: "01",
    title: "Celebrity & Sports Management",
    description:
      "Strategic representation and management for personalities, athletes and entertainment talent.",
    image: images.serviceSports,
  },
  {
    id: "artist-development",
    number: "02",
    title: "Artist Development",
    description:
      "Supporting talent with the right direction, positioning and opportunities to build meaningful careers.",
    image: images.serviceArtist,
  },
  {
    id: "brand-collaborations",
    number: "03",
    title: "Brand Collaborations",
    description:
      "Connecting brands with the right creators, celebrities and personalities to develop impactful collaborations.",
    image: images.serviceBrand,
  },
  {
    id: "live-shows-concerts",
    number: "04",
    title: "Live Shows & Concerts",
    description:
      "Bringing audiences together through live performances, concerts and memorable entertainment experiences.",
    image: images.serviceLive,
  },
];
