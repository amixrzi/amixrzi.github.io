import { useState } from 'react'
import { learningModules } from '../../config/learning'

/** PetsYar: the moderation workflow described in its README. */
export function WorkflowPreview() {
  const steps = ['User submits report', 'Validation', 'Saved as pending', 'Admin review', 'Published']
  return (
    <div className="flex h-full min-h-56 flex-col justify-center bg-surface p-6 sm:p-8" role="img" aria-label="Workflow: user submits a report, it is validated, saved as pending, reviewed by an admin, then published.">
      <p className="eyebrow mb-5">Report moderation flow</p>
      <ol className="relative space-y-0">
        {steps.map((s, i) => (
          <li key={s} className="relative flex items-center gap-4 pb-4 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute left-[0.6rem] top-5 h-full w-px bg-line-strong" />
            )}
            <span
              aria-hidden="true"
              className={`relative z-10 grid h-5 w-5 place-items-center rounded-full border text-[0.6rem] font-mono ${
                i === steps.length - 1 ? 'border-accent bg-accent text-accent-ink' : 'border-line-strong bg-surface text-muted'
              }`}
            >
              {i + 1}
            </span>
            <span className={`text-sm ${i === steps.length - 1 ? 'text-text' : 'text-muted'}`}>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** JsLearningJourney: the repository's numbered modules. */
export function ModulesPreview() {
  return (
    <div className="flex h-full min-h-56 flex-col justify-center bg-surface p-6 sm:p-8" role="img" aria-label="Fifteen numbered JavaScript modules, the last one in progress.">
      <p className="eyebrow mb-5">15 modules</p>
      <ol className="grid max-w-xs grid-cols-5 gap-2">
        {learningModules.map((m) => (
          <li
            key={m.number}
            className={`grid h-11 place-items-center rounded-sm border font-mono text-xs ${
              m.state === 'in-progress'
                ? 'animate-pulse-soft border-accent text-accent'
                : 'border-line-strong text-muted'
            }`}
          >
            {m.number}
          </li>
        ))}
      </ol>
    </div>
  )
}

interface ImagePreviewProps {
  src: string
  alt: string
  contain?: boolean
}

/** Real screenshot committed in the repository, with a quiet fallback if it cannot load. */
export function ImagePreview({ src, alt, contain }: ImagePreviewProps) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="grid h-full min-h-56 place-items-center bg-surface p-6 text-center text-sm text-muted">
        Preview image is unavailable right now.
      </div>
    )
  }
  return (
    <div className="h-full min-h-56 bg-surface">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full ${contain ? 'object-contain p-4' : 'object-cover object-top'}`}
      />
    </div>
  )
}
