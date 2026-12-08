import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'article'
}

const ease = [0.16, 1, 0.3, 1] as const

/** Fades and lifts content into view once. Honours prefers-reduced-motion via MotionConfig. */
export function Reveal({ children, delay = 0, y = 18, className, as = 'div' }: RevealProps) {
  const Tag = m[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Tag>
  )
}
