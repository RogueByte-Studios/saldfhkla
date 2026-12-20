import { useState, type FormEvent } from 'react';
import { STUDIO_EMAIL, STUDIO_LOGO, type PageId } from '../data/studio';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

const NEWSLETTER_KEY = 'roguebyte_newsletter_email';

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribedEmail(trimmed);
    setEmail('');
    try {
      localStorage.setItem(NEWSLETTER_KEY, trimmed);
    } catch {
      // ignore storage restrictions
    }
  };

  return (
    <footer className="border-t border-rb-border bg-rb-surface/60">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-white/25 to-white/10 p-1">
                <img
                  src={STUDIO_LOGO}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-rb-text">
                RogueByte Studios
              </span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-rb-muted">
              Independent game studio crafting immersive, story-driven horror and mystery worlds for
              PC and mobile platforms.
            </p>
          </div>

          {/* Studio links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-rb-text">Studio</h3>
            <ul className="mt-4 space-y-3 text-sm text-rb-muted">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="transition-colors hover:text-rb-text"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="transition-colors hover:text-rb-text"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="transition-colors hover:text-rb-text"
                >
                  Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('partners')}
                  className="transition-colors hover:text-rb-text"
                >
                  Partners
                </button>
              </li>
            </ul>
          </div>

          {/* Connect links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-rb-text">Connect</h3>
            <ul className="mt-4 space-y-3 text-sm text-rb-muted">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="transition-colors hover:text-rb-text"
                >
                  Contact
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="transition-colors hover:text-rb-text"
                >
                  Email Studio
                </a>
              </li>
              <li>
                <a
                  href="https://roguebytestudios.macaly.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-rb-text"
                >
                  Original Site
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-rb-text">Dev Updates</h3>
            <p className="mt-4 text-sm leading-relaxed text-rb-muted">
              Receive occasional announcements on playable builds, reveals, and studio notes.
            </p>
            {subscribedEmail ? (
              <div className="mt-4 rounded-lg border border-rb-border bg-rb-panel px-4 py-3 text-sm text-rb-text">
                Subscribed locally with{' '}
                <span className="font-medium text-rb-accent">{subscribedEmail}</span>.
                <button
                  type="button"
                  onClick={() => {
                    setSubscribedEmail(null);
                    try {
                      localStorage.removeItem(NEWSLETTER_KEY);
                    } catch {
                      // ignore
                    }
                  }}
                  className="ml-2 text-xs text-rb-muted underline transition-colors hover:text-rb-text"
                >
                  Change
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <div className="flex gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 rounded-lg border border-rb-border bg-rb-bg px-3.5 py-2.5 text-sm text-rb-text placeholder:text-rb-subtle transition-colors focus:border-rb-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-rb-accent px-4 py-2.5 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
                  >
                    Join
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-rb-border pt-8 text-xs text-rb-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 RogueByte Studios. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-rb-text"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-rb-text"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
