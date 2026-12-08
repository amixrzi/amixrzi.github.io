/**
 * Central personal data. Edit this file to update the site.
 * Optional fields (email, linkedin, education details) are simply hidden when left undefined.
 */
export const site = {
  name: 'Amirhossein Rezaee',
  shortName: 'Amirhossein',
  monogram: 'AR',
  headline: 'Backend Developer | JavaScript & PHP',
  url: 'https://amixrzi.github.io/',
  github: { username: 'amixrzi', url: 'https://github.com/amixrzi' },
  /** Set these to a verified value to show them in the contact section and footer. */
  email: undefined as string | undefined,
  linkedin: undefined as string | undefined,
  locale: 'en',
  description:
    'Portfolio of Amirhossein Rezaee, a software engineering student focused on backend development, JavaScript, PHP and practical web applications.',
} as const

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = 'hero' | (typeof nav)[number]['id'] | 'education'

export const about = {
  paragraphs: [
    'I am a software engineering student who gravitates toward the part of an application that users never see: data models, request flow, validation and the rules that decide what happens next.',
    'My public work is mostly PHP and WordPress: custom themes with their own post types, taxonomies, user dashboards and a hand-written session cart. Alongside it, I am working through JavaScript from the fundamentals up and publishing every exercise, challenge and mini-project as I go.',
    'I learn by building complete, working things and by keeping the history public, so progress, including unfinished parts, stays visible and honest.',
  ],
  points: [
    { label: 'Focus', value: 'Backend logic, PHP, JavaScript' },
    { label: 'Studying', value: 'Software engineering' },
    { label: 'Building', value: 'Practical, real-world web applications' },
    { label: 'Working in the open', value: 'Public repositories and commit history' },
  ],
}

export const education = {
  /** Only verified facts. Add institution, degree and dates here once confirmed. */
  field: 'Software Engineering',
  status: 'Currently studying',
  institution: undefined as string | undefined,
  period: undefined as string | undefined,
  coursework: [
    {
      title: 'Mobile Programming 2',
      note: 'Course assignment that became the SimpleMusicPlayer Android app (Kotlin and XML).',
      repo: 'SimpleMusicPlayer',
    },
  ],
}
