import { site } from '../config/site'

const API = 'https://api.github.com'
const TTL_MS = 10 * 60 * 1000

export interface GhUser {
  public_repos: number
  followers: number
  following: number
  html_url: string
}

export interface GhRepo {
  name: string
  html_url: string
  description: string | null
  fork: boolean
  homepage: string | null
  language: string | null
  topics?: string[]
  stargazers_count: number
  pushed_at: string
  archived: boolean
}

export interface GhCommit {
  sha: string
  html_url: string
  commit: { message: string; author: { date: string } }
}

interface GhEvent {
  type: string
  created_at: string
}

export type GhErrorKind = 'rate-limit' | 'network' | 'http'

export class GithubError extends Error {
  kind: GhErrorKind
  resetAt?: Date
  constructor(kind: GhErrorKind, message: string, resetAt?: Date) {
    super(message)
    this.kind = kind
    this.resetAt = resetAt
  }
}

interface CacheEntry<T> {
  at: number
  data: T
}

function readCache<T>(key: string): CacheEntry<T> | null {
  try {
    const raw = sessionStorage.getItem(`gh:${key}`)
    return raw ? (JSON.parse(raw) as CacheEntry<T>) : null
  } catch {
    return null
  }
}

function writeCache<T>(key: string, data: T) {
  try {
    sessionStorage.setItem(`gh:${key}`, JSON.stringify({ at: Date.now(), data }))
  } catch {
    /* storage unavailable: ignore */
  }
}

/**
 * Fetches a GitHub REST endpoint with a short session cache.
 * A stale cached value is returned if the live request fails, so a rate limit
 * does not blank the page.
 */
async function request<T>(path: string): Promise<{ data: T; stale: boolean }> {
  const cached = readCache<T>(path)
  if (cached && Date.now() - cached.at < TTL_MS) return { data: cached.data, stale: false }

  let res: Response
  try {
    res = await fetch(`${API}${path}`, { headers: { Accept: 'application/vnd.github+json' } })
  } catch {
    if (cached) return { data: cached.data, stale: true }
    throw new GithubError('network', 'Could not reach GitHub.')
  }

  if (!res.ok) {
    const remaining = res.headers.get('x-ratelimit-remaining')
    if ((res.status === 403 || res.status === 429) && remaining === '0') {
      const reset = Number(res.headers.get('x-ratelimit-reset'))
      if (cached) return { data: cached.data, stale: true }
      throw new GithubError(
        'rate-limit',
        'GitHub rate limit reached.',
        reset ? new Date(reset * 1000) : undefined,
      )
    }
    if (cached) return { data: cached.data, stale: true }
    throw new GithubError('http', `GitHub responded with ${res.status}.`)
  }

  const data = (await res.json()) as T
  writeCache(path, data)
  return { data, stale: false }
}

const u = site.github.username

export const fetchUser = () => request<GhUser>(`/users/${u}`)

export const fetchRepos = () =>
  request<GhRepo[]>(`/users/${u}/repos?per_page=100&sort=pushed&type=owner`)

export const fetchRepoLanguages = (repo: string) =>
  request<Record<string, number>>(`/repos/${u}/${repo}/languages`)

export const fetchCommits = (repo: string, n = 5) =>
  request<GhCommit[]>(`/repos/${u}/${repo}/commits?per_page=${n}`)

/**
 * Public push activity from GitHub's events feed (which keeps roughly the last 90 days).
 * GitHub no longer includes commit counts in push events, so only pushes are counted.
 */
export interface ActivitySummary {
  pushes: number
  weeks: number[]
  since: string | null
}

export async function fetchActivity(): Promise<{ data: ActivitySummary; stale: boolean }> {
  const pages = await Promise.all(
    [1, 2].map((p) => request<GhEvent[]>(`/users/${u}/events/public?per_page=100&page=${p}`)),
  )
  const events = pages.flatMap((p) => p.data).filter((e) => e.type === 'PushEvent')
  const weekMs = 7 * 24 * 3600 * 1000
  const now = Date.now()
  const weeks = new Array<number>(12).fill(0)
  let oldest: number | null = null
  for (const e of events) {
    const t = new Date(e.created_at).getTime()
    const idx = 11 - Math.floor((now - t) / weekMs)
    if (idx >= 0 && idx < 12) weeks[idx] += 1
    oldest = oldest === null ? t : Math.min(oldest, t)
  }
  return {
    data: { pushes: events.length, weeks, since: oldest ? new Date(oldest).toISOString() : null },
    stale: pages.some((p) => p.stale),
  }
}

export function aggregateLanguages(perRepo: Record<string, number>[]): { name: string; bytes: number; share: number }[] {
  const totals = new Map<string, number>()
  for (const repo of perRepo) for (const [k, v] of Object.entries(repo)) totals.set(k, (totals.get(k) ?? 0) + v)
  const sum = [...totals.values()].reduce((a, b) => a + b, 0)
  return [...totals.entries()]
    .map(([name, bytes]) => ({ name, bytes, share: sum ? bytes / sum : 0 }))
    .sort((a, b) => b.bytes - a.bytes)
}
