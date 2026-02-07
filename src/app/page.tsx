import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Showreel } from "@/components/sections/Showreel";
import { Filmography } from "@/components/sections/Filmography";
import { Gallery } from "@/components/sections/Gallery";
import { Awards } from "@/components/sections/Awards";
import { Contact } from "@/components/sections/Contact";
import { Quote } from "@/components/sections/Quote";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Showreel />
      <Filmography />
      <Gallery />
      <Awards />
      <Contact />
      <Quote />
    </>
  );
}
