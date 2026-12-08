import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'ghost'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
}

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-sm px-5 py-3 text-sm font-medium transition-[background-color,color,border-color,transform] duration-[var(--dur-base)] ease-out-expo active:translate-y-px'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-text',
  ghost: 'border border-line-strong text-text hover:border-accent hover:text-accent',
}

export function Button({ variant = 'primary', icon, external, className = '', children, ...rest }: ButtonProps) {
  return (
    <a
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      <span>{children}</span>
      {icon && <span className="transition-transform duration-[var(--dur-base)] ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5">{icon}</span>}
    </a>
  )
}
