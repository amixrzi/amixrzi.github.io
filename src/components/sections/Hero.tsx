import * as m from 'motion/react-m'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { site } from '../../config/site'
import { Button } from '../ui/Button'
import { GithubIcon } from '../ui/Icons'
import { FlowDiagram } from '../visuals/FlowDiagram'

const ease = [0.16, 1, 0.3, 1] as const

const lines: { text: string; accent?: boolean }[][] = [
  [{ text: 'Building' }, { text: 'the' }],
  [{ text: 'logic', accent: true }, { text: 'behind' }],
  [{ text: 'meaningful' }],
  [{ text: 'digital' }, { text: 'experiences.', accent: true }],
]

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center pb-16 pt-28 lg:pb-20">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <m.p
            className="eyebrow flex items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Backend Developer / Software Engineering
          </m.p>

          <h1 id="hero-title" className="display mt-8 text-[clamp(3rem,9.5vw,6.75rem)]">
            {lines.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.08em]">
                {line.map((w, wi) => (
                  <m.span
                    key={w.text}
                    className={`mr-[0.22em] inline-block last:mr-0 ${w.accent ? 'italic text-accent' : ''}`}
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.15 + (li * 2 + wi) * 0.07, ease }}
                  >
                    {w.text}
                  </m.span>
                ))}
              </span>
            ))}
          </h1>

          <m.p
            className="mt-9 max-w-xl text-lg leading-relaxed text-muted"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
          >
            I'm <span className="text-text">{site.name}</span>, a software engineering student focused on backend
            development, JavaScript, PHP, and building practical web applications.
          </m.p>

          <m.div
            className="mt-10 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
          >
            <Button href="#projects" icon={<ArrowDown className="h-4 w-4" aria-hidden="true" />}>
              Explore My Work
            </Button>
            <Button href="#contact" variant="ghost" icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}>
              Get In Touch
            </Button>
            <a
              href={site.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-2 px-3 py-3 text-sm text-muted transition-colors hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
              github.com/{site.github.username}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </m.div>
        </div>

        <m.div
          className="lg:col-span-5 lg:justify-self-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <FlowDiagram />
        </m.div>
      </div>
    </section>
  )
}
