import Image from 'next/image'
import { cn } from '@/lib/utils'

type Props = {
  src?: string
  alt: string
  host?: string
  /** width / height of the screenshot area, e.g. "16 / 10" */
  aspect?: string
  sizes: string
  priority?: boolean
  fallback?: string
  className?: string
}

/** A screenshot shown inside a simple desktop browser window. */
export function BrowserFrame({ src, alt, host, aspect = '16 / 10', sizes, priority, fallback, className }: Props) {
  return (
    <div className={cn('work-browser', className)}>
      <div className="work-browser-bar" aria-hidden>
        <span className="work-browser-dots">
          <i />
          <i />
          <i />
        </span>
        {host ? <span className="work-browser-url">{host}</span> : null}
      </div>
      <div className="work-browser-screen" style={{ aspectRatio: aspect }}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="work-browser-img" />
        ) : (
          <span className="work-browser-fallback">{fallback ?? alt}</span>
        )}
      </div>
    </div>
  )
}

/** A screenshot shown inside a phone outline. */
export function PhoneFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn('work-phone', className)}>
      <div className="work-phone-screen">
        <Image src={src} alt={alt} fill sizes="240px" className="work-browser-img" />
      </div>
    </div>
  )
}
