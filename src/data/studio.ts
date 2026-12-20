export type PageId = 'home' | 'projects' | 'about' | 'team' | 'partners' | 'contact';

export type ProjectStatus = 'In Development' | 'Coming 2026' | 'Concept';

export interface StudioProject {
  id: string;
  index: string;
  title: string;
  genre: string;
  status: ProjectStatus;
  universe: string;
  tagline: string;
  description: string;
  platforms: Array<'PC' | 'Mobile'>;
  highlights: string[];
  storyNotes: string;
  redactedLines?: string[];
  visualVariant: 'remnants' | 'redacted' | 'sinister';
  releaseWindow: string;
}

export interface StudioPillar {
  index: string;
  title: string;
  description: string;
}

export interface StudioValue {
  index: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
  focus: string[];
}

export interface EcosystemPartner {
  id: string;
  monogram: string;
  name: string;
  category: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const STUDIO_EMAIL = 'roguebytestudiosofficial@gmail.com';
export const STUDIO_LOGO = '/assets/aistudio/lego_test_58f6ac8c.png';

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'fazbears-remnants-beginning',
    index: '01',
    title: "Fazbear's Remnants: Beginning",
    genre: 'FNAF Fangame',
    status: 'In Development',
    universe: 'RogueByte Universe',
    tagline: 'Where the first signal left a trace behind.',
    description:
      'A FNAF fangame with a custom story and a direct connection to the broader RogueByte universe.',
    platforms: ['PC', 'Mobile'],
    highlights: [
      'Original narrative woven into the RogueByte shared timeline',
      'Atmospheric lighting and spatial sound-driven tension',
      'Optimized control schemes tuned for both PC and mobile play',
      'First chapter of an interconnected series of stories',
    ],
    storyNotes:
      'Conceived as the opening chapter of our connected timeline, Beginning strips back excess clutter to focus on dread, environmental storytelling, and quiet discoveries left between shifts.',
    visualVariant: 'remnants',
    releaseWindow: 'Active Production',
  },
  {
    id: 'redacted',
    index: '02',
    title: 'REDACTED',
    genre: 'Mascot Horror',
    status: 'Coming 2026',
    universe: 'RogueByte Universe',
    tagline: 'Some mascots were never meant to be remembered.',
    description:
      'An original mascot horror game of our own design, built around tension, isolation, and player discovery.',
    platforms: ['PC', 'Mobile'],
    highlights: [
      '100% original IP created from the ground up by RogueByte Studios',
      'Unsettling retro-modern visual identity and soundscape',
      'Exploration-focused survival mechanics with minimal hand-holding',
      'Layered mystery designed for community lore hunting',
    ],
    storyNotes:
      'Key details remain sealed while art direction, creature design, and core survival loops are finalized in internal playtests.',
    redactedLines: [
      'Facility location: Archived coastal storage annex, sector four.',
      'Primary threat archetype: Adaptive acoustic-response stage performer.',
      'Core loop: Power routing, silent traversal, and analog log recovery.',
    ],
    visualVariant: 'redacted',
    releaseWindow: '2026 Target',
  },
  {
    id: 'sinisters-return',
    index: '03',
    title: "Sinister's Return",
    genre: 'Free-Roam FNAF Fangame',
    status: 'Concept',
    universe: 'RogueByte Universe',
    tagline: 'Unfinished corridors, rebuilt from the ground up.',
    description:
      'A free-roam FNAF fangame inspired by two discontinued community classics: Sinister Turmoil and Aftonbuild.',
    platforms: ['PC'],
    highlights: [
      'Seamless free-roam level architecture with multiple routes',
      'Spiritual tribute to Sinister Turmoil and Aftonbuild',
      'Dynamic cat-and-mouse stealth tuned around sightlines',
      'High-detail PC lighting and physics-driven atmosphere',
    ],
    storyNotes:
      'Born out of respect for two ambitious projects that ended too soon, Sinister’s Return reimagines free-roam survival horror through a cohesive modern lens.',
    visualVariant: 'sinister',
    releaseWindow: 'Pre-Production Concept',
  },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    index: '01',
    title: 'Story First',
    description:
      'Every mechanic, corridor, and line of dialogue serves the narrative and deepens the mystery.',
  },
  {
    index: '02',
    title: 'Technical Craft',
    description:
      'Clean systems, steady frame rates, and responsive controls across both desktop and mobile hardware.',
  },
  {
    index: '03',
    title: 'Player Obsessed',
    description:
      'We playtest early and often, shaping pacing and tension alongside the community that plays our games.',
  },
  {
    index: '04',
    title: 'Indie Spirit',
    description:
      'A focused independent team with bold ideas and the creative freedom to take meaningful risks.',
  },
];

export const STUDIO_VALUES: StudioValue[] = [
  {
    index: '01',
    title: 'Purposeful Design',
    description:
      'Every system, scene, and sound exists for a reason. We cut filler and chase a distinct feeling.',
  },
  {
    index: '02',
    title: 'Creative Courage',
    description:
      'We take calculated risks on strange concepts. The moments players remember rarely come from playing it safe.',
  },
  {
    index: '03',
    title: 'Player Respect',
    description:
      'No dark patterns and no clutter. We earn trust by making tense, fair, replayable experiences.',
  },
  {
    index: '04',
    title: 'Quality Obsession',
    description:
      'Lighting, audio cues, and timing are iterated until every hallway and interaction feels intentional.',
  },
  {
    index: '05',
    title: 'Sustainable Pace',
    description:
      'Strong work comes from healthy teams. We scope realistically, communicate clearly, and avoid burnout.',
  },
  {
    index: '06',
    title: 'Continuous Growth',
    description:
      'Every prototype teaches us something new. We document lessons, share tools, and sharpen our craft together.',
  },
];

export const STUDIO_STATS = [
  { value: '2025', label: 'Year Founded' },
  { value: '3', label: 'Worlds in Pipeline' },
  { value: '2', label: 'Target Platforms' },
  { value: '8', label: 'Core Disciplines' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'maya-chen',
    initials: 'MC',
    name: 'Maya Chen',
    role: 'Creative Director',
    discipline: 'Narrative & Direction',
    bio: 'Shapes the tone, world-building, and overarching continuity across every RogueByte Universe release.',
    focus: ['World-building', 'Narrative pacing', 'Creative direction'],
  },
  {
    id: 'derek-okafor',
    initials: 'DO',
    name: 'Derek Okafor',
    role: 'Lead Gameplay Engineer',
    discipline: 'Systems & Engineering',
    bio: 'Architects core horror loops, AI behavior states, and responsive player movement across PC and mobile.',
    focus: ['Gameplay systems', 'Enemy AI', 'Performance optimization'],
  },
  {
    id: 'sofia-lindqvist',
    initials: 'SL',
    name: 'Sofia Lindqvist',
    role: 'Art Director',
    discipline: 'Visual Identity',
    bio: 'Defines environment palettes, architectural silhouettes, and memorable character design across studio worlds.',
    focus: ['Environment direction', 'Character silhouettes', 'Lighting mood'],
  },
  {
    id: 'jin-park',
    initials: 'JP',
    name: 'Jin Park',
    role: 'Sound & Music Lead',
    discipline: 'Audio & Foley',
    bio: 'Composes tension-driven ambient beds, spatial sound cues, and unsettling foley that anchor immersion.',
    focus: ['Spatial audio', 'Ambient scoring', 'Horror foley'],
  },
  {
    id: 'ava-rodriguez',
    initials: 'AR',
    name: 'Ava Rodriguez',
    role: 'Producer',
    discipline: 'Production',
    bio: 'Translates ambitious creative goals into clear milestones, realistic schedules, and smooth team reviews.',
    focus: ['Milestone planning', 'Cross-discipline sync', 'Playtest cycles'],
  },
  {
    id: 'liam-foster',
    initials: 'LF',
    name: 'Liam Foster',
    role: 'Level Designer',
    discipline: 'Spatial Design',
    bio: 'Builds interconnected rooms, sightlines, and escape routes where every corridor guides player tension.',
    focus: ['Free-roam layouts', 'Sightlines', 'Environmental cues'],
  },
  {
    id: 'noah-kim',
    initials: 'NK',
    name: 'Noah Kim',
    role: 'Technical Artist',
    discipline: 'Shaders & VFX',
    bio: 'Bridges art and engineering with custom shaders, atmospheric lighting rigs, and clean asset pipelines.',
    focus: ['Custom shaders', 'Post-processing', 'Mobile scaling'],
  },
  {
    id: 'emma-bauer',
    initials: 'EB',
    name: 'Emma Bauer',
    role: 'Community Manager',
    discipline: 'Community',
    bio: 'Connects players directly with development updates, gathers structured feedback, and nurtures the community.',
    focus: ['Dev updates', 'Playtest feedback', 'Community events'],
  },
];

export const ECOSYSTEM_PARTNERS: EcosystemPartner[] = [
  {
    id: 'unreal-engine',
    monogram: 'UE',
    name: 'Unreal Engine',
    category: 'Technology',
    description: 'Real-time 3D rendering and flexible toolsets powering our most ambitious environments.',
  },
  {
    id: 'nvidia',
    monogram: 'NV',
    name: 'NVIDIA',
    category: 'Technology',
    description: 'Modern ray-tracing and upscaling standards targeted for atmospheric PC lighting fidelity.',
  },
  {
    id: 'amd',
    monogram: 'AM',
    name: 'AMD',
    category: 'Technology',
    description: 'Cross-hardware rendering optimization so dark scenes stay crisp and responsive on PC rigs.',
  },
  {
    id: 'wwise',
    monogram: 'WW',
    name: 'Wwise',
    category: 'Audio',
    description: 'Interactive audio middleware supporting dynamic tension layering and spatial cue routing.',
  },
  {
    id: 'steam',
    monogram: 'ST',
    name: 'Steam',
    category: 'Distribution',
    description: 'Primary PC storefront target for full original releases, updates, and community hubs.',
  },
  {
    id: 'xbox',
    monogram: 'XB',
    name: 'Xbox',
    category: 'Platform',
    description: 'Long-term console target ecosystem for bringing story-driven RogueByte worlds to living rooms.',
  },
  {
    id: 'playstation',
    monogram: 'PS',
    name: 'PlayStation',
    category: 'Platform',
    description: 'Future console expansion target built around immersive audio and controller feedback.',
  },
  {
    id: 'epic-games',
    monogram: 'EG',
    name: 'Epic Games',
    category: 'Publishing',
    description: 'Ecosystem and engine publishing alignment supporting independent multi-platform ambition.',
  },
];

export const PARTNER_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'RogueByte Studios consistently aims for a level of craft and atmosphere that punches far above their team size.',
    author: 'Sarah Jenkins',
    role: 'Partner Manager, Indie Publishing',
  },
  {
    quote:
      'Their approach to world-building stands out — every corridor, sound cue, and prop serves a clear story purpose.',
    author: 'Marcus Webb',
    role: 'Technical Director, Tools Advisory',
  },
  {
    quote:
      'Clear communication, realistic milestones, and genuine care for how players experience every single scare.',
    author: 'Hannah Ortiz',
    role: 'External QA Lead',
  },
];
