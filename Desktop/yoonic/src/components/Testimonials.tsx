import { testimonials } from '../data/testimonials'
import { useInView } from '../hooks'

/** Client quotes, shown as written. Renders nothing while `testimonials` is empty. */
export function Testimonials() {
  const [ref, inView] = useInView<HTMLElement>()
  if (testimonials.length === 0) return null
  return (
    <section ref={ref} data-in={inView} id="testimonials" aria-label="Client testimonials" className="pb-24 lg:pb-32">
      <div className="container-y grid border-t border-ink/90 md:grid-cols-3">
        {testimonials.map((item, i) => (
          <figure
            key={i}
            className={`anim flex flex-col border-b border-line py-8 md:border-b-0 md:px-8 md:py-10 md:first:ps-0 ${i > 0 ? 'md:border-s' : ''}`}
            style={{ ['--d' as string]: `${150 + i * 110}ms` }}
          >
            <blockquote className="flex-1 text-[20px] leading-[1.4] tracking-[-0.02em] text-ink">“{item.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              {item.avatar ? (
                <img src={item.avatar} alt="" className="size-10 rounded-full object-cover" />
              ) : (
                <span aria-hidden className="size-10 rounded-full border border-line bg-sand" />
              )}
              <span>
                <span className="block text-[14.5px] font-medium">{item.name}</span>
                <span className="block text-[13px] text-muted">
                  {item.role}, {item.company}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
