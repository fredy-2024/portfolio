import { motion } from "framer-motion";
import { Container } from "./Container";
import { ThemeToggle } from "../ui/ThemeToggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  isDark: boolean;
  onThemeToggle: () => void;
}

export function Navbar({ isDark, onThemeToggle }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Container className="pt-4">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="glass flex items-center justify-between rounded-2xl px-4 py-3"
          aria-label="Main navigation"
        >
          <a href="#hero" className="text-sm font-semibold tracking-[0.2em] text-slate-100">
            FREDY.DEV
          </a>
          <ul className="hidden gap-6 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="text-sm text-slate-300 transition hover:text-white" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
        </motion.nav>
      </Container>
    </header>
  );
}
