import { X } from 'lucide-react'
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n'

const DURATION = 280
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

let lockCount = 0
function lockScroll() {
  if (lockCount++ > 0) return
  const scrollbar = window.innerWidth - document.documentElement.clientWidth
  document.body.style.overflow = 'hidden'
  if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
  document.documentElement.style.setProperty('--scrollbar-comp', `${scrollbar}px`)
}
function unlockScroll() {
  if (--lockCount > 0) return
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
  document.documentElement.style.setProperty('--scrollbar-comp', '0px')
}

export interface DialogProps {
  open: boolean
  onClose: () => void
  /** Accessible title element id is wired automatically; render the title via `title`. */
  title: ReactNode
  children: ReactNode
  /** Sticky footer (CTA area). */
  footer?: ReactNode
  /** Called after the close transition has finished. */
  onAfterClose?: () => void
  maxWidth?: number
  initialFocusRef?: React.RefObject<HTMLElement>
}

/**
 * A single, native-feeling modal. Centered card on larger screens, bottom sheet on phones.
 * Handles focus trap, escape/outside click, scroll lock, focus return and enter/exit transitions.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  onAfterClose,
  maxWidth = 760,
  initialFocusRef,
}: DialogProps) {
  const [mounted, setMounted] = useState(open)
  const [visible, setVisible] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const { t } = useI18n()

  // Mount / unmount around the transition.
  useLayoutEffect(() => {
    if (open) {
      const active = document.activeElement as HTMLElement | null
      // Never capture an element inside the dialog itself (e.g. on effect re-runs).
      if (active && !panelRef.current?.contains(active) && active !== document.body) returnFocusRef.current = active
      setMounted(true)
    } else if (mounted) {
      setVisible(false)
      const t = window.setTimeout(() => {
        setMounted(false)
        returnFocusRef.current?.focus({ preventScroll: true })
        returnFocusRef.current = null
        onAfterClose?.()
      }, DURATION)
      return () => window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!mounted || !open) return
    lockScroll()
    // Two frames so the initial (hidden) styles are committed before transitioning.
    let r2 = 0
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setVisible(true))
    })
    const focusTarget = initialFocusRef?.current ?? panelRef.current
    focusTarget?.focus({ preventScroll: true })
    return () => {
      cancelAnimationFrame(r1)
      cancelAnimationFrame(r2)
      unlockScroll()
    }
  }, [mounted, open, initialFocusRef])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => n.offsetParent !== null || n === document.activeElement,
      )
      if (nodes.length === 0) {
        e.preventDefault()
        return
      }
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || active === panelRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    },
    [onClose],
  )

  if (!mounted) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      onKeyDown={onKeyDown}
      data-state={visible ? 'open' : 'closed'}
    >
      {/* Backdrop */}
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 bg-[rgb(28_22_27/0.4)] backdrop-blur-[10px] transition-opacity duration-[280ms] ease-out ${visible ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        style={{ maxWidth }}
        className={`relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-white/70 bg-ivory shadow-[var(--shadow-dialog)] outline-none transition-[opacity,transform] duration-[280ms] ease-[var(--ease-out-soft)] will-change-transform sm:max-h-[min(88dvh,900px)] sm:rounded-[var(--radius-dialog)] ${
          visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-6 opacity-0 sm:translate-y-[10px] sm:scale-[0.98]'
        }`}
      >
        {/* Grabber for the sheet presentation */}
        <div aria-hidden className="flex justify-center pt-2.5 sm:hidden">
          <span className="h-[5px] w-10 rounded-full bg-[#D9D0D6]" />
        </div>

        <header className="flex items-start justify-between gap-6 px-6 pb-2 pt-4 sm:px-10 sm:pt-8">
          <div className="min-w-0">
            <h2 id={titleId} className="text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="-me-1 grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-ink shadow-[var(--shadow-soft)] transition-colors duration-200 hover:bg-sand"
          >
            <X className="size-[18px]" strokeWidth={2} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-2 sm:px-10">{children}</div>

        {footer && (
          <footer className="border-t border-line bg-white/80 px-6 pb-[max(20px,env(safe-area-inset-bottom))] pt-5 sm:px-10 sm:pb-7">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  )
}
