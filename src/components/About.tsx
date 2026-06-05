import { Section } from './Section'
import { Reveal } from '@/lib/motion'
import { profile } from '@/data/content'

const stats = [
  { value: '3.22', label: 'GPA · B.Sc. Computer Engineering' },
  { value: '12', label: 'Professional certifications' },
  { value: '200+', label: 'Hours of security training' },
]

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title={<>A bit about me.</>}>
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div className="space-y-6">
          {profile.bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-[var(--color-fg-muted)] md:text-xl">
                {p}
              </p>
            </Reveal>
          ))}
          {profile.showLocation && profile.location && (
            <Reveal delay={0.2}>
              <p className="font-mono text-sm text-[var(--color-fg-dim)]">
                📍 {profile.location}
              </p>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1}>
          <div className="grid gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6"
              >
                <div className="font-display text-4xl font-bold text-gradient">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-[var(--color-fg-muted)]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
