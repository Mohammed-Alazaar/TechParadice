/**
 * TechParadice's own products, shown on /products and /ar/products, each with
 * its own page at /products/<slug> and /ar/products/<slug>.
 *
 * HOW TO ADD A PRODUCT
 * 1. Copy the entry below and give it a unique, URL-safe `slug`.
 * 2. Fill in the English fields and the matching `ar` block.
 * 3. Set `website` to the product's live URL. The previews are generated from
 *    this URL automatically, so no image upload is needed. To use your own
 *    image instead, put it in /public/products/ and set `cover`.
 * 4. Products are listed in the order they appear here.
 *
 * While the list is empty, the page shows a "coming soon" message.
 */

export type Product = {
  slug: string
  /** Product name, shown as-is in both languages. */
  name: string
  /** Live product URL. Previews come from it and the "Try" buttons link to it. */
  website?: string
  /** Optional local or remote cover image; defaults to a live homepage screenshot. */
  cover?: string
  /** Technologies the product is built with, shown as-is in both languages. */
  tech: string[]
  category: string
  /** One line shown on the card. */
  tagline: string
  /** Opening paragraph on the product page. */
  summary: string
  features: string[]
  tags: string[]
  /** Optional launch note, e.g. "Product Hunt, 12 December 2026". */
  launch?: string
  seo: { title: string; description: string; keywords: string[] }
  ar: {
    category: string
    tagline: string
    summary: string
    features: string[]
    tags: string[]
    launch?: string
    seo: { title: string; description: string; keywords: string[] }
  }
}

export const products: Product[] = [
  {
    slug: 'exactpdfedit',
    name: 'ExactPDFEdit',
    website: 'https://exactpdfedit.com',
    tech: [
      'JavaScript',
      'WebAssembly (MuPDF)',
      'HarfBuzz text shaping',
      'Noto/Liberation fonts',
      'Supabase (auth, database, storage)',
      'Vercel',
    ],
    category: 'PDF editor',
    tagline: 'A free, privacy-first PDF editor that edits existing text in any language without changing its look.',
    summary:
      'We designed and built ExactPDFEdit, a free, privacy-first PDF editor that edits existing text in any language without changing its look.',
    features: [
      'True in-place text editing with original fonts, plus move, restyle, align and text boxes.',
      'Correct right-to-left Arabic and Hebrew shaping, plus Turkish, Greek, Cyrillic, Hindi, Thai, Chinese and Korean.',
      'Image tools: add, replace, move, resize, rotate, copy and paste. Add, delete and reorder pages, and add signatures.',
      'Runs fully in the browser, so files are never uploaded. An optional free account lets you save files.',
      'Website, editor and blog in 6 languages: English, Arabic, Turkish, German, Spanish and French.',
      '14+ tool landing pages, a multilingual SEO blog with 40+ articles per language, and an admin panel for posts.',
      'Ready for AI search: llms.txt, structured data, AI crawler access, and link previews with the logo.',
    ],
    tags: ['Free', 'Privacy-first', '6 languages'],
    launch: 'Product Hunt, 12 December 2026',
    seo: {
      title: 'ExactPDFEdit | Free, privacy-first PDF editor',
      description:
        'ExactPDFEdit is a free, privacy-first PDF editor by TechParadice that edits existing text in any language without changing its look, right in your browser.',
      keywords: ['ExactPDFEdit', 'PDF editor', 'edit PDF text', 'Arabic PDF editor', 'free PDF editor', 'TechParadice'],
    },
    ar: {
      category: 'محرر PDF',
      tagline: 'محرر PDF مجاني يضع الخصوصية أولًا، ويعدّل النص الموجود بأي لغة دون أن يغيّر شكله.',
      summary:
        'صممنا وبنينا ExactPDFEdit، محرر PDF مجاني يضع الخصوصية أولًا، ويعدّل النص الموجود بأي لغة دون أن يغيّر شكله.',
      features: [
        'تعديل حقيقي للنص في مكانه بالخطوط الأصلية، مع نقل النص وتغيير تنسيقه ومحاذاته وإضافة مربعات نص.',
        'تشكيل صحيح للعربية والعبرية من اليمين إلى اليسار، مع دعم التركية واليونانية والسيريلية والهندية والتايلاندية والصينية والكورية.',
        'أدوات الصور: إضافة واستبدال ونقل وتغيير الحجم وتدوير ونسخ ولصق. إضافة الصفحات وحذفها وإعادة ترتيبها، وإضافة التوقيعات.',
        'يعمل بالكامل داخل المتصفح، فلا تُرفع ملفاتك أبدًا. ويمكنك إنشاء حساب مجاني اختياري لحفظ الملفات.',
        'الموقع والمحرر والمدونة بست لغات: الإنجليزية والعربية والتركية والألمانية والإسبانية والفرنسية.',
        'أكثر من 14 صفحة مخصصة للأدوات، ومدونة متعددة اللغات محسّنة لمحركات البحث بأكثر من 40 مقالًا لكل لغة، ولوحة تحكم لإدارة المقالات.',
        'جاهز للبحث بالذكاء الاصطناعي: ملف llms.txt وبيانات منظمة وإتاحة الوصول لزواحف الذكاء الاصطناعي ومعاينات روابط تعرض الشعار.',
      ],
      tags: ['مجاني', 'الخصوصية أولًا', '6 لغات'],
      launch: 'على Product Hunt في 12 ديسمبر 2026',
      seo: {
        title: 'ExactPDFEdit | محرر PDF مجاني يحافظ على خصوصيتك',
        description:
          'ExactPDFEdit محرر PDF مجاني من TechParadice يضع الخصوصية أولًا، ويعدّل النص الموجود بأي لغة، ومنها العربية، دون أن يغيّر شكله، مباشرة في متصفحك.',
        keywords: ['ExactPDFEdit', 'محرر PDF', 'تعديل نص PDF', 'تعديل PDF عربي', 'محرر PDF مجاني', 'TechParadice'],
      },
    },
  },
]

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}
