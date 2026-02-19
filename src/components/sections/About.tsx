import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';

export function About() {
  return (
    <motion.section id="about" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <SectionTitle title="About Me" />
      <p className="max-w-4xl text-slate-600 dark:text-slate-300">
        I am a Software Engineer at Tata Consultancy Services (TCS) with a growth-oriented mindset and strong corporate work ethics.
        I enjoy solving business problems with thoughtful software engineering, collaborative communication, and structured execution.
        My approach combines clean code, ownership, and continuous upskilling to deliver reliable, scalable solutions.
      </p>
    </motion.section>
  );
}
