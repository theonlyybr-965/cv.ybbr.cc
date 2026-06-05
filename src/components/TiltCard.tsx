import { useRef, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

/** Card that tilts in 3D toward the cursor, with a moving sheen. */
export function TiltCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const px = useMotionValue(50)
  const py = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sry = useSpring(ry, { stiffness: 200, damping: 18 })
  const sheen = useMotionTemplate`radial-gradient(400px circle at ${px}% ${py}%, rgba(255,255,255,0.07), transparent 50%)`

  function onMove(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const cx = (e.clientX - r.left) / r.width
    const cy = (e.clientY - r.top) / r.height
    ry.set((cx - 0.5) * 12)
    rx.set((0.5 - cy) * 12)
    px.set(cx * 100)
    py.set(cy * 100)
  }
  function reset() {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={`relative ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 rounded-[var(--radius-card)]"
        style={{ background: sheen }}
      />
      {children}
    </motion.div>
  )
}
