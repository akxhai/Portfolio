import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/src/types/content';
import { ResilientImage } from '@/src/components/ResilientImage';

interface ProjectCardProps {
  project: Project;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, featuredLayout = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)] ${
        featuredLayout ? 'lg:grid lg:grid-cols-12 lg:items-stretch' : ''
      }`}
    >
      <Link
        to={`/work/${project.slug}`}
        className={`relative block overflow-hidden bg-[var(--surface-subtle)] ${
          featuredLayout ? 'aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:h-full' : 'aspect-[16/9]'
        }`}
        aria-label={`Read case study for ${project.title}`}
      >
        <ResilientImage
          src={project.coverImage}
          alt={project.coverAlt}
          fallbackTitle={project.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div
        className={`flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8 ${
          featuredLayout ? 'lg:col-span-5' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] tabular-nums">
            <span>{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            <Link
              to={`/work/${project.slug}`}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]/90">
            {project.subtitle}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-4">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            {project.stack.join(' · ')}
          </p>

          <Link
            to={`/work/${project.slug}`}
            className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)]"
          >
            <span>Read case study</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
