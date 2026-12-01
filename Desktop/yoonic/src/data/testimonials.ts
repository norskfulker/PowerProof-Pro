export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  avatar?: string
  /** Placeholder entries are visibly labelled and must be replaced with genuine, approved testimonials. */
  placeholder: boolean
}

// PLACEHOLDER CONTENT — replace with real, client-approved testimonials before launch.
export const testimonials: Testimonial[] = [
  { name: 'Client name', role: 'Role', company: 'Company', placeholder: true,
    quote: 'Placeholder. A short, genuine quote about the work, the team, and the outcome goes here.' },
  { name: 'Client name', role: 'Role', company: 'Company', placeholder: true,
    quote: 'Placeholder. Replace with an approved quote on what changed for the client’s business.' },
  { name: 'Client name', role: 'Role', company: 'Company', placeholder: true,
    quote: 'Placeholder. One or two specific sentences about trust, clarity, or execution.' },
]
