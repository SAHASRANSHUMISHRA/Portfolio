import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section id="hero" className="mx-auto grid w-full max-w-6xl gap-8 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pt-24">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-500">Software Engineer | TCS</p>
        <h1 className="text-4xl font-extrabold leading-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
          Sahasranshu Mishra
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          Building scalable, efficient and impactful software solutions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
            View Projects
          </a>
          <a href="#contact" className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900">
            Contact Me
          </a>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Engineering Snapshot</h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li>• Enterprise-grade coding practices with Agile delivery workflows</li>
          <li>• Strong focus on maintainability, performance, and clean architecture</li>
          <li>• Continuous learner across cloud, automation, and AI/ML</li>
        </ul>
      </motion.div>
    </section>
  );
}
