import { Eye, Search, UserCheck } from 'lucide-react'
import { useInView } from '../hooks'
import { useI18n } from '../i18n'

const icons = [Search, UserCheck, Eye]

export function About() {
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>()
  const [a, b, c] = t.about.lead
  return (
    <section ref={ref} data-in={inView} id="about" aria-labelledby="about-title" className="py-28 lg:py-40">
      <div className="container-y">
        <h2 id="about-title" className="sr-only">
          {t.about.srTitle}
        </h2>
        <p className="anim max-w-[1040px] text-pretty text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-[1.14] tracking-[-0.035em] text-muted">
          {a} <span className="text-ink">{b}</span> {c}
        </p>

        <div className="mt-20 grid gap-10 md:grid-cols-3 md:gap-0">
          {t.about.principles.map((p, i) => {
            const Icon = icons[i]
            return (
              <div
                key={i}
                className={`anim border-t border-line pt-6 md:pe-8 ${i > 0 ? 'md:ps-8' : ''}`}
                style={{ ['--d' as string]: `${200 + i * 120}ms` }}
              >
                <span className="grid size-10 place-items-center rounded-[12px] bg-plum-mist text-plum">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 max-w-[340px] text-[15.5px] leading-[1.6] text-muted">{p.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
