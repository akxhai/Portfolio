import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { getProjectBySlug, projects } from '@/src/data/projects';
import { useSeo } from '@/src/hooks/useSeo';
import { ResilientImage } from '@/src/components/ResilientImage';

export function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  useSeo({
    title: project ? project.title : 'Project not found',
    description: project
      ? project.summary
      : 'The requested project case study could not be found.',
  });

  if (!project) {
    return (
      <div className="container-page py-24 text-center">
        <p className="font-mono text-xs text-[var(--text-muted)]">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Project not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[var(--text-secondary)]">
          This case study does not exist or may have been moved.
        </p>
        <Link to="/work" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to work</span>
        </Link>
      </div>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="container-page py-12 sm:py-16">
      <Link
        to="/work"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All projects</span>
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] tabular-nums">
          <span>{project.index}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-xl font-medium text-[var(--text-primary)]/90">
          {project.subtitle}
        </p>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>
      </header>

      <div className="mt-10 aspect-[16/9] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        <ResilientImage
          src={project.coverImage}
          alt={project.coverAlt}
          fallbackTitle={project.title}
          loading="eager"
        />
      </div>

      {/* Metadata Grid */}
      <div className="mt-10 grid gap-6 border-y border-[var(--border)] py-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">Role</p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
            {project.role}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">Year</p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)] tabular-nums">
            {project.year}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">Stack</p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
            {project.stack.join(' · ')}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">Focus</p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
            {project.tags.join(' · ')}
          </p>
        </div>
      </div>

      {/* Problem & Approach */}
      <section className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Problem context
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.problem}
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            System approach
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Pipeline / Architecture */}
      <section className="mt-20 border-t border-[var(--border)] pt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Architecture overview
        </h2>
        <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {project.architecture.map((stage) => (
            <div
              key={stage.title}
              className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <h3 className="text-base font-semibold text-[var(--text-primary)] sm:col-span-4">
                {stage.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-8">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Decisions */}
      <section className="mt-20">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Key engineering decisions
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {project.engineeringDecisions.map((decision) => (
            <div
              key={decision.label}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {decision.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {decision.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Validation & Safety */}
      <section className="mt-20 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Validation & reliability guardrails
          </h2>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {project.securityOrValidation.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Takeaways */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          What this project reinforced
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {project.learnings.map((learning) => (
            <li
              key={learning}
              className="text-base leading-relaxed text-[var(--text-secondary)]"
            >
              {learning}
            </li>
          ))}
        </ul>
      </section>

      {/* Next Project Navigation */}
      {nextProject && nextProject.slug !== project.slug ? (
        <nav
          aria-label="Next case study"
          className="mt-20 border-t border-[var(--border)] pt-10"
        >
          <p className="font-mono text-xs text-[var(--text-muted)]">Next project</p>
          <Link
            to={`/work/${nextProject.slug}`}
            className="group mt-3 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)] sm:text-3xl">
                {nextProject.title}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {nextProject.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)]">
              <span>Read case study</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
