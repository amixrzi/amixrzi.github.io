export type Evidence = 'hands-on' | 'familiar' | 'learning'

export interface Skill {
  name: string
  level: Evidence
  /** Where the claim comes from. Keep it verifiable. */
  evidence: string
}

export interface SkillGroup {
  id: string
  title: string
  blurb: string
  skills: Skill[]
}

export const evidenceLabels: Record<Evidence, { label: string; hint: string }> = {
  'hands-on': { label: 'Hands-on', hint: 'Used in a public repository' },
  familiar: { label: 'Working knowledge', hint: 'Listed on my GitHub profile, no dedicated public project yet' },
  learning: { label: 'Learning', hint: 'Actively studying, not presented as professional expertise' },
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    blurb: 'Server-side logic, content models and user flows.',
    skills: [
      { name: 'PHP', level: 'hands-on', evidence: 'PetsYar and HodShop themes' },
      {
        name: 'WordPress theme development',
        level: 'hands-on',
        evidence: 'Custom post types, taxonomies, nonces and media handling in PetsYar',
      },
      {
        name: 'Sessions and cart logic',
        level: 'hands-on',
        evidence: 'Session-based cart and checkout data in PetsYar',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    blurb: 'Interfaces that stay readable and responsive.',
    skills: [
      { name: 'JavaScript', level: 'hands-on', evidence: '15 modules of exercises and projects in JsLearningJourney' },
      { name: 'HTML and CSS', level: 'hands-on', evidence: 'PetsYar styling, JsLearningJourney mini-projects' },
      { name: 'Tailwind CSS', level: 'hands-on', evidence: 'Responsive layout in HodShop' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    blurb: 'Relational data behind the application.',
    skills: [
      { name: 'MySQL', level: 'familiar', evidence: 'Listed on my GitHub profile; the forked ArayRento app is MySQL-backed' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    blurb: 'Everyday tooling.',
    skills: [
      { name: 'Git and GitHub', level: 'hands-on', evidence: 'Public commit history across all repositories' },
      { name: 'JetBrains IDEs', level: 'hands-on', evidence: 'Project files committed in several repositories' },
      { name: 'Android Studio', level: 'hands-on', evidence: 'SimpleMusicPlayer' },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    blurb: 'Where my time is going right now.',
    skills: [
      { name: 'Advanced JavaScript', level: 'learning', evidence: 'Mapty, the module currently in progress in JsLearningJourney' },
      { name: 'React', level: 'learning', evidence: 'Listed as a focus area on my GitHub profile' },
      { name: 'Node.js and API development', level: 'learning', evidence: 'Listed as a focus area on my GitHub profile' },
      { name: 'Kotlin and Android', level: 'learning', evidence: 'University coursework (SimpleMusicPlayer)' },
    ],
  },
]
