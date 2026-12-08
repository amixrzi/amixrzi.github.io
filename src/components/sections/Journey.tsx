import { ArrowUpRight, RefreshCw } from 'lucide-react'
import { journeyRepo, learningModules } from '../../config/learning'
import { useAsync } from '../../hooks/useAsync'
import { fetchCommits } from '../../lib/github'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const fmt = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' })

export function Journey() {
  const { state, retry } = useAsync(() => fetchCommits(journeyRepo.name, 6))

  return (
    <Section
      id="journey"
      index="05"
      eyebrow="Learning journey"
      title={
        <>
          JavaScript, <em className="text-accent">in public.</em>
        </>
      }
      intro="Each numbered folder in the repository is a stage of the learning path: lessons, challenges and a small project at the end of most. The history is the evidence."
    >
      <div className="grid gap-14 lg:grid-cols-12">
        <ol className="relative lg:col-span-7" aria-label="Learning modules">
          <span aria-hidden="true" className="absolute bottom-3 left-[1.05rem] top-3 w-px bg-line-strong" />
          {learningModules.map((m, i) => (
            <Reveal key={m.number} as="li" delay={Math.min(i, 5) * 0.03} className="relative flex gap-6 pb-6 last:pb-0">
              <span
                aria-hidden="true"
                className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border bg-bg font-mono text-xs ${
                  m.state === 'in-progress' ? 'border-accent text-accent' : 'border-line-strong text-muted'
                }`}
              >
                {m.number}
              </span>
              <div className="pt-1">
                <p className="flex flex-wrap items-center gap-3 font-medium">
                  {m.title}
                  {m.state === 'in-progress' && (
                    <span className="rounded-sm border border-accent px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-accent">
                      In progress
                    </span>
                  )}
                </p>
                <p className="text-sm text-muted">{m.topics}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="border border-line p-7 sm:p-8 lg:sticky lg:top-28">
            <p className="eyebrow">Latest commits</p>
            <div className="mt-5" aria-live="polite">
              {state.status === 'loading' && (
                <div aria-hidden="true" className="space-y-4">
                  {[0, 1, 2, 3].map((i) => <div key={i} className="h-10 animate-pulse-soft rounded-sm bg-raised" />)}
                </div>
              )}
              {state.status === 'error' && (
                <p className="text-sm text-muted">
                  Commit history could not be loaded.{' '}
                  <button type="button" onClick={retry} className="inline-flex items-center gap-1 text-text underline underline-offset-4 hover:text-accent">
                    <RefreshCw className="h-3 w-3" aria-hidden="true" /> Retry
                  </button>
                </p>
              )}
              {state.status === 'success' && (
                <ul className="divide-y divide-line">
                  {state.data.map((c) => (
                    <li key={c.sha} className="py-3.5 first:pt-0">
                      <a href={c.html_url} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-accent">
                        <span className="block text-sm">{c.commit.message.split('\n')[0]}</span>
                        <span className="font-mono text-xs text-muted">{fmt.format(new Date(c.commit.author.date))}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <a
              href={journeyRepo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border-t border-line pt-5 text-sm text-text transition-colors hover:text-accent"
            >
              Open {journeyRepo.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
