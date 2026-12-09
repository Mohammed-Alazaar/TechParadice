/**
 * TechParadice's own products, shown on /products and /ar/products.
 *
 * HOW TO ADD A PRODUCT
 * 1. Add an entry to `products` below with a unique, URL-safe `slug`.
 * 2. Fill in the English fields and the matching `ar` block.
 * 3. Set `website` to the product's live URL. The card preview is generated
 *    from this URL automatically, so no image upload is needed. To use your
 *    own image instead, put it in /public/products/ and set `cover`.
 * 4. Products are listed in the order they appear here.
 *
 * While the list is empty, the page shows a "coming soon" message.
 */

export type Product = {
  slug: string
  /** Product name, shown as-is in both languages. */
  name: string
  /** Live product URL. The card links here and its preview comes from it. */
  website?: string
  /** Optional local or remote cover image; defaults to a live homepage screenshot. */
  cover?: string
  category: string
  tagline: string
  tags: string[]
  ar: {
    category: string
    tagline: string
    tags: string[]
  }
}

export const products: Product[] = []
