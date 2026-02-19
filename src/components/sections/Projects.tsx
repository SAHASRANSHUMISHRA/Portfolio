import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../../data/portfolio';
import { SectionTitle } from '../ui/SectionTitle';

export function Projects() {
  return (
    <motion.section id="projects" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <SectionTitle title="Project Showcase" subtitle="Real-world software implementations across web, API, automation, and ML." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-5 flex gap-4">
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
