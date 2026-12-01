import { CalendarDays, Mail, Phone } from 'lucide-react'
import { useState } from 'react'
import { site } from '../config'
import type { ServiceId } from '../data/services'
import { useI18n } from '../i18n'
import { en } from '../i18n/en'
import { Button } from './Button'
import { Dialog } from './Dialog'

/** "Let's Talk" — Cal.com scheduling inside the shared dialog, with direct contact as a fallback. */
export function BookingDialog({ open, onClose, serviceId }: { open: boolean; onClose: () => void; serviceId?: ServiceId }) {
  const [loaded, setLoaded] = useState(false)
  const { t } = useI18n()
  // Notes and email subjects go to the yoonic team, so they stay in English.
  const serviceTitle = serviceId ? en.services[serviceId].title : ''

  let src = site.calEmbedUrl
  if (src && serviceTitle) {
    const u = new URL(src)
    u.searchParams.set('notes', `Interested in: ${serviceTitle}`)
    src = u.toString()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      onAfterClose={() => setLoaded(false)}
      maxWidth={src ? 1040 : 620}
      title={src ? t.booking.titleCal : t.booking.titleFallback}
    >
      {src ? (
        <div className="relative -mx-2 overflow-hidden rounded-[20px] border border-line bg-white sm:mx-0">
          {!loaded && (
            <div className="absolute inset-0 grid place-items-center text-[14px] text-muted">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="size-4" /> {t.booking.loading}
              </span>
            </div>
          )}
          <iframe
            title={t.booking.iframeTitle}
            src={src}
            onLoad={() => setLoaded(true)}
            className={`relative block h-[min(680px,68dvh)] w-full transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            allow="payment"
          />
        </div>
      ) : (
        <div className="pb-2">
          <p className="max-w-[480px] text-[16px] leading-[1.6] text-muted">
            {t.booking.lead}
          </p>
          {import.meta.env.DEV && (
            <p className="mt-5 rounded-[14px] border border-dashed border-[#D5CAD1] bg-white px-4 py-3 text-[13px] leading-[1.5] text-muted">
              Dev note: set <code className="text-ink">VITE_CAL_LINK</code> in <code className="text-ink">.env</code> to show
              Cal.com booking here. This note is hidden in production.
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" arrow href={`mailto:${site.email}${serviceTitle ? `?subject=${encodeURIComponent(serviceTitle)}` : ''}`}>
              <span dir="ltr" className="inline-flex items-center gap-2">
                <Mail className="size-4" /> {site.email}
              </span>
            </Button>
            {site.phone && (
              <Button size="lg" variant="secondary" href={site.phoneHref}>
                <span dir="ltr" className="inline-flex items-center gap-2">
                  <Phone className="size-4" /> {site.phone}
                </span>
              </Button>
            )}
          </div>
        </div>
      )}
    </Dialog>
  )
}
