import { useInView } from '../hooks'
import { useI18n } from '../i18n'

/** How an engagement runs: scope, execute, measure. */
export function Delivery() {
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <section ref={ref} data-in={inView} id="how-we-deliver" aria-labelledby="delivery-title" className="py-24 lg:py-32">
      <div className="container-y">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="delivery-title" className="anim text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            {t.delivery.title}
          </h2>
          <p className="anim max-w-[360px] text-[16px] leading-[1.6] text-muted" style={{ ['--d' as string]: '100ms' }}>
            {t.delivery.lead}
          </p>
        </div>
        <ol className="mt-14 grid border-t border-ink/90 md:grid-cols-3">
          {t.delivery.steps.map((step, i) => (
            <li
              key={i}
              className={`anim border-b border-line py-8 md:border-b-0 md:px-8 md:py-10 md:first:ps-0 ${i > 0 ? 'md:border-s' : ''}`}
              style={{ ['--d' as string]: `${150 + i * 110}ms` }}
            >
              <span className="text-[14px] font-medium tabular-nums text-plum">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-[24px] font-medium leading-[1.15] tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 max-w-[320px] text-[16px] leading-[1.6] text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
