import { testimonials } from '../data/testimonials'
import { useInView } from '../hooks'
import { useI18n } from '../i18n'

export function Testimonials() {
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <section ref={ref} data-in={inView} id="testimonials" aria-labelledby="testimonials-title" className="py-24 lg:py-32">
      <div className="container-y">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="testimonials-title" className="anim text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            {t.testimonials.title}
          </h2>
          <p className="anim max-w-[360px] text-[16px] leading-[1.6] text-muted" style={{ ['--d' as string]: '100ms' }}>
            {t.testimonials.lead}
          </p>
        </div>
        <div className="mt-14 grid border-t border-ink/90 md:grid-cols-3">
          {testimonials.map((item, i) => {
            // Placeholder entries are shown in the visitor's language; real quotes appear as written.
            const quote = item.placeholder ? t.testimonials.quotes[i] ?? item.quote : item.quote
            const name = item.placeholder ? t.testimonials.name : item.name
            const role = item.placeholder ? t.testimonials.role : item.role
            const company = item.placeholder ? t.testimonials.company : item.company
            return (
              <figure
                key={i}
                className={`anim flex flex-col border-b border-line py-8 md:border-b-0 md:px-8 md:py-10 md:first:ps-0 ${i > 0 ? 'md:border-s' : ''}`}
                style={{ ['--d' as string]: `${150 + i * 110}ms` }}
              >
                {item.placeholder && (
                  <span className="mb-6 self-start rounded-full border border-dashed border-[#D5CAD1] px-2.5 py-1 text-[11px] font-medium text-muted">
                    {t.testimonials.badge}
                  </span>
                )}
                <blockquote className={`flex-1 text-[20px] leading-[1.4] tracking-[-0.02em] ${item.placeholder ? 'text-muted' : 'text-ink'}`}>
                  “{quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  {item.avatar ? (
                    <img src={item.avatar} alt="" className="size-10 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden className="size-10 rounded-full border border-line bg-sand" />
                  )}
                  <span>
                    <span className="block text-[14.5px] font-medium">{name}</span>
                    <span className="block text-[13px] text-muted">
                      {role}, {company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
