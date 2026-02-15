# Fredy Portfolio (React + TypeScript + Vite)

Modern, recruiter-focused portfolio website with:
- React + TypeScript (Vite)
- Tailwind CSS
- Framer Motion animations
- Responsive layout
- Smooth-scroll navigation
- Dark mode toggle
- Glassmorphism + modern UI

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Folder structure

```text
src/
  components/
    layout/
      Container.tsx
      Footer.tsx
      Navbar.tsx
      SectionHeading.tsx
    ui/
      Reveal.tsx
      ThemeToggle.tsx
  data/
    certifications.ts
    profile.ts
    projects.ts
    skills.ts
    timeline.ts
  hooks/
    useTheme.ts
  sections/
    AboutSection.tsx
    CertificationsSection.tsx
    ContactSection.tsx
    HeroSection.tsx
    ProjectsSection.tsx
    SkillsSection.tsx
    TimelineSection.tsx
  types/
    portfolio.ts
  App.tsx
  index.css
  main.tsx
tailwind.config.js
postcss.config.js
```
