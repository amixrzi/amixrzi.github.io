import * as m from 'motion/react-m'
import { useReducedMotion } from 'motion/react'

/**
 * Hero artwork: the generic lifecycle of a request in an MVC web application.
 * It is a conceptual diagram, not a live system or a metric.
 */
const nodes = [
  { label: 'Request', hint: 'HTTP', x: 24 },
  { label: 'Router', hint: 'match a route', x: 232 },
  { label: 'Controller', hint: 'validate, decide', x: 24 },
  { label: 'Model', hint: 'query, persist', x: 232 },
  { label: 'View', hint: 'render', x: 24 },
  { label: 'Response', hint: 'HTML / JSON', x: 232 },
] as const

const W = 176
const H = 56
const GAP = 92
const TOP = 12

function nodeY(i: number) {
  return TOP + i * GAP
}

const route = nodes
  .slice(0, -1)
  .map((n, i) => {
    const next = nodes[i + 1]
    const x1 = n.x + W / 2
    const y1 = nodeY(i) + H
    const x2 = next.x + W / 2
    const y2 = nodeY(i + 1)
    const mid = (y1 + y2) / 2
    return `${i === 0 ? `M${x1} ${nodeY(0)} V${y1}` : `M${x1} ${y1}`} V${mid} H${x2} V${y2}`
  })
  .join(' ')

export function FlowDiagram() {
  const reduce = useReducedMotion()
  const height = TOP * 2 + (nodes.length - 1) * GAP + H

  return (
    <figure className="relative">
      <svg
        viewBox={`0 0 432 ${height}`}
        role="img"
        aria-label="Diagram of an MVC request lifecycle: request, router, controller, model, view, response."
        className="h-auto w-full max-w-[28rem]"
      >
        <path id="flow-route" d={route} fill="none" stroke="var(--color-line-strong)" strokeWidth="1" />
        <m.path
          d={route}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.25"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduce ? 0 : 2.4, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
        />
        {nodes.map((n, i) => (
          <m.g
            key={n.label}
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <rect x={n.x} y={nodeY(i)} width={W} height={H} rx="4" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
            <text x={n.x + 16} y={nodeY(i) + 24} fill="var(--color-text)" fontSize="15" fontFamily="var(--font-sans)" fontWeight="500">
              {n.label}
            </text>
            <text x={n.x + 16} y={nodeY(i) + 43} fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-mono)">
              {n.hint}
            </text>
            <text x={n.x + W - 14} y={nodeY(i) + 24} textAnchor="end" fill="var(--color-accent)" fontSize="11" fontFamily="var(--font-mono)">
              0{i + 1}
            </text>
          </m.g>
        ))}
        {!reduce && (
          <circle r="3.5" fill="var(--color-accent)">
            <animateMotion dur="7s" repeatCount="indefinite" begin="3s" rotate="auto">
              <mpath href="#flow-route" />
            </animateMotion>
          </circle>
        )}
      </svg>
      <figcaption className="eyebrow mt-4">Request lifecycle · MVC</figcaption>
    </figure>
  )
}
