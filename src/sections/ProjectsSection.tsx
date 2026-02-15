import { ArrowUpRight } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionHeading } from "../components/layout/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { projects } from "../data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Selected builds"
          description="Projects that reflect end-to-end thinking, clean architecture, and problem-solving focus."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              <article className="group glass h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-accent/60">
                <div className="mb-4 inline-flex rounded-full bg-accent/20 p-2 text-accent">
                  <ArrowUpRight size={18} />
                </div>
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li key={tech} className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200">
                      {tech}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>• {highlight}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
