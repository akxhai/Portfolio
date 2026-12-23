import type { Profile } from '@/src/types/content';

export const profile: Profile = {
  name: 'Akshai Thankachan',
  shortRole: 'Computer Science Engineering Student',
  headline: 'Building reliable backends, applied AI tools, and data-driven software.',
  lead: 'B.Tech Computer Science and Engineering student at College of Engineering Kidangoor (Class of 2027). Focused on Python, FastAPI, React, TypeScript, and practical system reliability.',
  email: 'akshaithankachan24@gmail.com',
  location: 'Kerala, India',
  resumePath: '/resume.pdf',
  interests: [
    'AI/ML',
    'Software engineering',
    'Backend development',
    'Data-driven applications',
  ],
  aboutIntro: [
    'I am pursuing a B.Tech in Computer Science and Engineering at the College of Engineering Kidangoor, expecting to graduate in 2027.',
    'Most of my work sits where backend engineering meets applied data and AI. I care about turning ambiguous problems into clear schemas, predictable APIs, and interfaces that remain understandable under real usage.',
    'Rather than wrapping models in fragile demos, I spend time on the unglamorous layer that makes software dependable: input validation, read-only database guardrails, repeatable evaluation checks, and clean separation between logic and presentation.',
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'College of Engineering Kidangoor',
      period: 'Expected graduation 2027',
      focus: [
        'Data structures & algorithms',
        'Database management systems',
        'Operating systems & computer networks',
        'Software engineering & machine learning',
      ],
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'SQL', 'TypeScript'],
    },
    {
      category: 'Frontend',
      items: ['React', 'TypeScript'],
    },
    {
      category: 'Backend & APIs',
      items: ['FastAPI', 'REST API design', 'Validation schemas'],
    },
    {
      category: 'Data & AI/ML',
      items: ['Machine Learning', 'SQLite', 'MongoDB', 'Pandas'],
    },
    {
      category: 'Cloud & Tooling',
      items: ['AWS', 'SQLGlot', 'Git'],
    },
  ],
  experienceNote: {
    title: 'Independent & academic engineering',
    description:
      'Currently building end-to-end engineering projects alongside undergraduate coursework. Open to software engineering, backend, and AI/ML internships.',
    focusAreas: [
      'Designing safe natural-language-to-SQL pipelines with AST validation',
      'Modeling time-series appliance load behaviour and anomaly detection workflows',
      'Architecting modular FastAPI services paired with typed React frontends',
    ],
  },
  images: {
    hero: '/src/assets/images/hero_studio_workspace_1798021887324.jpg',
    heroAlt: 'Minimalist dark matte laptop workspace with subtle architectural lighting',
    about: '/src/assets/images/about_desk_editorial_1798021887337.jpg',
    aboutAlt: 'Monochrome editorial view of an engineering study desk with notebook and keyboard',
  },
};
