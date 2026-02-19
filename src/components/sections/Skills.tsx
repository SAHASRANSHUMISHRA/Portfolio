import { motion } from 'framer-motion';
import { skills } from '../../data/portfolio';
import { SectionTitle } from '../ui/SectionTitle';

export function Skills() {
  return (
    <motion.section id="skills" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <SectionTitle title="Skills Dashboard" subtitle="Advanced technical capability across software engineering stack." />
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((skill, i) => (
          <article key={skill.name} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">{skill.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{skill.category}</p>
              </div>
              <span className="text-sm font-semibold text-brand-500">{skill.level}%</span>
            </div>
            <div className="h-2 rounded bg-slate-200 dark:bg-slate-700">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.03 }}
                className="h-2 rounded bg-brand-500"
              />
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
