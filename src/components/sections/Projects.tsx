import { useMemo, useState } from 'react'
import { ArrowUpRight, RefreshCw } from 'lucide-react'
import type { ProjectTier } from '../../config/projects'
import { useAsync } from '../../hooks/useAsync'
import { fetchRepos, GithubError } from '../../lib/github'
import { buildProjects, type Project } from '../../lib/projects'
import { GithubIcon } from '../ui/Icons'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { ImagePreview, ModulesPreview, WorkflowPreview } from '../visuals/Previews'

type TierFilter = 'all' | ProjectTier

const tierTabs: { id: TierFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Featured' },
  { id: 'learning', label: 'Learning' },
  { id: 'other', label: 'Other' },
]

const fmtDate = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })

function Preview({ p }: { p: Project }) {
  if (p.preview === 'workflow') return <WorkflowPreview />
  if (p.preview === 'modules') return <ModulesPreview />
  if (p.preview === 'image' && p.image) return <ImagePreview src={p.image.src} alt={p.image.alt} />
  return null
}

function Links({ p }: { p: Project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-text transition-colors hover:text-accent"
      >
        <GithubIcon className="h-4 w-4" />
        View repository
        <span className="sr-only"> {p.title} (opens in a new tab)</span>
      </a>
      {p.liveUrl && (
        <a
          href={p.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text transition-colors hover:text-accent"
        >
          Live demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> for {p.title} (opens in a new tab)</span>
        </a>
      )}
    </div>
  )
}

function Meta({ p }: { p: Project }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.title} technologies`}>
      {p.technologies.map((t) => (
        <li key={t} className="rounded-sm border border-line px-2.5 py-1 font-mono text-xs text-muted">
          {t}
        </li>
      ))}
      {p.topics.map((t) => (
        <li key={`topic-${t}`} className="rounded-sm border border-dashed border-line px-2.5 py-1 font-mono text-xs text-faint">
          #{t}
        </li>
      ))}
    </ul>
  )
}

function FeaturedRow({ p, index }: { p: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <Reveal as="article" className="group grid gap-0 overflow-hidden border border-line transition-colors duration-[var(--dur-base)] hover:border-line-strong md:grid-cols-12">
      <div className={`md:col-span-5 ${flip ? 'md:order-2' : ''} overflow-hidden border-b border-line md:border-b-0 ${flip ? 'md:border-l' : 'md:border-r'}`}>
        <div className="h-full transition-transform duration-[var(--dur-slow)] ease-out-expo group-hover:scale-[1.03]">
          <Preview p={p} />
        </div>
      </div>
      <div className="p-7 sm:p-10 md:col-span-7">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">Featured</span>
          {p.pushedAt && <span>Updated {fmtDate.format(new Date(p.pushedAt))}</span>}
        </p>
        <h3 className="display mt-4 text-4xl sm:text-5xl">{p.title}</h3>
        <p className="mt-4 text-muted">{p.summary}</p>
        {p.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 text-sm">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
        {p.note && <p className="mt-5 border-l border-accent pl-4 text-sm text-muted">{p.note}</p>}
        <Meta p={p} />
        <Links p={p} />
      </div>
    </Reveal>
  )
}

function LearningCard({ p }: { p: Project }) {
  return (
    <Reveal as="article" className="group flex flex-col overflow-hidden border border-line transition-colors duration-[var(--dur-base)] hover:border-line-strong">
      <div className="overflow-hidden border-b border-line">
        <div className="h-60 transition-transform duration-[var(--dur-slow)] ease-out-expo group-hover:scale-[1.03]">
          <Preview p={p} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="eyebrow">{p.pushedAt ? `Updated ${fmtDate.format(new Date(p.pushedAt))}` : 'Learning'}</p>
        <h3 className="display mt-3 text-3xl">{p.title}</h3>
        <p className="mt-3 text-sm text-muted">{p.summary}</p>
        {p.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-sm">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto">
          <Meta p={p} />
          <Links p={p} />
        </div>
      </div>
    </Reveal>
  )
}

function OtherRow({ p }: { p: Project }) {
  return (
    <Reveal as="li" className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
      <div className="sm:col-span-4">
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 font-medium transition-colors hover:text-accent"
        >
          {p.title}
          <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        {p.fork && <span className="ml-3 rounded-sm border border-line px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-muted">Fork</span>}
      </div>
      <p className="text-sm text-muted sm:col-span-6">{p.summary}</p>
      <p className="font-mono text-xs text-faint sm:col-span-2 sm:text-right">{p.technologies[0] ?? ''}</p>
    </Reveal>
  )
}

export function Projects() {
  const { state, retry } = useAsync(fetchRepos)
  const [tier, setTier] = useState<TierFilter>('all')
  const [tech, setTech] = useState<string | null>(null)

  const live = state.status === 'success' ? state.data : null
  const projects = useMemo(() => buildProjects(live), [live])

  const techs = useMemo(() => {
    const counts = new Map<string, number>()
    projects.forEach((p) => p.technologies.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t)
  }, [projects])

  const visible = projects.filter((p) => (tier === 'all' || p.tier === tier) && (!tech || p.technologies.includes(tech)))
  const featured = visible.filter((p) => p.tier === 'featured')
  const learning = visible.filter((p) => p.tier === 'learning')
  const other = visible.filter((p) => p.tier === 'other')

  const count = (t: TierFilter) => projects.filter((p) => t === 'all' || p.tier === t).length

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title={
        <>
          Work I can <em className="text-accent">point to.</em>
        </>
      }
      intro="Every public repository is listed. Only the ones that are finished enough to present are featured; the rest are labelled for what they are."
    >
      <div className="mb-10 space-y-5">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {tierTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tier === t.id}
              onClick={() => setTier(t.id)}
              className={`rounded-sm border px-4 py-2 text-sm transition-colors duration-[var(--dur-fast)] ${
                tier === t.id ? 'border-accent bg-accent text-accent-ink' : 'border-line-strong text-muted hover:border-text hover:text-text'
              }`}
            >
              {t.label} <span className="font-mono text-xs opacity-70">{count(t.id)}</span>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filter by technology" className="flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-2">Technology</span>
          {techs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tech === t}
              onClick={() => setTech(tech === t ? null : t)}
              className={`rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors duration-[var(--dur-fast)] ${
                tech === t ? 'border-accent text-accent' : 'border-line text-muted hover:border-line-strong hover:text-text'
              }`}
            >
              {t}
            </button>
          ))}
          {tech && (
            <button type="button" onClick={() => setTech(null)} className="ml-1 text-xs text-muted underline underline-offset-4 hover:text-text">
              Clear
            </button>
          )}
        </div>
        <p className="text-sm text-muted" role="status" aria-live="polite">
          {state.status === 'loading' && 'Syncing with GitHub…'}
          {state.status === 'success' && state.stale && 'Showing a cached copy of GitHub data.'}
          {state.status === 'error' && (
            <>
              {state.error instanceof GithubError && state.error.kind === 'rate-limit'
                ? `GitHub's anonymous rate limit was reached${state.error.resetAt ? ` (resets about ${state.error.resetAt.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })})` : ''}.`
                : 'Live GitHub data could not be loaded.'}{' '}
              Showing the saved project list.{' '}
              <button type="button" onClick={retry} className="inline-flex items-center gap-1 text-text underline underline-offset-4 hover:text-accent">
                <RefreshCw className="h-3 w-3" aria-hidden="true" /> Retry
              </button>
            </>
          )}
        </p>
      </div>

      {visible.length === 0 && <p className="border border-dashed border-line p-10 text-center text-muted">No projects match these filters.</p>}

      {featured.length > 0 && (
        <div className="space-y-8">
          {featured.map((p, i) => (
            <FeaturedRow key={p.name} p={p} index={i} />
          ))}
        </div>
      )}

      {learning.length > 0 && (
        <div className="mt-20">
          <h3 className="eyebrow mb-6">Learning and experimental</h3>
          <div className="grid gap-8 md:grid-cols-2">
            {learning.map((p) => (
              <LearningCard key={p.name} p={p} />
            ))}
          </div>
        </div>
      )}

      {other.length > 0 && (
        <div className="mt-20">
          <h3 className="eyebrow mb-2">Other public repositories</h3>
          <ul className="divide-y divide-line border-y border-line">
            {other.map((p) => (
              <OtherRow key={p.name} p={p} />
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}
