# Akshai Thankachan — Developer Portfolio

A personal developer portfolio built with **React, TypeScript, and Tailwind CSS**. It showcases my engineering projects, technical interests, skills, and approach to building reliable software.

## Overview

I'm a Computer Science and Engineering student interested in backend engineering, applied AI/ML, and data-driven applications.

This portfolio presents selected projects through detailed case studies, highlighting the problems they address, their technical architecture, engineering decisions, and implementation details.

## Features

- **Multi-page portfolio** — Home, About, Work, Project Details, and Contact.
- **Responsive design** — Optimised for desktop, tablet, and mobile.
- **Dark and light themes** — Theme switching with persistent preference.
- **Project case studies** — Dedicated pages covering project context, architecture, technical decisions, and implementation.
- **Project filtering** — Browse projects by category and technology.
- **Resume access** — Downloadable PDF resume.
- **Contact section** — Contact form that opens the user's default email client.
- **Animations** — Subtle transitions and motion effects.
- **SEO foundations** — Page-specific metadata.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| Animations | Framer Motion |
| Icons | Lucide React |
| Deployment | Vercel |

## Featured Projects

### Querycraft

An AI-powered natural-language-to-SQL analytics application focused on generating, validating, and executing read-only SQL queries.

**Technologies:** Python, FastAPI, React, TypeScript, Gemini, SQLGlot, SQLite.

### EnerDome

A simulation-based smart-home energy analytics application that models appliance consumption, analyses usage patterns, and explores energy anomalies.

**Technologies:** Python, FastAPI, React, SQLite, Pandas.

## Project Structure

```text
portfolio/
├── public/
│   └── resume.pdf
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   ├── data/
│   │   ├── profile.ts
│   │   └── projects.ts
│   ├── hooks/
│   ├── pages/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/akxhai/Portfolio.git
cd Portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

Run TypeScript checks:

```bash
npm run lint
```

Generate the production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The production files are generated in the `dist/` directory.

## Deployment

The portfolio is configured for deployment on **Vercel**.

https://portfolio-omega-rosy-81.vercel.app

1. Import the GitHub repository into Vercel.
2. Select Vite as the framework preset.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Deploy.

Future iterations may introduce a headless CMS for managing project case studies and blog content without manually editing the frontend.

## Contact

- **Email:** akshaithankachan24@gmail.com
- **Location:** Kerala, India

---

*Designed and developed by Akshai Thankachan.*