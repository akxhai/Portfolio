import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { profile } from '@/src/data/profile';
import { useSeo } from '@/src/hooks/useSeo';
import { SectionHeading } from '@/src/components/SectionHeading';

export function ContactPage() {
  useSeo({
    title: 'Contact',
    description:
      'Get in touch with Akshai Thankachan for software engineering, backend, and AI/ML opportunities.',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [draftLink, setDraftLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      setDraftLink(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      setDraftLink(null);
      return;
    }

    setError(null);
    const subject = encodeURIComponent(`Portfolio inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );
    const mailto = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setDraftLink(mailto);
  };

  return (
    <div className="container-page py-14 sm:py-20">
      <SectionHeading
        as="h1"
        title="Contact"
        description="Open to software engineering, backend development, and AI/ML internships or project collaborations."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        {/* Direct Contact Column */}
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="border-t border-[var(--border)] pt-6">
            <p className="font-mono text-xs text-[var(--text-muted)]">Email</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block break-all text-lg font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary mt-4 text-xs"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <div className="border-t border-[var(--border)] pt-6">
            <p className="font-mono text-xs text-[var(--text-muted)]">Education</p>
            <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
              College of Engineering Kidangoor
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              B.Tech Computer Science and Engineering · Expected 2027
            </p>
          </div>

          <div className="border-t border-[var(--border)] pt-6">
            <p className="font-mono text-xs text-[var(--text-muted)]">Resume</p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Download a concise PDF overview of education, technical skills, and projects.
            </p>
            <a
              href={profile.resumePath}
              download="Akshai-Thankachan-Resume.pdf"
              className="btn-secondary mt-4 text-xs"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Message Draft Form */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Prepare an email message
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            This static portfolio does not store form submissions on a server. Submitting prepares a pre-filled email draft for your mail client.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setDraftLink(null);
                }}
                className="mt-2 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-text)] focus:outline-none"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setDraftLink(null);
                }}
                className="mt-2 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-text)] focus:outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setDraftLink(null);
                }}
                className="mt-2 w-full resize-y rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-text)] focus:outline-none"
                placeholder="Share a quick note about the role, project, or question."
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm font-medium text-amber-600 dark:text-amber-400">
                {error}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button type="submit" className="btn-primary">
                Prepare email draft
              </button>

              {draftLink ? (
                <a href={draftLink} className="btn-secondary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in mail client</span>
                </a>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
