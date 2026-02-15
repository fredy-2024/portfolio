import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <Container className="flex flex-col gap-2 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Fredy Khattiya Deori</p>
        <p>Built with React, TypeScript, Tailwind, and Framer Motion.</p>
      </Container>
    </footer>
  );
}
