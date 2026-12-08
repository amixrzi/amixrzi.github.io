import { evidenceLabels, skillGroups, type Evidence } from '../../config/skills'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const dot: Record<Evidence, string> = {
  'hands-on': 'bg-accent',
  familiar: 'border border-accent bg-transparent',
  learning: 'border border-dashed border-muted bg-transparent',
}

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title={
        <>
          What I use, and what I'm <em className="text-accent">still learning.</em>
        </>
      }
      intro="Every entry points to where it shows up. Nothing here is rated with a percentage, because a bar can't say anything true about skill."
    >
      <ul aria-label="Legend" className="mb-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
        {(Object.keys(evidenceLabels) as Evidence[]).map((k) => (
          <li key={k} className="flex items-center gap-2.5">
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${dot[k]}`} />
            <span className="text-text">{evidenceLabels[k].label}</span>
            <span className="hidden sm:inline">· {evidenceLabels[k].hint}</span>
          </li>
        ))}
      </ul>

      <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
        {skillGroups.map((g, gi) => (
          <Reveal
            key={g.id}
            as="article"
            delay={(gi % 2) * 0.08}
            className={`bg-bg p-7 sm:p-9 ${g.id === 'learning' ? 'md:col-span-2' : ''}`}
          >
            <h3 className="font-display text-3xl">{g.title}</h3>
            <p className="mt-1 text-sm text-muted">{g.blurb}</p>
            <ul className={`mt-7 grid gap-x-10 gap-y-5 ${g.id === 'learning' ? 'sm:grid-cols-2' : ''}`}>
              {g.skills.map((s) => (
                <li key={s.name} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className={`mt-[0.55rem] h-2.5 w-2.5 shrink-0 rounded-full ${dot[s.level]}`}
                  />
                  <div>
                    <p className="font-medium">
                      {s.name}
                      <span className="sr-only"> — {evidenceLabels[s.level].label}</span>
                    </p>
                    <p className="text-sm text-muted">{s.evidence}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
