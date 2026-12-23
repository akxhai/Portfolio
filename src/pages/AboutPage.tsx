import { Download, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '@/src/data/profile';
import { useSeo } from '@/src/hooks/useSeo';
import { ResilientImage } from '@/src/components/ResilientImage';
import { SectionHeading } from '@/src/components/SectionHeading';

export function AboutPage() {
  useSeo({
    title: 'About',
    description:
      'Education, technical capabilities, and engineering focus of Akshai Thankachan, B.Tech Computer Science student at College of Engineering Kidangoor.',
  });

  return (
    <div className="container-page py-14 sm:py-20">
      <section className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div>
            <SectionHeading as="h1" title="About" />
            <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.aboutIntro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.resumePath}
              download="Akshai-Thankachan-Resume.pdf"
              className="btn-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download resume</span>
            </a>
            <Link to="/work" className="btn-secondary">
              <span>View projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] lg:col-span-5 lg:aspect-auto lg:h-full">
          <ResilientImage
            src={profile.images.about}
            alt={profile.images.aboutAlt}
            fallbackTitle="Engineering notes and workspace"
            loading="eager"
          />
        </div>
      </section>

      {/* Education */}
      <section className="mt-20 border-t border-[var(--border)] pt-14">
        <SectionHeading title="Education" />
        <div className="mt-8">
          {profile.education.map((entry) => (
            <div
              key={entry.institution}
              className="grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:grid-cols-12 sm:p-8"
            >
              <div className="sm:col-span-4">
                <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {entry.period}
                </p>
                <p className="mt-2 text-sm font-medium text-[var(--accent-text)]">
                  {entry.institution}
                </p>
              </div>
              <div className="sm:col-span-8">
                <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                  {entry.degree}
                </h3>
                <ul className="mt-4 grid gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                  {entry.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mt-20 border-t border-[var(--border)] pt-14">
        <SectionHeading
          title="Technical capabilities"
          description="Core technologies and tools used across backend development, data workflows, and web applications."
        />

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((group) => (
            <div
              key={group.category}
              className="border-t border-[var(--border)] pt-5"
            >
              <h3 className="font-mono text-xs text-[var(--text-muted)]">
                {group.category}
              </h3>
              <p className="mt-3 text-base font-medium leading-relaxed text-[var(--text-primary)]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience / Practice */}
      <section className="mt-20 border-t border-[var(--border)] pt-14">
        <SectionHeading title="Experience & focus" />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-xl font-semibold text-[var(--text-primary)]">
              {profile.experienceNote.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {profile.experienceNote.description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {profile.experienceNote.focusAreas.map((area) => (
                <li
                  key={area}
                  className="py-4 text-sm leading-relaxed text-[var(--text-primary)]"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
