import { Building2, Rocket, TrendingUp } from 'lucide-react'
import { useInView } from '../hooks'
import { useI18n } from '../i18n'

const icons = [Rocket, TrendingUp, Building2]

export function Audience() {
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <section ref={ref} data-in={inView} id="who-we-work-with" aria-labelledby="audience-title" className="py-24 lg:py-36">
      <div className="container-y grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="audience-title" className="anim text-balance text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            {t.audience.title}
          </h2>
          <p className="anim mt-6 max-w-[420px] text-[17px] leading-[1.6] text-muted" style={{ ['--d' as string]: '100ms' }}>
            {t.audience.lead}
          </p>
        </div>
        <ul className="border-t border-ink/90 lg:col-span-7">
          {t.audience.items.map((a, i) => {
            const Icon = icons[i]
            return (
              <li
                key={i}
                className="anim group grid gap-3 border-b border-line py-7 sm:grid-cols-[minmax(0,260px)_1fr] sm:gap-8"
                style={{ ['--d' as string]: `${120 + i * 90}ms` }}
              >
                <h3 className="flex items-center gap-3 text-[20px] font-medium tracking-[-0.025em]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-plum-mist text-plum transition-colors duration-200 group-hover:bg-plum group-hover:text-white">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  {a.title}
                </h3>
                <p className="text-[16px] leading-[1.6] text-muted sm:pt-2">{a.body}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
