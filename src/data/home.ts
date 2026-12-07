import type { IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'

export const IDENTITY = {
  eyebrow: 'Game developer', // TODO: add your city, e.g. 'Game developer in Recife'
  name: SITE.title,
  statement:
    "I'm a Unity developer who builds gameplay, shaders, and editor tools, and I'm there for my team so their vision makes it onto the screen.",
  primary: { label: 'See the work', href: '/work/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Based in TODO', href: '/about/#place' }, // TODO: your location
  meta: [
    // Hardcoded so the number doesn't depend on the placeholder role dates in work.ts.
    { label: 'Experience', value: '10+ years' },
    { label: 'Focus', value: 'Unity / Tools / Shaders' },
    { label: 'Based', value: 'TODO' },
  ],
}

export const NOW = {
  role: 'Game Developer · Point N Sheep',
  building:
    'Laser Guy, an anti-shooter action-puzzle game, heading to Steam in March 2027.',
  exploring: ['Dynamic music', 'Editor tooling', 'Shaders'], // TODO: swap in what you're actually exploring
  updated: 'December 2026',
}

export const FEATURED = {
  name: 'Bloodless',
  description:
    'A stylish retro action game with parry-based combat that rewards patience and precision. Shipped on Steam, Switch, and Android.',
  tags: ['Parry combat', 'Pixel art', 'Roguelike mode', 'Award-winning'],
  caption: 'Best Brazilian Game, BIG Festival 2023',
  href: 'https://example.com', // TODO: Steam page
  external: true,
}

export const BUILDING = {
  status: 'Ongoing',
  title: 'Game jam projects',
  summary:
    'Fast prototypes built under time pressure, including the 2020 GMTK Jam entry that grew into Laser Guy.',
  tags: ['Game jams', 'Prototyping', 'Fast iteration'],
  href: '/experiments/',
}

export const SELECTED_WORK = {
  title: 'Selected work',
  // Icons are unchanged from the template; only the labels are new.
  themes: [
    { label: 'Shaders & Visuals', icon: 'layers' },
    { label: 'Gameplay Systems', icon: 'network' },
    { label: 'Game Design', icon: 'chart' },
    { label: 'Editor Tools', icon: 'terminal' },
  ] as const,
  href: '/work/',
  action: 'View work',
}

/** Names match brand icons in packages/ui/brands.ts; others get a monogram. */
export const STACK = [
  {
    name: 'Unity',
    useCases: ['Gameplay', 'Editor tools', 'Shipped on 4 platforms'],
  },
  { name: 'C#', useCases: ['Game systems', 'Tooling', 'Architecture'] },
  { name: 'C++', useCases: ['Native code', 'Performance'] },
  { name: 'Shaders', useCases: ['2D lighting', 'Palettes', 'Reflections'] },
  { name: 'FMOD', useCases: ['Dynamic music', 'Audio setup'] },
  { name: 'Astro', useCases: ['This site'] },
]

export const TOOLS = {
  title: 'Current rotation',
  description: 'Apps I keep open for building, planning, and writing.',
  tools: ['Unity', 'FMOD', 'TickTick'], // TODO: confirm, and add your editor/IDE, art tools, etc.
}

export const LIFE = {
  title: 'Life outside code',
  interests: [
    { label: 'Game Jams', href: '/experiments/', icon: 'spark' },
    { label: 'Tabletop RPGs', href: '/about/', icon: 'compass' }, // TODO: keep or remove
    { label: 'Game Design', href: '/work/', icon: 'triangle' },
  ] satisfies IconLink[],
  caption: 'Weekend game jams, and running tabletop RPG campaigns as a GM.',
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Have an interesting project?',
  subheading: "Let's make a game.",
  action: 'Get in touch',
}
