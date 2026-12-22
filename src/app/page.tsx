import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Education from "@/components/sections/Education";
import Notes from "@/components/sections/Notes";
import Playground from "@/components/sections/Playground";
import LearningJourney from "@/components/sections/LearningJourney";
import Contact from "@/components/sections/Contact";
import SectionWrapper from "@/components/layout/SectionWrapper";

// Home is two full-width blocks, not a sticky two-column index: the hero
// (photo + intro) stands on its own, and Selected work gets the full
// container width below it. The bento was cramped at 7/12 of the
// container and the cards sitting directly beside the photo read as
// unorganised; this is the standard recruiter-scannable order
// (who -> work -> skills) and nothing else about the sections changed.
export default function HomePage() {
  return (
    <>
      <section id="home">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-20">
          <Hero />
        </div>
      </section>
      <SectionWrapper id="projects">
        <Projects />
      </SectionWrapper>
      <Playground />
      <About />
      <Skills />
      <Journey />
      <LearningJourney />
      <Education />
      <Notes />
      <Contact />
    </>
  );
}
