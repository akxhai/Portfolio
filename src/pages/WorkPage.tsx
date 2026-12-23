import { useMemo, useState } from 'react';
import { projects } from '@/src/data/projects';
import { useSeo } from '@/src/hooks/useSeo';
import { SectionHeading } from '@/src/components/SectionHeading';
import { ProjectCard } from '@/src/components/ProjectCard';

const filterOptions = ['All', 'AI/ML', 'Data Analytics', 'FastAPI', 'React', 'SQLite'];

export function WorkPage() {
  useSeo({
    title: 'Work',
    description:
      'Case studies of software engineering projects including Querycraft (NL-to-SQL analytics) and EnerDome (smart-home energy analytics).',
  });

  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter(
      (project) =>
        project.category === activeFilter ||
        project.stack.some((item) => item.toLowerCase() === activeFilter.toLowerCase()),
    );
  }, [activeFilter]);

  return (
    <div className="container-page py-14 sm:py-20">
      <SectionHeading
        as="h1"
        title="Work"
        description="Selected engineering projects exploring backend reliability, applied AI safety, and time-series data analytics."
      />

      {/* Interactive Filter Segmented Bar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-[var(--border)] py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category or technology"
          className="flex flex-wrap items-center gap-1.5"
        >
          {filterOptions.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option)}
                className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="shrink-0 font-mono text-xs text-[var(--text-muted)] tabular-nums"
        >
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="mt-10 flex flex-col gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} featuredLayout />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="text-base font-medium text-[var(--text-primary)]">
            No projects match “{activeFilter}”.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('All')}
            className="btn-secondary mt-4"
          >
            Reset filter
          </button>
        </div>
      )}
    </div>
  );
}
