import { Container } from "../components/layout/Container";
import { SectionHeading } from "../components/layout/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { personalInfo } from "../data/profile";

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeading eyebrow="About" title="Building real products with strong fundamentals" />
        <Reveal className="glass rounded-2xl p-6 sm:p-8">
          <p className="text-slate-300">
            {personalInfo.title}. I focus on writing clear, maintainable code and solving real-world
            engineering problems through structured thinking. My current interests include full-stack web
            development, scalable systems, and competitive problem solving.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
