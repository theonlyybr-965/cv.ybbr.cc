import { useState } from 'react'
import { Section } from './Section'
import { motion, staggerContainer, staggerItem } from '@/lib/motion'
import { certifications, type Certification } from '@/data/content'
import { CertModal } from './CertModal'

const categories: Certification['category'][] = ['Cybersecurity', 'AI & Software']

export function Certifications() {
  const [selected, setSelected] = useState<Certification | null>(null)

  if (certifications.length === 0) {
    return (
      <Section id="credentials" eyebrow="06 — Credentials" title={<>Certifications.</>}>
        <p className="font-mono text-sm text-[var(--color-fg-dim)]">
          Coming soon — certificates are being added.
        </p>
      </Section>
    )
  }

  return (
    <Section
      id="credentials"
      eyebrow="06 — Credentials"
      title={
        <>
          {certifications.length} certifications,{' '}
          <span className="text-gradient">verified</span>.
        </>
      }
    >
      <p className="-mt-6 mb-10 font-mono text-sm text-[var(--color-fg-dim)]">
        Tap any card to view the certificate.
      </p>

      <div className="space-y-12">
        {categories.map((cat) => {
          const items = certifications.filter((c) => c.category === cat)
          if (items.length === 0) return null
          return (
            <div key={cat}>
              <h3 className="mb-5 font-mono text-sm uppercase tracking-widest text-[var(--color-fg-dim)]">
                {cat}{' '}
                <span className="text-[var(--color-violet)]">[{items.length}]</span>
              </h3>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {items.map((c) => (
                  <motion.button
                    key={c.name}
                    type="button"
                    variants={staggerItem}
                    whileHover={{ y: -3 }}
                    onClick={() => setSelected(c)}
                    className="group flex items-start justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 text-left transition-colors hover:border-[var(--color-violet)]"
                  >
                    <div className="min-w-0">
                      <h4 className="text-lg leading-snug">{c.name}</h4>
                      <p className="mt-1 text-sm text-[var(--color-fg-muted)]">
                        {c.issuer}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-[var(--color-fg-dim)]">
                        {c.date && <span>{c.date}</span>}
                        {c.hours && <span>· {c.hours}</span>}
                        {c.credentialId && <span>· ID {c.credentialId}</span>}
                      </div>
                    </div>
                    <span className="mt-1 shrink-0 text-[var(--color-fg-dim)] transition-colors group-hover:text-[var(--color-violet)]">
                      View ↗
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            </div>
          )
        })}
      </div>

      <CertModal cert={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
