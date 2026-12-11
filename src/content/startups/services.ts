import type { StartupCountry } from './countries'

/**
 * The four things founders search for when they start looking for help:
 * a marketing agency, a website, a custom system, and a mobile app. Each
 * service builds its copy from the country record so every landing page
 * names the right market, cities, payment methods and data law.
 */

export type StartupServiceSlug =
  | 'marketing-agency'
  | 'website-development'
  | 'software-development'
  | 'app-development'

type Locale = 'en' | 'ar'

type Card = { title: string; body: string }
type Faq = { q: string; a: string }

export type StartupServiceCopy = {
  /** Short label used in cards and links. */
  label: string
  /** H1 and meta title. */
  title: (c: StartupCountry) => string
  metaDescription: (c: StartupCountry) => string
  intro: (c: StartupCountry) => string
  keywords: (c: StartupCountry) => string[]
  deliverables: Card[]
  /** Which local factors this service should highlight, in order. */
  localFactors: ('language' | 'payments' | 'dataLaw' | 'channels' | 'sectors')[]
  process: Card[]
  faqs: (c: StartupCountry) => Faq[]
  /** The existing /services/... page this startup page links to. */
  serviceLinks: { slug: string; label: string }[]
}

export type StartupService = {
  slug: StartupServiceSlug
  en: StartupServiceCopy
  ar: StartupServiceCopy
}

const cityList = (c: StartupCountry, locale: Locale) => {
  const names = c.cities.map((city) => city[locale])
  if (locale === 'ar') return names.join(' و')
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

export const startupServices: StartupService[] = [
  {
    slug: 'marketing-agency',
    en: {
      label: 'Marketing agency for startups',
      title: (c) => `Marketing Agency for Startups in ${c.inEn}`,
      metaDescription: (c) =>
        `Startup marketing agency for founders in ${c.inEn}: positioning, SEO, paid ads and social media in Arabic and English, built around measurable growth.`,
      intro: (c) =>
        `Launching in ${c.inEn} is easier when your positioning, website, search presence and campaigns tell the same story. We help startups in ${cityList(c, 'en')} find their first customers and build marketing that scales with each funding stage.`,
      keywords: (c) => [
        `marketing agency for startups in ${c.name}`,
        `startup marketing agency ${c.cities[0].en}`,
        `digital marketing agency ${c.name}`,
        `growth marketing ${c.name}`,
        `social media marketing ${c.cities[0].en}`,
      ],
      deliverables: [
        { title: 'Positioning and messaging', body: 'A clear statement of who you serve, the problem you solve and why you are different, written in Arabic and English for your market.' },
        { title: 'Launch and go-to-market plan', body: 'A channel plan that matches your budget and stage, with the first 90 days of activity, owners and targets agreed up front.' },
        { title: 'SEO and content', body: 'Keyword research in both languages, landing pages for high-intent searches and articles that answer the questions your buyers ask.' },
        { title: 'Paid ads and social media', body: 'Search, social and retargeting campaigns with tracking set up before the first riyal, dirham or dinar is spent.' },
      ],
      localFactors: ['channels', 'language', 'sectors', 'dataLaw'],
      process: [
        { title: 'Discovery', body: 'We review your product, customers, competitors and current numbers to find the fastest route to traction.' },
        { title: 'Strategy', body: 'You get a written plan: audience, message, channels, budget split and the metrics we will report on.' },
        { title: 'Launch', body: 'We build the landing pages, content and campaigns, and set up analytics and conversion tracking.' },
        { title: 'Optimise', body: 'Weekly or monthly reviews move budget toward the channels that bring customers, not just clicks.' },
      ],
      faqs: (c) => [
        { q: `How much does a marketing agency for startups in ${c.inEn} cost?`, a: 'It depends on scope and ad budget. Most early-stage startups begin with a focused plan covering positioning, a landing page and one or two channels, then expand once the numbers prove out. We share a written proposal with fixed deliverables before any work starts.' },
        { q: 'Do you market in Arabic and English?', a: `Yes. ${c.language.en} We write and test campaigns in both languages rather than translating one into the other.` },
        { q: `Which marketing channels work best in ${c.inEn}?`, a: `It depends on your audience. For most startups in ${c.inEn}, the channels that matter most are: ${c.channels.en} We start with the channel closest to buying intent and add others once tracking shows what works.` },
        { q: 'Can you work with a startup that is pre-launch?', a: 'Yes. Pre-launch work usually covers positioning, a waitlist or landing page, early SEO groundwork and a launch campaign, so you start collecting demand before the product is finished.' },
        { q: `Are you based in ${c.inEn}?`, a: `Our team works remotely with founders across the Gulf and the Middle East, with working hours that overlap with ${c.inEn}. Calls, reviews and reporting happen online, which keeps costs lower than a local office.` },
      ],
      serviceLinks: [
        { slug: 'seo', label: 'SEO' },
        { slug: 'paid-advertising', label: 'Paid advertising' },
        { slug: 'content-creation', label: 'Content creation' },
      ],
    },
    ar: {
      label: 'وكالة تسويق للشركات الناشئة',
      title: (c) => `شركة تسويق للشركات الناشئة في ${c.inAr}`,
      metaDescription: (c) =>
        `وكالة تسويق رقمي للشركات الناشئة في ${c.inAr}: بناء الرسالة وتحسين محركات البحث والإعلانات المدفوعة وإدارة السوشيال ميديا بالعربية والإنجليزية بنتائج قابلة للقياس.`,
      intro: (c) =>
        `يصبح الإطلاق في ${c.inAr} أسهل عندما تروي رسالتك وموقعك وظهورك في البحث وحملاتك القصة نفسها. نساعد الشركات الناشئة في ${cityList(c, 'ar')} على الوصول إلى عملائها الأوائل وبناء تسويق ينمو مع كل مرحلة تمويل.`,
      keywords: (c) => [
        `شركة تسويق للشركات الناشئة في ${c.inAr}`,
        `وكالة تسويق رقمي في ${c.inAr}`,
        `شركة تسويق الكتروني ${c.cities[0].ar}`,
        `تسويق الشركات الناشئة`,
        `إدارة حسابات السوشيال ميديا ${c.cities[0].ar}`,
      ],
      deliverables: [
        { title: 'الرسالة والتموضع', body: 'صياغة واضحة لمن تخدم والمشكلة التي تحلها وما يميزك، مكتوبة بالعربية والإنجليزية بما يناسب سوقك.' },
        { title: 'خطة الإطلاق والدخول إلى السوق', body: 'خطة قنوات تناسب ميزانيتك ومرحلتك، مع أنشطة أول 90 يوماً والمسؤوليات والأهداف المتفق عليها مسبقاً.' },
        { title: 'تحسين محركات البحث والمحتوى', body: 'بحث كلمات مفتاحية باللغتين، وصفحات هبوط لعمليات البحث عالية النية، ومقالات تجيب عن أسئلة المشترين.' },
        { title: 'الإعلانات المدفوعة والسوشيال ميديا', body: 'حملات على البحث ومنصات التواصل وإعادة الاستهداف، مع إعداد التتبع قبل إنفاق أول ريال أو درهم أو دينار.' },
      ],
      localFactors: ['channels', 'language', 'sectors', 'dataLaw'],
      process: [
        { title: 'الاكتشاف', body: 'نراجع منتجك وعملاءك ومنافسيك وأرقامك الحالية لإيجاد أسرع طريق إلى النمو.' },
        { title: 'الاستراتيجية', body: 'تحصل على خطة مكتوبة: الجمهور والرسالة والقنوات وتوزيع الميزانية والمؤشرات التي سنقيسها.' },
        { title: 'الإطلاق', body: 'نبني صفحات الهبوط والمحتوى والحملات، ونُعد التحليلات وتتبع التحويلات.' },
        { title: 'التحسين', body: 'مراجعات أسبوعية أو شهرية توجّه الميزانية نحو القنوات التي تجلب عملاء، لا مجرد نقرات.' },
      ],
      faqs: (c) => [
        { q: `كم تكلفة شركة تسويق للشركات الناشئة في ${c.inAr}؟`, a: 'تعتمد التكلفة على النطاق وميزانية الإعلانات. تبدأ معظم الشركات الناشئة بخطة مركزة تشمل الرسالة وصفحة هبوط وقناة أو قناتين، ثم تتوسع عندما تثبت الأرقام جدواها. نقدّم عرضاً مكتوباً بمخرجات محددة قبل بدء أي عمل.' },
        { q: 'هل تسوّقون بالعربية والإنجليزية؟', a: `نعم. ${c.language.ar} نكتب الحملات ونختبرها باللغتين بدلاً من ترجمة إحداهما عن الأخرى.` },
        { q: `ما أفضل قنوات التسويق في ${c.inAr}؟`, a: `يعتمد ذلك على جمهورك، لكن أقوى القنوات لمعظم الشركات الناشئة في ${c.inAr} هي: ${c.channels.ar} نبدأ بالقناة الأقرب إلى نية الشراء ونضيف غيرها عندما يُظهر التتبع ما ينجح.` },
        { q: 'هل تعملون مع شركة ناشئة لم تطلق منتجها بعد؟', a: 'نعم. يشمل عمل ما قبل الإطلاق عادةً بناء الرسالة وصفحة هبوط أو قائمة انتظار وأساسيات تحسين محركات البحث وحملة إطلاق، لتبدأ بجمع الطلب قبل اكتمال المنتج.' },
        { q: `هل لديكم مكتب في ${c.inAr}؟`, a: `يعمل فريقنا عن بُعد مع المؤسسين في الخليج والشرق الأوسط، بساعات عمل تتقاطع مع توقيت ${c.inAr}. تتم الاجتماعات والمراجعات والتقارير عبر الإنترنت، ما يُبقي التكلفة أقل من وجود مكتب محلي.` },
      ],
      serviceLinks: [
        { slug: 'seo', label: 'تحسين محركات البحث' },
        { slug: 'paid-advertising', label: 'الإعلانات المدفوعة' },
        { slug: 'content-creation', label: 'صناعة المحتوى' },
      ],
    },
  },
  {
    slug: 'website-development',
    en: {
      label: 'Website development for startups',
      title: (c) => `Website Development Company for Startups in ${c.inEn}`,
      metaDescription: (c) =>
        `Website design and development for startups in ${c.inEn}: fast, bilingual Arabic and English websites with local payments, SEO and analytics built in.`,
      intro: (c) =>
        `Your website is often the first thing investors, partners and customers in ${c.inEn} check. We design and build fast, bilingual startup websites that explain your product clearly and turn visitors into sign-ups, demos and sales.`,
      keywords: (c) => [
        `website development company in ${c.name}`,
        `website design company ${c.cities[0].en}`,
        `web development ${c.name}`,
        `startup website ${c.name}`,
        `Arabic English website ${c.name}`,
      ],
      deliverables: [
        { title: 'Startup landing pages', body: 'A focused site that explains the product, shows proof and drives one clear action: sign up, book a demo or join the waitlist.' },
        { title: 'Bilingual Arabic and English', body: 'Right-to-left layouts, native Arabic copy and proper hreflang so each language ranks in its own search results.' },
        { title: 'E-commerce and payments', body: 'Online stores and checkout flows connected to the payment methods your customers already use.' },
        { title: 'SEO, speed and analytics', body: 'Technical SEO, fast loading on mobile networks and analytics with conversion tracking from day one.' },
      ],
      localFactors: ['language', 'payments', 'dataLaw', 'sectors'],
      process: [
        { title: 'Plan', body: 'We agree the goals, pages, content and integrations, and turn them into a fixed scope and timeline.' },
        { title: 'Design', body: 'Wireframes and visual design in both languages, reviewed with you before any code is written.' },
        { title: 'Build', body: 'A fast, accessible website built in Next.js, connected to your CMS, forms, payments and analytics.' },
        { title: 'Launch and grow', body: 'We test, launch, submit the sitemap to Google and keep improving based on real visitor data.' },
      ],
      faqs: (c) => [
        { q: `How much does website development cost for a startup in ${c.inEn}?`, a: 'Cost depends on the number of pages, languages, integrations and whether you need e-commerce. A focused startup landing site costs far less than a full platform. We give a fixed quote after a short scoping call, so there are no surprises.' },
        { q: 'How long does it take to build a startup website?', a: 'A focused bilingual marketing website typically takes four to eight weeks from kickoff to launch. Online stores and sites with custom integrations take longer, and we agree the timeline before work starts.' },
        { q: `Can you connect the payment methods used in ${c.inEn}?`, a: `Yes. What customers in ${c.inEn} usually expect: ${c.payments.en} We connect the gateway that fits your business model and fees.` },
        { q: 'Will I be able to edit the website myself?', a: 'Yes. We connect a content management system so your team can update text, images, blog posts and landing pages in both languages without a developer.' },
        { q: 'Do you handle data protection requirements?', a: `We build with privacy in mind: consent for tracking, secure forms and minimal data collection. For ${c.inEn}, the framework to plan for: ${c.dataLaw.en} We recommend confirming legal obligations with a local adviser.` },
      ],
      serviceLinks: [
        { slug: 'web-development', label: 'Website development' },
        { slug: 'ui-ux-design', label: 'UI/UX design' },
        { slug: 'seo', label: 'SEO' },
      ],
    },
    ar: {
      label: 'تصميم وتطوير مواقع للشركات الناشئة',
      title: (c) => `شركة تصميم وبرمجة مواقع للشركات الناشئة في ${c.inAr}`,
      metaDescription: (c) =>
        `تصميم وتطوير مواقع الشركات الناشئة في ${c.inAr}: مواقع سريعة ثنائية اللغة بالعربية والإنجليزية مع بوابات الدفع المحلية وتحسين محركات البحث والتحليلات.`,
      intro: (c) =>
        `موقعك هو غالباً أول ما يتفقده المستثمرون والشركاء والعملاء في ${c.inAr}. نصمم ونبني مواقع سريعة ثنائية اللغة للشركات الناشئة تشرح منتجك بوضوح وتحوّل الزوار إلى تسجيلات وطلبات عرض ومبيعات.`,
      keywords: (c) => [
        `شركة تصميم مواقع في ${c.inAr}`,
        `شركة برمجة مواقع ${c.cities[0].ar}`,
        `تطوير مواقع الشركات الناشئة`,
        `تصميم موقع الكتروني ${c.cities[0].ar}`,
        `تصميم متجر الكتروني في ${c.inAr}`,
      ],
      deliverables: [
        { title: 'صفحات هبوط للشركات الناشئة', body: 'موقع مركز يشرح المنتج ويعرض الأدلة ويقود إلى إجراء واحد واضح: التسجيل أو حجز عرض توضيحي أو الانضمام لقائمة الانتظار.' },
        { title: 'ثنائي اللغة عربي وإنجليزي', body: 'تصاميم من اليمين إلى اليسار ومحتوى عربي أصيل وإعداد hreflang صحيح لتظهر كل لغة في نتائج البحث الخاصة بها.' },
        { title: 'المتاجر الإلكترونية والدفع', body: 'متاجر إلكترونية ومسارات دفع مرتبطة بوسائل الدفع التي يستخدمها عملاؤك بالفعل.' },
        { title: 'تحسين البحث والسرعة والتحليلات', body: 'تحسين تقني لمحركات البحث، وتحميل سريع على شبكات الجوال، وتحليلات مع تتبع التحويلات من اليوم الأول.' },
      ],
      localFactors: ['language', 'payments', 'dataLaw', 'sectors'],
      process: [
        { title: 'التخطيط', body: 'نتفق على الأهداف والصفحات والمحتوى والتكاملات، ونحوّلها إلى نطاق عمل وجدول زمني ثابتين.' },
        { title: 'التصميم', body: 'مخططات أولية وتصميم مرئي باللغتين، نراجعه معك قبل كتابة أي سطر برمجي.' },
        { title: 'التطوير', body: 'موقع سريع وسهل الوصول مبني بتقنية Next.js، مرتبط بنظام إدارة المحتوى والنماذج والدفع والتحليلات.' },
        { title: 'الإطلاق والنمو', body: 'نختبر الموقع ونطلقه ونرسل خريطة الموقع إلى Google ونواصل التحسين بناءً على بيانات الزوار الفعلية.' },
      ],
      faqs: (c) => [
        { q: `كم تكلفة تصميم موقع لشركة ناشئة في ${c.inAr}؟`, a: 'تعتمد التكلفة على عدد الصفحات واللغات والتكاملات وما إذا كنت تحتاج إلى متجر إلكتروني. موقع هبوط مركز للشركة الناشئة أقل تكلفة بكثير من منصة متكاملة. نقدم عرض سعر ثابتاً بعد مكالمة قصيرة لتحديد النطاق، فلا مفاجآت.' },
        { q: 'كم يستغرق بناء موقع لشركة ناشئة؟', a: 'يستغرق الموقع التسويقي ثنائي اللغة عادةً من أربعة إلى ثمانية أسابيع من البدء حتى الإطلاق. تحتاج المتاجر الإلكترونية والمواقع ذات التكاملات الخاصة وقتاً أطول، ونتفق على الجدول الزمني قبل البدء.' },
        { q: `هل يمكنكم ربط وسائل الدفع المستخدمة في ${c.inAr}؟`, a: `نعم. في ${c.inAr} يعني ذلك عادةً: ${c.payments.ar} نربط بوابة الدفع التي تناسب نموذج عملك ورسومك.` },
        { q: 'هل سأتمكن من تعديل الموقع بنفسي؟', a: 'نعم. نربط نظام إدارة محتوى يتيح لفريقك تحديث النصوص والصور والمقالات وصفحات الهبوط باللغتين دون الحاجة إلى مطوّر.' },
        { q: 'هل تراعون متطلبات حماية البيانات؟', a: `نبني مع مراعاة الخصوصية: موافقة على التتبع ونماذج آمنة وجمع أقل قدر من البيانات. الإطار الذي يجب مراعاته في ${c.inAr}: ${c.dataLaw.ar} وننصح بتأكيد الالتزامات القانونية مع مستشار محلي.` },
      ],
      serviceLinks: [
        { slug: 'web-development', label: 'تطوير المواقع' },
        { slug: 'ui-ux-design', label: 'تصميم واجهات وتجربة المستخدم' },
        { slug: 'seo', label: 'تحسين محركات البحث' },
      ],
    },
  },
  {
    slug: 'software-development',
    en: {
      label: 'Software and system development',
      title: (c) => `Software Development Company for Startups in ${c.inEn}`,
      metaDescription: (c) =>
        `Custom software, SaaS and MVP development for startups in ${c.inEn}: dashboards, CRM, booking and management systems built to scale, in Arabic and English.`,
      intro: (c) =>
        `Many startups in ${c.inEn} reach a point where spreadsheets and off-the-shelf tools no longer fit. We design and build custom software, from a first MVP to SaaS platforms and internal systems, so your product and operations can scale.`,
      keywords: (c) => [
        `software development company in ${c.name}`,
        `custom software development ${c.cities[0].en}`,
        `MVP development ${c.name}`,
        `SaaS development company ${c.name}`,
        `system development company ${c.name}`,
      ],
      deliverables: [
        { title: 'MVP development', body: 'A focused first version that tests your core idea with real users, built so it can grow instead of being thrown away.' },
        { title: 'SaaS platforms', body: 'Multi-tenant web applications with subscriptions, roles and permissions, admin panels and Arabic and English interfaces.' },
        { title: 'Management systems', body: 'Custom CRM, booking, inventory, HR and operations systems that replace spreadsheets and manual work.' },
        { title: 'Integrations and AI', body: 'APIs that connect payments, ERP, messaging and analytics, plus AI assistants where they genuinely save time.' },
      ],
      localFactors: ['dataLaw', 'payments', 'language', 'sectors'],
      process: [
        { title: 'Discovery', body: 'We map users, workflows and must-have features, and agree what the first release needs to prove.' },
        { title: 'Architecture and design', body: 'We choose a stack that fits your stage, design the data model and prototype the key screens.' },
        { title: 'Build in sprints', body: 'Working software every two weeks, with demos so you can steer priorities as you learn.' },
        { title: 'Launch and support', body: 'Deployment, monitoring and a maintenance plan, with documentation your future team can pick up.' },
      ],
      faqs: (c) => [
        { q: `How much does custom software development cost in ${c.inEn}?`, a: 'It depends on features, users, integrations and security needs. An MVP that tests one core workflow is a very different budget from a full SaaS platform. We break the scope into phases and give a fixed price for each, so you only commit to what you need now.' },
        { q: 'How long does it take to build an MVP?', a: 'Most MVPs take eight to sixteen weeks, depending on the number of user roles, integrations and screens. We cut the scope to what proves the idea, then plan the next releases.' },
        { q: 'Who owns the source code?', a: 'You do. On final payment the code, designs and documentation are yours, hosted in accounts you control.' },
        { q: `Can the system handle data protection rules in ${c.inEn}?`, a: `Yes. We design for role-based access, encryption, audit logs and data minimisation. For ${c.inEn}, the framework to plan for: ${c.dataLaw.en} Where hosting location matters, we plan it into the architecture from the start.` },
        { q: 'Can you build Arabic and right-to-left interfaces?', a: 'Yes. We build interfaces that work properly in Arabic and English, including right-to-left layouts, Arabic search, numbers and date formats.' },
      ],
      serviceLinks: [
        { slug: 'web-development', label: 'Web applications' },
        { slug: 'ui-ux-design', label: 'UI/UX design' },
        { slug: 'business-analytics-ai', label: 'Business analytics AI' },
      ],
    },
    ar: {
      label: 'برمجة الأنظمة والبرمجيات',
      title: (c) => `شركة برمجة وتطوير أنظمة للشركات الناشئة في ${c.inAr}`,
      metaDescription: (c) =>
        `تطوير برمجيات مخصصة ومنصات SaaS ونماذج MVP للشركات الناشئة في ${c.inAr}: لوحات تحكم وأنظمة CRM وحجوزات وإدارة قابلة للتوسع بالعربية والإنجليزية.`,
      intro: (c) =>
        `تصل كثير من الشركات الناشئة في ${c.inAr} إلى مرحلة لا تعود فيها الجداول والأدوات الجاهزة مناسبة. نصمم ونبني برمجيات مخصصة، من أول نموذج MVP إلى منصات SaaS والأنظمة الداخلية، لينمو منتجك وعملياتك معاً.`,
      keywords: (c) => [
        `شركة برمجة في ${c.inAr}`,
        `شركة برمجة أنظمة ${c.cities[0].ar}`,
        `تطوير برمجيات مخصصة في ${c.inAr}`,
        `تطوير نموذج MVP للشركات الناشئة`,
        `برمجة نظام إدارة ${c.cities[0].ar}`,
      ],
      deliverables: [
        { title: 'تطوير النموذج الأولي MVP', body: 'نسخة أولى مركزة تختبر فكرتك الأساسية مع مستخدمين حقيقيين، مبنية لتنمو بدلاً من أن تُرمى.' },
        { title: 'منصات SaaS', body: 'تطبيقات ويب متعددة العملاء مع الاشتراكات والأدوار والصلاحيات ولوحات الإدارة وواجهات عربية وإنجليزية.' },
        { title: 'أنظمة الإدارة', body: 'أنظمة CRM وحجوزات ومخزون وموارد بشرية وعمليات مخصصة تحل محل الجداول والعمل اليدوي.' },
        { title: 'التكاملات والذكاء الاصطناعي', body: 'واجهات برمجية تربط الدفع وأنظمة ERP والرسائل والتحليلات، ومساعدون أذكياء حيث يوفّرون الوقت فعلاً.' },
      ],
      localFactors: ['dataLaw', 'payments', 'language', 'sectors'],
      process: [
        { title: 'الاكتشاف', body: 'نرسم المستخدمين وسير العمل والميزات الأساسية، ونتفق على ما يجب أن يثبته الإصدار الأول.' },
        { title: 'البنية والتصميم', body: 'نختار التقنيات المناسبة لمرحلتك، ونصمم نموذج البيانات، ونبني نماذج أولية للشاشات الرئيسية.' },
        { title: 'التطوير على مراحل', body: 'برنامج يعمل كل أسبوعين مع عروض توضيحية لتوجّه الأولويات بناءً على ما تتعلمه.' },
        { title: 'الإطلاق والدعم', body: 'النشر والمراقبة وخطة صيانة، مع توثيق يستطيع فريقك المستقبلي البناء عليه.' },
      ],
      faqs: (c) => [
        { q: `كم تكلفة برمجة نظام مخصص في ${c.inAr}؟`, a: 'تعتمد التكلفة على الميزات وعدد المستخدمين والتكاملات ومتطلبات الأمان. النموذج الأولي الذي يختبر سير عمل واحداً يختلف كثيراً في ميزانيته عن منصة SaaS متكاملة. نقسّم النطاق إلى مراحل بسعر ثابت لكل منها، فلا تلتزم إلا بما تحتاجه الآن.' },
        { q: 'كم يستغرق بناء نموذج MVP؟', a: 'تستغرق معظم النماذج الأولية من ثمانية إلى ستة عشر أسبوعاً، حسب عدد أدوار المستخدمين والتكاملات والشاشات. نختصر النطاق إلى ما يثبت الفكرة، ثم نخطط للإصدارات التالية.' },
        { q: 'لمن تعود ملكية الكود المصدري؟', a: 'لك. عند السداد النهائي يصبح الكود والتصاميم والتوثيق ملكك، مستضافة في حسابات تتحكم بها.' },
        { q: `هل يراعي النظام قواعد حماية البيانات في ${c.inAr}؟`, a: `نعم. نصمم للصلاحيات حسب الأدوار والتشفير وسجلات التدقيق وتقليل البيانات. الإطار الذي يجب مراعاته في ${c.inAr}: ${c.dataLaw.ar} وعندما يكون موقع الاستضافة مهماً نخطط له في البنية من البداية.` },
        { q: 'هل تبنون واجهات عربية من اليمين إلى اليسار؟', a: 'نعم. نبني واجهات تعمل بشكل صحيح بالعربية والإنجليزية، بما في ذلك التخطيط من اليمين إلى اليسار والبحث بالعربية وصيغ الأرقام والتواريخ.' },
      ],
      serviceLinks: [
        { slug: 'web-development', label: 'تطبيقات الويب' },
        { slug: 'ui-ux-design', label: 'تصميم واجهات وتجربة المستخدم' },
        { slug: 'business-analytics-ai', label: 'مساعد تحليل الأعمال الذكي' },
      ],
    },
  },
  {
    slug: 'app-development',
    en: {
      label: 'Mobile app development',
      title: (c) => `Mobile App Development Company for Startups in ${c.inEn}`,
      metaDescription: (c) =>
        `iOS and Android app development for startups in ${c.inEn}: MVP apps, local payments, Arabic and English interfaces, and App Store and Google Play launch support.`,
      intro: (c) =>
        `Customers in ${c.inEn} live on their phones. We design and build iOS and Android apps for startups, from a first MVP to a product ready for growth, with Arabic and English interfaces and the payment methods your users expect.`,
      keywords: (c) => [
        `app development company in ${c.name}`,
        `mobile app development ${c.cities[0].en}`,
        `iOS and Android app development ${c.name}`,
        `startup app development ${c.name}`,
        `MVP app development ${c.name}`,
      ],
      deliverables: [
        { title: 'MVP apps', body: 'A first version focused on the core journey, so you can launch, learn from real users and raise with evidence.' },
        { title: 'iOS and Android', body: 'Cross-platform apps from one codebase where it makes sense, or native builds where performance demands it.' },
        { title: 'Payments and notifications', body: 'In-app checkout with local payment methods, push notifications, deep links and WhatsApp hand-offs.' },
        { title: 'Admin panel and analytics', body: 'A web dashboard to manage users, content and orders, with product analytics to see how the app is used.' },
      ],
      localFactors: ['payments', 'language', 'dataLaw', 'sectors'],
      process: [
        { title: 'Product scoping', body: 'We define users, the core journey and the features that must ship in the first release.' },
        { title: 'UX and UI design', body: 'Clickable prototypes in Arabic and English, tested before development starts.' },
        { title: 'Development', body: 'Two-week sprints with test builds on your phone, so you see progress as it happens.' },
        { title: 'Store launch', body: 'App Store and Google Play submission, listing copy in both languages and post-launch support.' },
      ],
      faqs: (c) => [
        { q: `How much does it cost to build an app in ${c.inEn}?`, a: 'App cost depends on the number of screens, user types, integrations and whether you need a back-end and admin panel. An MVP focused on one core journey is the most cost-effective way to start. We give a fixed quote per phase after scoping.' },
        { q: 'Should we build native or cross-platform?', a: 'For most startups, a cross-platform app built with one codebase is faster and more affordable for iOS and Android. Native development makes sense when you need heavy device features or maximum performance. We recommend the option that fits your product, not a default.' },
        { q: `Can the app accept payments used in ${c.inEn}?`, a: `Yes. What users in ${c.inEn} usually expect: ${c.payments.en} We also follow Apple and Google rules on which purchases must use in-app billing.` },
        { q: 'Do you publish the app to the stores?', a: 'Yes. We prepare the store listings, screenshots and privacy details in Arabic and English, handle submission and fix any review feedback from Apple or Google.' },
        { q: 'What happens after launch?', a: 'We offer maintenance plans that cover operating system updates, bug fixes, monitoring and new features, so the app keeps working as iOS and Android change.' },
      ],
      serviceLinks: [
        { slug: 'mobile-app-development', label: 'Mobile app development' },
        { slug: 'ui-ux-design', label: 'UI/UX design' },
        { slug: 'customer-support-ai', label: 'Customer support AI' },
      ],
    },
    ar: {
      label: 'تطوير تطبيقات الجوال',
      title: (c) => `شركة تطوير تطبيقات جوال للشركات الناشئة في ${c.inAr}`,
      metaDescription: (c) =>
        `برمجة تطبيقات iOS وAndroid للشركات الناشئة في ${c.inAr}: تطبيقات MVP ووسائل دفع محلية وواجهات عربية وإنجليزية ودعم النشر على App Store وGoogle Play.`,
      intro: (c) =>
        `يعيش العملاء في ${c.inAr} على هواتفهم. نصمم ونبني تطبيقات iOS وAndroid للشركات الناشئة، من أول نموذج MVP إلى منتج جاهز للنمو، بواجهات عربية وإنجليزية ووسائل الدفع التي يتوقعها مستخدموك.`,
      keywords: (c) => [
        `شركة برمجة تطبيقات في ${c.inAr}`,
        `تطوير تطبيقات الجوال ${c.cities[0].ar}`,
        `تصميم تطبيقات iOS وAndroid في ${c.inAr}`,
        `برمجة تطبيق لشركة ناشئة`,
        `تطوير تطبيق MVP`,
      ],
      deliverables: [
        { title: 'تطبيقات MVP', body: 'نسخة أولى تركز على الرحلة الأساسية لتطلق وتتعلم من مستخدمين حقيقيين وتجمع التمويل بالأدلة.' },
        { title: 'iOS وAndroid', body: 'تطبيقات متعددة المنصات من قاعدة كود واحدة حين يكون ذلك منطقياً، أو تطوير أصلي عندما يتطلب الأداء ذلك.' },
        { title: 'الدفع والإشعارات', body: 'دفع داخل التطبيق بوسائل الدفع المحلية وإشعارات فورية وروابط عميقة وتحويل إلى واتساب.' },
        { title: 'لوحة الإدارة والتحليلات', body: 'لوحة تحكم ويب لإدارة المستخدمين والمحتوى والطلبات، مع تحليلات لفهم طريقة استخدام التطبيق.' },
      ],
      localFactors: ['payments', 'language', 'dataLaw', 'sectors'],
      process: [
        { title: 'تحديد المنتج', body: 'نحدد المستخدمين والرحلة الأساسية والميزات التي يجب أن تصدر في الإصدار الأول.' },
        { title: 'تصميم تجربة وواجهة المستخدم', body: 'نماذج تفاعلية بالعربية والإنجليزية تُختبر قبل بدء التطوير.' },
        { title: 'التطوير', body: 'مراحل عمل كل أسبوعين مع نسخ تجريبية على هاتفك لترى التقدم أولاً بأول.' },
        { title: 'النشر على المتاجر', body: 'التقديم إلى App Store وGoogle Play ونصوص صفحة المتجر باللغتين ودعم ما بعد الإطلاق.' },
      ],
      faqs: (c) => [
        { q: `كم تكلفة برمجة تطبيق في ${c.inAr}؟`, a: 'تعتمد تكلفة التطبيق على عدد الشاشات وأنواع المستخدمين والتكاملات والحاجة إلى خادم ولوحة إدارة. النموذج الأولي الذي يركز على رحلة أساسية واحدة هو الطريقة الأكثر فعالية من حيث التكلفة للبدء. نقدم سعراً ثابتاً لكل مرحلة بعد تحديد النطاق.' },
        { q: 'هل نبني تطبيقاً أصلياً أم متعدد المنصات؟', a: 'لمعظم الشركات الناشئة، يكون التطبيق متعدد المنصات بقاعدة كود واحدة أسرع وأقل تكلفة لنظامي iOS وAndroid. التطوير الأصلي منطقي عند الحاجة إلى ميزات أجهزة مكثفة أو أداء أقصى. نوصي بالخيار المناسب لمنتجك، لا بخيار افتراضي.' },
        { q: `هل يقبل التطبيق وسائل الدفع المستخدمة في ${c.inAr}؟`, a: `نعم. في ${c.inAr} يعني ذلك عادةً: ${c.payments.ar} ونلتزم بقواعد Apple وGoogle بشأن المشتريات التي يجب أن تتم عبر الدفع داخل التطبيق.` },
        { q: 'هل تنشرون التطبيق على المتاجر؟', a: 'نعم. نجهّز صفحات المتجر ولقطات الشاشة وتفاصيل الخصوصية بالعربية والإنجليزية، ونتولى التقديم ومعالجة أي ملاحظات مراجعة من Apple أو Google.' },
        { q: 'ماذا يحدث بعد الإطلاق؟', a: 'نقدم خطط صيانة تشمل تحديثات أنظمة التشغيل وإصلاح الأخطاء والمراقبة والميزات الجديدة، ليبقى التطبيق يعمل مع تغيّر iOS وAndroid.' },
      ],
      serviceLinks: [
        { slug: 'mobile-app-development', label: 'تطوير تطبيقات الجوال' },
        { slug: 'ui-ux-design', label: 'تصميم واجهات وتجربة المستخدم' },
        { slug: 'customer-support-ai', label: 'مساعد خدمة العملاء الذكي' },
      ],
    },
  },
]

export function getStartupService(slug: string) {
  return startupServices.find((service) => service.slug === slug) ?? null
}

/** Shared labels for the four local-factor blocks. */
export const localFactorLabels: Record<'language' | 'payments' | 'dataLaw' | 'channels' | 'sectors', { en: string; ar: string }> = {
  language: { en: 'Language and audience', ar: 'اللغة والجمهور' },
  payments: { en: 'Payments customers expect', ar: 'وسائل الدفع المتوقعة' },
  dataLaw: { en: 'Data protection', ar: 'حماية البيانات' },
  channels: { en: 'Channels that matter', ar: 'القنوات الأكثر تأثيراً' },
  sectors: { en: 'Active startup sectors', ar: 'قطاعات الشركات الناشئة النشطة' },
}
