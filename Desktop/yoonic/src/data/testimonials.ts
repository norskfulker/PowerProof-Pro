export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  avatar?: string
}

/**
 * Real, client-approved quotes only, written as the client said them.
 * Leave empty to hide the section: `<Testimonials />` renders nothing until at least one quote is added
 * (it is not mounted in App.tsx yet; add it after <Delivery /> once quotes exist).
 */
export const testimonials: Testimonial[] = []
