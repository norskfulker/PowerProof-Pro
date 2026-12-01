import { Check, Globe } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { LANG_CODES, LANGS, useI18n } from '../i18n'

/** Compact language picker: globe + current code, opening a list of native language names. */
export function LanguageMenu({ onOpen }: { onOpen?: () => void }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${t.nav.language}: ${t.label}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => {
          if (!open) onOpen?.()
          setOpen((v) => !v)
        }}
        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-[13.5px] font-medium text-ink shadow-[var(--shadow-soft)] transition-colors hover:bg-sand"
      >
        <Globe className="size-4" strokeWidth={1.75} />
        <span className="uppercase">{lang}</span>
      </button>

      <ul
        id={listId}
        className={`absolute end-0 top-[calc(100%+10px)] z-10 w-48 origin-top rounded-[18px] border border-line bg-[#FFFDFB] p-1.5 shadow-[var(--shadow-nav)] transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-out-soft)] ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        {LANG_CODES.map((code) => {
          const active = code === lang
          return (
            <li key={code}>
              <button
                type="button"
                lang={code}
                aria-current={active ? 'true' : undefined}
                onClick={() => {
                  setLang(code)
                  setOpen(false)
                  buttonRef.current?.focus()
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-[12px] px-3 py-2.5 text-start text-[15px] transition-colors hover:bg-sand ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {LANGS[code].label}
                {active && <Check className="size-4 text-plum" strokeWidth={2} />}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
