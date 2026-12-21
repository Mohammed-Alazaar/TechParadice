/**
 * TechParadice's own products as they were before they moved to the admin
 * dashboard.
 *
 * Products are now added, edited and deleted in the admin dashboard
 * (Admin → Products). This list was imported into the database once (see
 * src/lib/content-migration.ts) and is only used as a fallback when the
 * database can't be reached. Editing it does not change the live site.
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
  {
    slug: 'solenne-estates',
    name: 'Solenne Estates',
    website: 'https://realestate.techparadice.com',
    tech: [
      'Next.js 15 (App Router, Server Actions)',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Prisma + PostgreSQL',
      'Vercel + Vercel Blob',
    ],
    category: 'Real estate website & sales dashboard',
    tagline: 'A website and sales dashboard for property developers, where buyers pick their exact home floor by floor.',
    summary:
      'Solenne Estates is the website and sales dashboard we built for a Dubai property developer. Buyers pick an exact home floor by floor and book a viewing for it. The sales team manages projects, homes, prices, films and leads from one dashboard.',
    features: [
      '"Pick your home": choose a floor, then a door on the floor plan, and see size, view, price and live availability.',
      'Development pages with photo and film galleries, amenities, construction progress, payment plans and nearby places.',
      'Villa and penthouse pages with a mortgage calculator, plus a page with every project film.',
      'Admin dashboard: create a development and every home is generated from the floor count. Set prices and status floor by floor.',
      'Photos and YouTube films in one gallery, reordered by drag and drop. Films play through the privacy-friendly YouTube player.',
      'Lead tracking: every form saves the exact home requested, with statuses from New to Won and call notes.',
      'SEO-ready: sitemap, canonical URLs, social previews and real estate structured data (JSON-LD) on every page.',
    ],
    tags: ['Pick your home', 'Sales dashboard', 'SEO-ready'],
    seo: {
      title: 'Solenne Estates | Real estate developer website & sales dashboard',
      description:
        'Solenne Estates by TechParadice: a property developer website where buyers pick their exact home floor by floor, with a sales dashboard for homes, films and leads.',
      keywords: ['real estate developer website', 'property developer website', 'interactive floor plan', 'real estate sales dashboard', 'real estate lead management', 'TechParadice'],
    },
    ar: {
      category: 'موقع عقاري ولوحة مبيعات',
      tagline: 'موقع ولوحة مبيعات لشركات التطوير العقاري، يختار فيه المشتري منزله بالضبط طابقًا بطابق.',
      summary:
        'Solenne Estates هو الموقع ولوحة المبيعات اللذان بنيناهما لشركة تطوير عقاري في دبي. يختار المشتري منزله بالضبط طابقًا بطابق ويحجز معاينة له، ويدير فريق المبيعات المشاريع والمنازل والأسعار والأفلام والعملاء المحتملين من لوحة واحدة.',
      features: [
        '"اختر منزلك": اختر الطابق ثم الباب على المخطط، لترى المساحة والإطلالة والسعر والتوفر المباشر.',
        'صفحات للمشاريع مع معارض صور وفيديو والمرافق ونسبة الإنجاز وخطط الدفع والأماكن القريبة.',
        'صفحات للفلل والبنتهاوس مع حاسبة للتمويل العقاري، وصفحة تجمع كل أفلام المشاريع.',
        'لوحة تحكم: أنشئ مشروعًا فتُولَّد كل منازله تلقائيًا من عدد الطوابق، واضبط الأسعار والحالة طابقًا بطابق.',
        'الصور وأفلام YouTube في معرض واحد يُعاد ترتيبه بالسحب والإفلات، وتُعرض الأفلام عبر مشغّل YouTube الذي يحافظ على الخصوصية.',
        'متابعة العملاء المحتملين: كل نموذج يحفظ المنزل المطلوب بالضبط، مع مراحل من جديد حتى تم البيع وملاحظات المكالمات.',
        'جاهز لمحركات البحث: خريطة موقع وروابط canonical ومعاينات للمشاركة وبيانات منظمة عقارية (JSON-LD) في كل صفحة.',
      ],
      tags: ['اختر منزلك', 'لوحة مبيعات', 'جاهز لمحركات البحث'],
      seo: {
        title: 'Solenne Estates | موقع ولوحة مبيعات لشركات التطوير العقاري',
        description:
          'Solenne Estates من TechParadice: موقع لشركة تطوير عقاري يختار فيه المشتري منزله بالضبط طابقًا بطابق، مع لوحة مبيعات لإدارة المنازل والأفلام والعملاء المحتملين.',
        keywords: ['موقع شركة تطوير عقاري', 'موقع عقارات', 'مخطط طوابق تفاعلي', 'لوحة مبيعات عقارية', 'إدارة العملاء المحتملين العقاريين', 'TechParadice'],
      },
    },
  },
]
