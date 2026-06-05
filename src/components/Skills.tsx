import { Section } from './Section'
import { motion, staggerContainer, staggerItem } from '@/lib/motion'
import { skillGroups } from '@/data/content'
import { accentVar } from '@/lib/accents'

export function Skills() {
  return (
    <Section id="skills" eyebrow="04 — Skills" title={<>What I work with.</>}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: gi * 0.1 }}
            className="group relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6"
          >
            <div
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
              style={{ background: accentVar[group.accent] }}
            />
            <h3
              className="mb-5 font-mono text-sm uppercase tracking-widest"
              style={{ color: accentVar[group.accent] }}
            >
              {group.title}
            </h3>
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-wrap gap-2"
            >
              {group.skills.map((s) => (
                <motion.li
                  key={s.name}
                  variants={staggerItem}
                  whileHover={{ scale: 1.06, y: -2 }}
                  className="cursor-default rounded-full border border-[var(--color-line)] bg-[var(--color-ink-2)] px-3 py-1.5 text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
                >
                  {s.name}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
