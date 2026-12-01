export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span dir="ltr" className={`inline-flex items-baseline font-medium leading-none tracking-[-0.055em] text-ink ${className}`}>
      yoonic
      <span aria-hidden className="ml-[0.08em] inline-block size-[0.2em] translate-y-[-0.02em] rounded-[0.05em] bg-plum" />
    </span>
  )
}
