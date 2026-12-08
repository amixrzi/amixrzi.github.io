/**
 * Curated, verified editorial data keyed by GitHub repository name.
 * Live GitHub data (languages, pushed date, topics, stars) is merged on top at runtime.
 * Repositories that are not listed here still appear under "Other" using their live description.
 */
export type ProjectTier = 'featured' | 'learning' | 'other'
export type PreviewKind = 'image' | 'workflow' | 'modules' | 'none'

export interface CuratedProject {
  name: string
  tier: ProjectTier
  title: string
  summary: string
  highlights: string[]
  stack: string[]
  /** Fallback language when the API is unreachable. */
  language?: string
  preview: PreviewKind
  image?: { src: string; alt: string }
  note?: string
  liveUrl?: string
}

export const curatedProjects: CuratedProject[] = [
  {
    name: 'PetsYar',
    tier: 'featured',
    title: 'PetsYar',
    summary:
      'A custom WordPress theme combining a pet shop with a Lost & Found system, user accounts and personal dashboards, with most application logic written by hand instead of through plugins.',
    highlights: [
      'Custom post types for products and lost/found reports, filterable by species taxonomy',
      'Dashboard submissions are saved as pending and published after admin review',
      'Session-based cart with quantity management and sanitized billing data',
      'Nonce verification, input sanitization and capability checks',
    ],
    stack: ['PHP', 'WordPress', 'CSS', 'JavaScript'],
    language: 'CSS',
    preview: 'workflow',
  },
  {
    name: 'HodShop',
    tier: 'featured',
    title: 'HodShop',
    summary:
      'A WordPress shop theme converted from a static design into a dynamic one: products and categories are managed from the dashboard instead of hard-coded.',
    highlights: [
      'Product custom post type with a product_cat taxonomy',
      'Custom fields for price, previous price and features',
      'Dynamic front page, product archive and pagination',
      'Responsive layout built with Tailwind CSS',
    ],
    stack: ['PHP', 'WordPress', 'Tailwind CSS'],
    language: 'PHP',
    preview: 'image',
    image: {
      src: 'https://raw.githubusercontent.com/amixrzi/HodShop/HEAD/screenshot.jpg',
      alt: 'HodShop WordPress theme cover image with the HodShop wordmark on a colorful geometric background',
    },
    note: 'Cart interface is front-end only for now; order handling is not connected yet.',
  },
  {
    name: 'JsLearningJourney',
    tier: 'learning',
    title: 'JsLearningJourney',
    summary:
      'A public, ordered record of learning JavaScript: numbered modules with lessons, challenges and small browser projects, committed as the work happens.',
    highlights: [
      'Fifteen modules from fundamentals to OOP and the Geolocation API',
      'Browser mini-projects including a number game, modal, dice game and a banking UI',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    language: 'JavaScript',
    preview: 'modules',
  },
  {
    name: 'SimpleMusicPlayer',
    tier: 'learning',
    title: 'SimpleMusicPlayer',
    summary:
      'A basic Android music player in Kotlin and XML, built as a university assignment for Mobile Programming 2.',
    highlights: [
      'Play/pause, 10-second seeking, progress and volume SeekBars',
      'Periodic UI updates with Handler and Runnable',
    ],
    stack: ['Kotlin', 'Android', 'XML'],
    language: 'Kotlin',
    preview: 'image',
    image: {
      src: 'https://raw.githubusercontent.com/amixrzi/SimpleMusicPlayer/HEAD/screenshots.jpg',
      alt: 'Screenshots of the SimpleMusicPlayer Android app showing the player controls, progress bar and volume slider',
    },
  },
  {
    name: 'ArayRento',
    tier: 'other',
    title: 'ArayRento',
    summary:
      'Fork of ArayDevelopment/ArayRento, a PHP (MVC) and MySQL real-estate application. Kept for study; not my original work.',
    highlights: [],
    stack: ['PHP', 'MySQL'],
    language: 'PHP',
    preview: 'none',
  },
  {
    name: 'amixrzi',
    tier: 'other',
    title: 'amixrzi (profile README)',
    summary: 'The README that appears on my GitHub profile.',
    highlights: [],
    stack: ['Markdown'],
    preview: 'none',
  },
  {
    name: 'amixrzi.github.io',
    tier: 'other',
    title: 'amixrzi.github.io',
    summary: 'Source code of this website.',
    highlights: [],
    stack: ['TypeScript', 'React'],
    language: 'TypeScript',
    preview: 'none',
  },
]
