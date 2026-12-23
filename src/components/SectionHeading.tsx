import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  title,
  description,
  actionLabel,
  actionTo,
  as = 'h2',
}: SectionHeadingProps) {
  const Tag = as;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <Tag
          className={
            as === 'h1'
              ? 'text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-[1.1]'
              : 'text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl'
          }
        >
          {title}
        </Tag>
        {description ? (
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        ) : null}
      </div>

      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}
