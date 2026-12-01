import { Menu, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSite } from '../context'
import { services } from '../data/services'
import { useI18n } from '../i18n'
import { Button } from './Button'
import { LanguageMenu } from './LanguageMenu'
import { Wordmark } from './Wordmark'

const HREFS = services.map((s) => `#${s.anchor}`)

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      const hit = HREFS.find((href) => {
        const r = document.getElementById(href.slice(1))?.getBoundingClientRect()
        return r && r.top <= line && r.bottom > line
      })
      setActive(hit ?? '')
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
  }, [])
  return active
}

export function Navbar() {
  const { openBooking } = useSite()
  const { t } = useI18n()
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const links = useMemo(() => services.map((s) => ({ label: t.nav[s.id], href: `#${s.anchor}` })), [t])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !menuOpen
  }, [menuOpen])

  // Close the mobile menu on escape, outside click or when resizing to desktop.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node
      if (!panelRef.current?.contains(t) && !menuButtonRef.current?.contains(t)) setMenuOpen(false)
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      mq.removeEventListener('change', onMq)
    }
  }, [menuOpen])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4" style={{ right: 'var(--scrollbar-comp, 0px)' }}>
      <nav
        aria-label={t.nav.primary}
        className={`pointer-events-auto relative mx-auto flex h-[60px] max-w-[1120px] items-center justify-between rounded-[var(--radius-nav)] border bg-[#FFFDFB]/90 pe-2 ps-5 backdrop-blur-md transition-[box-shadow,border-color] duration-200 sm:ps-6 ${
          scrolled || menuOpen ? 'border-line shadow-[var(--shadow-nav)]' : 'border-line/70 shadow-[var(--shadow-soft)]'
        }`}
      >
        <a href="#home" aria-label={t.nav.home} className="-ms-1 rounded-lg px-1 py-1 text-[23px]">
          <Wordmark />
        </a>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {links.map((l) => {
            const isActive = active === l.href
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-[14.5px] transition-colors duration-200 ${
                    isActive ? 'bg-sand text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageMenu onOpen={() => setMenuOpen(false)} />
          <span className="hidden lg:block">
            <Button variant="primary" arrow onClick={() => openBooking()}>
              {t.nav.talk}
            </Button>
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink shadow-[var(--shadow-soft)] transition-colors hover:bg-sand lg:hidden"
          >
            {menuOpen ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>

        {/* Mobile panel */}
        <div
          ref={panelRef}
          id="mobile-menu"
          className={`absolute inset-x-0 top-[calc(100%+8px)] origin-top rounded-[22px] border border-line bg-[#FFFDFB] p-2 shadow-[var(--shadow-nav)] transition-[opacity,transform] duration-[240ms] ease-[var(--ease-out-soft)] lg:hidden ${
            menuOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1.5 opacity-0'
          }`}
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-[14px] px-4 py-3.5 text-[17px] transition-colors hover:bg-sand ${
                    active === l.href ? 'text-ink' : 'text-muted'
                  }`}
                >
                  {l.label}
                  {active === l.href && <span aria-hidden className="size-1.5 rounded-full bg-plum" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-line p-2 pt-3">
            <Button
              variant="primary"
              size="lg"
              arrow
              className="w-full"
              onClick={() => {
                setMenuOpen(false)
                openBooking()
              }}
            >
              {t.nav.talk}
            </Button>
          </div>
        </div>
      </nav>
    </header>
  )
}
