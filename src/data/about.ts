import type { Folder, Place, ShelfItem } from '@terrazzo/portfolio'
import { LINKS } from '../config.ts'

export const INTRO = {
  greeting: "Hey, I'm Antonio!",
  /** Portrait shown next to the bio; replace public/me.svg with your photo or drawing. */
  portrait: '/portrait_me.png',
  portraitAlt:
    'Portrait of Antonio Harger Rivero smiling, with a river behind him',
  paragraphs: [
    "I am a passionate game developer with a versatile skill set and a commitment to being there for my teams and using code to make our vision come to life.",
    "I have been using Unity for over 10 years, and I have worked on a very broad range of projects. I am adaptable and I have deep experience with working alongside all other areas of the making of games.",
    'I have worked on some awesome award-winning Indie games on the side, including Bloodless, which won Best Brazilian Game at BIG Festival 2023, and Laser Guy which was one of the winners of the 2020 GMTK Jam',
  ],
}

// Categories are kept from the template. If `Folder['category']` is a typed
// union, check which values are allowed before renaming them.
// Tool ids that have no brand icon should fall back to a monogram.
export const FOLDERS: Folder[] = [
  { id: '01', category: 'build', tools: ['unity', 'csharp', 'cpp'] },
  { id: '02', category: 'design', tools: ['game-design', 'prototyping', 'fmod'] },
  { id: '03', category: 'ship', tools: ['steam', 'switch', 'android'] },
]