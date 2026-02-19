import { motion } from 'framer-motion';
import { certifications } from '../../data/portfolio';
import { SectionTitle } from '../ui/SectionTitle';

export function Certifications() {
  return (
    <motion.section id="certifications" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <SectionTitle title="Certifications & Learning Journey" />
      <div className="space-y-4 border-l-2 border-brand-500/60 pl-6">
        {certifications.map((item) => (
          <article key={`${item.year}-${item.title}`} className="relative rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <span className="absolute -left-[34px] top-5 h-3 w-3 rounded-full bg-brand-500" />
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-500">{item.year}</p>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{item.issuer}</p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
