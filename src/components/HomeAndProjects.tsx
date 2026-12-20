import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  STUDIO_PILLARS,
  STUDIO_PROJECTS,
  STUDIO_STATS,
  type PageId,
  type ProjectStatus,
  type StudioProject,
} from '../data/studio';
import { CubeShowcase } from './CubeShowcase';
import { WorldVisual } from './WorldVisual';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: StudioProject) => void;
}

const MARQUEE_ITEMS = [
  'Story-driven horror',
  'PC & mobile worlds',
  'RogueByte Universe',
  'Independent craft',
  'Player-tested design',
  'Atmospheric tension',
];

export function HomeView({ onNavigate, onSelectProject }: HomeViewProps) {
  return (
    <div>
      {/* Hero Split */}
      <section className="relative overflow-hidden border-b border-rb-border rb-grid-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(167,139,250,0.09),transparent_50%)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-rb-accent">Independent Game Studio</p>
              <h1
                className="mt-4 font-display font-bold tracking-[-0.03em] text-rb-text"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)', lineHeight: 1.05 }}
              >
                We build worlds worth escaping to.
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-rb-muted sm:text-lg">
                RogueByte Studios is an independent game development studio crafting immersive,
                story-driven horror and mystery experiences across PC and mobile platforms.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-rb-accent px-6 py-3 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors duration-150 hover:bg-rb-accent-hover"
                >
                  Explore Our Worlds
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="py-2 text-sm font-medium text-rb-text underline decoration-rb-border-strong underline-offset-4 whitespace-nowrap transition-colors duration-150 hover:decoration-rb-accent hover:text-rb-accent"
                >
                  Meet the Studio
                </button>
              </div>
            </div>

            {/* Right visual anchor */}
            <div className="lg:col-span-6">
              <CubeShowcase onExplore={() => onNavigate('projects')} />
            </div>
          </div>

          {/* Full-width foundation strip below split */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-rb-border pt-8 sm:grid-cols-4 lg:mt-16">
            {STUDIO_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold tabular-nums tracking-tight text-rb-text sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-rb-muted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial marquee divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-rb-border bg-rb-surface/40 py-3.5"
      >
        <div className="rb-marquee-track flex items-center gap-10 text-xs font-medium text-rb-muted">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-rb-subtle">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Worlds */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-rb-accent">Featured Projects</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-rb-text sm:text-4xl">
              Current Worlds
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex w-fit items-center gap-2 border-b border-rb-border-strong pb-1 text-sm font-medium text-rb-text whitespace-nowrap transition-colors hover:border-rb-accent hover:text-rb-accent"
          >
            View all projects
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {STUDIO_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-rb-border bg-rb-surface transition-colors duration-200 hover:border-rb-border-strong"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex h-full flex-col text-left"
              >
                <div className="overflow-hidden border-b border-rb-border">
                  <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                    <WorldVisual variant={project.visualVariant} title={project.title} compact />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-rb-muted">
                    <span className="font-mono tabular-nums text-rb-accent">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.platforms.join(' / ')}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-rb-text transition-colors group-hover:text-rb-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-rb-muted">
                    {project.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-rb-text transition-colors group-hover:text-rb-accent">
                    Open details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Studio Pillars */}
      <section className="border-y border-rb-border bg-rb-surface/50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-rb-accent">Why RogueByte</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-rb-text sm:text-4xl">
              Built different, byte by byte.
            </h2>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PILLARS.map((pillar) => (
              <div key={pillar.index} className="border-t border-rb-border pt-6">
                <p className="font-mono text-xs tabular-nums text-rb-accent">{pillar.index}.</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-rb-text">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-rb-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-rb-border bg-rb-surface px-8 py-12 sm:px-12 lg:flex-row lg:items-center lg:py-16">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-rb-text sm:text-4xl">
              Ready to dive in?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-rb-muted">
              Whether you are a player, collaborator, publisher, or future teammate, we would love
              to hear from you.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-rb-accent px-6 py-3 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-rb-border px-6 py-3 text-sm font-medium text-rb-text whitespace-nowrap transition-colors hover:bg-rb-panel"
            >
              Meet the Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ProjectsViewProps {
  onSelectProject: (project: StudioProject) => void;
}

const STATUS_FILTERS: Array<'All' | ProjectStatus> = [
  'All',
  'In Development',
  'Coming 2026',
  'Concept',
];

const PLATFORM_FILTERS: Array<'All' | 'PC' | 'Mobile'> = ['All', 'PC', 'Mobile'];

export function ProjectsView({ onSelectProject }: ProjectsViewProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [platformFilter, setPlatformFilter] = useState<'All' | 'PC' | 'Mobile'>('All');

  const filtered = useMemo(
    () =>
      STUDIO_PROJECTS.filter((project) => {
        const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
        const matchesPlatform =
          platformFilter === 'All' || project.platforms.includes(platformFilter);
        return matchesStatus && matchesPlatform;
      }),
    [statusFilter, platformFilter],
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-rb-accent">Projects</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-rb-text sm:text-5xl">
          Our Worlds
        </h1>
        <p className="mt-4 text-base leading-relaxed text-rb-muted sm:text-lg">
          Connected horror timelines, original mascot mystery, and ambitious free-roam concepts —
          every project is built around atmosphere and tension.
        </p>
      </div>

      {/* Interactive Filter Controls */}
      <div className="mt-10 flex flex-col gap-4 border-y border-rb-border py-5 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by status"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-rb-surface p-1"
        >
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(status)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-rb-panel text-rb-text shadow-sm'
                    : 'text-rb-muted hover:text-rb-text'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-rb-muted">Platform</span>
          <div className="flex items-center gap-1 rounded-lg bg-rb-surface p-1">
            {PLATFORM_FILTERS.map((platform) => {
              const active = platformFilter === platform;
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => setPlatformFilter(platform)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-rb-accent text-rb-accent-ink'
                      : 'text-rb-muted hover:text-rb-text'
                  }`}
                >
                  {platform}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filtered project list */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-xl border border-rb-border bg-rb-surface px-8 py-16 text-center">
          <p className="font-display text-xl font-semibold text-rb-text">
            No worlds match those filters.
          </p>
          <p className="mt-2 text-sm text-rb-muted">
            Try resetting the status or platform selection to view all RogueByte projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('All');
              setPlatformFilter('All');
            }}
            className="mt-6 rounded-lg bg-rb-accent px-4 py-2 text-sm font-semibold text-rb-accent-ink transition-colors hover:bg-rb-accent-hover"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-rb-border bg-rb-surface transition-colors duration-200 hover:border-rb-border-strong"
            >
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="overflow-hidden border-b border-rb-border lg:col-span-6 lg:border-b-0 lg:border-r">
                  <div className="h-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                    <WorldVisual variant={project.visualVariant} title={project.title} />
                  </div>
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-rb-muted">
                      <span className="font-mono tabular-nums text-rb-accent">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.genre}</span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-rb-text sm:text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-rb-muted sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-rb-border pt-5 text-xs text-rb-muted">
                      <span>
                        <span className="text-rb-text">Universe:</span> {project.universe}
                      </span>
                      <span>
                        <span className="text-rb-text">Platforms:</span>{' '}
                        {project.platforms.join(' / ')}
                      </span>
                      <span>
                        <span className="text-rb-text">Stage:</span> {project.releaseWindow}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-rb-panel px-5 py-2.5 text-sm font-medium text-rb-text whitespace-nowrap transition-colors hover:bg-rb-accent hover:text-rb-accent-ink"
                    >
                      View Project Dossier
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
