export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
  imageAlt: string;
  year: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Yashavantha V',
  shortBrand: 'Yashavantha V',
  role: 'B.Tech Computer Science (AI & ML) Student | Aspiring Software & AI Developer',
  bio: 'Passionate about building fast, accessible full-stack web applications and practical AI-powered tools. Currently pursuing my undergraduate degree at REVA University in Bengaluru while turning complex software ideas into clean, reliable user experiences.',
  location: 'Bengaluru, Karnataka, India',
  email: 'yashureignsclk@gmail.com',
  githubUrl: 'https://github.com/yashureignsclk-web',
  linkedinUrl: 'https://www.linkedin.com/in/yashureignsclk',
  resumeUrl: '/resume.pdf',
  heroImageUrl: '/src/assets/images/hero_developer_workspace_1796377354620.jpg',
  heroImageAlt:
    'Minimalist software and AI developer desk workspace with a laptop displaying clean interface wireframes',
} as const;

export const EDUCATION_DATA = {
  degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
  university: 'REVA University, Bengaluru',
  period: '2025 – 2029',
  location: 'Bengaluru, Karnataka',
  coursework: [
    'Data Structures',
    'Web Development',
    'Python Programming',
    'Artificial Intelligence',
    'Database Management Systems',
  ],
  highlights: [
    {
      title: 'Full-Stack Web Engineering',
      detail:
        'Applying component-driven React, TypeScript, and SQL database modeling to build responsive production web applications.',
    },
    {
      title: 'Applied AI & Problem Solving',
      detail:
        'Exploring prompt engineering, structured LLM workflows, and algorithmic foundations alongside core Python programming.',
    },
    {
      title: 'Project-Driven Learning',
      detail:
        'Continuously shipping open-source repositories and experimenting with modern cloud platforms such as Supabase and Vercel.',
    },
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core languages for web interfaces, backend logic, and database queries.',
    items: [
      { name: 'Python', context: 'AI & scripting' },
      { name: 'JavaScript', context: 'ES2022+ web logic' },
      { name: 'TypeScript', context: 'Type-safe architecture' },
      { name: 'SQL', context: 'Relational querying' },
      { name: 'HTML5', context: 'Semantic markup' },
      { name: 'CSS3', context: 'Responsive layouts' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    summary: 'Modern frontend stack for building modular, high-speed interfaces.',
    items: [
      { name: 'React', context: 'Component architecture' },
      { name: 'Tailwind CSS', context: 'Design systems' },
      { name: 'Vite', context: 'Fast build tooling' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    summary: 'Version control, cloud databases, deployment, and AI development environments.',
    items: [
      { name: 'Git', context: 'Source tracking' },
      { name: 'GitHub', context: 'Code collaboration' },
      { name: 'Google AI Studio', context: 'AI prototyping' },
      { name: 'Google Antigravity', context: 'Agentic workflows' },
      { name: 'Supabase', context: 'Auth & Postgres' },
      { name: 'Vercel', context: 'Edge deployment' },
    ],
  },
];

/**
 * Edit this array to add or update portfolio projects.
 * Adding a `liveUrl` will link "Live Demo" directly to your hosted deployment;
 * leaving `liveUrl` undefined opens an interactive preview modal inside the portfolio.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'serene-focus',
    title: 'Serene Focus — To-Do List Web Application',
    subtitle: 'Full-Stack Productivity Application',
    description:
      'A calm, structured task management web application designed to keep daily workflows organized without visual clutter. Built with persistent cloud storage, nested subtasks, priority classification, and real-time progress tracking.',
    highlights: [
      'Task tracking with instant status updates',
      'Nested subtasks and priority classification',
      'Visual completion progress indicators',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    githubUrl: 'https://github.com/yashureignsclk-web/TO-DO-LIST',
    imageUrl: '/src/assets/images/project_serene_focus_1796377355738.jpg',
    imageAlt: 'Laptop displaying the Serene Focus task management interface',
    year: '2026',
  },
  {
    id: 'ai-study-companion',
    title: 'PromptCraft — AI Study & Snippet Organizer',
    subtitle: 'Customizable Showcase Slot · Easy to Edit',
    description:
      'An extensible AI-assisted study companion template for organizing Computer Science coursework notes, prompt templates, and Python snippets with fast local search and clean markdown formatting.',
    highlights: [
      'Structured coursework & code snippet library',
      'AI-ready prompt templates for study workflows',
      'Clean responsive layout ready for custom expansion',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Google AI Studio'],
    githubUrl: 'https://github.com/yashureignsclk-web',
    imageUrl: '/src/assets/images/project_ai_workflow_1796377356787.jpg',
    imageAlt: 'Geometric aluminum and cobalt glass sculpture representing AI workflow architecture',
    year: '2026',
  },
];

export const RESUME_SUMMARY = {
  headline: 'Undergraduate Computer Science (AI & ML) Builder',
  updated: '2026',
  blocks: [
    {
      label: 'Education',
      primary: 'B.Tech CSE (AI & ML) · REVA University, Bengaluru',
      secondary: '2025 – 2029 · Data Structures, AI, DBMS, Web Development, Python',
    },
    {
      label: 'Primary Stack',
      primary: 'React, TypeScript, Tailwind CSS, Python & Supabase',
      secondary: 'Vite, SQL, Git/GitHub, Google AI Studio, Vercel',
    },
    {
      label: 'Featured Work',
      primary: 'Serene Focus — To-Do List Web Application',
      secondary: 'Task tracking, subtasks, priority tags & progress indicators',
    },
    {
      label: 'Focus Areas',
      primary: 'Full-Stack Web Development & Applied AI Tools',
      secondary: 'Open to internships, collaborative builds & technical hackathons',
    },
  ],
} as const;
