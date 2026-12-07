import type { IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'
import { withBase } from '@terrazzo/ui'

export const IDENTITY = {
  eyebrow: 'Game developer', // TODO: add your city, e.g. 'Game developer in Recife'
  name: SITE.title,
  statement:
    "I'm a Unity developer who builds gameplay, shaders, and editor tools, and I'm there for my team so their vision makes it onto the screen.",
  primary: { label: 'See the work', href: '/work/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Based in Recife, Brazil', href: '/about/' }, // TODO: your location
  meta: [
    // Hardcoded so the number doesn't depend on the placeholder role dates in work.ts.
    { label: 'Experience', value: '8+ years' },
    { label: 'Focus', value: 'Unity / Tools / Shaders' },
    { label: 'Based', value: 'Recife, Brazil' },
  ],
}

export const NOW = {
  role: 'Game Developer · Point N Sheep',
  href: 'https://store.steampowered.com/app/3656610/Laser_Guy/',
  building:
    'Laser Guy, an anti-shooter action-puzzle game, heading to Steam in March 2027.',
  exploring: ['Fmod Dynamic music', 'Dependency Injection', 'Zenject/Extenject'], // TODO: swap in what you're actually exploring
  updated: 'December 2026',
  video: withBase("laserGuy_gameplay.mp4")
}

export const FEATURED = {
  name: 'Bloodless',
  description:
    'My dream game I already made with my friends! I was the only programmer in the team and it features snappy combat, a gripping narrative and unique visuals',
  tags: ['Indie', 'Shaders', 'Game Design'],
  caption: "Best Brazilian Game of BIG Festival 2023, New Frame Plus best pixel-art animation of 2024 selection",
  href: 'https://store.steampowered.com/app/1592490/Bloodless/',
  video: 'bloodless-combat.mp4',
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
  title: 'My interests',
  interests: [
    { label: 'Tabletop RPGs', href: '/about/', icon: 'triangle' },
    { label: 'Magic: The Gathering', href: '/about/', icon: 'triangle' },
    { label: 'LGBT Rights', href: '/about/', icon: 'triangle' },
    { label: 'Circus and Aerials', href: '/about/', icon: 'triangle' },
    { label: 'Experimental Pop', href: '/about/', icon: 'triangle' },
    { label: 'Science Fiction', href: '/about/', icon: 'triangle' },
    { label: 'Media Analysis', href: '/about/', icon: 'triangle' },
  ] satisfies IconLink[],
  caption: "I'm a huge nerd, and I try to apply that to my non-nerd interests too 😁",
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Have an interesting project?',
  subheading: "Let's make a game.",
  action: 'Get in touch',
}
