import { curatedProjects, type CuratedProject, type ProjectTier } from '../config/projects'
import type { GhRepo } from './github'

export interface Project extends CuratedProject {
  url: string
  fork: boolean
  pushedAt?: string
  topics: string[]
  technologies: string[]
}

const repoUrl = (name: string) => `https://github.com/amixrzi/${name}`

/** Merges curated editorial data with live repository data. Live data wins for facts. */
export function buildProjects(live: GhRepo[] | null): Project[] {
  const byName = new Map(curatedProjects.map((c) => [c.name, c]))

  const fromCurated = (c: CuratedProject, r?: GhRepo): Project => {
    const technologies = [...new Set([...c.stack, ...(r?.language ? [r.language] : [])])]
    return {
      ...c,
      url: r?.html_url ?? repoUrl(c.name),
      fork: r?.fork ?? c.name === 'ArayRento',
      pushedAt: r?.pushed_at,
      topics: r?.topics ?? [],
      technologies,
      liveUrl: c.liveUrl ?? (r?.homepage || undefined),
    }
  }

  if (!live) return curatedProjects.map((c) => fromCurated(c))

  const rank: Record<ProjectTier, number> = { featured: 0, learning: 1, other: 2 }
  return live
    .map((r): Project => {
      const c = byName.get(r.name)
      if (c) return fromCurated(c, r)
      return fromCurated(
        {
          name: r.name,
          tier: 'other',
          title: r.name,
          summary: r.description ?? 'No description provided on GitHub.',
          highlights: [],
          stack: r.language ? [r.language] : [],
          preview: 'none',
        },
        r,
      )
    })
    .sort((a, b) => rank[a.tier] - rank[b.tier] || (b.pushedAt ?? '').localeCompare(a.pushedAt ?? ''))
}
