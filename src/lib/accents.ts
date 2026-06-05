export type Accent = 'violet' | 'fuchsia' | 'cyan' | 'lime' | 'amber'

export const accentText: Record<Accent, string> = {
  violet: 'text-[var(--color-violet)]',
  fuchsia: 'text-[var(--color-fuchsia)]',
  cyan: 'text-[var(--color-cyan)]',
  lime: 'text-[var(--color-lime)]',
  amber: 'text-[var(--color-amber)]',
}

export const accentBg: Record<Accent, string> = {
  violet: 'bg-[var(--color-violet)]',
  fuchsia: 'bg-[var(--color-fuchsia)]',
  cyan: 'bg-[var(--color-cyan)]',
  lime: 'bg-[var(--color-lime)]',
  amber: 'bg-[var(--color-amber)]',
}

export const accentVar: Record<Accent, string> = {
  violet: 'var(--color-violet)',
  fuchsia: 'var(--color-fuchsia)',
  cyan: 'var(--color-cyan)',
  lime: 'var(--color-lime)',
  amber: 'var(--color-amber)',
}
