import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSeo } from '@/src/hooks/useSeo';

export function NotFoundPage() {
  useSeo({
    title: 'Page not found',
    description: 'The requested page could not be found on this portfolio.',
  });

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
        The route you visited does not exist. You can head back to the home page or browse selected projects.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link to="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back home</span>
        </Link>
        <Link to="/work" className="btn-secondary">
          <span>View work</span>
        </Link>
      </div>
    </div>
  );
}
