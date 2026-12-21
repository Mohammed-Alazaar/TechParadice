/**
 * Live homepage screenshots for client websites.
 *
 * Screenshots come from WordPress.com's public mShots service, which renders a
 * URL in a real browser and caches the image. Images are then served through
 * Next.js image optimisation, so visitors receive a resized, cached WebP/AVIF
 * from our own domain. Adding a project therefore only needs its website URL.
 */
const MSHOTS = 'https://s0.wp.com/mshots/v1/'

export type PreviewVariant = 'card' | 'desktop' | 'mobile' | 'og'

const variants: Record<PreviewVariant, string> = {
  // 16:10 above-the-fold capture for listing cards.
  card: 'w=1280&h=800',
  // Taller desktop capture (mShots caps height at 960px).
  desktop: 'w=1280&h=960',
  // Phone viewport capture.
  mobile: 'vpw=390&vph=844&w=390&h=844',
  // Open Graph size for social sharing previews.
  og: 'w=1200&h=630',
}

/**
 * Query flag added to the address we screenshot. Our own client sites read it
 * and skip first-visit popups (demo notice, cookie banner) so the preview shows
 * the real page, as if the visitor had already dismissed them. Changing the
 * address also makes mShots take a fresh capture instead of its cached one.
 */
export const SCREENSHOT_PARAM = 'screenshot'

/**
 * Bump to force mShots to take new captures of every site (it caches per
 * address). Used once the client sites shipped their popup-skip change.
 */
const CAPTURE_VERSION = '2'

function screenshotTarget(website: string) {
  try {
    const url = new URL(website)
    url.searchParams.set(SCREENSHOT_PARAM, '1')
    url.searchParams.set('v', CAPTURE_VERSION)
    return url.toString()
  } catch {
    return website
  }
}

export function sitePreviewUrl(website: string, variant: PreviewVariant = 'card') {
  return `${MSHOTS}${encodeURIComponent(screenshotTarget(website))}?${variants[variant]}`
}

/** Cover image for a project: an uploaded cover wins, then a live screenshot. */
export function workCoverUrl(study: { cover?: string; website?: string }, variant: PreviewVariant = 'card') {
  if (study.cover) return study.cover
  if (study.website) return sitePreviewUrl(study.website, variant)
  return undefined
}

/** Hostname without "www." for display, e.g. "toyotaambulance.com". */
export function displayHost(website: string) {
  try {
    return new URL(website).hostname.replace(/^www\./, '')
  } catch {
    return website
  }
}
