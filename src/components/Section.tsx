import type { ReactNode } from 'react'
import { Reveal } from '@/lib/motion'

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = '',
}: {
  id: string
  eyebrow?: string
  title?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 md:py-32 ${className}`}
    >
      {(eyebrow || title) && (
        <Reveal className="mb-12 md:mb-16">
          {eyebrow && (
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.25em] text-[var(--color-fg-dim)]">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-4xl md:text-5xl lg:text-6xl">{title}</h2>
          )}
        </Reveal>
      )}
      {children}
    </section>
  )
}
