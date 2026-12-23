import { Link } from 'react-router-dom';
import { Download, Moon, Sun } from 'lucide-react';
import { profile } from '@/src/data/profile';
import type { Theme } from '@/src/hooks/useTheme';

interface FooterProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-[var(--border)] py-12">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {profile.location} ·{' '}
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              {profile.email}
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]"
        >
          <Link to="/work" className="whitespace-nowrap transition-colors hover:text-[var(--text-primary)]">
            Work
          </Link>
          <Link to="/about" className="whitespace-nowrap transition-colors hover:text-[var(--text-primary)]">
            About
          </Link>
          <Link to="/contact" className="whitespace-nowrap transition-colors hover:text-[var(--text-primary)]">
            Contact
          </Link>
          <a
            href={profile.resumePath}
            download="Akshai-Thankachan-Resume.pdf"
            className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[var(--accent-text)]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light theme</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark theme</span>
              </>
            )}
          </button>
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
            © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
