import { Reveal } from '@/lib/motion'
import { MagneticButton } from './MagneticButton'
import { profile } from '@/data/content'

export function Contact() {
  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-28 md:py-40"
    >
      <div className="pointer-events-none absolute inset-x-6 top-1/2 -z-10 mx-auto h-64 max-w-3xl -translate-y-1/2 rounded-full bg-[var(--color-violet)] opacity-15 blur-[120px]" />
      <Reveal>
        <p className="mb-4 text-center font-mono text-sm uppercase tracking-[0.25em] text-[var(--color-fg-dim)]">
          08 — Contact
        </p>
        <h2 className="mx-auto max-w-3xl text-center text-4xl sm:text-6xl lg:text-7xl">
          Let's build <span className="text-gradient">something</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-center text-lg text-[var(--color-fg-muted)]">
          Open to opportunities, collaborations, and good problems. The fastest way
          to reach me is below.
        </p>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href={`mailto:${profile.email}`} primary>
            {profile.email}
          </MagneticButton>
          {profile.socials.map((s) => (
            <MagneticButton key={s.href} href={s.href}>
              {s.label}
            </MagneticButton>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
