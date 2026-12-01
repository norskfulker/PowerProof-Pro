import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  arrow?: boolean
  children: ReactNode
  className?: string
}

type AsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,box-shadow,border-color,color] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-plum text-white shadow-[var(--shadow-button)] hover:bg-plum-deep',
  secondary:
    'border border-line bg-white text-ink shadow-[var(--shadow-soft)] hover:border-[#D9CDD5] hover:bg-[#FFFDFB]',
  ghost: 'text-ink hover:bg-sand',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-[52px] px-6 text-base',
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden className={`relative inline-flex size-4 overflow-hidden rtl:-scale-x-100 ${className}`}>
      <ArrowUpRight
        strokeWidth={2}
        className="size-4 transition-transform duration-200 ease-out group-hover/btn:-translate-y-[2px] group-hover/btn:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
      />
    </span>
  )
}

export function Button(props: AsButton | AsLink) {
  const { variant = 'primary', size = 'md', arrow = false, children, className = '', ...rest } = props
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {arrow && <Arrow />}
    </>
  )
  if (typeof (rest as AsLink).href === 'string') {
    return (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  )
}
