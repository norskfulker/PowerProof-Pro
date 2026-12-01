import { Globe, Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../config'
import { useSite } from '../context'
import { services } from '../data/services'
import { useI18n } from '../i18n'
import { Button } from './Button'
import { Socials } from './Socials'
import { Wordmark } from './Wordmark'

const company = [
  { key: 'audience', href: '#who-we-work-with' },
  { key: 'about', href: '#about' },
  { key: 'faq', href: '#faq' },
] as const

const linkCls = 'text-[15px] text-ink transition-colors duration-200 hover:text-plum'

function ContactRow({ icon: Icon, children }: { icon: typeof Mail; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-[1.5]">
      <Icon className="mt-[3px] size-4 shrink-0 text-muted" strokeWidth={1.75} />
      <span className="min-w-0">{children}</span>
    </li>
  )
}

export function Footer() {
  const { openBooking } = useSite()
  const { t } = useI18n()
  return (
    <footer id="contact" className="px-3 pb-3 pt-10 sm:px-5 sm:pb-5 lg:pt-16">
      <div className="mx-auto max-w-[1360px] rounded-[32px] border border-line bg-white shadow-[var(--shadow-card)] sm:rounded-[40px]">
        <div className="container-y py-16 sm:py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="text-balance text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.05em] lg:col-span-8">
              {t.footer.title} <span className="text-plum">{t.footer.titleAccent}</span>
            </h2>
            <div className="lg:col-span-4 lg:pb-3">
              <p className="max-w-[360px] text-[16.5px] leading-[1.6] text-muted">
                {t.footer.lead}
              </p>
              <Button size="lg" arrow className="mt-7 w-full sm:w-auto" onClick={() => openBooking()}>
                {t.footer.cta}
              </Button>
            </div>
          </div>

          <div className="mt-20 grid gap-12 border-t border-line pt-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <a href="#home" aria-label={t.footer.topAria} className="inline-block text-[30px]">
                <Wordmark />
              </a>
              <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
                <Globe className="size-4" strokeWidth={1.75} /> {t.footer.tagline}
              </p>
              <div className="mt-7">
                <Socials />
              </div>
            </div>

            <nav aria-label={t.footer.services} className="lg:col-span-2">
              <p className="text-[13px] font-medium text-muted">{t.footer.services}</p>
              <ul className="mt-4 space-y-2.5">
                {services.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.anchor}`} className={linkCls}>
                      {t.services[s.id].title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t.footer.company} className="lg:col-span-2">
              <p className="text-[13px] font-medium text-muted">{t.footer.company}</p>
              <ul className="mt-4 space-y-2.5">
                {company.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={linkCls}>
                      {t.footer.links[l.key]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sm:col-span-2 lg:col-span-4">
              <p className="text-[13px] font-medium text-muted">{t.footer.contact}</p>
              <ul className="mt-4 space-y-3">
                <ContactRow icon={Mail}>
                  <a href={`mailto:${site.email}`} dir="ltr" className={linkCls}>
                    {site.email}
                  </a>
                </ContactRow>
                {site.phone && (
                  <ContactRow icon={Phone}>
                    <a href={site.phoneHref} dir="ltr" className={linkCls}>
                      {site.phone}
                    </a>
                  </ContactRow>
                )}
                {site.address && (
                  <ContactRow icon={MapPin}>
                    {site.addressUrl ? (
                      <a href={site.addressUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                        {site.address}
                      </a>
                    ) : (
                      <address className="not-italic text-ink">{site.address}</address>
                    )}
                  </ContactRow>
                )}
                {site.website && (
                  <ContactRow icon={Globe}>
                    <a href={site.website} className={linkCls}>
                      {site.websiteLabel}
                    </a>
                  </ContactRow>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>{t.footer.copyright}</p>
            <a href="#home" className="transition-colors hover:text-ink">
              {t.footer.top} ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
