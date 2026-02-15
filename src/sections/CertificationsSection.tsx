import { Award } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionHeading } from "../components/layout/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { certifications } from "../data/certifications";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20">
      <Container>
        <SectionHeading eyebrow="Certifications" title="Professional validation" />
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal key={cert.name} delay={index * 0.08}>
              <article className="glass rounded-2xl p-6">
                <div className="mb-4 inline-flex rounded-full bg-accent/20 p-2 text-accent">
                  <Award size={18} />
                </div>
                <h3 className="text-lg font-semibold text-white">{cert.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{cert.issuer}</p>
                <p className="text-sm text-slate-400">{cert.date}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
