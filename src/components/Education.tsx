import { Section } from './Section'
import { Reveal } from '@/lib/motion'
import { education } from '@/data/content'

export function Education() {
  return (
    <Section id="education" eyebrow="07 — Academics" title={<>Education & record.</>}>
      <div className="relative space-y-8 border-l border-[var(--color-line)] pl-8">
        {education.map((e, i) => (
          <Reveal key={e.institution} delay={i * 0.08}>
            <div className="relative">
              <span className="absolute -left-[42px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-violet)]" />
              <div className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl">{e.institution}</h3>
                    <p className="mt-1 text-[var(--color-fg-muted)]">{e.degree}</p>
                  </div>
                  {e.gpa && (
                    <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-2)] px-4 py-2 text-center">
                      <div className="font-display text-2xl font-bold text-gradient">
                        {e.gpa}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-dim)]">
                        GPA
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap gap-x-4 font-mono text-xs text-[var(--color-fg-dim)]">
                  {e.period && <span>{e.period}</span>}
                  {e.location && <span>{e.location}</span>}
                </div>

                {e.highlights && e.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {e.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-2 text-sm text-[var(--color-fg-muted)]"
                      >
                        <span className="text-[var(--color-violet)]">▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                {e.transcriptFile && (
                  <a
                    href={e.transcriptFile}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-violet)] hover:underline"
                  >
                    View transcript ↗
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
