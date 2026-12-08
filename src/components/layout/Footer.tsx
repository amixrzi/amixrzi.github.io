import { ArrowUp } from 'lucide-react'
import { nav, site } from '../../config/site'
import { GithubIcon } from '../ui/Icons'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display text-3xl">{site.name}</p>
          <p className="mt-2 text-sm text-muted">{site.headline}</p>
          <div className="mt-5 flex items-center gap-5 text-sm">
            <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent">
              <GithubIcon className="h-4 w-4" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-accent">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`} className="text-muted transition-colors hover:text-accent">
                Email
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-text">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-end justify-between gap-6 md:flex-col md:items-end">
          <a
            href="#hero"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform duration-[var(--dur-base)] ease-out-expo group-hover:-translate-y-1" aria-hidden="true" />
          </a>
          <p className="eyebrow">© {year} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
