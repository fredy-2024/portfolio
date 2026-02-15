import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useMemo, useState } from "react";
import { personalInfo } from "../data/profile";
import { Container } from "../components/layout/Container";

export function HeroSection() {
  const photoCandidates = useMemo(
    () => [personalInfo.photo, "/profile-photo.png", "/profile-photo.jpeg", "/profile-photo.webp"],
    [],
  );
  const [photoIndex, setPhotoIndex] = useState(0);
  const [photoFailed, setPhotoFailed] = useState(false);
  const initials = personalInfo.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const handleImageError = () => {
    if (photoIndex < photoCandidates.length - 1) {
      setPhotoIndex((current) => current + 1);
      return;
    }
    setPhotoFailed(true);
  };

  return (
    <section id="hero" className="relative overflow-hidden pb-20 pt-36 sm:pt-40">
      <Container>
        <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid items-center gap-10 lg:grid-cols-[1fr_auto]"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Aspiring Software Engineer</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-6xl">
              {personalInfo.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">{personalInfo.summary}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent-soft"
              >
                View Projects <ArrowRight size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/20"
              >
                Contact Me <Mail size={16} />
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs lg:mx-0">
            {photoFailed ? (
              <div className="flex aspect-square w-full items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-5xl font-bold text-slate-200 shadow-2xl">
                {initials}
              </div>
            ) : (
              <img
                src={photoCandidates[photoIndex]}
                alt={`${personalInfo.name} profile photo`}
                className="aspect-square w-full rounded-3xl border border-white/20 object-cover shadow-2xl"
                loading="eager"
                onError={handleImageError}
              />
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
