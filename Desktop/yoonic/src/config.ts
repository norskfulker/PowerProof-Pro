/**
 * Site settings. Everything here is read from environment variables (see `.env.example`)
 * so contact details, booking and social links can be changed without touching components.
 */
const env = import.meta.env
const v = (x?: string) => (x ?? '').trim()

function calUrl(link: string) {
  if (!link) return ''
  const base = /^https?:\/\//.test(link) ? link : `https://cal.com/${link.replace(/^\/+/, '')}`
  const url = new URL(base)
  url.searchParams.set('embed', 'true')
  url.searchParams.set('theme', 'light')
  url.searchParams.set('layout', 'month_view')
  return url.toString()
}

export type SocialKey = 'linkedin' | 'x' | 'instagram' | 'facebook' | 'youtube' | 'github'

const socialsAll: { key: SocialKey; label: string; url: string }[] = [
  { key: 'linkedin', label: 'LinkedIn', url: v(env.VITE_SOCIAL_LINKEDIN) },
  { key: 'x', label: 'X', url: v(env.VITE_SOCIAL_X) },
  { key: 'instagram', label: 'Instagram', url: v(env.VITE_SOCIAL_INSTAGRAM) },
  { key: 'facebook', label: 'Facebook', url: v(env.VITE_SOCIAL_FACEBOOK) },
  { key: 'youtube', label: 'YouTube', url: v(env.VITE_SOCIAL_YOUTUBE) },
  { key: 'github', label: 'GitHub', url: v(env.VITE_SOCIAL_GITHUB) },
]

const website = v(env.VITE_WEBSITE_URL)

export const site = {
  email: v(env.VITE_CONTACT_EMAIL) || 'connect@yoonic.org',
  /** One or more office addresses, separated by `|` in VITE_ADDRESS. Each links to Google Maps. */
  addresses: v(env.VITE_ADDRESS)
    .split('|')
    .map((a) => a.trim())
    .filter(Boolean)
    .map((text) => ({ text, url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text)}` })),
  website,
  websiteLabel: website.replace(/^https?:\/\//, '').replace(/\/$/, ''),
  calEmbedUrl: calUrl(v(env.VITE_CAL_LINK)),
  socials: socialsAll.filter((s) => s.url),
}
