import { Facebook, Github, Instagram, Linkedin, Youtube } from 'lucide-react'
import { site, type SocialKey } from '../config'

function XLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.7H5.58l11.09 14.5Z" />
    </svg>
  )
}

const icons: Record<SocialKey, (p: { className?: string }) => JSX.Element> = {
  linkedin: (p) => <Linkedin {...p} strokeWidth={1.75} />,
  x: XLogo,
  instagram: (p) => <Instagram {...p} strokeWidth={1.75} />,
  facebook: (p) => <Facebook {...p} strokeWidth={1.75} />,
  youtube: (p) => <Youtube {...p} strokeWidth={1.75} />,
  github: (p) => <Github {...p} strokeWidth={1.75} />,
}

export function Socials() {
  if (site.socials.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2">
      {site.socials.map((s) => {
        const Icon = icons[s.key]
        return (
          <li key={s.key}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`yoonic on ${s.label}`}
              className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors duration-200 hover:border-plum hover:bg-plum hover:text-white"
            >
              <Icon className="size-[17px]" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
