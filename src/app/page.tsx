import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { Collaborations } from "@/components/sections/Collaborations";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Live } from "@/components/sections/Live";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Social } from "@/components/sections/Social";
import { Talent } from "@/components/sections/Talent";
import { WhyBelit } from "@/components/sections/WhyBelit";
import { Work } from "@/components/sections/Work";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Marquee />
      <Intro />
      <Services />
      <Talent />
      <Collaborations />
      <Work />
      <Live />
      <WhyBelit />
      <Social />
      <Contact />
      <ScrollEffects />
    </div>
  );
}
