/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 * Set your domain as `site` in astro.config.ts.
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Antonio Harger',
  description:
    'Passionate game developer with a versatile skillset and 8 years of industry experience. I have made some award-winning indie games with my friends, and now I\'m looking for even greater challenges.',
  /** Default author on posts and in feeds. */
  author: 'Antonio Harger',
  jobTitle: 'Game Developer',
  /** Letter in the header badge. */
  monogram: 'A',
  /** Letters on generated share images. */
  ogMonogram: 'AHR',
  lang: 'en',
  /** "Source" link in the footer; empty string hides it. */
  sourceUrl: '',
}


export const LINKS = {
  email: 'mailto:antonio.harger@gmail.com',
  github: 'https://github.com/AntonioHR/',
  linkedin: 'https://www.linkedin.com/in/antonioharger/',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
]

export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Work', href: '/work/' },
  // { label: 'Experiments', href: '/experiments/' },
  // { label: 'Journal', href: '/blog/' },
]

export const PAGES = {
  about: {
    title: 'About',
    description:
      'Game Developer in Recife.',
  },
  work: {
    title: 'Work',
    description:
      'Check out my work history and cool stuff I did',
  },
  // experiments: {
  //   title: 'Experiments',
  //   description: 'Side projects, tools, and design studies.',
  // },
  // blog: {
  //   title: 'Journal',
  //   description: 'Notes on design systems, the web, and building things.',
  // },
}
