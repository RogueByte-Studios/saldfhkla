import { Eye, EyeOff, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STUDIO_EMAIL, type StudioProject, type TeamMember } from '../data/studio';
import { WorldVisual } from './WorldVisual';

interface ProjectModalProps {
  project: StudioProject | null;
  onClose: () => void;
  onContact: () => void;
}

export function ProjectModal({ project, onClose, onContact }: ProjectModalProps) {
  const [revealRedacted, setRevealRedacted] = useState(false);

  useEffect(() => {
    setRevealRedacted(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-rb-border bg-rb-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-rb-bg/80 text-rb-text backdrop-blur-sm transition-colors hover:bg-rb-panel"
        >
          <X className="h-5 w-5" />
        </button>

        <WorldVisual variant={project.visualVariant} title={project.title} />

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-rb-muted">
            <span className="font-mono tabular-nums text-rb-accent">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
            <span aria-hidden="true">·</span>
            <span>{project.genre}</span>
            <span aria-hidden="true">·</span>
            <span>{project.platforms.join(' / ')}</span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-rb-text sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mt-2 text-base font-medium text-rb-accent">{project.tagline}</p>

          <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-rb-muted">
            {project.storyNotes}
          </p>

          {project.redactedLines && (
            <div className="mt-6 rounded-xl border border-rb-border bg-rb-bg p-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-sm font-semibold text-rb-text">
                  Archived Concept Notes
                </h3>
                <button
                  type="button"
                  onClick={() => setRevealRedacted((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-lg border border-rb-border px-3 py-1.5 text-xs font-medium text-rb-text whitespace-nowrap transition-colors hover:border-rb-border-strong hover:bg-rb-surface"
                >
                  {revealRedacted ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      Hide Notes
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      Reveal Notes
                    </>
                  )}
                </button>
              </div>
              <div className="mt-4 space-y-2.5 text-sm">
                {project.redactedLines.map((line, i) => (
                  <p
                    key={i}
                    className={`rounded px-2.5 py-2 transition-colors ${
                      revealRedacted
                        ? 'bg-rb-surface text-rb-text'
                        : 'select-none bg-rb-panel text-rb-panel'
                    }`}
                    aria-hidden={!revealRedacted}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 border-t border-rb-border pt-6">
            <h3 className="font-display text-sm font-semibold text-rb-text">Design Pillars</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="border-t border-rb-border/60 pt-3 text-sm leading-relaxed text-rb-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rb-border pt-6">
            <div className="text-xs text-rb-muted">
              <span>{project.universe}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{project.releaseWindow}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-rb-border px-4 py-2 text-sm font-medium text-rb-text whitespace-nowrap transition-colors hover:bg-rb-panel"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContact();
                }}
                className="rounded-lg bg-rb-accent px-4 py-2 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
              >
                Ask About Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface TeamModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export function TeamModal({ member, onClose }: TeamModalProps) {
  useEffect(() => {
    if (!member) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [member, onClose]);

  if (!member) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="team-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-rb-border bg-rb-surface p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rb-border text-rb-text transition-colors hover:bg-rb-panel"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-rb-border-strong bg-rb-panel font-display text-xl font-bold text-rb-text">
          {member.initials}
        </div>
        <p className="mt-5 text-xs text-rb-muted">
          {member.discipline}
          <span aria-hidden="true" className="mx-2">·</span>
          <span>RogueByte Studios</span>
        </p>
        <h2
          id="team-modal-title"
          className="mt-1.5 font-display text-2xl font-bold tracking-tight text-rb-text"
        >
          {member.name}
        </h2>
        <p className="mt-1 text-sm font-medium text-rb-accent">{member.role}</p>
        <p className="mt-4 text-sm leading-relaxed text-rb-muted">{member.bio}</p>

        <div className="mt-6 border-t border-rb-border pt-5">
          <p className="text-xs font-medium text-rb-text">Focus Areas</p>
          <p className="mt-2 text-sm text-rb-muted">{member.focus.join(' · ')}</p>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-rb-panel px-4 py-2 text-sm font-medium text-rb-text transition-colors hover:bg-rb-border"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-rb-border bg-rb-surface p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal notice"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rb-border text-rb-text transition-colors hover:bg-rb-panel"
        >
          <X className="h-5 w-5" />
        </button>

        <h2
          id="legal-modal-title"
          className="font-display text-2xl font-bold tracking-tight text-rb-text"
        >
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h2>
        <p className="mt-1 text-xs text-rb-muted">Updated 2026 · RogueByte Studios</p>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-rb-muted">
          {isPrivacy ? (
            <>
              <p>
                This website stores newsletter and contact confirmation preferences only in your
                browser’s local storage. No data is sold or shared with third-party advertisers.
              </p>
              <p>
                For direct inquiries, press kits, or privacy requests, reach out to{' '}
                <a href={`mailto:${STUDIO_EMAIL}`} className="text-rb-accent hover:underline">
                  {STUDIO_EMAIL}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                All original brand marks, RogueByte Studios logos, artwork, and original game
                concepts displayed on this website belong to RogueByte Studios.
              </p>
              <p>
                Fan-game titles reference their respective source franchises purely as
                non-commercial independent tribute projects developed for the community.
              </p>
            </>
          )}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-rb-panel px-4 py-2 text-sm font-medium text-rb-text transition-colors hover:bg-rb-border"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
