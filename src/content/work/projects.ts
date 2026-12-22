/**
 * The Portfolio projects as they were before they moved to the admin dashboard.
 *
 * Projects are now added, edited and deleted in the admin dashboard
 * (Admin → Portfolio). This list was imported into the database once (see
 * src/lib/content-migration.ts) and is only used as a fallback when the
 * database can't be reached. Editing it does not change the live site.
 */

export type StaticProject = {
  slug: string
  client: string
  /** Live client website. Optional; without it the page shows no homepage preview. */
  website?: string
  /** ISO date the project was completed, e.g. 2026-08-04. Optional. */
  date?: string
  /** Shown instead of the date when no date is set; defaults to "Not publicly disclosed". */
  year?: string
  /** Pin to the top of /work: 1 = first, 2 = second, and so on. */
  pinned?: number
  /** Optional local or remote cover image; defaults to a live homepage screenshot. */
  cover?: string
  industry: string
  services: string[]
  tags: string[]
  title: string
  outcome: string
  summary: string
  challenge: string
  approach: string[]
  solution: string[]
  results?: { value: string; label: string }[]
  seo: { title: string; description: string; keywords: string[] }
  ar: {
    industry: string
    tags: string[]
    title: string
    outcome: string
    summary: string
    challenge: string
    approach: string[]
    solution: string[]
    results?: { value: string; label: string }[]
    seo: { title: string; description: string; keywords: string[] }
  }
}

const VEHICLES_EN = 'Emergency & special-purpose vehicles'
const VEHICLES_AR = 'المركبات الإسعافية والمركبات الخاصة'

export const staticProjects: StaticProject[] = [
  {
    slug: 'exactpdfedit',
    client: 'ExactPDFEdit',
    website: 'https://exactpdfedit.com',
    year: '2026',
    pinned: 1,
    industry: 'SaaS / PDF tools',
    services: ['Website Development', 'UI/UX Design', 'SEO & Content'],
    tags: ['Free', 'Privacy-first', '6 languages', 'WebAssembly (MuPDF)', 'Supabase', 'Vercel'],
    title: 'A free, privacy-first PDF editor that edits existing text in any language',
    outcome: 'Website, editor and blog in 6 languages',
    summary:
      'We designed and built ExactPDFEdit, a free, privacy-first PDF editor that edits existing text in any language without changing its look.',
    challenge:
      'Most online PDF editors either cannot change existing text or replace it with a different font, and many break right-to-left scripts such as Arabic and Hebrew. They also upload your files to a server. ExactPDFEdit set out to edit existing text in place, in any language, without changing its look and without the file ever leaving the browser.',
    approach: [
      'Built the editor to run fully in the browser with WebAssembly (MuPDF), so files are never uploaded.',
      'Used HarfBuzz text shaping and Noto/Liberation fonts to render right-to-left and complex scripts correctly.',
      'Planned the website, editor and blog in 6 languages from the start, with tool landing pages and a multilingual SEO blog.',
    ],
    solution: [
      'True in-place text editing with original fonts, plus move, restyle, align and text boxes.',
      'Correct right-to-left Arabic and Hebrew shaping, plus Turkish, Greek, Cyrillic, Hindi, Thai, Chinese and Korean.',
      'Image tools (add, replace, move, resize, rotate, copy and paste), page tools (add, delete, reorder) and signatures.',
      'An optional free account built on Supabase (auth, database, storage) for saving files, hosted on Vercel.',
      'Website, editor and blog in English, Arabic, Turkish, German, Spanish and French.',
      '14+ tool landing pages, a multilingual SEO blog with 40+ articles per language, and an admin panel for posts.',
      'Ready for AI search: llms.txt, structured data, AI crawler access, and link previews with the logo.',
    ],
    results: [
      { value: '6', label: 'languages' },
      { value: '14+', label: 'tool landing pages' },
      { value: '40+', label: 'blog articles per language' },
    ],
    seo: {
      title: 'ExactPDFEdit: Building a Privacy-First PDF Editor',
      description:
        'How TechParadice designed and built ExactPDFEdit, a free, privacy-first PDF editor that edits existing text in any language without changing its look.',
      keywords: ['ExactPDFEdit', 'PDF editor', 'edit PDF text', 'Arabic PDF editor', 'WebAssembly', 'multilingual SEO'],
    },
    ar: {
      industry: 'SaaS / أدوات PDF',
      tags: ['مجاني', 'الخصوصية أولًا', '6 لغات', 'WebAssembly (MuPDF)', 'Supabase', 'Vercel'],
      title: 'محرر PDF مجاني يضع الخصوصية أولًا ويعدّل النص الموجود بأي لغة',
      outcome: 'الموقع والمحرر والمدونة بست لغات',
      summary:
        'صممنا وبنينا ExactPDFEdit، محرر PDF مجاني يضع الخصوصية أولًا، ويعدّل النص الموجود بأي لغة دون أن يغيّر شكله.',
      challenge:
        'معظم محررات PDF على الإنترنت لا تستطيع تعديل النص الموجود أو تستبدله بخط مختلف، وكثير منها يُفسد الكتابة من اليمين إلى اليسار مثل العربية والعبرية، كما أنها ترفع ملفاتك إلى خوادمها. هدف ExactPDFEdit إلى تعديل النص في مكانه وبأي لغة دون تغيير شكله، ودون أن يغادر الملف المتصفح.',
      approach: [
        'بنينا المحرر ليعمل بالكامل داخل المتصفح باستخدام WebAssembly (MuPDF)، فلا تُرفع الملفات أبدًا.',
        'استخدمنا تشكيل النص عبر HarfBuzz وخطوط Noto/Liberation لعرض الكتابة من اليمين إلى اليسار واللغات المعقدة بشكل صحيح.',
        'خططنا الموقع والمحرر والمدونة بست لغات منذ البداية، مع صفحات مخصصة للأدوات ومدونة متعددة اللغات محسّنة لمحركات البحث.',
      ],
      solution: [
        'تعديل حقيقي للنص في مكانه بالخطوط الأصلية، مع نقل النص وتغيير تنسيقه ومحاذاته وإضافة مربعات نص.',
        'تشكيل صحيح للعربية والعبرية من اليمين إلى اليسار، مع دعم التركية واليونانية والسيريلية والهندية والتايلاندية والصينية والكورية.',
        'أدوات الصور (إضافة واستبدال ونقل وتغيير الحجم وتدوير ونسخ ولصق)، وأدوات الصفحات (إضافة وحذف وإعادة ترتيب) والتوقيعات.',
        'حساب مجاني اختياري مبني على Supabase (المصادقة وقاعدة البيانات والتخزين) لحفظ الملفات، مستضاف على Vercel.',
        'الموقع والمحرر والمدونة بالإنجليزية والعربية والتركية والألمانية والإسبانية والفرنسية.',
        'أكثر من 14 صفحة مخصصة للأدوات، ومدونة متعددة اللغات بأكثر من 40 مقالًا لكل لغة، ولوحة تحكم لإدارة المقالات.',
        'جاهز للبحث بالذكاء الاصطناعي: ملف llms.txt وبيانات منظمة وإتاحة الوصول لزواحف الذكاء الاصطناعي ومعاينات روابط تعرض الشعار.',
      ],
      results: [
        { value: '6', label: 'لغات' },
        { value: '+14', label: 'صفحة مخصصة للأدوات' },
        { value: '+40', label: 'مقالًا لكل لغة' },
      ],
      seo: {
        title: 'ExactPDFEdit: بناء محرر PDF يضع الخصوصية أولًا',
        description:
          'كيف صممت TechParadice وبنت ExactPDFEdit، محرر PDF مجاني يضع الخصوصية أولًا ويعدّل النص الموجود بأي لغة، ومنها العربية، دون أن يغيّر شكله.',
        keywords: ['ExactPDFEdit', 'محرر PDF', 'تعديل نص PDF', 'تعديل PDF عربي', 'WebAssembly', 'SEO متعدد اللغات'],
      },
    },
  },
  {
    // Copied from the DragLab record in scripts/seed.ts so it shows on /work
    // without depending on the database.
    slug: 'draglab-germany',
    client: 'DragLab Germany',
    website: 'https://drag-lab-germany.vercel.app',
    pinned: 2,
    industry: 'B2B laboratory equipment',
    services: ['Website Development', 'UI/UX Design', 'SEO & Content', 'Analytics & Reporting'],
    tags: ['Node.js', 'Express', 'MongoDB', 'Multilingual', 'Custom CMS', 'Cloudinary'],
    title: 'Multilingual B2B platform for a laboratory equipment manufacturer',
    outcome: 'Content administration across 5 languages',
    summary:
      'A global, 5-language B2B platform with a product catalogue, customer submission workflows, content publishing, and an admin panel for non-technical staff.',
    challenge:
      'DragLab required a global digital platform that combined a multilingual product catalogue, structured customer-submission workflows, content publishing, and an administrative interface suitable for non-technical staff.',
    approach: [
      'Organised products, models, articles, case studies, FAQs, and glossary entries within a unified multilingual content architecture.',
      'Designed an administrative CMS that enabled authorized users to publish content, update records, and manage inquiries without editing code.',
      'Created 6 public submission flows, with status-based handling where applicable, PDF generation for quote and distributor forms, and automated confirmation and internal notification emails.',
      'Protected public forms with a nonce-based Content Security Policy (CSP), CSRF tokens, and Google reCAPTCHA Enterprise.',
    ],
    solution: [
      'A Node.js and Express MVC platform with EJS server-side rendering to support performance and SEO requirements.',
      '18 Mongoose models covering products, nested model variants, accessories, 6 submission types, articles, case studies, FAQs, a glossary, testimonials, and industry landing pages.',
      'A 5-language publishing system (EN, DE, ES, TR, FR) with language-specific publishing controls and hreflang annotations across relevant routes.',
      'An image workflow using Cloudinary CDN and Sharp, PDF generation with pdf-lib and pdfkit, and subscriber exports to Excel through ExcelJS.',
      'A weighted MongoDB full-text search index covering product names, descriptions, and keyword tags in all 5 supported languages.',
    ],
    results: [
      { value: '5', label: 'supported languages' },
      { value: '18', label: 'data models' },
      { value: '6', label: 'customer-facing submission workflows' },
    ],
    seo: {
      title: 'DragLab Germany: Multilingual B2B Platform',
      description:
        'How TechParadice built a 5-language B2B platform for DragLab Germany, with a product catalogue, submission workflows, a custom CMS, and multilingual SEO.',
      keywords: ['DragLab', 'multilingual B2B website', 'laboratory equipment website', 'custom CMS', 'Node.js development', 'hreflang'],
    },
    ar: {
      industry: 'B2B / معدات المختبرات',
      tags: ['Node.js', 'Express', 'MongoDB', 'متعدد اللغات', 'نظام إدارة محتوى مخصص', 'Cloudinary'],
      title: 'منصة B2B متعددة اللغات لشركة مصنّعة لمعدات المختبرات',
      outcome: 'إدارة المحتوى عبر 5 لغات',
      summary:
        'منصة B2B عالمية بخمس لغات تضم دليل منتجات ومسارات لاستقبال نماذج العملاء ونظاماً لنشر المحتوى ولوحة إدارة للموظفين غير التقنيين.',
      challenge:
        'احتاجت DragLab إلى منصة رقمية عالمية تجمع بين دليل منتجات متعدد اللغات ومسارات منظّمة لاستقبال نماذج العملاء ونظام لنشر المحتوى ولوحة إدارة مناسبة للموظفين غير التقنيين.',
      approach: [
        'نظّمنا المنتجات والطرازات والمقالات ودراسات الحالة والأسئلة الشائعة ومعجم المصطلحات ضمن بنية محتوى موحّدة ومتعددة اللغات.',
        'صممنا لوحة إدارة CMS تتيح للمستخدمين المخوّلين نشر المحتوى وتحديث السجلات وإدارة الطلبات دون تعديل الكود.',
        'أنشأنا 6 مسارات عامة لاستقبال النماذج، مع إدارة الحالات عند الحاجة، وتوليد ملفات PDF لطلبات عروض الأسعار وطلبات الموزعين، وإرسال رسائل تأكيد وتنبيهات داخلية تلقائياً.',
        'حمينا النماذج العامة بسياسة CSP تعتمد على nonce، إلى جانب رموز CSRF وGoogle reCAPTCHA Enterprise.',
      ],
      solution: [
        'منصة مبنية بـ Node.js وExpress وفق نمط MVC، مع التصيير من جانب الخادم عبر EJS لدعم متطلبات الأداء وSEO.',
        '18 نموذج بيانات في Mongoose تشمل المنتجات وطرازاتها الفرعية والملحقات و6 أنواع من النماذج، إضافة إلى المقالات ودراسات الحالة والأسئلة الشائعة ومعجم المصطلحات وشهادات العملاء وصفحات القطاعات.',
        'نظام نشر يدعم 5 لغات (EN, DE, ES, TR, FR)، مع التحكم في حالة النشر لكل لغة وإضافة hreflang إلى المسارات المعنية.',
        'معالجة الصور عبر Cloudinary CDN وSharp، وتوليد ملفات PDF باستخدام pdf-lib وpdfkit، وتصدير بيانات المشتركين إلى Excel عبر ExcelJS.',
        'فهرس MongoDB مرجّح للبحث النصي يشمل أسماء المنتجات وأوصافها وكلماتها المفتاحية باللغات الخمس المدعومة.',
      ],
      results: [
        { value: '5', label: 'لغات مدعومة' },
        { value: '18', label: 'نموذج بيانات' },
        { value: '6', label: 'مسارات للنماذج الموجّهة للعملاء' },
      ],
      seo: {
        title: 'DragLab Germany: منصة B2B متعددة اللغات',
        description:
          'كيف بنت TechParadice منصة B2B بخمس لغات لشركة DragLab Germany، مع دليل منتجات ومسارات للنماذج ونظام إدارة محتوى مخصص وSEO متعدد اللغات.',
        keywords: ['DragLab', 'موقع B2B متعدد اللغات', 'موقع معدات مختبرات', 'نظام إدارة محتوى مخصص', 'تطوير Node.js', 'hreflang'],
      },
    },
  },
  {
    slug: 'solenne-estates',
    client: 'Solenne Estates',
    website: 'https://realestate.techparadice.com',
    date: '2026-12-21',
    industry: 'Real estate development',
    services: ['Website Development', 'UI/UX Design', 'SEO & Content'],
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma', 'Admin dashboard', 'Vercel'],
    title: 'A property developer website where buyers pick their exact home, floor by floor',
    outcome: 'Website, interactive home picker and sales dashboard',
    summary:
      'We designed and built the website and sales dashboard for Solenne Estates, a Dubai property developer. Buyers pick an exact home floor by floor and book a viewing for it, and the sales team runs every project, home and lead from one dashboard.',
    challenge:
      'Solenne Estates sells its own developments in Dubai, both off-plan and ready to move in, plus individual villas and penthouses. Buyers wanted to see which homes were still available, at what price and with what view, before they called. The sales team updated availability by hand across brochures and spreadsheets, and enquiries arrived with no record of the home the buyer wanted.',
    approach: [
      'Mapped the buyer journey from first visit to a booked viewing, and built every page around one action: book a viewing for a specific home.',
      'Modelled each development as floors and homes, so availability, price and view come from one source and show on the site as soon as the sales team updates them.',
      'Designed a calm, editorial look with a drawn Dubai scene that moves from dawn to night, while keeping pages fast and accessible.',
      'Planned technical SEO and structured data from the start, so every development and residence has its own indexable page.',
    ],
    solution: [
      '"Pick your home": choose a floor, then a door on the drawn floor plan, and see the size, view and price, with live available, reserved and sold status and a bedroom filter.',
      'Development pages with a photo and film gallery, amenities, construction progress, payment plan, nearby places and a viewing form for the exact home.',
      'Residence pages for villas and penthouses with a mortgage calculator, plus a films page that gathers every project film.',
      'An admin dashboard to create developments (every home is generated from the floor count), set prices and status floor by floor, and manage photos and YouTube films with drag-to-reorder.',
      'Every form saves a lead with the home requested. The team filters leads, adds call notes and moves each one from New to Contacted, Viewing booked, and Won or Lost.',
      'Technical SEO: canonical URLs, Open Graph and Twitter cards, XML sitemap, robots rules, and JSON-LD for RealEstateAgent, ApartmentComplex, RealEstateListing and breadcrumbs.',
      'Built with Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma and PostgreSQL, with hashed passwords, signed sessions, validated inputs and images on Vercel Blob.',
    ],
    results: [
      { value: '3', label: 'developments' },
      { value: '158', label: 'homes with live availability' },
      { value: '3 steps', label: 'from floor to booked viewing' },
    ],
    seo: {
      title: 'Solenne Estates: Real Estate Developer Website & Sales Dashboard',
      description:
        'How TechParadice built a Dubai property developer website where buyers pick their exact home floor by floor, with a sales dashboard, lead tracking and real estate SEO.',
      keywords: ['real estate developer website', 'property developer website', 'interactive floor plan', 'real estate CRM dashboard', 'Dubai real estate website', 'real estate SEO', 'Next.js'],
    },
    ar: {
      industry: 'التطوير العقاري',
      tags: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma', 'لوحة تحكم', 'Vercel'],
      title: 'موقع لشركة تطوير عقاري يختار فيه المشتري منزله بالضبط، طابقًا بطابق',
      outcome: 'موقع وأداة تفاعلية لاختيار المنزل ولوحة مبيعات',
      summary:
        'صممنا وبنينا الموقع ولوحة المبيعات لشركة Solenne Estates، وهي شركة تطوير عقاري في دبي. يختار المشتري منزله بالضبط طابقًا بطابق ويحجز معاينة له، ويدير فريق المبيعات كل مشروع ومنزل وعميل محتمل من لوحة واحدة.',
      challenge:
        'تبيع Solenne Estates مشاريعها الخاصة في دبي، قيد الإنشاء والجاهزة للسكن، إلى جانب فلل وبنتهاوس منفردة. أراد المشترون معرفة المنازل المتاحة وأسعارها وإطلالاتها قبل الاتصال. وكان فريق المبيعات يحدّث التوفر يدويًا في الكتيّبات وجداول البيانات، وتصل الاستفسارات دون أي إشارة إلى المنزل الذي يريده المشتري.',
      approach: [
        'رسمنا رحلة المشتري من الزيارة الأولى حتى حجز المعاينة، وبنينا كل صفحة حول هدف واحد: حجز معاينة لمنزل محدد.',
        'نظّمنا كل مشروع على شكل طوابق ومنازل، ليأتي التوفر والسعر والإطلالة من مصدر واحد ويظهر على الموقع فور تحديثه من فريق المبيعات.',
        'صممنا مظهرًا هادئًا بطابع تحريري، مع مشهد مرسوم لدبي يتنقّل من الفجر حتى الليل، مع الحفاظ على سرعة الصفحات وسهولة استخدامها.',
        'خططنا لـ SEO التقني والبيانات المنظمة منذ البداية، لتكون لكل مشروع ووحدة سكنية صفحة خاصة قابلة للفهرسة.',
      ],
      solution: [
        '"اختر منزلك": اختر الطابق ثم الباب على المخطط المرسوم، لترى المساحة والإطلالة والسعر، مع حالة مباشرة (متاح، محجوز، مباع) وفلتر لعدد غرف النوم.',
        'صفحات للمشاريع تضم معرض صور وفيديو، والمرافق، ونسبة الإنجاز، وخطة الدفع، والأماكن القريبة، ونموذجًا لحجز معاينة للمنزل المحدد.',
        'صفحات للفلل والبنتهاوس مع حاسبة للتمويل العقاري، وصفحة تجمع كل أفلام المشاريع.',
        'لوحة تحكم لإنشاء المشاريع (تُولَّد كل المنازل تلقائيًا من عدد الطوابق)، وضبط الأسعار والحالة طابقًا بطابق، وإدارة الصور وأفلام YouTube وإعادة ترتيبها بالسحب.',
        'كل نموذج يحفظ العميل المحتمل مع المنزل المطلوب. ويفلتر الفريق العملاء، ويضيف ملاحظات المكالمات، وينقل كل عميل من جديد إلى تم التواصل، ثم حُجزت معاينة، ثم تم البيع أو لم يتم.',
        'SEO تقني: روابط canonical، وبطاقات Open Graph وTwitter، وخريطة موقع XML، وقواعد robots، وبيانات JSON-LD لـ RealEstateAgent وApartmentComplex وRealEstateListing ومسارات التنقل.',
        'مبني بـ Next.js 15 وReact 19 وTypeScript وTailwind CSS وPrisma وPostgreSQL، مع تشفير كلمات المرور وجلسات موقّعة والتحقق من المدخلات وتخزين الصور على Vercel Blob.',
      ],
      results: [
        { value: '3', label: 'مشاريع' },
        { value: '158', label: 'منزلًا بحالة توفر مباشرة' },
        { value: '3 خطوات', label: 'من اختيار الطابق إلى حجز المعاينة' },
      ],
      seo: {
        title: 'Solenne Estates: موقع ولوحة مبيعات لشركة تطوير عقاري',
        description:
          'كيف بنت TechParadice موقعًا لشركة تطوير عقاري في دبي يختار فيه المشتري منزله بالضبط طابقًا بطابق، مع لوحة مبيعات ومتابعة للعملاء المحتملين وSEO عقاري.',
        keywords: ['موقع شركة تطوير عقاري', 'موقع عقارات', 'مخطط طوابق تفاعلي', 'لوحة تحكم عقارية', 'موقع عقارات دبي', 'SEO عقاري', 'Next.js'],
      },
    },
  },
  {
    slug: 'paradice-cafe',
    client: 'Paradice Café',
    website: 'https://cafe.techparadice.com',
    date: '2026-12-21',
    industry: 'Cafe & hospitality',
    services: ['Website Development', 'UI/UX Design', 'SEO & Content'],
    tags: ['Online ordering', 'Live order tracking', 'Staff dashboard', 'Neon Postgres', 'Serverless API', 'Vercel'],
    title: 'A minimal cafe website with online ordering, live order tracking and a staff dashboard',
    outcome: 'Website, online ordering and a staff dashboard in one system',
    summary:
      'We designed and built the website and staff dashboard for Paradice Café. Guests browse the menu, order ahead for pickup and follow their order live. Staff run orders, the menu, hours, promos and bookings from one dashboard.',
    challenge:
      'A busy cafe loses guests to the queue at peak hours, and most cafe websites are only a menu and a map. Paradice Café wanted guests to order ahead and skip the line, and wanted the team to update the menu, opening hours and offers without calling a developer. The site also had to stay calm and focused on the coffee and food, not on features.',
    approach: [
      'Chose a minimal, warm look: espresso, cream and one terracotta accent, arch-framed product photos and plenty of space, so the products lead every page.',
      'Built every page around one action: order ahead and pick up without waiting.',
      'Priced every order on the server from the live menu, so the total a guest sees can never be changed in the browser.',
      'Gave each staff role only what it needs: Owner, Manager and Barista, enforced on the server.',
    ],
    solution: [
      'A 12-page website: home, menu, order, story, visit, events, gallery, careers, FAQ, contact, legal and a customer account.',
      'Online ordering with pickup times and promo codes, then a private tracking page that shows each order move from received to ready.',
      'Customer accounts with order history, one-tap reorder and reward points.',
      'A staff dashboard with live orders, a menu manager with photos, opening hours, homepage text, customers, promos, bookings and events, messages, sales reports, staff and settings.',
      'Bookings, contact messages and job applications saved straight to the dashboard.',
      'Built as a fast static site with 5 serverless functions on Vercel and a Neon Postgres database, with hashed passwords and signed session cookies.',
      'SEO basics on every page: titles, descriptions, social previews and a custom 404 page.',
    ],
    results: [
      { value: '12', label: 'public pages' },
      { value: '3', label: 'staff roles, checked on the server' },
      { value: '1', label: 'dashboard for orders, menu and bookings' },
    ],
    seo: {
      title: 'Paradice Café: Cafe Website with Online Ordering & Staff Dashboard',
      description:
        'How TechParadice built a minimal cafe website with online ordering, live order tracking, customer rewards and a staff dashboard, on Vercel and Neon Postgres.',
      keywords: ['cafe website', 'coffee shop website', 'online ordering for cafes', 'order ahead pickup', 'restaurant staff dashboard', 'cafe website design'],
    },
    ar: {
      industry: 'المقاهي والضيافة',
      tags: ['الطلب عبر الإنترنت', 'تتبع الطلب مباشرة', 'لوحة تحكم للموظفين', 'Neon Postgres', 'API بدون خادم', 'Vercel'],
      title: 'موقع مقهى بسيط مع الطلب عبر الإنترنت وتتبع الطلب مباشرة ولوحة تحكم للموظفين',
      outcome: 'الموقع والطلب عبر الإنترنت ولوحة الموظفين في نظام واحد',
      summary:
        'صممنا وبنينا الموقع ولوحة تحكم الموظفين لمقهى Paradice Café. يتصفح الزبون القائمة ويطلب مسبقًا ليستلم طلبه دون انتظار، ويتابع حالته مباشرة. ويدير الفريق الطلبات والقائمة والمواعيد والعروض والحجوزات من لوحة واحدة.',
      challenge:
        'يخسر المقهى المزدحم زبائنه بسبب الطابور في ساعات الذروة، ومعظم مواقع المقاهي ليست أكثر من قائمة وخريطة. أراد Paradice Café أن يطلب الزبائن مسبقًا ويتجاوزوا الطابور، وأن يحدّث الفريق القائمة ومواعيد العمل والعروض دون الحاجة إلى مطوّر. وكان على الموقع أن يبقى هادئًا ويركّز على القهوة والطعام لا على الميزات.',
      approach: [
        'اخترنا مظهرًا بسيطًا ودافئًا: ألوان الإسبريسو والكريمي ولون مميز واحد، مع صور منتجات داخل أقواس ومساحات واسعة، لتكون المنتجات في صدارة كل صفحة.',
        'بنينا كل صفحة حول هدف واحد: اطلب مسبقًا واستلم دون انتظار.',
        'يُحسب سعر كل طلب على الخادم من القائمة الحالية، فلا يمكن تغيير المجموع من المتصفح.',
        'أعطينا كل دور في الفريق ما يحتاجه فقط: المالك والمدير والباريستا، مع التحقق من الصلاحيات على الخادم.',
      ],
      solution: [
        'موقع من 12 صفحة: الرئيسية والقائمة والطلب وقصتنا والزيارة والفعاليات والمعرض والوظائف والأسئلة الشائعة والتواصل والشروط وحساب الزبون.',
        'طلب عبر الإنترنت مع اختيار وقت الاستلام ورموز الخصم، ثم صفحة تتبع خاصة تُظهر الطلب من الاستلام حتى يصبح جاهزًا.',
        'حسابات للزبائن مع سجل الطلبات وإعادة الطلب بنقرة واحدة ونقاط مكافآت.',
        'لوحة تحكم للموظفين تضم الطلبات المباشرة، وإدارة القائمة مع الصور، ومواعيد العمل، ونصوص الصفحة الرئيسية، والزبائن، والعروض، والحجوزات والفعاليات، والرسائل، وتقارير المبيعات، والموظفين، والإعدادات.',
        'الحجوزات ورسائل التواصل وطلبات التوظيف تُحفظ مباشرة في لوحة التحكم.',
        'موقع ثابت سريع مع 5 دوال بدون خادم على Vercel وقاعدة بيانات Neon Postgres، مع تشفير كلمات المرور وجلسات موقّعة.',
        'أساسيات SEO في كل صفحة: العناوين والأوصاف ومعاينات المشاركة وصفحة 404 مخصصة.',
      ],
      results: [
        { value: '12', label: 'صفحة عامة' },
        { value: '3', label: 'أدوار للموظفين يُتحقق منها على الخادم' },
        { value: '1', label: 'لوحة واحدة للطلبات والقائمة والحجوزات' },
      ],
      seo: {
        title: 'Paradice Café: موقع مقهى مع الطلب عبر الإنترنت ولوحة للموظفين',
        description:
          'كيف بنت TechParadice موقع مقهى بسيطًا مع الطلب عبر الإنترنت وتتبع الطلب مباشرة ومكافآت للزبائن ولوحة تحكم للموظفين، على Vercel وNeon Postgres.',
        keywords: ['موقع مقهى', 'موقع كوفي شوب', 'الطلب عبر الإنترنت للمقاهي', 'اطلب واستلم', 'لوحة تحكم مطعم', 'تصميم موقع مقهى'],
      },
    },
  },
  {
    slug: 'aster-medical-clinic',
    client: 'Aster Medical Clinic',
    website: 'https://aster-clinic.techparadice.com',
    date: '2026-12-22',
    industry: 'Healthcare & clinics',
    services: ['Website Development', 'UI/UX Design', 'SEO & Content'],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Neon Postgres', 'Patient portal', 'Staff dashboards', 'Vercel'],
    title: 'A multi-specialty clinic website with online booking, a patient portal and doctor and admin dashboards',
    outcome: 'Clinic website, patient portal and clinical records system in one',
    summary:
      'We designed and built Aster Medical Clinic, a complete website and records system for a multi-specialty clinic. Patients book online and see their visits, results and prescriptions in a private portal. Doctors and admins run schedules, patient files and PDF results from role-based dashboards.',
    challenge:
      'Most clinic websites are a brochure with a phone number, and booking, results and patient records live in separate tools. A clinic needs one place where patients can find the right doctor, book a visit and see their own results, and where doctors keep notes, prescriptions and lab results that only the right people can open. Because it holds health data, security and privacy had to be built in from the first line, not added at the end.',
    approach: [
      'Mapped the patient journey from finding a service to a booked visit, and built every page around one action: book the right doctor.',
      'Designed a calm, trustworthy look in navy, teal and sand, with clear typography and plenty of space, so information is easy to read on any device.',
      'Gave each role only what it needs: patients see their own record, doctors see their care team, admins see the whole clinic, enforced in every SQL query and server action.',
      'Planned security, accessibility and medical SEO from the start: strict headers, rate limits, an audit log, KVKK/GDPR pages and structured data.',
    ],
    solution: [
      'A 25+ page website: home, 12 service pages, a doctors directory with filters and 8 profiles, insurance and pricing, patient guide, FAQ, health blog, careers, contact, urgent care and legal pages.',
      'Multi-step online booking that saves each appointment straight to the database and the doctor\'s schedule.',
      'A patient portal with upcoming visits, visit history, shared doctor notes, prescriptions, lab values, PDF results to download and a full export of their own record.',
      'Doctor dashboard: today\'s schedule, patient files, clinical notes (internal notes never shown to patients), prescriptions, lab values, PDF uploads and a printable patient report.',
      'Admin dashboard: clinic-wide stats, assigning doctors to patients, adding and removing staff, password resets, messages, job applications, subscribers and the security log.',
      'Security first: per-request CSP nonces, signed short-lived sessions, hashed passwords, validated inputs, rate limiting and PDFs stored in Postgres and served only after an access check.',
      'Technical SEO and accessibility: per-page metadata, JSON-LD for MedicalClinic, Physician, FAQPage and MedicalWebPage, sitemap, skip link, keyboard navigation and reduced-motion support.',
    ],
    results: [
      { value: '25+', label: 'public pages' },
      { value: '3', label: 'roles, scoped in every SQL query' },
      { value: '1', label: 'system for booking, portal and records' },
    ],
    seo: {
      title: 'Aster Medical Clinic: Clinic Website with Patient Portal & Doctor Dashboard',
      description:
        'How TechParadice built a multi-specialty clinic website with online booking, a secure patient portal, doctor and admin dashboards and PDF lab results, on Next.js and Neon Postgres.',
      keywords: ['clinic website', 'medical clinic website', 'patient portal', 'online appointment booking', 'doctor dashboard', 'healthcare website design', 'medical SEO'],
    },
    ar: {
      industry: 'الرعاية الصحية والعيادات',
      tags: ['Next.js 16', 'React 19', 'TypeScript', 'Neon Postgres', 'بوابة المرضى', 'لوحات تحكم للفريق', 'Vercel'],
      title: 'موقع لعيادة متعددة التخصصات مع حجز عبر الإنترنت وبوابة للمرضى ولوحات تحكم للأطباء والإدارة',
      outcome: 'موقع العيادة وبوابة المرضى ونظام السجلات الطبية في نظام واحد',
      summary:
        'صممنا وبنينا Aster Medical Clinic، وهو موقع ونظام سجلات متكامل لعيادة متعددة التخصصات. يحجز المريض موعده عبر الإنترنت ويرى زياراته ونتائجه ووصفاته في بوابة خاصة. ويدير الأطباء والإدارة المواعيد وملفات المرضى ونتائج PDF من لوحات تحكم حسب الدور.',
      challenge:
        'معظم مواقع العيادات ليست أكثر من كتيّب ورقم هاتف، بينما يتوزع الحجز والنتائج وسجلات المرضى على أدوات منفصلة. تحتاج العيادة إلى مكان واحد يجد فيه المريض الطبيب المناسب ويحجز موعده ويرى نتائجه، ويحفظ فيه الأطباء الملاحظات والوصفات ونتائج التحاليل بحيث لا يفتحها إلا من يحق له. ولأن النظام يحمل بيانات صحية، كان لا بد من بناء الأمان والخصوصية من السطر الأول.',
      approach: [
        'رسمنا رحلة المريض من البحث عن الخدمة حتى حجز الموعد، وبنينا كل صفحة حول هدف واحد: احجز مع الطبيب المناسب.',
        'صممنا مظهرًا هادئًا يبعث على الثقة بألوان الكحلي والفيروزي والرملي، مع خطوط واضحة ومساحات واسعة لتسهل القراءة على أي جهاز.',
        'أعطينا كل دور ما يحتاجه فقط: يرى المريض سجله، ويرى الطبيب مرضى فريقه، وترى الإدارة العيادة كاملة، مع التحقق في كل استعلام SQL وكل إجراء على الخادم.',
        'خططنا للأمان وسهولة الوصول وSEO الطبي منذ البداية: ترويسات أمان صارمة، وحدود للطلبات، وسجل تدقيق، وصفحات KVKK/GDPR، وبيانات منظمة.',
      ],
      solution: [
        'موقع من أكثر من 25 صفحة: الرئيسية و12 صفحة للخدمات ودليل للأطباء مع فلاتر و8 ملفات شخصية، والتأمين والأسعار، ودليل المريض، والأسئلة الشائعة، ومدونة صحية، والوظائف، والتواصل، والطوارئ، والصفحات القانونية.',
        'حجز عبر الإنترنت على عدة خطوات يحفظ كل موعد مباشرة في قاعدة البيانات وجدول الطبيب.',
        'بوابة للمرضى تضم المواعيد القادمة وسجل الزيارات وملاحظات الطبيب المشتركة والوصفات وقيم التحاليل ونتائج PDF للتنزيل وتصديرًا كاملًا لسجل المريض.',
        'لوحة للطبيب: جدول اليوم، وملفات المرضى، والملاحظات السريرية (الملاحظات الداخلية لا تظهر للمريض أبدًا)، والوصفات، وقيم التحاليل، ورفع ملفات PDF، وتقرير قابل للطباعة.',
        'لوحة للإدارة: إحصاءات العيادة، وربط الأطباء بالمرضى، وإضافة الموظفين وإزالتهم، وإعادة تعيين كلمات المرور، والرسائل، وطلبات التوظيف، والمشتركين، وسجل الأمان.',
        'الأمان أولًا: CSP بقيمة nonce لكل طلب، وجلسات موقّعة قصيرة العمر، وتشفير كلمات المرور، والتحقق من المدخلات، وحدود للطلبات، وملفات PDF محفوظة في Postgres ولا تُقدَّم إلا بعد التحقق من الصلاحية.',
        'SEO تقني وسهولة وصول: بيانات وصفية لكل صفحة، وJSON-LD لـ MedicalClinic وPhysician وFAQPage وMedicalWebPage، وخريطة موقع، ورابط تخطٍّ، وتنقل بلوحة المفاتيح، ودعم تقليل الحركة.',
      ],
      results: [
        { value: '+25', label: 'صفحة عامة' },
        { value: '3', label: 'أدوار يُتحقق منها في كل استعلام SQL' },
        { value: '1', label: 'نظام واحد للحجز والبوابة والسجلات' },
      ],
      seo: {
        title: 'Aster Medical Clinic: موقع عيادة مع بوابة للمرضى ولوحة للأطباء',
        description:
          'كيف بنت TechParadice موقعًا لعيادة متعددة التخصصات مع حجز عبر الإنترنت وبوابة آمنة للمرضى ولوحات تحكم للأطباء والإدارة ونتائج تحاليل PDF، على Next.js وNeon Postgres.',
        keywords: ['موقع عيادة', 'موقع عيادة طبية', 'بوابة المرضى', 'حجز المواعيد عبر الإنترنت', 'لوحة تحكم الطبيب', 'تصميم مواقع طبية', 'SEO طبي'],
      },
    },
  },
  {
    slug: 'jamr',
    client: 'Jamr',
    website: 'https://jamr-restaurant.techparadice.com',
    date: '2026-12-22',
    industry: 'Restaurants & fine dining',
    services: ['Website Development', 'UI/UX Design', 'SEO & Content'],
    tags: ['Table reservations', 'Waitlist', 'Staff dashboard', 'Private dining', 'Neon Postgres', 'Serverless API', 'Vercel'],
    title: 'A fine dining website with live table reservations, seasonal menus and a staff dashboard',
    outcome: 'Website, reservations and the evening service in one system',
    summary:
      'Jamr is a concept restaurant we created to show what a complete fine dining website can do. Guests see the free tables, reserve in a few minutes and manage their own booking. Staff run the evening, the floor plan, the menus and guest profiles from one dashboard that works on a phone.',
    challenge:
      'A fine dining website has to sell an evening before it sells a table, so it needs atmosphere and very few words. Behind that calm page is a hard problem: a small room, fixed seatings, a chef\'s counter and guests with allergies, where one double booking spoils a night. We set out to solve both in one system, without a separate booking service.',
    approach: [
      'Mixed classic and modern: pointed arches, eight-pointed stars and a double-ruled menu card in a quiet layout of near-black, warm bone and one brass accent.',
      'Let large photographs and short sentences carry the story, and kept Reserve within reach on the pages guests browse.',
      'Put the booking rules in the database, so two guests can never hold the same table for the same seating.',
      'Designed the dashboard around a real evening: who is arriving, where they sit, and what the kitchen must know.',
    ],
    solution: [
      'A 15-page website: home, menus, wine and pairings, the chef, our story, private dining, gift cards, gallery, visit, contact, FAQ, reservations, booking management, guest account and legal.',
      'Live reservations for the dining room or the chef\'s counter, with menu, pairing, allergies and occasion chosen in advance. A table is held for 10 minutes while the guest finishes.',
      'Guests can change or cancel online, and join a waitlist when the evening is full.',
      'Tasting, vegetarian and a la carte menus with allergens for each course, and seasonal menus that staff schedule ahead of time.',
      'A staff dashboard with tonight\'s arrivals, a reservations calendar, floor plan, waitlist, guest profiles, menu and wine editor, private dining requests, gift cards, reports and a kitchen view with the allergy list.',
      'Five staff roles, Owner, Manager, Host, Sommelier and Kitchen, with permissions checked on the server for every request.',
      'Built as a fast static site with serverless functions on Vercel and a Neon Postgres database. The public demo uses sample guests only.',
    ],
    results: [
      { value: '15', label: 'public pages' },
      { value: '5', label: 'staff roles, checked on the server' },
      { value: '1', label: 'system for bookings, menus and service' },
    ],
    seo: {
      title: 'Jamr: Fine Dining Website with Table Reservations & Staff Dashboard',
      description:
        'How TechParadice designed and built Jamr, a concept fine dining website with live table reservations, a waitlist, seasonal menus and a staff dashboard, on Vercel and Neon Postgres.',
      keywords: ['restaurant website', 'fine dining website', 'table reservation system', 'restaurant booking website', 'restaurant staff dashboard', 'restaurant website design'],
    },
    ar: {
      industry: 'المطاعم والضيافة الراقية',
      tags: ['حجز الطاولات', 'قائمة انتظار', 'لوحة تحكم للموظفين', 'مناسبات خاصة', 'Neon Postgres', 'API بدون خادم', 'Vercel'],
      title: 'موقع مطعم راقٍ مع حجز مباشر للطاولات وقوائم موسمية ولوحة تحكم للموظفين',
      outcome: 'الموقع والحجوزات وإدارة الأمسية في نظام واحد',
      summary:
        '«جمر» مطعم تخيّلي ابتكرناه لنُظهر ما يمكن أن يقدمه موقع متكامل لمطعم راقٍ. يرى الضيف الطاولات المتاحة ويحجز في دقائق ويدير حجزه بنفسه. ويدير الفريق الأمسية ومخطط الصالة والقوائم وملفات الضيوف من لوحة واحدة تعمل على الهاتف.',
      challenge:
        'على موقع المطعم الراقي أن يقدّم أجواء الأمسية قبل أن يعرض الطاولة، لذلك يحتاج إلى حضور بصري وكلمات قليلة. وخلف هذا الهدوء مسألة صعبة: صالة صغيرة وجلسات بمواعيد محددة وطاولة الشيف وضيوف لديهم حساسية من بعض الأطعمة، وحجز مكرر واحد يكفي لإفساد الليلة. أردنا حل الأمرين في نظام واحد دون الاعتماد على خدمة حجز منفصلة.',
      approach: [
        'مزجنا الكلاسيكي بالحديث: أقواس مدببة ونجوم ثمانية وبطاقة قائمة بإطار مزدوج، ضمن تصميم هادئ بالأسود الدافئ ولون العظم ولمسة نحاسية واحدة.',
        'تركنا الصور الكبيرة والجمل القصيرة تروي القصة، وأبقينا الحجز قريبًا في الصفحات التي يتصفحها الضيف.',
        'وضعنا قواعد الحجز في قاعدة البيانات نفسها، فلا يمكن لضيفين حجز الطاولة ذاتها في الجلسة ذاتها.',
        'صممنا لوحة التحكم حول أمسية حقيقية: من سيصل، وأين يجلس، وما الذي يجب أن يعرفه المطبخ.',
      ],
      solution: [
        'موقع من 15 صفحة: الرئيسية والقوائم والنبيذ والمشروبات المرافقة والشيف وقصتنا والمناسبات الخاصة وبطاقات الهدايا والمعرض والزيارة والتواصل والأسئلة الشائعة والحجز وإدارة الحجز وحساب الضيف والصفحة القانونية.',
        'حجز مباشر في الصالة أو على طاولة الشيف، مع اختيار القائمة والمشروبات المرافقة وذكر الحساسية والمناسبة مسبقًا. تُحفظ الطاولة 10 دقائق حتى يُكمل الضيف حجزه.',
        'يمكن للضيف تعديل حجزه أو إلغاؤه عبر الإنترنت، والانضمام إلى قائمة الانتظار عند اكتمال الأمسية.',
        'قائمة تذوق وقائمة نباتية وأطباق حسب الطلب مع مسببات الحساسية لكل طبق، وقوائم موسمية يجدولها الفريق مسبقًا.',
        'لوحة تحكم للموظفين تضم ضيوف الليلة، وتقويم الحجوزات، ومخطط الصالة، وقائمة الانتظار، وملفات الضيوف، ومحرر القوائم والنبيذ، وطلبات المناسبات الخاصة، وبطاقات الهدايا، والتقارير، وشاشة للمطبخ مع قائمة الحساسية.',
        'خمسة أدوار للفريق: المالك والمدير والمضيف والساقي والمطبخ، مع التحقق من الصلاحيات على الخادم في كل طلب.',
        'موقع ثابت سريع مع دوال بدون خادم على Vercel وقاعدة بيانات Neon Postgres. ويستخدم العرض التجريبي ضيوفًا افتراضيين فقط.',
      ],
      results: [
        { value: '15', label: 'صفحة عامة' },
        { value: '5', label: 'أدوار للموظفين يُتحقق منها على الخادم' },
        { value: '1', label: 'نظام واحد للحجوزات والقوائم والخدمة' },
      ],
      seo: {
        title: 'Jamr: موقع مطعم راقٍ مع حجز الطاولات ولوحة للموظفين',
        description:
          'كيف صممت TechParadice وبنت «جمر»، موقع مطعم راقٍ تخيّلي مع حجز مباشر للطاولات وقائمة انتظار وقوائم موسمية ولوحة تحكم للموظفين، على Vercel وNeon Postgres.',
        keywords: ['موقع مطعم', 'موقع مطعم راقٍ', 'نظام حجز طاولات', 'حجز مطعم عبر الإنترنت', 'لوحة تحكم مطعم', 'تصميم موقع مطعم'],
      },
    },
  },
  {
    slug: 'mobile-command-control',
    client: 'Mobile Command Control',
    website: 'https://mobilecommandcontrol.com/',
    date: '2026-08-04',
    industry: VEHICLES_EN,
    services: ['Website Development', 'SEO'],
    tags: ['WordPress', 'Technical SEO', 'On-page SEO', 'Site performance', 'Command vehicles'],
    title: 'WordPress website and SEO for a mobile command and control vehicle builder',
    outcome: 'Faster, search-ready product website',
    summary:
      'Website development and digital optimization for a company specializing in mobile command and control vehicles, focused on performance, SEO, and online visibility.',
    challenge:
      'Mobile command and control vehicles are a specialised purchase researched by government agencies, emergency services, and fleet buyers. The company needed a website that presents its vehicles clearly, loads quickly, and can be found by buyers searching for command, communications, and incident-response vehicles.',
    approach: [
      'Planned a clear page structure around vehicle types, capabilities, and enquiry paths so buyers reach the right information quickly.',
      'Researched the search terms used by agencies and fleet buyers and mapped them to the relevant pages.',
      'Reviewed performance and technical SEO foundations before launch so the site starts on a clean base.',
    ],
    solution: [
      'A WordPress website presenting the command and control vehicle range with structured product and capability sections.',
      'On-page SEO across key pages: titles, meta descriptions, heading structure, internal links, and image alt text.',
      'Technical SEO setup including XML sitemap, indexing controls, and clean URLs.',
      'Performance optimization through image compression, caching, and a lighter page build.',
    ],
    seo: {
      title: 'Mobile Command Control: WordPress Website & SEO',
      description:
        'How TechParadice built and optimized the Mobile Command Control website on WordPress, improving performance, technical SEO, and online visibility.',
      keywords: ['mobile command vehicle website', 'command and control vehicles', 'WordPress development', 'technical SEO', 'website performance'],
    },
    ar: {
      industry: VEHICLES_AR,
      tags: ['ووردبريس', 'SEO التقني', 'تحسين الصفحات', 'أداء الموقع', 'مركبات القيادة'],
      title: 'موقع ووردبريس وتحسين محركات البحث لشركة متخصصة في مركبات القيادة والتحكم المتنقلة',
      outcome: 'موقع منتجات أسرع وجاهز لمحركات البحث',
      summary:
        'تطوير الموقع وتحسينه رقمياً لشركة متخصصة في مركبات القيادة والتحكم المتنقلة، مع التركيز على الأداء وSEO والظهور على الإنترنت.',
      challenge:
        'مركبات القيادة والتحكم المتنقلة منتج متخصص تبحث عنه الجهات الحكومية وخدمات الطوارئ ومشترو الأساطيل. احتاجت الشركة إلى موقع يعرض مركباتها بوضوح ويُحمَّل بسرعة ويظهر للمشترين الذين يبحثون عن مركبات القيادة والاتصالات والاستجابة للحوادث.',
      approach: [
        'خططنا بنية صفحات واضحة حول أنواع المركبات وقدراتها ومسارات الاستفسار، ليصل المشتري إلى المعلومة المناسبة بسرعة.',
        'درسنا عبارات البحث التي يستخدمها مشترو الأساطيل والجهات المختصة، وربطناها بالصفحات المناسبة.',
        'راجعنا أساسيات الأداء وSEO التقني قبل الإطلاق ليبدأ الموقع على أساس سليم.',
      ],
      solution: [
        'موقع ووردبريس يعرض مجموعة مركبات القيادة والتحكم في أقسام منظّمة للمنتجات والقدرات.',
        'تحسين الصفحات الرئيسية لمحركات البحث: العناوين ووصف الميتا وتسلسل العناوين والروابط الداخلية والنص البديل للصور.',
        'إعداد SEO التقني بما في ذلك خريطة الموقع XML وضوابط الفهرسة وروابط نظيفة.',
        'تحسين الأداء عبر ضغط الصور والتخزين المؤقت وبناء صفحات أخف.',
      ],
      seo: {
        title: 'Mobile Command Control: موقع ووردبريس وتحسين SEO',
        description:
          'كيف طوّرت TechParadice موقع Mobile Command Control على ووردبريس وحسّنت أداءه وSEO التقني وظهوره على الإنترنت.',
        keywords: ['موقع مركبات القيادة', 'مركبات القيادة والتحكم', 'تطوير ووردبريس', 'SEO تقني', 'أداء الموقع'],
      },
    },
  },
  {
    slug: 'toyota-ambulance',
    client: 'Toyota Ambulance',
    website: 'https://toyotaambulance.com/',
    date: '2026-08-25',
    industry: VEHICLES_EN,
    services: ['Website Development', 'SEO'],
    tags: ['WordPress', 'Product website', 'On-page SEO', 'Site structure', 'UX', 'Ambulances'],
    title: 'Product-focused WordPress website for Toyota-based ambulance vehicles',
    outcome: 'Clearer structure and stronger search visibility',
    summary:
      'Developed and optimized a product-focused website showcasing Toyota-based ambulance vehicles, improving website structure, search visibility, and user experience.',
    challenge:
      'Toyota-based ambulances come in several platforms and configurations. Buyers needed an easy way to compare the range, while the business needed product pages that rank for model-specific ambulance searches.',
    approach: [
      'Organised the range by Toyota platform so each vehicle has its own focused page.',
      'Mapped model-specific search terms to product pages and supporting content.',
      'Simplified navigation and enquiry paths to improve the experience on desktop and mobile.',
    ],
    solution: [
      'A WordPress product website with dedicated pages for each Toyota ambulance platform.',
      'Improved site structure with logical categories, breadcrumbs, and internal linking between related models.',
      'On-page SEO for every product page: titles, meta descriptions, headings, and descriptive image alt text.',
      'Technical SEO and speed improvements, including XML sitemap, indexing checks, and optimized images.',
    ],
    seo: {
      title: 'Toyota Ambulance: Product Website & SEO',
      description:
        'TechParadice developed and optimized the Toyota Ambulance website on WordPress, improving its structure, search visibility, and user experience.',
      keywords: ['Toyota ambulance website', 'ambulance product website', 'WordPress development', 'ambulance SEO', 'site structure'],
    },
    ar: {
      industry: VEHICLES_AR,
      tags: ['ووردبريس', 'موقع منتجات', 'تحسين الصفحات', 'بنية الموقع', 'تجربة المستخدم', 'سيارات إسعاف'],
      title: 'موقع ووردبريس يركّز على المنتجات لسيارات الإسعاف المبنية على تويوتا',
      outcome: 'بنية أوضح وظهور أقوى في البحث',
      summary:
        'تطوير وتحسين موقع يركّز على المنتجات ويعرض سيارات الإسعاف المبنية على هياكل تويوتا، مع تحسين بنية الموقع وظهوره في البحث وتجربة المستخدم.',
      challenge:
        'تتوفر سيارات الإسعاف المبنية على تويوتا بعدة طرازات وتجهيزات. احتاج المشترون إلى طريقة سهلة لمقارنة المجموعة، واحتاجت الشركة إلى صفحات منتجات تظهر في عمليات البحث الخاصة بكل طراز.',
      approach: [
        'نظّمنا المجموعة حسب طراز تويوتا لتكون لكل مركبة صفحة مخصصة.',
        'ربطنا عبارات البحث الخاصة بكل طراز بصفحات المنتجات والمحتوى الداعم.',
        'بسّطنا التنقل ومسارات الاستفسار لتحسين التجربة على الحاسوب والجوال.',
      ],
      solution: [
        'موقع منتجات على ووردبريس بصفحات مخصصة لكل طراز من سيارات إسعاف تويوتا.',
        'بنية موقع محسّنة بتصنيفات منطقية ومسارات تنقل وروابط داخلية بين الطرازات المتشابهة.',
        'تحسين كل صفحة منتج لمحركات البحث: العناوين ووصف الميتا والعناوين الفرعية والنص البديل للصور.',
        'تحسينات SEO التقني والسرعة، بما في ذلك خريطة الموقع XML وفحص الفهرسة وتحسين الصور.',
      ],
      seo: {
        title: 'Toyota Ambulance: موقع منتجات وتحسين SEO',
        description:
          'طوّرت TechParadice موقع Toyota Ambulance على ووردبريس وحسّنت بنيته وظهوره في البحث وتجربة المستخدم.',
        keywords: ['موقع سيارات إسعاف تويوتا', 'موقع منتجات سيارات الإسعاف', 'تطوير ووردبريس', 'SEO لسيارات الإسعاف', 'بنية الموقع'],
      },
    },
  },
  {
    slug: 'land-cruiser-ambulance',
    client: 'Land Cruiser Ambulance',
    website: 'https://landcruiserambulance.com/',
    date: '2026-09-15',
    industry: VEHICLES_EN,
    services: ['Website Development', 'SEO'],
    tags: ['WordPress', 'Content structure', 'On-page SEO', 'Website optimization', 'Ambulances'],
    title: 'Website presentation and SEO for Land Cruiser ambulance vehicles',
    outcome: 'Stronger presentation and content structure',
    summary:
      'Worked on the website presentation and digital presence of Land Cruiser ambulance vehicles, focusing on SEO, content structure, and website optimization.',
    challenge:
      'Land Cruiser ambulances are chosen for rough terrain and remote operations. The website had to show the vehicles convincingly and explain their specifications in a way that both buyers and search engines understand.',
    approach: [
      'Reworked how the vehicles are presented, putting imagery and key specifications first.',
      'Restructured content into clear sections for models, equipment, and use cases.',
      'Targeted Land Cruiser ambulance search terms across the main pages.',
    ],
    solution: [
      'A WordPress website with a stronger visual presentation of the Land Cruiser ambulance range.',
      'A clear content structure with consistent headings and specification sections.',
      'On-page and technical SEO: metadata, internal links, XML sitemap, and indexing checks.',
      'Website optimization for faster loading, including image compression and caching.',
    ],
    seo: {
      title: 'Land Cruiser Ambulance: Website & SEO',
      description:
        'TechParadice improved the Land Cruiser Ambulance website with better presentation, a clearer content structure, SEO, and website optimization.',
      keywords: ['Land Cruiser ambulance', 'ambulance website', 'WordPress development', 'content structure', 'SEO optimization'],
    },
    ar: {
      industry: VEHICLES_AR,
      tags: ['ووردبريس', 'بنية المحتوى', 'تحسين الصفحات', 'تحسين الموقع', 'سيارات إسعاف'],
      title: 'عرض الموقع وتحسين SEO لسيارات إسعاف لاند كروزر',
      outcome: 'عرض أقوى وبنية محتوى أوضح',
      summary:
        'عملنا على عرض الموقع والحضور الرقمي لسيارات إسعاف لاند كروزر، مع التركيز على SEO وبنية المحتوى وتحسين الموقع.',
      challenge:
        'تُختار سيارات إسعاف لاند كروزر للطرق الوعرة والعمليات في المناطق النائية. كان على الموقع أن يعرض المركبات بشكل مقنع ويشرح مواصفاتها بطريقة يفهمها المشترون ومحركات البحث.',
      approach: [
        'أعدنا طريقة عرض المركبات لتتصدر الصور والمواصفات الأساسية.',
        'أعدنا هيكلة المحتوى في أقسام واضحة للطرازات والتجهيزات وحالات الاستخدام.',
        'استهدفنا عبارات البحث الخاصة بسيارات إسعاف لاند كروزر في الصفحات الرئيسية.',
      ],
      solution: [
        'موقع ووردبريس بعرض بصري أقوى لمجموعة سيارات إسعاف لاند كروزر.',
        'بنية محتوى واضحة بعناوين متسقة وأقسام للمواصفات.',
        'تحسين الصفحات وSEO التقني: بيانات الميتا والروابط الداخلية وخريطة الموقع XML وفحص الفهرسة.',
        'تحسين الموقع لتحميل أسرع، بما في ذلك ضغط الصور والتخزين المؤقت.',
      ],
      seo: {
        title: 'Land Cruiser Ambulance: الموقع وتحسين SEO',
        description:
          'حسّنت TechParadice موقع Land Cruiser Ambulance بعرض أفضل وبنية محتوى أوضح وتحسين SEO وأداء الموقع.',
        keywords: ['سيارة إسعاف لاند كروزر', 'موقع سيارات إسعاف', 'تطوير ووردبريس', 'بنية المحتوى', 'تحسين SEO'],
      },
    },
  },
  {
    slug: 'hiace-ambulance',
    client: 'Hiace Ambulance',
    website: 'https://hiaceambulance.com/',
    date: '2026-10-02',
    industry: VEHICLES_EN,
    services: ['Website Development', 'SEO'],
    tags: ['WordPress', 'Technical SEO', 'On-page SEO', 'Product line', 'Ambulances'],
    title: 'Website development and SEO for a Toyota Hiace ambulance product line',
    outcome: 'Dedicated, search-optimized product line site',
    summary:
      'Website development and SEO optimization for a specialized ambulance vehicle product line based on Toyota Hiace models.',
    challenge:
      'The Hiace ambulance line needed its own home online: a focused website that explains the available configurations and ranks for Hiace ambulance searches instead of being buried inside a larger catalogue.',
    approach: [
      'Built a dedicated site around the Hiace product line and its configurations.',
      'Planned keyword targeting for Hiace ambulance models and related terms.',
      'Kept the build light so pages load quickly on mobile connections.',
    ],
    solution: [
      'A WordPress website dedicated to the Toyota Hiace ambulance product line.',
      'Product and configuration pages with consistent layouts and clear calls to enquire.',
      'On-page SEO across the site plus technical setup: XML sitemap, indexing, and clean URLs.',
      'Performance tuning through optimized images and caching.',
    ],
    seo: {
      title: 'Hiace Ambulance: WordPress Website & SEO',
      description:
        'TechParadice built and optimized the Hiace Ambulance website on WordPress, a dedicated, search-ready site for a Toyota Hiace ambulance product line.',
      keywords: ['Hiace ambulance', 'Toyota Hiace ambulance website', 'WordPress development', 'SEO optimization', 'ambulance product line'],
    },
    ar: {
      industry: VEHICLES_AR,
      tags: ['ووردبريس', 'SEO التقني', 'تحسين الصفحات', 'خط منتجات', 'سيارات إسعاف'],
      title: 'تطوير موقع وتحسين SEO لخط سيارات إسعاف تويوتا هايس',
      outcome: 'موقع مخصص لخط المنتجات ومحسّن للبحث',
      summary:
        'تطوير الموقع وتحسين محركات البحث لخط منتجات متخصص من سيارات الإسعاف المبنية على طرازات تويوتا هايس.',
      challenge:
        'احتاج خط سيارات إسعاف هايس إلى موقع خاص به: موقع مركّز يشرح التجهيزات المتاحة ويظهر في عمليات البحث عن سيارات إسعاف هايس بدلاً من أن يضيع داخل دليل منتجات أكبر.',
      approach: [
        'بنينا موقعاً مخصصاً لخط منتجات هايس وتجهيزاته.',
        'خططنا استهداف الكلمات المفتاحية لطرازات إسعاف هايس والعبارات المرتبطة بها.',
        'حافظنا على خفة الموقع لتُحمَّل الصفحات بسرعة على شبكات الجوال.',
      ],
      solution: [
        'موقع ووردبريس مخصص لخط سيارات إسعاف تويوتا هايس.',
        'صفحات للمنتجات والتجهيزات بتصميم متسق ودعوات واضحة للاستفسار.',
        'تحسين الصفحات لمحركات البحث مع إعداد تقني: خريطة الموقع XML والفهرسة وروابط نظيفة.',
        'تحسين الأداء عبر ضغط الصور والتخزين المؤقت.',
      ],
      seo: {
        title: 'Hiace Ambulance: موقع ووردبريس وتحسين SEO',
        description:
          'طوّرت TechParadice موقع Hiace Ambulance على ووردبريس وحسّنته، ليكون موقعاً مخصصاً وجاهزاً للبحث لخط سيارات إسعاف تويوتا هايس.',
        keywords: ['سيارة إسعاف هايس', 'موقع سيارات إسعاف تويوتا هايس', 'تطوير ووردبريس', 'تحسين SEO', 'خط منتجات سيارات الإسعاف'],
      },
    },
  },
  {
    slug: 'ford-transit-ambulance',
    client: 'Ford Transit Ambulance',
    website: 'https://fordtransitambulance.com/',
    date: '2026-10-21',
    industry: VEHICLES_EN,
    services: ['Website Development', 'SEO'],
    tags: ['WordPress', 'Product presentation', 'On-page SEO', 'Digital visibility', 'Ambulances'],
    title: 'Dedicated WordPress website for Ford Transit ambulance conversions',
    outcome: 'Focused product presentation and visibility',
    summary:
      'Developed and optimized a dedicated website showcasing Ford Transit ambulance conversions, with a focus on product presentation, SEO, and digital visibility.',
    challenge:
      'Ford Transit ambulance conversions are compared closely on layout, equipment, and compliance. The business needed a dedicated website that presents each conversion clearly and is visible to buyers searching for Transit ambulances.',
    approach: [
      'Designed product pages that lead with photos, layouts, and key equipment.',
      'Mapped Ford Transit ambulance search terms to the relevant conversion pages.',
      'Added clear enquiry points throughout the product pages.',
    ],
    solution: [
      'A dedicated WordPress website for the Ford Transit ambulance conversion range.',
      'Product presentation with structured specification and equipment sections.',
      'On-page SEO and technical setup: metadata, headings, internal links, XML sitemap, and indexing.',
      'Faster page loads through image optimization and caching.',
    ],
    seo: {
      title: 'Ford Transit Ambulance: Website & SEO',
      description:
        'TechParadice developed and optimized the Ford Transit Ambulance website, focusing on product presentation, SEO, and digital visibility.',
      keywords: ['Ford Transit ambulance', 'ambulance conversion website', 'WordPress development', 'ambulance SEO', 'product presentation'],
    },
    ar: {
      industry: VEHICLES_AR,
      tags: ['ووردبريس', 'عرض المنتجات', 'تحسين الصفحات', 'الظهور الرقمي', 'سيارات إسعاف'],
      title: 'موقع ووردبريس مخصص لتحويلات سيارات إسعاف فورد ترانزيت',
      outcome: 'عرض مركّز للمنتجات وظهور أقوى',
      summary:
        'تطوير وتحسين موقع مخصص يعرض تحويلات سيارات إسعاف فورد ترانزيت، مع التركيز على عرض المنتجات وSEO والظهور الرقمي.',
      challenge:
        'يقارن المشترون تحويلات إسعاف فورد ترانزيت بدقة من حيث التصميم الداخلي والتجهيزات والمطابقة للمعايير. احتاجت الشركة إلى موقع مخصص يعرض كل تحويل بوضوح ويظهر لمن يبحث عن سيارات إسعاف ترانزيت.',
      approach: [
        'صممنا صفحات منتجات تبدأ بالصور والتصميم الداخلي والتجهيزات الأساسية.',
        'ربطنا عبارات البحث الخاصة بسيارات إسعاف فورد ترانزيت بصفحات التحويلات المناسبة.',
        'أضفنا نقاط استفسار واضحة في صفحات المنتجات.',
      ],
      solution: [
        'موقع ووردبريس مخصص لمجموعة تحويلات سيارات إسعاف فورد ترانزيت.',
        'عرض للمنتجات بأقسام منظّمة للمواصفات والتجهيزات.',
        'تحسين الصفحات وإعداد تقني: بيانات الميتا والعناوين والروابط الداخلية وخريطة الموقع XML والفهرسة.',
        'تحميل أسرع للصفحات عبر تحسين الصور والتخزين المؤقت.',
      ],
      seo: {
        title: 'Ford Transit Ambulance: الموقع وتحسين SEO',
        description:
          'طوّرت TechParadice موقع Ford Transit Ambulance وحسّنته، مع التركيز على عرض المنتجات وSEO والظهور الرقمي.',
        keywords: ['سيارة إسعاف فورد ترانزيت', 'موقع تحويل سيارات الإسعاف', 'تطوير ووردبريس', 'SEO لسيارات الإسعاف', 'عرض المنتجات'],
      },
    },
  },
  {
    slug: 'mercedes-ambulances',
    client: 'Mercedes Ambulances',
    website: 'https://mercedesambulances.com/',
    date: '2026-11-10',
    industry: VEHICLES_EN,
    services: ['Website Development', 'SEO'],
    tags: ['WordPress', 'On-page SEO', 'Content improvements', 'Digital presence', 'Ambulances'],
    title: 'Website development, SEO, and content for Mercedes-based ambulances',
    outcome: 'Improved content and digital presence',
    summary:
      'Worked on the digital presence of Mercedes-based ambulance vehicles through website development, search engine optimization, and content improvements.',
    challenge:
      'Mercedes-based ambulances sit at the premium end of the market. The website needed content and presentation that match that positioning, and SEO foundations that help the range appear for Mercedes ambulance searches.',
    approach: [
      'Reviewed existing pages and content to find gaps in how the vehicles were described.',
      'Improved copy and structure so key models and features are easy to scan.',
      'Planned SEO work around Mercedes ambulance and Sprinter ambulance search terms.',
    ],
    solution: [
      'WordPress website development for the Mercedes-based ambulance range.',
      'Content improvements across key pages with clearer headings and product descriptions.',
      'On-page and technical SEO: metadata, internal linking, XML sitemap, and indexing checks.',
      'Image and caching optimization for faster loading.',
    ],
    seo: {
      title: 'Mercedes Ambulances: Website, SEO & Content',
      description:
        'TechParadice strengthened the Mercedes Ambulances digital presence through WordPress development, SEO, and content improvements.',
      keywords: ['Mercedes ambulance', 'Sprinter ambulance website', 'WordPress development', 'SEO', 'content optimization'],
    },
    ar: {
      industry: VEHICLES_AR,
      tags: ['ووردبريس', 'تحسين الصفحات', 'تحسين المحتوى', 'الحضور الرقمي', 'سيارات إسعاف'],
      title: 'تطوير الموقع وتحسين SEO والمحتوى لسيارات الإسعاف المبنية على مرسيدس',
      outcome: 'محتوى أفضل وحضور رقمي أقوى',
      summary:
        'عملنا على الحضور الرقمي لسيارات الإسعاف المبنية على مرسيدس من خلال تطوير الموقع وتحسين محركات البحث وتحسين المحتوى.',
      challenge:
        'تنتمي سيارات الإسعاف المبنية على مرسيدس إلى الفئة المتميزة في السوق. احتاج الموقع إلى محتوى وعرض يناسبان هذا الموقع، وإلى أساس SEO يساعد المجموعة على الظهور في عمليات البحث عن سيارات إسعاف مرسيدس.',
      approach: [
        'راجعنا الصفحات والمحتوى الحالي لتحديد الثغرات في وصف المركبات.',
        'حسّنا النصوص والبنية لتكون الطرازات والميزات الأساسية سهلة التصفح.',
        'خططنا أعمال SEO حول عبارات البحث الخاصة بسيارات إسعاف مرسيدس وسبرينتر.',
      ],
      solution: [
        'تطوير موقع ووردبريس لمجموعة سيارات الإسعاف المبنية على مرسيدس.',
        'تحسين المحتوى في الصفحات الرئيسية بعناوين أوضح ووصف أدق للمنتجات.',
        'تحسين الصفحات وSEO التقني: بيانات الميتا والروابط الداخلية وخريطة الموقع XML وفحص الفهرسة.',
        'تحسين الصور والتخزين المؤقت لتحميل أسرع.',
      ],
      seo: {
        title: 'Mercedes Ambulances: الموقع وSEO والمحتوى',
        description:
          'عززت TechParadice الحضور الرقمي لـ Mercedes Ambulances من خلال تطوير ووردبريس وتحسين SEO والمحتوى.',
        keywords: ['سيارة إسعاف مرسيدس', 'موقع سيارات إسعاف سبرينتر', 'تطوير ووردبريس', 'SEO', 'تحسين المحتوى'],
      },
    },
  },
  {
    slug: 'infinity-chassis-units',
    client: 'Infinity Chassis Units',
    website: 'http://infinitychassis.com/',
    date: '2026-11-28',
    industry: 'Specialty vehicle manufacturing',
    services: ['Website Development', 'SEO'],
    tags: ['WordPress', 'Technical SEO', 'Site performance', 'Digital marketing', 'Vehicle manufacturing'],
    title: 'Technical SEO and website optimization for a specialty vehicle manufacturer',
    outcome: 'Stronger technical SEO and site performance',
    summary:
      'Contributed to website optimization and digital marketing for a specialized vehicle manufacturing business, focusing on technical SEO, website performance, and online visibility.',
    challenge:
      'Infinity Chassis builds specialised vehicles across several product categories. Its website needed a solid technical foundation and better performance so that its products can be found and its pages load reliably for international buyers.',
    approach: [
      'Audited the website for technical SEO issues affecting crawling and indexing.',
      'Identified the heaviest pages and assets slowing the site down.',
      'Aligned on-page SEO with the main product categories and buyer searches.',
    ],
    solution: [
      'Website optimization on WordPress across key templates and product category pages.',
      'Technical SEO fixes: XML sitemap, indexing controls, redirects, and metadata.',
      'Performance improvements through image optimization, caching, and lighter pages.',
      'Digital marketing support to grow online visibility for the product range.',
    ],
    seo: {
      title: 'Infinity Chassis Units: Technical SEO & Website Optimization',
      description:
        'TechParadice supported Infinity Chassis Units with technical SEO, website performance improvements, and digital marketing for a specialty vehicle manufacturer.',
      keywords: ['Infinity Chassis', 'vehicle manufacturer website', 'technical SEO', 'website performance', 'digital marketing'],
    },
    ar: {
      industry: 'تصنيع المركبات المتخصصة',
      tags: ['ووردبريس', 'SEO التقني', 'أداء الموقع', 'التسويق الرقمي', 'تصنيع المركبات'],
      title: 'SEO تقني وتحسين الموقع لشركة تصنيع مركبات متخصصة',
      outcome: 'SEO تقني أقوى وأداء أفضل للموقع',
      summary:
        'ساهمنا في تحسين الموقع والتسويق الرقمي لشركة متخصصة في تصنيع المركبات، مع التركيز على SEO التقني وأداء الموقع والظهور على الإنترنت.',
      challenge:
        'تصنّع Infinity Chassis مركبات متخصصة في عدة فئات. احتاج موقعها إلى أساس تقني متين وأداء أفضل لتظهر منتجاتها في البحث وتُحمَّل صفحاتها بشكل موثوق للمشترين الدوليين.',
      approach: [
        'دققنا الموقع بحثاً عن مشكلات SEO التقنية التي تؤثر في الزحف والفهرسة.',
        'حددنا أثقل الصفحات والملفات التي تبطئ الموقع.',
        'وائمنا تحسين الصفحات مع فئات المنتجات الرئيسية وعمليات بحث المشترين.',
      ],
      solution: [
        'تحسين الموقع على ووردبريس في القوالب الرئيسية وصفحات فئات المنتجات.',
        'إصلاحات SEO التقني: خريطة الموقع XML وضوابط الفهرسة وإعادة التوجيه وبيانات الميتا.',
        'تحسين الأداء عبر ضغط الصور والتخزين المؤقت وصفحات أخف.',
        'دعم التسويق الرقمي لزيادة ظهور مجموعة المنتجات على الإنترنت.',
      ],
      seo: {
        title: 'Infinity Chassis Units: SEO تقني وتحسين الموقع',
        description:
          'دعمت TechParadice شركة Infinity Chassis Units بتحسين SEO التقني وأداء الموقع والتسويق الرقمي لشركة تصنيع مركبات متخصصة.',
        keywords: ['Infinity Chassis', 'موقع شركة تصنيع مركبات', 'SEO تقني', 'أداء الموقع', 'التسويق الرقمي'],
      },
    },
  },
]
