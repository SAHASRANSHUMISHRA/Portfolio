import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';

const About = lazy(() => import('./components/sections/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('./components/sections/Skills').then((m) => ({ default: m.Skills })));
const Experience = lazy(() => import('./components/sections/Experience').then((m) => ({ default: m.Experience })));
const Projects = lazy(() => import('./components/sections/Projects').then((m) => ({ default: m.Projects })));
const Certifications = lazy(() => import('./components/sections/Certifications').then((m) => ({ default: m.Certifications })));
const Contact = lazy(() => import('./components/sections/Contact').then((m) => ({ default: m.Contact })));

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={() => setTheme((p) => (p === 'dark' ? 'light' : 'dark'))} />
      <Hero />
      <Suspense fallback={<div className="px-4 py-10 text-center text-sm text-slate-500">Loading portfolio sections...</div>}>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </Suspense>
      <Footer />
    </div>
  );
}

export default App;
