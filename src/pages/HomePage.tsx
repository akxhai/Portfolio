import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { profile } from '@/src/data/profile';
import { projects } from '@/src/data/projects';
import { useSeo } from '@/src/hooks/useSeo';
import { ResilientImage } from '@/src/components/ResilientImage';
import { SectionHeading } from '@/src/components/SectionHeading';
import { ProjectCard } from '@/src/components/ProjectCard';

const capabilityColumns = [
  {
    label: 'Backend',
    value: 'Python · FastAPI · REST APIs',
  },
  {
    label: 'Frontend',
    value: 'React · TypeScript · Tailwind CSS',
  },
  {
    label: 'Data & AI/ML',
    value: 'SQL · SQLite · MongoDB · Pandas',
  },
  {
    label: 'Infrastructure',
    value: 'AWS · SQLGlot · Validation',
  },
];

export function HomePage() {
  useSeo({
    title: 'Akshai Thankachan — Software Engineer & AI/ML Portfolio',
    description:
      'Portfolio of Akshai Thankachan, a B.Tech CSE student at College of Engineering Kidangoor building backend systems, AI/ML workflows, and data-driven applications.',
  });

  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <div className="container-page">
      {/* Hero Split */}
      <section className="grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:py-24">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div>
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              College of Engineering Kidangoor · B.Tech CSE 2027
            </p>

            <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/work" className="btn-primary">
              <span>Explore work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={profile.resumePath}
              download="Akshai-Thankachan-Resume.pdf"
              className="btn-secondary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download resume</span>
            </a>
          </div>
        </div>

        <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] lg:col-span-5 lg:aspect-auto lg:h-full">
          <ResilientImage
            src={profile.images.hero}
            alt={profile.images.heroAlt}
            fallbackTitle={profile.name}
            loading="eager"
          />
        </div>
      </section>

      {/* Full-width Capabilities Strip */}
      <section
        aria-label="Core technical areas"
        className="grid gap-6 border-y border-[var(--border)] py-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        {capabilityColumns.map((item) => (
          <div key={item.label} className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {item.label}
            </span>
            <span className="text-sm font-medium text-[var(--text-primary)]">
              {item.value}
            </span>
          </div>
        ))}
      </section>

      {/* Featured Projects */}
      <section className="py-20 sm:py-24">
        <SectionHeading
          title="Selected work"
          description="Practical software systems focused on validation, reliability, and clear data workflows."
          actionLabel="View all projects"
          actionTo="/work"
        />

        <div className="mt-10 flex flex-col gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} featuredLayout />
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Open to internships and engineering conversations.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              Interested in backend engineering, applied AI/ML, and data-driven software roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn-primary">
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={`mailto:${profile.email}`} className="btn-secondary">
              <span>Email directly</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
