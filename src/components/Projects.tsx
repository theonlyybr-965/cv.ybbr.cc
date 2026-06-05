import { Section } from './Section'
import { Reveal } from '@/lib/motion'
import { TiltCard } from './TiltCard'
import { projects } from '@/data/content'
import { accentVar } from '@/lib/accents'

export function Projects() {
  if (projects.length === 0) {
    return (
      <Section id="projects" eyebrow="03 — Work" title={<>Things I’ve built.</>}>
        <Reveal>
          <div className="rounded-[var(--radius-card)] border border-dashed border-[var(--color-line)] bg-[var(--color-surface)] p-10 text-center">
            <p className="text-lg text-[var(--color-fg-muted)]">
              Selected projects are on their way.
            </p>
            <p className="mt-2 font-mono text-sm text-[var(--color-fg-dim)]">
              In the meantime, my work shows up in my certifications and academic
              record below.
            </p>
          </div>
        </Reveal>
      </Section>
    )
  }

  return (
    <Section id="projects" eyebrow="03 — Work" title={<>Things I’ve built.</>}>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <TiltCard className="h-full">
              <div
                className="flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-7 transition-colors hover:border-[color:var(--accent)]"
                style={{ ['--accent' as string]: accentVar[p.accent] }}
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h3 className="text-2xl">{p.name}</h3>
                  {p.featured && (
                    <span
                      className="shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider"
                      style={{
                        color: accentVar[p.accent],
                        background: `color-mix(in oklab, ${accentVar[p.accent]} 14%, transparent)`,
                      }}
                    >
                      Featured
                    </span>
                  )}
                </div>

                <p
                  className="mb-2 text-sm font-medium"
                  style={{ color: accentVar[p.accent] }}
                >
                  {p.tagline}
                </p>
                <p className="mb-6 flex-1 leading-relaxed text-[var(--color-fg-muted)]">
                  {p.description}
                </p>

                {p.role && (
                  <p className="mb-4 font-mono text-xs text-[var(--color-fg-dim)]">
                    Role: {p.role}
                  </p>
                )}

                <div className="mb-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--color-line)] bg-[var(--color-ink-2)] px-2 py-1 font-mono text-xs text-[var(--color-fg-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {p.links && p.links.length > 0 && (
                  <div className="flex flex-wrap gap-4">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 text-sm font-medium text-[var(--color-fg)] transition-colors hover:text-[color:var(--accent)]"
                      >
                        {l.label}
                        <span className="transition-transform group-hover:translate-x-0.5">
                          →
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
