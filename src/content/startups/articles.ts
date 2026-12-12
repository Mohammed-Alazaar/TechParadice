import type { StartupServiceSlug } from './services'

/**
 * Founder guides (curated blog articles in src/content/b2b-seo-articles.json)
 * linked from the startup landing pages, so each landing page and its
 * supporting articles link to one another.
 */
export const startupArticlesByService: Record<StartupServiceSlug | 'hub', string[]> = {
  hub: [
    'how-to-choose-a-marketing-agency-for-your-startup-in-the-gulf',
    'go-to-market-strategy-for-startups-launching-in-the-gcc',
    'how-much-does-a-startup-website-cost-in-the-gulf',
  ],
  'marketing-agency': [
    'how-to-choose-a-marketing-agency-for-your-startup-in-the-gulf',
    'go-to-market-strategy-for-startups-launching-in-the-gcc',
    'seo-for-startups-in-the-middle-east-arabic-and-english-keywords',
  ],
  'website-development': [
    'how-much-does-a-startup-website-cost-in-the-gulf',
    'bilingual-arabic-english-website-guide-for-startups',
    'payment-gateways-for-startups-in-the-gulf-and-middle-east',
  ],
  'software-development': [
    'mvp-development-guide-for-startups-in-the-middle-east',
    'how-to-choose-a-software-development-company-in-saudi-arabia-and-the-uae',
    'data-protection-laws-startups-need-to-know-in-the-gulf',
  ],
  'app-development': [
    'mobile-app-development-cost-for-startups-in-the-gulf',
    'mvp-development-guide-for-startups-in-the-middle-east',
    'payment-gateways-for-startups-in-the-gulf-and-middle-east',
  ],
}
