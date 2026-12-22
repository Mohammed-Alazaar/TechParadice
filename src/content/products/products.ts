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
  {
    slug: 'paradice-cafe',
    name: 'Paradice Café',
    website: 'https://cafe.techparadice.com',
    tech: [
      'HTML, CSS and JavaScript',
      'Vercel serverless functions',
      'Neon Postgres',
      'JWT sessions + bcrypt',
      'Vercel',
    ],
    category: 'Cafe website & ordering system',
    tagline: 'A minimal cafe website where guests order ahead, track their order live, and staff run everything from one dashboard.',
    summary:
      'Paradice Café is the cafe website and ordering system we built. Guests browse the menu, order ahead for pickup and follow their order live. Staff manage orders, the menu, hours, promos and bookings from one dashboard.',
    features: [
      'Order ahead for pickup, with pickup times, promo codes and prices checked on the server.',
      'A private tracking page that shows each order move from received to ready.',
      'Customer accounts with order history, one-tap reorder and reward points.',
      'Staff dashboard: live orders, menu with photos, hours, homepage text, customers, promos, bookings, events, messages and sales reports.',
      'Owner, Manager and Barista roles, each seeing only what it needs, checked on the server.',
      'Bookings, contact messages and job applications go straight to the dashboard.',
      'A calm, minimal design that keeps the coffee and food first, on a fast static site.',
    ],
    tags: ['Order ahead', 'Live tracking', 'Staff dashboard'],
    seo: {
      title: 'Paradice Café | Cafe website with online ordering & staff dashboard',
      description:
        'Paradice Café by TechParadice: a minimal cafe website with online ordering, live order tracking, customer rewards and a staff dashboard for orders, menu and bookings.',
      keywords: ['cafe website', 'coffee shop website', 'cafe online ordering', 'order ahead pickup', 'cafe staff dashboard', 'TechParadice'],
    },
    ar: {
      category: 'موقع مقهى ونظام طلبات',
      tagline: 'موقع مقهى بسيط يطلب فيه الزبون مسبقًا ويتابع طلبه مباشرة، ويدير الفريق كل شيء من لوحة واحدة.',
      summary:
        'Paradice Café هو موقع المقهى ونظام الطلبات الذي بنيناه. يتصفح الزبون القائمة ويطلب مسبقًا ليستلم طلبه، ويتابع حالته مباشرة. ويدير الفريق الطلبات والقائمة والمواعيد والعروض والحجوزات من لوحة واحدة.',
      features: [
        'الطلب المسبق للاستلام، مع اختيار وقت الاستلام ورموز الخصم والتحقق من الأسعار على الخادم.',
        'صفحة تتبع خاصة تُظهر الطلب من الاستلام حتى يصبح جاهزًا.',
        'حسابات للزبائن مع سجل الطلبات وإعادة الطلب بنقرة واحدة ونقاط مكافآت.',
        'لوحة تحكم للموظفين: الطلبات المباشرة، والقائمة مع الصور، ومواعيد العمل، ونصوص الصفحة الرئيسية، والزبائن، والعروض، والحجوزات، والفعاليات، والرسائل، وتقارير المبيعات.',
        'أدوار المالك والمدير والباريستا، يرى كل منها ما يحتاجه فقط، مع التحقق على الخادم.',
        'الحجوزات ورسائل التواصل وطلبات التوظيف تصل مباشرة إلى لوحة التحكم.',
        'تصميم هادئ وبسيط يضع القهوة والطعام أولًا، على موقع ثابت وسريع.',
      ],
      tags: ['اطلب مسبقًا', 'تتبع مباشر', 'لوحة للموظفين'],
      seo: {
        title: 'Paradice Café | موقع مقهى مع الطلب عبر الإنترنت ولوحة للموظفين',
        description:
          'Paradice Café من TechParadice: موقع مقهى بسيط مع الطلب عبر الإنترنت وتتبع الطلب مباشرة ومكافآت للزبائن ولوحة تحكم للطلبات والقائمة والحجوزات.',
        keywords: ['موقع مقهى', 'موقع كوفي شوب', 'الطلب عبر الإنترنت للمقاهي', 'اطلب واستلم', 'لوحة تحكم مقهى', 'TechParadice'],
      },
    },
  },
  {
    slug: 'aster-medical-clinic',
    name: 'Aster Medical Clinic',
    website: 'https://aster-clinic.techparadice.com',
    tech: [
      'Next.js 16 + React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Neon Postgres',
      'JWT sessions + bcrypt',
      'Vercel',
    ],
    category: 'Clinic website & patient records system',
    tagline: 'A clinic website where patients book online and see their own results, and doctors and admins run everything from secure dashboards.',
    summary:
      'Aster Medical Clinic is the clinic website and records system we built. Patients find a doctor, book online and see their visits, prescriptions and PDF results in a private portal. Doctors and admins manage schedules, patient files and staff from role-based dashboards.',
    features: [
      'Multi-step online booking that goes straight to the doctor\'s schedule.',
      'A patient portal with visits, shared doctor notes, prescriptions, lab values, PDF results and a full record download.',
      'Doctor dashboard: today\'s schedule, patient files, clinical notes, prescriptions, lab values, PDF uploads and a printable report.',
      'Admin dashboard: clinic stats, doctor assignment, staff management, messages, job applications and a security log.',
      'Patient, doctor and admin access scoped in every SQL query and server action, not only in the UI.',
      'Strict CSP with per-request nonces, rate limiting, signed sessions and PDFs served only after an access check.',
      '25+ pages with medical structured data, KVKK/GDPR pages and accessible, keyboard-friendly forms.',
    ],
    tags: ['Online booking', 'Patient portal', 'Doctor dashboard'],
    seo: {
      title: 'Aster Medical Clinic | Clinic website with patient portal & doctor dashboard',
      description:
        'Aster Medical Clinic by TechParadice: a clinic website with online booking, a secure patient portal, doctor and admin dashboards and PDF lab results.',
      keywords: ['clinic website', 'medical clinic website', 'patient portal', 'online appointment booking', 'doctor dashboard', 'TechParadice'],
    },
    ar: {
      category: 'موقع عيادة ونظام سجلات المرضى',
      tagline: 'موقع عيادة يحجز فيه المريض عبر الإنترنت ويرى نتائجه، ويدير الأطباء والإدارة كل شيء من لوحات تحكم آمنة.',
      summary:
        'Aster Medical Clinic هو موقع العيادة ونظام السجلات الذي بنيناه. يجد المريض طبيبه ويحجز عبر الإنترنت ويرى زياراته ووصفاته ونتائج PDF في بوابة خاصة. ويدير الأطباء والإدارة المواعيد وملفات المرضى والموظفين من لوحات تحكم حسب الدور.',
      features: [
        'حجز عبر الإنترنت على عدة خطوات يصل مباشرة إلى جدول الطبيب.',
        'بوابة للمرضى تضم الزيارات وملاحظات الطبيب المشتركة والوصفات وقيم التحاليل ونتائج PDF وتنزيل السجل كاملًا.',
        'لوحة للطبيب: جدول اليوم، وملفات المرضى، والملاحظات السريرية، والوصفات، وقيم التحاليل، ورفع ملفات PDF، وتقرير قابل للطباعة.',
        'لوحة للإدارة: إحصاءات العيادة، وربط الأطباء بالمرضى، وإدارة الموظفين، والرسائل، وطلبات التوظيف، وسجل الأمان.',
        'صلاحيات المريض والطبيب والإدارة يُتحقق منها في كل استعلام SQL وكل إجراء على الخادم، لا في الواجهة فقط.',
        'CSP صارم بقيمة nonce لكل طلب، وحدود للطلبات، وجلسات موقّعة، وملفات PDF لا تُقدَّم إلا بعد التحقق من الصلاحية.',
        'أكثر من 25 صفحة مع بيانات منظمة طبية، وصفحات KVKK/GDPR، ونماذج سهلة الوصول تعمل بلوحة المفاتيح.',
      ],
      tags: ['حجز عبر الإنترنت', 'بوابة المرضى', 'لوحة للأطباء'],
      seo: {
        title: 'Aster Medical Clinic | موقع عيادة مع بوابة للمرضى ولوحة للأطباء',
        description:
          'Aster Medical Clinic من TechParadice: موقع عيادة مع حجز عبر الإنترنت وبوابة آمنة للمرضى ولوحات تحكم للأطباء والإدارة ونتائج تحاليل PDF.',
        keywords: ['موقع عيادة', 'موقع عيادة طبية', 'بوابة المرضى', 'حجز المواعيد عبر الإنترنت', 'لوحة تحكم الطبيب', 'TechParadice'],
      },
    },
  },
  {
    slug: 'jamr',
    name: 'Jamr',
    website: 'https://jamr-restaurant.techparadice.com',
    tech: [
      'HTML, CSS and JavaScript',
      'Vercel serverless functions',
      'Neon Postgres',
      'JWT sessions + bcrypt',
    ],
    category: 'Restaurant website & reservation system',
    tagline: 'A fine dining website where guests reserve a real free table, and staff run the whole evening from one dashboard.',
    summary:
      'Jamr is the restaurant website and reservation system we built, shown here as a concept fine dining restaurant. Guests browse seasonal menus, reserve a table or a seat at the chef\'s counter and manage their booking online. Staff manage reservations, the floor, menus and guests from one dashboard.',
    features: [
      'Live availability by date, party size and seating, with double booking blocked in the database.',
      'Menu, pairing, allergies, occasion and requests collected before the guest arrives.',
      'Guests change or cancel online, and join a waitlist when the evening is full.',
      'Tasting, vegetarian and a la carte menus with allergens, scheduled by season.',
      'Staff dashboard: tonight\'s arrivals, calendar, floor plan, waitlist, guest profiles, menus, private dining, gift cards and reports.',
      'A kitchen view with covers for each seating and the allergy list.',
      'Owner, Manager, Host, Sommelier and Kitchen roles, each seeing only what it needs, checked on the server.',
    ],
    tags: ['Table reservations', 'Seasonal menus', 'Staff dashboard'],
    seo: {
      title: 'Jamr | Restaurant website with table reservations & staff dashboard',
      description:
        'Jamr by TechParadice: a fine dining website with live table reservations, a waitlist, seasonal menus with allergens and a staff dashboard for the whole evening.',
      keywords: ['restaurant website', 'fine dining website', 'table reservation system', 'restaurant waitlist', 'restaurant staff dashboard', 'TechParadice'],
    },
    ar: {
      category: 'موقع مطعم ونظام حجوزات',
      tagline: 'موقع مطعم راقٍ يحجز فيه الضيف طاولة متاحة فعلًا، ويدير الفريق الأمسية كاملة من لوحة واحدة.',
      summary:
        'Jamr «جمر» هو موقع المطعم ونظام الحجوزات الذي بنيناه، ونعرضه هنا كمطعم راقٍ تخيّلي. يتصفح الضيف القوائم الموسمية ويحجز طاولة أو مقعدًا على طاولة الشيف ويدير حجزه عبر الإنترنت. ويدير الفريق الحجوزات والصالة والقوائم والضيوف من لوحة واحدة.',
      features: [
        'توفر مباشر حسب التاريخ وعدد الضيوف والجلسة، مع منع الحجز المكرر في قاعدة البيانات.',
        'القائمة والمشروبات المرافقة والحساسية والمناسبة والطلبات الخاصة تُسجَّل قبل وصول الضيف.',
        'يعدّل الضيف حجزه أو يلغيه عبر الإنترنت، وينضم إلى قائمة الانتظار عند اكتمال الأمسية.',
        'قائمة تذوق وقائمة نباتية وأطباق حسب الطلب مع مسببات الحساسية، تُجدول حسب الموسم.',
        'لوحة تحكم للموظفين: ضيوف الليلة، والتقويم، ومخطط الصالة، وقائمة الانتظار، وملفات الضيوف، والقوائم، والمناسبات الخاصة، وبطاقات الهدايا، والتقارير.',
        'شاشة للمطبخ تعرض عدد الضيوف في كل جلسة وقائمة الحساسية.',
        'أدوار المالك والمدير والمضيف والساقي والمطبخ، يرى كل منها ما يحتاجه فقط، مع التحقق على الخادم.',
      ],
      tags: ['حجز الطاولات', 'قوائم موسمية', 'لوحة للموظفين'],
      seo: {
        title: 'Jamr | موقع مطعم مع حجز الطاولات ولوحة للموظفين',
        description:
          'Jamr من TechParadice: موقع مطعم راقٍ مع حجز مباشر للطاولات وقائمة انتظار وقوائم موسمية تعرض مسببات الحساسية ولوحة تحكم لإدارة الأمسية كاملة.',
        keywords: ['موقع مطعم', 'موقع مطعم راقٍ', 'نظام حجز طاولات', 'قائمة انتظار مطعم', 'لوحة تحكم مطعم', 'TechParadice'],
      },
    },
  },
]
