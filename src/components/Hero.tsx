import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { profile } from '@/data/content'
import { easeOutExpo } from '@/lib/motion'
import { MagneticButton } from './MagneticButton'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  // cursor-follow spotlight
  const mx = useMotionValue(50)
  const my = useMotionValue(30)
  const sx = useSpring(mx, { stiffness: 80, damping: 20 })
  const sy = useSpring(my, { stiffness: 80, damping: 20 })
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(124,92,255,0.18), transparent 60%)`

  function onMove(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
    >
      {/* layered backgrounds */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      <Blobs />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)]/60 px-4 py-1.5 font-mono text-sm text-[var(--color-fg-muted)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-lime)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-lime)]" />
          </span>
          {profile.headline}
        </motion.p>

        <h1 className="max-w-4xl text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
          {'Hi, I’m '.split('').map((c, i) => (
            <Char key={i} c={c} i={i} />
          ))}
          <span className="text-gradient">{profile.displayName}</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.5 }}
          className="mt-8 max-w-2xl text-lg text-[var(--color-fg-muted)] md:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#projects" primary>
            See my work
          </MagneticButton>
          <MagneticButton href="#contact">Get in touch</MagneticButton>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-fg-dim)]"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-[var(--color-line)] p-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-[var(--color-fg-dim)]" />
        </motion.div>
      </motion.a>
    </section>
  )
}

function Char({ c, i }: { c: string; i: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 30, rotate: -8 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.15 + i * 0.03 }}
      className="inline-block whitespace-pre"
    >
      {c}
    </motion.span>
  )
}

function Blobs() {
  const blobs = [
    { c: 'var(--color-violet)', x: '8%', y: '20%', s: 420, d: 0 },
    { c: 'var(--color-fuchsia)', x: '70%', y: '12%', s: 360, d: 2 },
    { c: 'var(--color-cyan)', x: '55%', y: '65%', s: 320, d: 4 },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-25 blur-[90px]"
          style={{ background: b.c, width: b.s, height: b.s, left: b.x, top: b.y }}
          animate={{ x: [0, 30, -20, 0], y: [0, -25, 20, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: b.d }}
        />
      ))}
    </div>
  )
}
