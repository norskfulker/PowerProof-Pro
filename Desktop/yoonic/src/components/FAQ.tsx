import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { site } from '../config'
import { useI18n } from '../i18n'
import { Reveal } from './Reveal'

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-5 text-start text-[17px] font-medium tracking-[-0.015em] sm:py-6 sm:text-[18px]"
        >
          <span className="transition-colors duration-200 group-hover:text-plum">{q}</span>
          <span
            aria-hidden
            className={`grid size-8 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-[240ms] ease-out ${
              open ? 'rotate-45 border-plum bg-plum text-white' : 'border-line bg-white text-ink group-hover:border-[#D5CAD1]'
            }`}
          >
            <Plus className="size-4" strokeWidth={2} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-[260ms] ease-[var(--ease-out-soft)] ${open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[680px] pb-6 pe-12 text-[15.5px] leading-[1.65] text-muted">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function FAQ() {
  const { t } = useI18n()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 lg:py-32">
      <div className="container-y grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <h2 id="faq-title" className="text-balance text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            {t.faq.title}
          </h2>
          <p className="mt-5 max-w-[380px] text-[16.5px] leading-[1.6] text-muted">
            {t.faq.leadBefore}
            <a href={`mailto:${site.email}`} dir="ltr" className="text-ink underline decoration-line underline-offset-4 hover:decoration-plum">
              {site.email}
            </a>
            {t.faq.leadAfter}
          </p>
        </Reveal>
        <Reveal className="border-t border-ink/90 lg:col-span-7">
          {t.faq.items.map((f, i) => (
            <Item key={i} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
