import { about } from '../../config/site'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Interested in the part of software <em className="text-accent">users never see.</em>
        </>
      }
    >
      <div className="grid gap-12 md:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed text-muted md:col-span-7">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="md:col-span-5" delay={0.1}>
          <dl className="divide-y divide-line border-y border-line">
            {about.points.map((pt) => (
              <div key={pt.label} className="grid grid-cols-3 gap-4 py-4">
                <dt className="eyebrow col-span-1 pt-1">{pt.label}</dt>
                <dd className="col-span-2">{pt.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
