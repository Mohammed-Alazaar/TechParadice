'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

type RecaptchaApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    },
  ) => number
}

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi
  }
}

export function Recaptcha({
  onToken,
  unavailableMessage,
}: {
  onToken: (token: string) => void
  unavailableMessage: string
}) {
  const siteKey = process.env.RECAPTCHA_SITE_KEY
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<number | null>(null)
  const [scriptReady, setScriptReady] = useState(false)

  useEffect(() => {
    if (!scriptReady || !siteKey || !containerRef.current || !window.grecaptcha || widgetIdRef.current !== null) return

    widgetIdRef.current = window.grecaptcha.render(containerRef.current, {
      sitekey: siteKey,
      callback: onToken,
      'expired-callback': () => onToken(''),
      'error-callback': () => onToken(''),
    })
  }, [onToken, scriptReady, siteKey])

  if (!siteKey) return <p role="alert" className="text-sm text-red-500">{unavailableMessage}</p>

  return (
    <div dir="ltr" className="min-h-[78px]">
      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => onToken('')}
      />
      <div ref={containerRef} />
    </div>
  )
}
