import { useEffect, useRef } from 'react'
import type { LucideIcon } from 'lucide-react'

type Tone = 'light' | 'plum'

/**
 * A simple list where a solid bar fills in behind each row as it scrolls up the viewport.
 * The progress is written straight to a CSS variable (`--p`) — no re-renders while scrolling.
 * Rows fill one after another because each row's progress is based on its own position.
 */
export function CapabilityBars({ items, icons, tone = 'light' }: { items: string[]; icons: LucideIcon[]; tone?: Tone }) {
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let raf = 0
    const update = () => {
      raf = 0
      // Query each time: rows are re-created when the language (and so the labels) change.
      const rows = Array.from(list.children) as HTMLElement[]
      const vh = window.innerHeight
      const start = vh * 0.92 // row centre enters here → empty
      const end = vh * 0.55 // row centre reaches here → full
      for (const row of rows) {
        const r = row.getBoundingClientRect()
        const centre = r.top + r.height / 2
        const p = Math.min(1, Math.max(0, (start - centre) / (start - end)))
        row.style.setProperty('--p', p.toFixed(4))
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [items])

  const plum = tone === 'plum'

  const Row = ({ label, Icon, n, filled }: { label: string; Icon: LucideIcon; n: number; filled: boolean }) => (
    <div className="flex items-center gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-5">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-[12px] ${
          filled ? (plum ? 'bg-plum-mist text-plum' : 'bg-white/15 text-white') : plum ? 'bg-white/15 text-white' : 'bg-plum-mist text-plum'
        }`}
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1 text-[16px] font-medium leading-[1.3] tracking-[-0.015em] sm:text-[18px]">{label}</span>
      <span className={`shrink-0 text-[13px] tabular-nums ${filled ? (plum ? 'text-muted' : 'text-white/70') : plum ? 'text-white/50' : 'text-muted'}`}>
        {String(n).padStart(2, '0')}
      </span>
    </div>
  )

  return (
    <ul ref={listRef} className="flex flex-col gap-2.5">
      {items.map((label, i) => {
        const Icon = icons[i] ?? icons[0]
        return (
          <li
            key={i}
            className={`relative overflow-hidden rounded-[18px] border ${
              plum ? 'border-white/15 bg-white/[0.06] text-white' : 'border-line bg-white text-ink shadow-[var(--shadow-soft)]'
            }`}
          >
            <Row label={label} Icon={Icon} n={i + 1} filled={false} />
            <div aria-hidden className={`bar-fill absolute inset-0 ${plum ? 'bg-white text-ink' : 'bg-plum text-white'}`}>
              <Row label={label} Icon={Icon} n={i + 1} filled />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
