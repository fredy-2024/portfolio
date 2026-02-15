import { GraduationCap, ShieldCheck } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionHeading } from "../components/layout/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { timeline } from "../data/timeline";

export function TimelineSection() {
  return (
    <section id="timeline" className="py-20">
      <Container>
        <SectionHeading eyebrow="Journey" title="Education & experience timeline" />
        <div className="relative space-y-6 border-l border-white/15 pl-6">
          {timeline.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <article className="glass relative rounded-2xl p-6">
                <span className="absolute -left-[33px] top-7 grid h-6 w-6 place-items-center rounded-full border border-white/20 bg-slate-950 text-accent">
                  {item.type === "education" ? <GraduationCap size={14} /> : <ShieldCheck size={14} />}
                </span>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.period}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.organization}</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {item.details.map((detail) => (
                    <li key={detail}>• {detail}</li>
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
