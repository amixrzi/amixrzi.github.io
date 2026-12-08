import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { nav, site } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { GithubIcon } from '../ui/Icons'

const sectionIds = ['hero', ...nav.map((n) => n.id), 'education'] as const

export function Nav() {
  const active = useActiveSection(sectionIds)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const current = active

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-[var(--dur-base)] ${
        scrolled || open ? 'border-b border-line bg-bg/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" aria-label={`${site.name}, back to top`} className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-sm border border-line-strong font-display text-lg leading-none tracking-tight text-accent">
            {site.monogram}
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.filter((n) => n.id !== 'contact').map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={current === item.id ? 'true' : undefined}
              className={`relative px-3 py-2 text-sm transition-colors duration-[var(--dur-fast)] ${
                current === item.id ? 'text-text' : 'text-muted hover:text-text'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-[var(--dur-base)] ease-out-expo ${
                  current === item.id ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-sm px-3 py-2 text-sm text-muted transition-colors hover:text-text sm:inline-flex"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-sm border border-line-strong px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            Contact
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-sm border border-line-strong lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
              {nav.map((item, i) => (
                <li key={item.id} className="border-b border-line last:border-0">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 font-display text-3xl"
                  >
                    {item.label}
                    <span className="eyebrow">0{i + 1}</span>
                  </a>
                </li>
              ))}
              <li className="py-4">
                <a
                  href={site.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted"
                >
                  <GithubIcon className="h-4 w-4" /> github.com/{site.github.username}
                </a>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
