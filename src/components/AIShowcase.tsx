import { Section } from './Section'
import { Reveal } from '@/lib/motion'
import { aiHighlights } from '@/data/content'
import { accentVar } from '@/lib/accents'

export function AIShowcase() {
  return (
    <Section
      id="ai"
      eyebrow="05 — AI"
      title={
        <>
          Building <span className="text-gradient">with AI</span>, not around it.
        </>
      }
    >
      <Reveal>
        <p className="mb-12 max-w-2xl text-lg text-[var(--color-fg-muted)]">
          I use AI as a force multiplier — reading unfamiliar codebases, prototyping
          fast, and shipping more with less friction. Here's how that shows up in my
          work.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {aiHighlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.08}>
            <div
              className="group relative h-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-ink-2)] p-7"
              style={{ ['--accent' as string]: accentVar[h.accent] }}
            >
              <div
                className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl font-mono text-sm"
                style={{
                  color: accentVar[h.accent],
                  background: `color-mix(in oklab, ${accentVar[h.accent]} 16%, transparent)`,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mb-3 text-xl">{h.title}</h3>
              <p className="leading-relaxed text-[var(--color-fg-muted)]">{h.body}</p>
              <div
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                style={{ background: accentVar[h.accent] }}
              />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
