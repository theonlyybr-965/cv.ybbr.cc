import { Section } from './Section'
import { Reveal } from '@/lib/motion'
import { experience } from '@/data/content'

export function Experience() {
  if (experience.length === 0) return null

  return (
    <Section id="experience" eyebrow="02 — Experience" title={<>Where I’ve worked.</>}>
      <div className="relative space-y-8 border-l border-[var(--color-line)] pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.company + e.role} delay={i * 0.08}>
            <div className="relative">
              <span className="absolute -left-[42px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-violet)]" />
              <div className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl">{e.role}</h3>
                    <p className="mt-1 text-[var(--color-fg-muted)]">
                      {e.company}
                      {e.location && (
                        <span className="text-[var(--color-fg-dim)]">
                          {' '}
                          · {e.location}
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--color-line)] bg-[var(--color-ink-2)] px-3 py-1 font-mono text-xs text-[var(--color-fg-muted)]">
                    {e.period}
                  </span>
                </div>

                <p className="mt-5 leading-relaxed text-[var(--color-fg-muted)]">
                  {e.summary}
                </p>

                {e.highlights && e.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {e.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-fg-muted)]"
                      >
                        <span className="mt-1 text-[var(--color-violet)]">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {e.tech && e.tech.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[var(--color-line)] bg-[var(--color-ink-2)] px-2 py-1 font-mono text-xs text-[var(--color-fg-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
