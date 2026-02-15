import { Container } from "../components/layout/Container";
import { SectionHeading } from "../components/layout/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { skillCategories } from "../data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technical capabilities"
          description="A focused stack across programming, web development, databases, and software engineering fundamentals."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.08} className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm text-slate-200"
                    >
                      <Icon className="text-accent" />
                      {skill.name}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
