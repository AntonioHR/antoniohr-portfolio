import type { Highlight, Role } from '@terrazzo/portfolio'

/** Shown under the Work page title. */
export const FOCUS_AREAS =
  'Gameplay programming, editor tools, shaders, and game design.'

/**
 * Newest first. Roles at the same company are grouped on the Work page.
 *
 * TODO: every `start` / `end` below is a placeholder. Replace with real dates
 * ('YYYY-MM'), and check the order (newest first), `type`, and `companyUrl`.
 */
export const ROLES: Role[] = [
  {
    company: 'Point N Sheep',
    companyUrl: 'https://pointnsheep.com/', // TODO: studio site or Steam developer page
    title: 'Programmer & Game Designer',
    start: '2020-01', 
    type: 'Part-time', 
    summary:
      'I\'m the single programmer in this tight 5-people indie team',
    sections: [
      {
        title: 'Bloodless',
        items: [
          'Sole programmer (apart from the Switch port) on this parry-based action game shipped on Steam, Switch, and Android. It won Best Brazilian Game at BIG Festival 2023.',
          'Built editor tools and cutscene systems using XNode and YarnSpinner that enabled the team to deliver a content-rich experience with dynamic cutscenes, and varied sidequests',
          'Participated in Design, with a focus on enemy behaviors and movesets. I also led design for the game\'s roguelike update',
          'Wrote shaders for the game\'s unique palette-based dithered look with detailed lighting and dynamic water reflections. The visuals were featured on GameDeveloper.com.',
          'Ported the game to Android.',
        ],
      },
      {
        title: 'Laser Guy',
        items: [
          'Only programmer on an "anti-shooter" action-puzzle game that began as a 2020 GMTK Game Jam winner. It is now being expanded into a full release, planned for March 2027.',
          'Structured the game around dependency injection and a toolbox of systems reused from earlier jams and indie projects.',
          'Built quick mechanic prototypes so the team could judge their fun and viability early.',
          'Designed the dynamic music behaviors, wrote the documentation, and helped our sound designer set up FMOD.',
        ],
      },
    ],
    skills: ['Unity', 'C#', 'Shaders', 'Editor tools', 'FMOD', 'Game design', 'YarnSpinner', 'XNode'],
  },
  {
    company: 'Obitus Games',
    companyUrl: 'https://obitus.games/',
    title: 'Senior Programmer',
    start: '2024',
    end: '2025',
    type: 'Full-time',
    summary:
      'Worked on the Online Card Game Overknights',
    sections: [
      {
        title: 'Contributions',
        items: [
          'Brought to life the art team\'s vision for the deck building and mech loadout screens.',
          'Built core menu systems and related server features such tutorials, quests and item drops'
        ],
      },
    ],
    skills: ['Unity', 'C#', 'Unity Gaming Services'],
    collapsed: true,
  },
  {
    company: 'BBTV Interactive',
    companyUrl: 'https://interactive.bbtv.com/',
    title: 'Senior Programmer',
    start: '2021-04',
    end: '2022-09',
    type: 'Full-time',
    summary:
      'Led the development team on Shiloh & Bros. Impostor Chase, a free-to-play 3D casual action mobile game.',
    sections: [
      {
        title: 'Contributions',
        items: [
          'Worked in all stages of the game, from prototyping to launch.',
          'Coordinating with another programmer to implement gameplay, monetization and cosmetics systems, and to optimize the game for mobile.',
          'Built reusable systems that were used in other games. This included libraries for Singletons, UI management, audio, tutorials and quests'
        ],
      },
    ],
    skills: ['Unity', 'C#', 'Addressables', 'Mobile'],
    collapsed: true,
  },
  {
    company: 'Manifesto Games',
    companyUrl: 'https://www.manifestogames.com.br/',
    title: 'Game Developer',
    start: '2018',
    end: '2021',
    type: 'Full-time',
    summary:
      "Worked on a variety projects, with a focus on high quality work for hire projects",
    sections: [
      {
        title: 'Contributions',
        items: [
          'Led the technical team for a slot machine adaptation of Cookie Jam Blast, recreating the mobile game\'s highly polished look with adaptations for the slot machine core loop',
          'Participated in tests for the company get a deal to manage live ops for an MMO by a major company and worked on this live ops team'
        ],
      },
    ],
    skills: ['Unity', 'C#', 'C++'],
    collapsed: true,
  },
]

/**
 * Problem / approach / result are drafted from your slides. Tune the wording,
 * and add numbers (build times saved, enemy counts, quests shipped) if you have them.
 */
export const HIGHLIGHTS: Highlight[] = [
  {
    title: 'Dithered Lighting',
    context: 'Bloodless · Point N Sheep',
    problem:
      'The game needed a unique visual style that felt both minimalist and grounded',
    approach:
      'Iterated on shaders for a unique dithered lighting style with limited palettes, eventually building upon it with detailed water reflections',
    result:
      'The visuals were one of the game\'s highlights, with  the dithered style being cited as one of the reasons for the game to be selected for the NewFramePlus channel\'s best game animation of 2024',
    stack: ['Unity', 'Shaders', 'C#', 'HLSL'],
  },
  {
    title: 'Enemy Authoring Tool',
    context: 'Bloodless · Point N Sheep',
    problem:
      'Bloodless needed varied enemy movesets that made every combat to feel intense',
    approach:
      'Built a node-based authoring tool for movesets and behaviors, with branching attacks where animations could be easily recombined into new moves',
    result:
      'The entire game\'s combat was built around this and many reviews cite the game\'s combat\'s almost puzzle-like feel in the combat as one of the highlights',
    stack: ['Unity', 'C#', 'Node graphs', 'XNode'],
  },
  {
    title: 'Tools for Designers',
    context: 'Bloodless · Point N Sheep',
    problem:
      'Our team\'s vision was of a fully-fledged adventure game with emotional cutscenes both in the main story and in sidequests',
    approach:
      'Made use of YarnSpinner combined our own layer of systems for cutscenes, and questlines',
    result:
      'The team shipped the game\'s lengthy run of side quests and cutscenes.',
    stack: ['Unity', 'C#', 'Editor tools', 'YarnSpinner'],
  },
  {
    title: 'Dynamic Music Behaviors',
    context: 'Laser Guy · Point N Sheep',
    problem:
      'Our sound designer had a bold vision for the game\'s music to feel like a live dj session',
    approach:
      'Worked with the sound designer to design the music\'s states structure, using Dynamic audio techniques like Stingers, Horizontal Resequencing and Vertical Remixing',
    result:
      'A reactive soundtrack with a structure that attached to level design seamlessly',
    stack: ['Unity', 'C#', 'FMOD'],
  },
]
