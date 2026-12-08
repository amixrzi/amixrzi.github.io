import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}

/** Shared frame: hairline rule, mono index and a serif title. */
export function Section({ id, index, eyebrow, title, intro, children, className = '' }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative border-t border-line py-24 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent">{index}</span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              {eyebrow}
            </p>
          </div>
          <div className="md:col-span-9">
            <h2 id={`${id}-title`} className="display text-4xl sm:text-5xl md:text-6xl">
              {title}
            </h2>
            {intro && <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>}
          </div>
        </Reveal>
        <div className="mt-14 md:mt-20">{children}</div>
      </div>
    </section>
  )
}
