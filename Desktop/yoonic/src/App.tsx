import { useCallback, useMemo, useState } from 'react'
import { About } from './components/About'
import { Audience } from './components/Audience'
import { BookingDialog } from './components/BookingDialog'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ServiceSection } from './components/ServiceSection'
import { Testimonials } from './components/Testimonials'
import { SiteContext } from './context'
import { services, type ServiceId } from './data/services'
import { I18nProvider, useI18n } from './i18n'

export default function App() {
  return (
    <I18nProvider>
      <Site />
    </I18nProvider>
  )
}

function Site() {
  const { t } = useI18n()
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingService, setBookingService] = useState<ServiceId | undefined>()

  const openBooking = useCallback((id?: ServiceId) => {
    setBookingService(id)
    setBookingOpen(true)
  }, [])
  const actions = useMemo(() => ({ openBooking }), [openBooking])

  const [taas, staff, automation] = services

  return (
    <SiteContext.Provider value={actions}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skip}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <ServiceSection service={taas} />
        <ServiceSection service={staff} reverse />
        <ServiceSection service={automation} tone="plum" />
        <Audience />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <BookingDialog open={bookingOpen} onClose={() => setBookingOpen(false)} serviceId={bookingService} />
    </SiteContext.Provider>
  )
}
