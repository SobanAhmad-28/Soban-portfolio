import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <section id="home">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-24 md:pt-32 pb-16 md:pb-20">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <Hero />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              <Projects />
            </div>
          </div>
        </div>
      </section>
      <About />
      <Skills />
      <Journey />
      <Education />
      <Contact />
    </>
  );
}
