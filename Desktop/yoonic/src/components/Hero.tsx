import { useSite } from '../context'
import { useInView } from '../hooks'
import { useI18n } from '../i18n'
import { Button } from './Button'

export function Hero() {
  const { openBooking } = useSite()
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>('0px')
  return (
    <section ref={ref} data-in={inView} id="home" aria-labelledby="hero-title" className="relative pb-8 pt-36 sm:pt-44 lg:pb-16 lg:pt-52">
      <div className="container-y">
        <h1
          id="hero-title"
          className="hero-title max-w-[1100px] text-[clamp(3rem,9.2vw,8.25rem)] font-medium leading-[0.9] tracking-[-0.055em] text-ink"
        >
          {t.hero.lines.map((line, i) => (
            <span key={i} className={`anim block ${i === 2 ? 'text-plum' : ''}`} style={{ ['--d' as string]: `${i * 90}ms` }}>
              {line}
            </span>
          ))}
        </h1>

        <div className="anim mt-12 grid gap-10 sm:mt-16 lg:grid-cols-12 lg:items-end" style={{ ['--d' as string]: '320ms' }}>
          <p className="max-w-[460px] text-pretty text-[18px] leading-[1.55] text-muted lg:col-span-5 lg:text-[19px]">{t.hero.lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-7 lg:justify-end">
            <Button size="lg" arrow onClick={() => openBooking()}>
              {t.nav.talk}
            </Button>
            <Button size="lg" variant="secondary" href="#taas">
              {t.hero.secondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
