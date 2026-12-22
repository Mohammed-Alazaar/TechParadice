'use client'

import Script from 'next/script'

type RecaptchaApi = {
  ready: (callback: () => void) => void
  execute: (siteKey: string, options: { action: string }) => Promise<string>
}

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi
  }
}

export type RecaptchaExecutor = (action: string) => Promise<string>

export function Recaptcha({
  onReady,
  unavailableMessage,
  locale = 'en',
}: {
  onReady: (executor: RecaptchaExecutor | null) => void
  unavailableMessage: string
  locale?: 'en' | 'ar'
}) {
  const siteKey = process.env.RECAPTCHA_SITE_KEY

  if (!siteKey) return <p role="alert" className="text-sm text-red-500">{unavailableMessage}</p>

  return (
    <div className="space-y-1">
      <Script
        src={`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`}
        strategy="afterInteractive"
        onReady={() => {
          const api = window.grecaptcha
          // api.js only defines grecaptcha.ready at first; execute arrives once the
          // full reCAPTCHA library finishes loading, so check it inside ready().
          if (!api || typeof api.ready !== 'function') {
            onReady(null)
            return
          }
          api.ready(() => {
            const loaded = window.grecaptcha
            if (!loaded || typeof loaded.execute !== 'function') {
              onReady(null)
              return
            }
            onReady((action) => loaded.execute(siteKey, { action }))
          })
        }}
        onError={() => onReady(null)}
      />
      <p className="text-xs text-muted">
        {locale === 'ar' ? (
          <>
            هذا الموقع محمي بواسطة reCAPTCHA، وتنطبق عليه{' '}
            <a className="underline" href="https://policies.google.com/privacy?hl=ar">سياسة الخصوصية</a> و
            <a className="underline" href="https://policies.google.com/terms?hl=ar">شروط الخدمة</a> من Google.
          </>
        ) : (
          <>
            This site is protected by reCAPTCHA and the Google{' '}
            <a className="underline" href="https://policies.google.com/privacy">Privacy Policy</a> and{' '}
            <a className="underline" href="https://policies.google.com/terms">Terms of Service</a> apply.
          </>
        )}
      </p>
    </div>
  )
}
