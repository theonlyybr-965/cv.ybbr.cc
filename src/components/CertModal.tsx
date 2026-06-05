import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Certification } from '@/data/content'

export function CertModal({
  cert,
  onClose,
}: {
  cert: Certification | null
  onClose: () => void
}) {
  // close on Escape + lock body scroll while open
  useEffect(() => {
    if (!cert) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [cert, onClose])

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.name} certificate`}
        >
          {/* backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* panel */}
          <motion.div
            className="glass relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-line)] bg-[var(--color-surface)] p-5">
              <div className="min-w-0">
                <h3 className="truncate text-lg leading-snug">{cert.name}</h3>
                <p className="mt-0.5 text-sm text-[var(--color-fg-muted)]">
                  {cert.issuer}
                  {cert.date && (
                    <span className="text-[var(--color-fg-dim)]"> · {cert.date}</span>
                  )}
                  {cert.hours && (
                    <span className="text-[var(--color-fg-dim)]"> · {cert.hours}</span>
                  )}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="shrink-0 rounded-full border border-[var(--color-line)] bg-[var(--color-ink-2)] px-3 py-1.5 text-sm text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-fuchsia)] hover:text-[var(--color-fg)]"
              >
                Esc ✕
              </button>
            </div>

            {/* PDF preview */}
            <div className="min-h-0 flex-1 bg-[var(--color-ink)]">
              {cert.file ? (
                <iframe
                  src={`${cert.file}#toolbar=0&navpanes=0&view=FitH`}
                  title={cert.name}
                  className="h-[60vh] w-full"
                />
              ) : (
                <div className="flex h-[40vh] items-center justify-center px-6 text-center text-sm text-[var(--color-fg-dim)]">
                  No preview available — use the verify link below.
                </div>
              )}
            </div>

            {/* footer actions */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-line)] bg-[var(--color-surface)] p-4">
              {cert.file && (
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[var(--color-line)] bg-[var(--color-ink-2)] px-4 py-2 text-sm font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-violet)]"
                >
                  Open PDF ↗
                </a>
              )}
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[var(--color-violet)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-fuchsia)]"
                >
                  Verify credential ↗
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
