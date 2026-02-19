# Sahasranshu Mishra - Professional Software Engineer Portfolio

A modern, high-performance, production-ready portfolio built with **React + TypeScript + Tailwind CSS + Framer Motion**.

## Features

- Corporate-grade UI and responsive layout
- Dark / Light theme toggle
- Smooth section animations with Framer Motion
- Skills dashboard with animated progress bars
- Experience, projects, certifications timeline, and contact form
- Lazy-loaded sections for performance optimization
- SEO-ready metadata
- Modular and scalable folder architecture

## Tech Stack

- React 18 + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons + React Icons compatible setup
- Vite build pipeline

## Folder Structure

```text
src/
  components/
    layout/
      Navbar.tsx
      ThemeToggle.tsx
      Footer.tsx
    sections/
      Hero.tsx
      About.tsx
      Skills.tsx
      Experience.tsx
      Projects.tsx
      Certifications.tsx
      Contact.tsx
    ui/
      SectionTitle.tsx
  data/
    portfolio.ts
  App.tsx
  main.tsx
  index.css
```

## Setup

```bash
npm install
npm run dev
```

## Build (Production)

```bash
npm run build
npm run preview
```

## Deployment Suggestions

### Vercel
1. Import the GitHub repo into Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`

### Netlify
1. Connect repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

## Performance & Quality Notes

- Lazy-loaded sections minimize initial bundle footprint.
- Reusable component architecture supports long-term scalability.
- Tailwind utility strategy keeps styles consistent and maintainable.
