import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  ECOSYSTEM_PARTNERS,
  PARTNER_TESTIMONIALS,
  STUDIO_EMAIL,
  STUDIO_STATS,
  STUDIO_VALUES,
  TEAM_MEMBERS,
  type PageId,
  type TeamMember,
} from '../data/studio';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-rb-accent">About Us</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-rb-text sm:text-5xl">
          We are RogueByte.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-rb-muted sm:text-lg">
          A focused independent team of developers, artists, and storytellers united by one goal:
          crafting atmospheric worlds that stay with players long after the screen fades to black.
        </p>
      </div>

      {/* Studio Story */}
      <div className="mt-14 grid gap-10 border-t border-rb-border pt-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-5xl font-bold tabular-nums tracking-tight text-rb-text sm:text-6xl">
            2025
          </p>
          <p className="mt-2 text-sm text-rb-muted">Founded as a remote-first indie studio</p>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-rb-muted lg:col-span-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-rb-text">
            Our Story
          </h2>
          <p>
            RogueByte Studios started with late-night prototypes, shared story documents, and the
            belief that small independent teams can deliver unforgettable tension and world-building
            without bloated scope.
          </p>
          <p>
            Today, our remote-first crew works across interconnected projects spanning atmospheric
            fan-game tributes and original mascot horror. We iterate openly, respect player time,
            and obsess over the subtle audio and lighting details that turn a corridor into a
            memory.
          </p>
        </div>
      </div>

      {/* Studio Numbers */}
      <div className="mt-16 grid grid-cols-2 gap-6 border-y border-rb-border py-10 sm:grid-cols-4">
        {STUDIO_STATS.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-3xl font-bold tabular-nums tracking-tight text-rb-text">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-rb-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Mission & Values */}
      <section className="mt-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-rb-text">
            Mission & Values
          </h2>
          <p className="mt-2 text-base text-rb-muted">
            The principles that guide every system, scene, and release.
          </p>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {STUDIO_VALUES.map((val) => (
            <div key={val.index} className="border-t border-rb-border pt-6">
              <p className="font-mono text-xs tabular-nums text-rb-accent">{val.index}.</p>
              <h3 className="mt-3 font-display text-lg font-semibold text-rb-text">{val.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-rb-muted">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border border-rb-border bg-rb-surface p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-rb-text">
            Want to build with us?
          </h2>
          <p className="mt-2 text-sm text-rb-muted">
            We welcome portfolios from artists, programmers, writers, and sound designers.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('team')}
            className="rounded-lg border border-rb-border px-5 py-2.5 text-sm font-medium text-rb-text whitespace-nowrap transition-colors hover:bg-rb-panel"
          >
            Meet the Team
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-rb-accent px-5 py-2.5 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
          >
            Work With Us
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface TeamViewProps {
  onSelectMember: (member: TeamMember) => void;
  onNavigate: (page: PageId) => void;
}

export function TeamView({ onSelectMember, onNavigate }: TeamViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-rb-accent">The Crew</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-rb-text sm:text-5xl">
          Meet the Team
        </h1>
        <p className="mt-4 text-base leading-relaxed text-rb-muted sm:text-lg">
          A multidisciplinary crew of builders, designers, and storytellers. Select any profile to
          explore their focus across RogueByte worlds.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_MEMBERS.map((member) => (
          <button
            key={member.id}
            type="button"
            onClick={() => onSelectMember(member)}
            className="group flex flex-col items-start rounded-xl border border-rb-border bg-rb-surface p-6 text-left transition-colors duration-150 hover:border-rb-border-strong hover:bg-rb-panel/70"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-rb-border-strong bg-rb-bg font-display text-base font-bold text-rb-text transition-colors group-hover:border-rb-accent/60 group-hover:text-rb-accent">
              {member.initials}
            </div>
            <p className="mt-5 text-xs text-rb-muted">{member.discipline}</p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-rb-text transition-colors group-hover:text-rb-accent">
              {member.name}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-rb-text/80">{member.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-rb-muted">{member.bio}</p>
          </button>
        ))}
      </div>

      {/* Join the team */}
      <div className="mt-16 rounded-2xl border border-rb-border bg-rb-surface p-8 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-rb-text">
              Join the Team
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-rb-muted">
              Send your portfolio and a short note about what you would like to build with us.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-rb-border px-4 py-2 text-sm font-medium text-rb-text whitespace-nowrap transition-colors hover:bg-rb-panel"
            >
              {copied ? <Check className="h-4 w-4 text-rb-accent" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Email Copied' : STUDIO_EMAIL}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-rb-accent px-5 py-2 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
            >
              Contact Form
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PartnersViewProps {
  onNavigate: (page: PageId) => void;
}

export function PartnersView({ onNavigate }: PartnersViewProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-rb-accent">Partners & Ecosystem</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-rb-text sm:text-5xl">
          Powered by Allies
        </h1>
        <p className="mt-4 text-base leading-relaxed text-rb-muted sm:text-lg">
          Great games are built together. Here are the tools, audio ecosystems, and storefront
          platforms supporting our roadmap from prototype to release.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ECOSYSTEM_PARTNERS.map((partner) => (
          <div
            key={partner.id}
            className="flex flex-col rounded-xl border border-rb-border bg-rb-surface p-6 transition-colors hover:border-rb-border-strong"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-rb-border-strong bg-rb-bg font-display text-sm font-bold text-rb-accent">
              {partner.monogram}
            </div>
            <p className="mt-5 text-xs text-rb-muted">{partner.category}</p>
            <h2 className="mt-1 font-display text-lg font-semibold text-rb-text">
              {partner.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-rb-muted">{partner.description}</p>
          </div>
        ))}
      </div>

      {/* Collaborator Perspectives */}
      <section className="mt-20 border-t border-rb-border pt-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-rb-text">
            What Collaborators Say
          </h2>
          <p className="mt-2 text-base text-rb-muted">
            Working relationships shaped by clear scope, craft, and respect for players.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {PARTNER_TESTIMONIALS.map((item) => (
            <figure
              key={item.author}
              className="flex flex-col justify-between border-t border-rb-border pt-6"
            >
              <blockquote className="text-sm leading-relaxed text-rb-text/90">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-display text-sm font-semibold text-rb-text">{item.author}</p>
                <p className="text-xs text-rb-muted">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-rb-border bg-rb-surface p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-rb-text">
            Interested in partnering?
          </h2>
          <p className="mt-2 text-sm text-rb-muted">
            Reach out for publishing conversations, playtest collaborations, or press inquiries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-rb-accent px-5 py-2.5 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
        >
          Start a Conversation
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

const SUBJECT_OPTIONS = [
  'General Inquiry',
  'Partnership / Publishing',
  'Press & Media',
  'Careers',
  'Player Support',
];

interface SavedMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedMessage | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record: SavedMessage = {
      name: name.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setSubmitted(record);
    try {
      const existing = JSON.parse(localStorage.getItem('roguebyte_inquiries') || '[]');
      localStorage.setItem('roguebyte_inquiries', JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // ignore
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setSubject(SUBJECT_OPTIONS[0]);
    setMessage('');
    setErrors({});
  };

  const mailtoDraft = submitted
    ? `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
        `[${submitted.subject}] Message from ${submitted.name}`,
      )}&body=${encodeURIComponent(`${submitted.message}\n\n— ${submitted.name} (${submitted.email})`)}`
    : `mailto:${STUDIO_EMAIL}`;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-rb-accent">Contact</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-rb-text sm:text-5xl">
          Let’s Connect
        </h1>
        <p className="mt-4 text-base leading-relaxed text-rb-muted sm:text-lg">
          Have a question, partnership proposal, or feedback on one of our worlds? Send us a note
          below or email the studio directly.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Form column */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl border border-rb-border bg-rb-surface p-8 sm:p-10">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-rb-accent/15 text-rb-accent">
                <Check className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-rb-text">
                Draft Ready to Send
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-rb-muted">
                Your inquiry from <span className="text-rb-text">{submitted.name}</span> regarding{' '}
                <span className="text-rb-text">{submitted.subject}</span> has been saved locally.
                Use the button below to launch your email client directly.
              </p>

              <div className="mt-6 rounded-lg border border-rb-border bg-rb-bg p-4 text-sm text-rb-muted">
                <p className="font-medium text-rb-text">{submitted.subject}</p>
                <p className="mt-2 whitespace-pre-line">{submitted.message}</p>
                <p className="mt-3 text-xs text-rb-subtle">
                  {submitted.email} · {submitted.timestamp}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={mailtoDraft}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-rb-accent px-5 py-2.5 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
                >
                  <Mail className="h-4 w-4" />
                  Open in Email Client
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-rb-border px-5 py-2.5 text-sm font-medium text-rb-text whitespace-nowrap transition-colors hover:bg-rb-panel"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-2xl border border-rb-border bg-rb-surface p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-rb-text">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-rb-border bg-rb-bg px-3.5 py-2.5 text-sm text-rb-text placeholder:text-rb-subtle transition-colors focus:border-rb-accent focus:outline-none"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-rb-text">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-rb-border bg-rb-bg px-3.5 py-2.5 text-sm text-rb-text placeholder:text-rb-subtle transition-colors focus:border-rb-accent focus:outline-none"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-rb-text">
                  Subject
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-rb-border bg-rb-bg px-3.5 py-2.5 text-sm text-rb-text transition-colors focus:border-rb-accent focus:outline-none"
                >
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-rb-text">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="Tell us about your project, question, or feedback..."
                  className="mt-2 w-full rounded-lg border border-rb-border bg-rb-bg px-3.5 py-2.5 text-sm text-rb-text placeholder:text-rb-subtle transition-colors focus:border-rb-accent focus:outline-none"
                />
                {errors.message && <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-rb-accent px-6 py-3 text-sm font-semibold text-rb-accent-ink whitespace-nowrap transition-colors hover:bg-rb-accent-hover"
              >
                Send Message
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        {/* Direct channels */}
        <div className="space-y-8 lg:col-span-5">
          <div className="border-t border-rb-border pt-6">
            <h2 className="font-display text-lg font-semibold text-rb-text">Direct Studio Email</h2>
            <p className="mt-2 text-sm leading-relaxed text-rb-muted">
              For press kits, publishing inquiries, collaborations, or portfolio submissions.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-sm font-medium text-rb-accent hover:underline"
              >
                {STUDIO_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-rb-border px-2.5 py-1 text-xs font-medium text-rb-text transition-colors hover:bg-rb-surface"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-rb-accent" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="border-t border-rb-border pt-6">
            <h2 className="font-display text-lg font-semibold text-rb-text">Studio Setup</h2>
            <p className="mt-2 text-sm text-rb-muted">Remote-first independent game studio.</p>
            <p className="mt-1 text-sm text-rb-muted">Target platforms: PC and Mobile</p>
          </div>

          <div className="border-t border-rb-border pt-6">
            <h2 className="font-display text-lg font-semibold text-rb-text">Inquiry Topics</h2>
            <ul className="mt-3 space-y-2 text-sm text-rb-muted">
              <li>General studio questions & fan-game feedback</li>
              <li>Publishing, partnership, & playtest coordination</li>
              <li>Artist, programmer, audio, & writer portfolios</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
