import type { Service } from '../data/services'
import { useSite } from '../context'
import { useInView } from '../hooks'
import { useI18n } from '../i18n'
import { Button } from './Button'
import { CapabilityBars } from './CapabilityBars'
import { ServiceVisual } from './ServiceVisual'

type Tone = 'light' | 'plum'

/** One service, one dedicated space: sticky narrative on one side, the work on the other. */
export function ServiceSection({ service, reverse = false, tone = 'light' }: { service: Service; reverse?: boolean; tone?: Tone }) {
  const { openBooking } = useSite()
  const { t } = useI18n()
  const copy = t.services[service.id]
  const [ref, inView] = useInView<HTMLDivElement>()
  const plum = tone === 'plum'
  const ServiceIcon = service.icon

  const body = (
    <div ref={ref} data-in={inView} className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Narrative */}
      <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="lg:sticky lg:top-32">
          <p className={`anim inline-flex items-center gap-2.5 text-[15px] font-medium ${plum ? 'text-white/85' : 'text-plum'}`}>
            <span className={`grid size-8 place-items-center rounded-[10px] ${plum ? 'bg-white/15' : 'bg-plum-mist'}`}>
              <ServiceIcon className="size-[17px]" strokeWidth={1.75} />
            </span>
            {copy.title}
          </p>
          <h2
            id={`${service.anchor}-title`}
            className={`anim mt-5 text-balance text-[clamp(2.25rem,4.6vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.045em] ${plum ? 'text-white' : 'text-ink'}`}
            style={{ ['--d' as string]: '80ms' }}
          >
            {copy.headline}
          </h2>
          <p
            className={`anim mt-6 max-w-[440px] text-[17px] leading-[1.6] ${plum ? 'text-white/75' : 'text-muted'}`}
            style={{ ['--d' as string]: '160ms' }}
          >
            {copy.description}
          </p>
          <div className="anim mt-9" style={{ ['--d' as string]: '240ms' }}>
            <Button
              size="lg"
              arrow
              variant={plum ? 'secondary' : 'primary'}
              onClick={() => openBooking(service.id)}
              className={plum ? '!border-white !bg-white hover:!bg-ivory' : ''}
            >
              {copy.cta}
            </Button>
          </div>
        </div>
      </div>

      {/* The work */}
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
        <div
          className={`anim rounded-[28px] border p-2 sm:p-3 ${plum ? 'border-white/15 bg-white/10' : 'border-line bg-sand shadow-[var(--shadow-card)]'}`}
          style={{ ['--d' as string]: '120ms' }}
        >
          <ServiceVisual
            id={service.id}
            className={`aspect-[7/5] rounded-[22px] border ${plum ? 'border-white/40 bg-ivory' : 'border-line bg-white shadow-[var(--shadow-soft)]'}`}
          />
        </div>

        <div className="mt-12">
          <h3 className={`text-[15px] font-medium ${plum ? 'text-white/80' : 'text-ink'}`}>{t.included}</h3>
          <div className="mt-5">
            <CapabilityBars items={copy.capabilities} icons={service.capabilityIcons} tone={tone} />
          </div>
        </div>
      </div>
    </div>
  )

  if (plum) {
    return (
      <section id={service.anchor} aria-labelledby={`${service.anchor}-title`} className="px-3 py-6 sm:px-5 lg:py-10">
        <div className="mx-auto max-w-[1360px] rounded-[32px] bg-plum py-20 shadow-[var(--shadow-card)] sm:rounded-[40px] lg:py-32">
          <div className="container-y">{body}</div>
        </div>
      </section>
    )
  }
  return (
    <section id={service.anchor} aria-labelledby={`${service.anchor}-title`} className="py-24 lg:py-36">
      <div className="container-y">{body}</div>
    </section>
  )
}
