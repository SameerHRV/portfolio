import { Hero } from "./_sections/hero";
import { Skills } from "./_sections/skills";
import { Projects } from "./_sections/projects";
import { Experience } from "./_sections/experience";
import { Testimonials } from "./_sections/testimonials";
import { Contact } from "./_sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact />
    </>
  );
}
