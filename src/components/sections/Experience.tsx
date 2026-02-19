import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';

export function Experience() {
  return (
    <motion.section id="experience" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <SectionTitle title="Experience" />
      <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Software Engineer — Tata Consultancy Services (TCS)</h3>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Delivering software solutions in enterprise environments using Agile workflows, code reviews, reusable architecture patterns,
          and robust testing practices. Collaborating with cross-functional teams to align technical solutions with business outcomes.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Implemented modular components and APIs for maintainable systems.</li>
          <li>Followed secure coding and version-controlled development practices.</li>
          <li>Contributed to CI/CD-oriented delivery lifecycle and sprint ceremonies.</li>
        </ul>
      </article>
    </motion.section>
  );
}
