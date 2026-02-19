import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';

export function Contact() {
  return (
    <motion.section id="contact" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <SectionTitle title="Contact" subtitle="Let’s connect to build high-impact software." />
      <div className="grid gap-6 md:grid-cols-2">
        <form className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
          <input className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950" placeholder="Your name" />
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
          <input type="email" className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950" placeholder="you@example.com" />
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
          <textarea rows={4} className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950" placeholder="Tell me about your project" />
          <button type="submit" className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500">Send Message</button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-slate-600 dark:text-slate-300">Available for professional collaborations, product engineering engagements, and technical discussions.</p>
          <div className="mt-6 space-y-3">
            <a href="mailto:sahasranshumishra700@gmail.com" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600"><Mail className="h-4 w-4" />sahasranshumishra700@gmail.com</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-brand-600"><Linkedin className="h-4 w-4" />LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-brand-600"><Github className="h-4 w-4" />GitHub</a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
