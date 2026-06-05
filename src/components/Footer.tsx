import { profile } from '@/data/content'

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-sm text-[var(--color-fg-dim)]">
          © {profile.displayName} · cv.ybbr.cc
        </p>
        <div className="flex gap-5">
          {profile.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
