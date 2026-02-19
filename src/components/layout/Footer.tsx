export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-6 dark:border-slate-800">
      <div className="mx-auto flex w-full max-w-6xl justify-between px-4 text-sm text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Sahasranshu Mishra</p>
        <p>Built with React + TypeScript + Tailwind + Framer Motion</p>
      </div>
    </footer>
  );
}
