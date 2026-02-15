import { Github, Linkedin, Mail } from "lucide-react";
import type { FormEvent } from "react";
import type { ReactNode } from "react";
import { Container } from "../components/layout/Container";
import { SectionHeading } from "../components/layout/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { personalInfo } from "../data/profile";

const iconMap: Record<string, ReactNode> = {
  GitHub: <Github size={18} />,
  LinkedIn: <Linkedin size={18} />,
  LeetCode: <span className="text-sm font-bold">LC</span>,
};

export function ContactSection() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const subject = `Portfolio inquiry from ${name || "Website Visitor"}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let us build something meaningful"
          description="Open to software engineering opportunities, collaborations, and project discussions."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="glass rounded-2xl p-6">
            <p className="text-slate-300">Reach out directly via email or social profiles.</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
            >
              <Mail size={16} />
              {personalInfo.email}
            </a>
            <ul className="mt-6 space-y-3">
              {personalInfo.socials.map((social) => (
                <li key={social.label}>
                  <a
                    className="inline-flex items-center gap-3 text-slate-300 transition hover:text-white"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {iconMap[social.label]}
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="glass rounded-2xl p-6">
            <form className="space-y-4" aria-label="Contact form" onSubmit={handleSubmit}>
              <label className="block text-sm text-slate-300" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
                placeholder="Your name"
                required
              />
              <label className="block text-sm text-slate-300" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
                placeholder="your@email.com"
                required
              />
              <label className="block text-sm text-slate-300" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
                placeholder="Tell me about your project"
                required
              />
              <button
                type="submit"
                className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent-soft"
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
