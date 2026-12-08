import { useCallback } from 'react'
import { RefreshCw } from 'lucide-react'
import { site } from '../../config/site'
import { useAsync, type AsyncState } from '../../hooks/useAsync'
import {
  aggregateLanguages,
  fetchActivity,
  fetchRepoLanguages,
  fetchRepos,
  fetchUser,
  GithubError,
  type ActivitySummary,
} from '../../lib/github'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

function errorText(e: Error) {
  if (e instanceof GithubError && e.kind === 'rate-limit') {
    return `GitHub's anonymous rate limit was reached${e.resetAt ? `; it resets around ${e.resetAt.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}` : ''}.`
  }
  return 'GitHub could not be reached.'
}

/** Shows the number, a skeleton while loading, or an em dash (unavailable, not zero). */
function Stat({ label, state, pick }: { label: string; state: AsyncState<unknown>; pick: (d: never) => number }) {
  let content: React.ReactNode
  if (state.status === 'loading') content = <span aria-hidden="true" className="inline-block h-10 w-16 animate-pulse-soft rounded-sm bg-raised align-middle" />
  else if (state.status === 'error') content = <><span aria-hidden="true">—</span><span className="sr-only">unavailable</span></>
  else content = pick(state.data as never)
  return (
    <div className="bg-bg p-6 sm:p-8">
      <p className="eyebrow">{label}</p>
      <p className="display mt-3 text-5xl sm:text-6xl">{content}</p>
    </div>
  )
}

function useLanguages() {
  const loader = useCallback(async () => {
    const repos = await fetchRepos()
    const own = repos.data.filter((r) => !r.fork)
    const results = await Promise.allSettled(own.map((r) => fetchRepoLanguages(r.name)))
    const ok = results.filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof fetchRepoLanguages>>> => r.status === 'fulfilled')
    if (ok.length === 0 && own.length > 0) {
      const failure = results.find((r): r is PromiseRejectedResult => r.status === 'rejected')
      throw failure?.reason instanceof Error ? failure.reason : new GithubError('http', 'Language data unavailable.')
    }
    return {
      data: { langs: aggregateLanguages(ok.map((r) => r.value.data)), repoCount: own.length, partial: ok.length < results.length },
      stale: repos.stale || ok.some((r) => r.value.stale),
    }
  }, [])
  return useAsync(loader)
}

const palette = ['var(--color-accent)', '#c9c4b5', '#8c887b', '#5f5c53', '#403e38', '#2c2b27']

export function GithubStats() {
  const user = useAsync(fetchUser)
  const langs = useLanguages()
  const activity = useAsync(fetchActivity)

  return (
    <Section
      id="github"
      index="04"
      eyebrow="GitHub"
      title={
        <>
          Live from <em className="text-accent">the public API.</em>
        </>
      }
      intro="Numbers on this page come straight from GitHub's REST API in your browser. If something can't be loaded, it shows a dash, never a made-up zero."
    >
      <Reveal className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
        <Stat label="Public repositories" state={user.state} pick={(d: { public_repos: number }) => d.public_repos} />
        <Stat label="Followers" state={user.state} pick={(d: { followers: number }) => d.followers} />
        <Stat label="Following" state={user.state} pick={(d: { following: number }) => d.following} />
      </Reveal>
      {user.state.status === 'error' && (
        <p className="mt-4 text-sm text-muted" role="status">
          {errorText(user.state.error)}{' '}
          <button type="button" onClick={user.retry} className="inline-flex items-center gap-1 text-text underline underline-offset-4 hover:text-accent">
            <RefreshCw className="h-3 w-3" aria-hidden="true" /> Retry
          </button>
        </p>
      )}

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <Reveal>
          <h3 className="font-display text-3xl">Languages</h3>
          <p className="mt-1 text-sm text-muted">By bytes of code across my own, non-fork repositories.</p>
          <div className="mt-6">
            {langs.state.status === 'loading' && <div aria-hidden="true" className="h-3 animate-pulse-soft rounded-sm bg-raised" />}
            {langs.state.status === 'error' && (
              <p className="text-sm text-muted" role="status">
                Language data unavailable. {errorText(langs.state.error)}{' '}
                <button type="button" onClick={langs.retry} className="underline underline-offset-4 hover:text-accent">Retry</button>
              </p>
            )}
            {langs.state.status === 'success' && langs.state.data.langs.length === 0 && <p className="text-sm text-muted">No language data reported by GitHub.</p>}
            {langs.state.status === 'success' && langs.state.data.langs.length > 0 && (
              <>
                <div className="flex h-3 w-full gap-px overflow-hidden rounded-sm" role="img" aria-label="Language share bar">
                  {langs.state.data.langs.map((l, i) => (
                    <span key={l.name} style={{ width: `${l.share * 100}%`, background: palette[Math.min(i, palette.length - 1)] }} />
                  ))}
                </div>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {langs.state.data.langs.map((l, i) => (
                    <li key={l.name} className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-3">
                        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: palette[Math.min(i, palette.length - 1)] }} />
                        {l.name}
                      </span>
                      <span className="font-mono text-xs text-muted">{(l.share * 100).toFixed(l.share < 0.1 ? 1 : 0)}%</span>
                    </li>
                  ))}
                </ul>
                {langs.state.data.partial && <p className="mt-4 text-xs text-muted">Some repositories could not be read, so shares are approximate.</p>}
              </>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h3 className="font-display text-3xl">Recent public activity</h3>
          <p className="mt-1 text-sm text-muted">Pushes in GitHub's public events feed, which only keeps about the last 90 days.</p>
          <div className="mt-6">
            <ActivityPanel state={activity.state} retry={activity.retry} />
          </div>
        </Reveal>
      </div>

      <p className="mt-12 text-sm text-muted">
        Contribution graph and private activity are not available through the public REST API. See the{' '}
        <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="text-text underline underline-offset-4 hover:text-accent">
          full profile on GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    </Section>
  )
}

function ActivityPanel({ state, retry }: { state: AsyncState<ActivitySummary>; retry: () => void }) {
  if (state.status === 'loading') return <div aria-hidden="true" className="h-24 animate-pulse-soft rounded-sm bg-raised" />
  if (state.status === 'error')
    return (
      <p className="text-sm text-muted" role="status">
        Activity unavailable. {errorText(state.error)}{' '}
        <button type="button" onClick={retry} className="underline underline-offset-4 hover:text-accent">Retry</button>
      </p>
    )
  const { pushes, weeks, since } = state.data
  const max = Math.max(1, ...weeks)
  return (
    <>
      <p>
        <span className="display text-5xl">{pushes}</span>
        <span className="ml-3 text-sm text-muted">{pushes === 1 ? 'push' : 'pushes'}{since ? ` since ${new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(since))}` : ''}</span>
      </p>
      <div className="mt-6 flex h-20 items-end gap-1.5" role="img" aria-label={`Pushes per week over the last 12 weeks: ${weeks.join(', ')}`}>
        {weeks.map((w, i) => (
          <span
            key={i}
            title={`${w} ${w === 1 ? 'push' : 'pushes'}`}
            className={`flex-1 rounded-[2px] ${w ? 'bg-accent' : 'bg-line'}`}
            style={{ height: `${w ? Math.max(12, (w / max) * 100) : 4}%`, opacity: w ? 0.4 + 0.6 * (w / max) : 1 }}
          />
        ))}
      </div>
      <p className="eyebrow mt-3 flex justify-between"><span>12 weeks ago</span><span>This week</span></p>
    </>
  )
}
