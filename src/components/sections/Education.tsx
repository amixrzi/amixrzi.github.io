import { education } from '../../config/site'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Education() {
  return (
    <Section id="education" index="06" eyebrow="Education" title={<>Studying <em className="text-accent">software engineering.</em></>}>
      <Reveal className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
        <div className="bg-bg p-7 sm:p-9">
          <p className="eyebrow">{education.status}</p>
          <h3 className="display mt-3 text-4xl">{education.field}</h3>
          {(education.institution || education.period) && (
            <p className="mt-3 text-muted">{[education.institution, education.period].filter(Boolean).join(' · ')}</p>
          )}
        </div>
        <div className="bg-bg p-7 sm:p-9">
          <p className="eyebrow">Coursework in public</p>
          <ul className="mt-4 space-y-4">
            {education.coursework.map((c) => (
              <li key={c.title}>
                <p className="font-medium">{c.title}</p>
                <p className="text-sm text-muted">{c.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
