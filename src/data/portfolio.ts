import type { Project, Skill, TimelineItem } from '../types';

export const skills: Skill[] = [
  { name: 'Python', level: 92, category: 'Programming' },
  { name: 'Java', level: 84, category: 'Programming' },
  { name: 'JavaScript', level: 88, category: 'Programming' },
  { name: 'TypeScript', level: 82, category: 'Programming' },
  { name: 'React', level: 90, category: 'Web' },
  { name: 'Node.js', level: 84, category: 'Web' },
  { name: 'Express', level: 80, category: 'Web' },
  { name: 'REST APIs', level: 89, category: 'Backend' },
  { name: 'SQL', level: 83, category: 'Backend' },
  { name: 'MongoDB', level: 81, category: 'Backend' },
  { name: 'Git / GitHub', level: 90, category: 'DevOps' },
  { name: 'CI/CD', level: 74, category: 'DevOps' },
  { name: 'Cloud Basics', level: 72, category: 'Cloud' },
  { name: 'Problem Solving + DSA', level: 86, category: 'Engineering' }
];

export const projects: Project[] = [
  {
    title: 'Enterprise Workforce Portal',
    description: 'Full-stack internal portal to streamline employee workflow approvals and reporting dashboards.',
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    github: 'https://github.com/sahasranshu/workforce-portal',
    live: 'https://workforce-portal-demo.vercel.app'
  },
  {
    title: 'Secure REST API Gateway',
    description: 'Role-based API system with JWT auth, request validation, rate limiting, and observability hooks.',
    stack: ['Express', 'TypeScript', 'PostgreSQL', 'Redis'],
    github: 'https://github.com/sahasranshu/rest-api-gateway',
    live: 'https://api-gateway-demo.onrender.com'
  },
  {
    title: 'QA Automation Toolkit',
    description: 'Automation utility for validating regression suites and generating concise quality reports.',
    stack: ['Python', 'PyTest', 'Selenium', 'GitHub Actions'],
    github: 'https://github.com/sahasranshu/qa-automation-toolkit',
    live: 'https://github.com/sahasranshu/qa-automation-toolkit'
  },
  {
    title: 'Data Processing Engine',
    description: 'High-throughput ETL processing service for parsing large CSV/JSON files and generating analytics output.',
    stack: ['Python', 'Pandas', 'FastAPI', 'Docker'],
    github: 'https://github.com/sahasranshu/data-processing-engine',
    live: 'https://data-engine-demo.vercel.app'
  },
  {
    title: 'Fraud Intelligence ML Suite',
    description: 'Machine-learning project to identify fraud patterns using supervised models and explainable metrics.',
    stack: ['Python', 'scikit-learn', 'NumPy', 'Matplotlib'],
    github: 'https://github.com/sahasranshu/fraud-ml-suite',
    live: 'https://fraud-ml-suite.streamlit.app'
  }
];

export const certifications: TimelineItem[] = [
  { year: '2026', title: 'TCS Agile Delivery & Engineering Excellence', issuer: 'Tata Consultancy Services' },
  { year: '2025', title: 'TCS Secure Coding & API Governance', issuer: 'Tata Consultancy Services' },
  { year: '2024', title: 'The Joy of Computing Using Python (Elite + Silver)', issuer: 'NPTEL' },
  { year: '2024', title: 'Advanced React + TypeScript', issuer: 'Coursera' },
  { year: '2024', title: 'CI/CD for Modern Applications', issuer: 'Udemy' }
];
