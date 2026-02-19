import { Code2 } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const links = ['about', 'skills', 'experience', 'projects', 'certifications', 'contact'];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          <Code2 className="h-5 w-5 text-brand-500" />
          Sahasranshu Mishra
        </a>
        <div className="hidden gap-5 md:flex">
          {links.map((link) => (
            <a key={link} href={`#${link}`} className="text-sm font-medium capitalize text-slate-600 transition hover:text-brand-500 dark:text-slate-300">
              {link}
            </a>
          ))}
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </nav>
    </header>
  );
}
