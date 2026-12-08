/**
 * Safely sync the initial hardcoded content into MongoDB.
 * Existing records with matching slugs are updated; unrelated records are preserved.
 * Run: npx tsx scripts/seed.ts
 */
import dotenv from "dotenv"
dotenv.config({ path: ".env.local" })
dotenv.config()
import mongoose from "mongoose"
import BlogPostModel from "../src/lib/models/BlogPost"
import CaseStudyModel from "../src/lib/models/CaseStudy"
import ServiceModel from "../src/lib/models/Service"
import { DEFAULT_SERVICES } from '../src/lib/default-services'

const MONGODB_URI = process.env.MONGODB_URI!
if (!MONGODB_URI) throw new Error("MONGODB_URI not set in .env.local")

const posts = [
  {
    slug: "shipping-faster-with-senior-teams",
    title: "Why focused senior teams can deliver more effectively",
    excerpt: "Clear ownership, direct communication, and experienced decision-making can help a focused team move complex work forward.",
    category: "Growth",
    author: "Mohammed",
    date: "2026-04-10",
    readingTime: "2 min",
    published: true,
    body: [
      "Team size matters less than clarity. Larger teams can add valuable capacity, but each additional handoff also creates more coordination. When ownership is fragmented, decisions slow down and important context can be lost between roles.",
      "A focused senior team shortens the path between a question and a decision. The people responsible for strategy, design, and engineering remain close to the work, making it easier to discuss trade-offs, resolve risks, and maintain a shared view of the outcome.",
      "Experience is most useful when it improves judgment rather than simply adding senior titles. Strong specialists know when to investigate further, when a simpler solution is sufficient, and how to explain the long-term implications of a technical or commercial choice.",
      "TechParadice combines a founder-led core team with trusted specialists selected for the needs of each engagement. The objective is a capable team with clear accountability, direct access, and enough breadth to deliver the work well.",
    ],
  },
  {
    slug: "web-vitals-that-actually-matter",
    title: "What Core Web Vitals reveal about customer experience",
    excerpt: "Learn what LCP, CLS, and INP measure, where the data has limits, and how to prioritise improvements that users can feel.",
    category: "Engineering",
    author: "Mohammed",
    date: "2026-03-22",
    readingTime: "2 min",
    published: true,
    body: [
      "Core Web Vitals provide a common way to assess loading performance, visual stability, and interaction responsiveness. They are useful indicators of experience, but they should be read alongside analytics, user feedback, and the commercial importance of each journey.",
      "Largest Contentful Paint (LCP) measures when the main visible content finishes rendering. Cumulative Layout Shift (CLS) captures unexpected movement that can interrupt reading or cause a user to select the wrong control. Interaction to Next Paint (INP) measures how promptly a page responds throughout a visit.",
      "Field data reflects real visits, while laboratory tests help reproduce and diagnose specific problems. Supporting measurements such as Time to First Byte (TTFB) and First Contentful Paint (FCP) can point to likely causes, but no single score explains the entire experience.",
      "Start with the pages and tasks that matter most to customers. Use real-user data where available, confirm the issue on representative devices and connections, and prioritise changes that improve both usability and business outcomes.",
    ],
  },
  {
    slug: "the-slash-as-a-brand-device",
    title: "How the TechParadice slash works as a brand device",
    excerpt: "A simple, repeatable visual cue can make a brand more recognizable across pages, messages, and formats.",
    category: "Design",
    author: "Mohammed",
    date: "2026-02-18",
    readingTime: "2 min",
    published: true,
    body: [
      "A useful brand device carries recognition without requiring the full logo in every placement. For TechParadice, the slash provides that compact visual signature.",
      "Within the wordmark, the slash creates a clear transition between the precise, technical character of “Tech” and the more open, expressive character of “Paradice.” That contrast gives the identity a rhythm that can extend beyond the logo itself.",
      "The same mark can separate metadata, introduce a section, frame a quotation, or add structure to a layout. Repeating it with restraint helps different touchpoints feel connected without turning every surface into an advertisement for the brand.",
      "The broader design principle is consistency: choose a distinctive element, define how it should be used, and apply it often enough to become familiar. A brand device earns recognition through coherent use over time.",
    ],
  },
  {
    slug: "local-seo-for-gcc-businesses",
    title: "A practical local SEO framework for businesses in the GCC",
    excerpt: "Strengthen local discovery with accurate business details, useful location pages, genuine reviews, and a well-maintained Google Business Profile.",
    category: "Growth",
    author: "Mohammed",
    date: "2026-05-12",
    readingTime: "2 min",
    published: true,
    body: [
      "Google Search and Google Maps are often part of the journey when customers compare nearby providers. A complete Google Business Profile and a useful website should present the same clear information and guide people toward the next step.",
      "Local results consider relevance, distance, and prominence. Accurate categories and specific service descriptions help search platforms understand the business, while genuine reviews, reputable mentions, and consistent information contribute to trust and visibility.",
      "Keep the business name, address, phone number, opening hours, and location details consistent across the website, Google Business Profile, and relevant directories. Update every source when something changes so customers do not encounter conflicting information.",
      "Build a review process that invites real customers to share honest feedback without incentives or pressure. Respond professionally, avoid formulaic replies, and treat recurring praise or complaints as useful input for the business.",
      "Where customers search in both Arabic and English, publish useful information in both languages. Localize services, location details, metadata, and calls to action for the intended audience instead of relying on word-for-word translation.",
    ],
  },
  {
    slug: "bilingual-websites-gcc",
    title: "How to build an effective bilingual website for GCC markets",
    excerpt: "Plan Arabic and English experiences across content, RTL design, URLs, metadata, and hreflang—not translation alone.",
    category: "Engineering",
    author: "Mohammed",
    date: "2026-05-28",
    readingTime: "2 min",
    published: true,
    body: [
      "Businesses serving GCC audiences may need to communicate in both Arabic and English. Supporting both languages well can make information easier to understand, strengthen trust, and help each audience find the most relevant version of a page.",
      "A bilingual website is more than a set of translated paragraphs. It needs dependable language switching, RTL-aware layouts, distinct URLs, localized navigation and metadata, and correctly implemented hreflang annotations.",
      "Arabic copy should be written for the intended audience rather than mirrored word for word from English. Search terms, tone, sentence structure, and calls to action can differ, while technical terms may be clearer when retained in English.",
      "If complete translation is not practical at launch, prioritise core service pages, contact and conversion journeys, and the content customers use most. Clearly manage what is available in each language, then expand through an editorial plan.",
      "TechParadice plans multilingual architecture early in relevant projects so content models, interface components, and SEO foundations can support Arabic and English without creating two disconnected websites.",
    ],
  },
  {
    slug: "ai-assistants-for-smb",
    title: "AI assistants for small businesses: a practical starting point",
    excerpt: "Begin with a bounded problem, approved information, measurable expectations, and a clear route to human support.",
    category: "Engineering",
    author: "Mohammed",
    date: "2026-06-05",
    readingTime: "2 min",
    published: true,
    body: [
      "Small businesses do not need a broad, enterprise-scale AI programme to test whether an assistant is useful. A better starting point is a recurring problem with clear inputs, an accountable owner, and an outcome the team can observe.",
      "First separate conventional automation from AI. A form connected to a CRM, followed by a timely WhatsApp notification, may solve the problem without a language model. Simpler workflows are often easier to verify, maintain, and explain.",
      "A customer-facing AI assistant may help answer common questions when it relies on approved knowledge, states its limitations, handles personal information appropriately, and offers a clear route to a person. High-risk or sensitive decisions should remain under suitable human control.",
      "Appointment journeys may also benefit from availability checks, confirmations, reminders, and rescheduling. Add AI only when it contributes something useful beyond deterministic rules and standard integrations.",
      "Pilot one bounded use case, define what a successful and unsuccessful response looks like, and monitor accuracy, escalation, and user feedback. Expand only when the first workflow is dependable and the people responsible for it are comfortable operating it.",
    ],
  },
  {
    slug: "how-to-pick-a-digital-agency-in-dubai",
    title: "How to choose a digital agency in Dubai",
    excerpt: "Ask these five questions to compare relevant experience, team structure, delivery, measurement, and risk management.",
    category: "Growth",
    author: "Mohammed",
    date: "2026-06-19",
    readingTime: "2 min",
    published: true,
    body: [
      "Dubai has a wide range of digital agencies and specialist partners, so a structured comparison is more useful than relying on presentation style alone. Clear evidence, responsibilities, and working methods reveal more than broad promises of transformation.",
      "Question one: Can you show relevant work and explain your contribution? Ask for live examples where possible while respecting legitimate confidentiality. Focus on the original problem, the work the agency actually owned, and the evidence available after launch.",
      "Question two: Who will work on the engagement? Understand the experience and responsibilities of the day-to-day team, who has decision authority, and whether important parts of the work will be delivered by external partners.",
      "Question three: What will happen during the first month? A prepared partner should be able to explain discovery, access requirements, decision points, communication, expected deliverables, and how risks or delays will be raised.",
      "Question four: How will success be measured? Useful measures depend on the engagement and may include qualified leads, conversion, adoption, retention, performance, operational efficiency, or customer satisfaction—not visibility metrics in isolation.",
      "Question five: How do you manage uncertainty? Look for explicit assumptions, documented dependencies, sensible change control, quality assurance, and a willingness to adjust the plan when evidence challenges the original approach.",
    ],
  },
  {
    slug: "mobile-first-design-mena",
    title: "A mobile-first design framework for audiences in MENA",
    excerpt: "Prioritise essential journeys on smaller screens, then validate content, navigation, forms, performance, and RTL behaviour on real devices.",
    category: "Design",
    author: "Mohammed",
    date: "2026-06-30",
    readingTime: "2 min",
    published: true,
    body: [
      "Mobile devices are an important part of how many people in MENA discover services, compare options, communicate, and complete transactions. A layout that simply shrinks to fit a phone does not necessarily provide a good mobile experience.",
      "Mobile-first design begins with the most important customer journeys on a smaller screen. Navigation, calls to action, forms, content hierarchy, and performance are resolved before the interface expands to larger displays.",
      "Test across representative screen sizes and real devices instead of relying on a single design width. Check touch targets, keyboard behaviour, validation, loading and error states, and the effect of longer labels in both Arabic and English.",
      "For bilingual products, validate LTR and RTL experiences independently. Direction changes can affect icons, navigation, carousels, form alignment, numbers, and lines that combine Arabic with English technical terms.",
      "Limited space also encourages better editorial choices. Present the information people need to decide or act, keep the next step easy to find, and place supporting detail where it remains available without obscuring the primary journey.",
    ],
  },
]

const portfolio = [
  {
    slug: "northwind-commerce",
    client: "Northwind",
    title: "Headless commerce rebuild for a wholesale distributor",
    industry: "B2B e-commerce",
    services: ["Website Development", "UI/UX Design", "Analytics & Reporting"],
    timeline: "12 weeks",
    year: "2025",
    outcome: "38% increase in checkout conversion",
    // Draft only: no source evidence for this client or its performance figures is stored in this repository.
    published: false,
    challenge: "Northwind managed its B2B catalogue through a legacy monolithic platform. Average page loads were measured at 6.4 seconds, mobile conversion was below 1%, and routine sales updates required developer support.",
    approach: [
      "Audited the existing platform and assessed priority templates against performance and conversion data.",
      "Designed a reusable component library in Figma that extended the existing brand system.",
      "Rebuilt the storefront with Next.js 14 and connected Sanity CMS so the sales team could manage approved content directly.",
    ],
    solution: [
      "Next.js App Router and server components for efficient page rendering and navigation.",
      "Edge delivery and Incremental Static Regeneration (ISR) for product and category pages.",
      "Structured data, XML sitemaps, and validated GA4 conversion events across the purchase journey.",
    ],
    results: [
      { value: "+38%", label: "increase in checkout conversion" },
      { value: "1.4s", label: "median LCP" },
      { value: "2.1x", label: "organic traffic after 90 days" },
    ],
  },
  {
    slug: "orbit-fintech-app",
    client: "Orbit",
    title: "Mobile banking app launch for a neobank",
    industry: "Fintech",
    services: ["Mobile App Development", "UI/UX Design", "Analytics & Reporting"],
    timeline: "16 weeks",
    year: "2025",
    outcome: "4.8 average App Store rating",
    // Draft only: no source evidence for this client or its performance figures is stored in this repository.
    published: false,
    challenge: "Orbit had an established web product but no dedicated mobile app. Its SMB customers opened accounts on desktop, while transfer journeys on mobile showed high abandonment.",
    approach: [
      "Completed a two-week discovery phase with the product and compliance teams.",
      "Created three Figma concepts and tested the prototypes with representative customers.",
      "Built the app with React Native and native modules for biometric authentication.",
    ],
    solution: [
      "A shared React Native codebase for iOS and Android.",
      "Biometric authentication and two-step verification within onboarding.",
      "An offline-aware transaction queue with server-side reconciliation.",
    ],
    results: [
      { value: "4.8", label: "average App Store rating" },
      { value: "21k", label: "installs during the first 30 days" },
      { value: "54%", label: "share of transfers completed on mobile" },
    ],
  },
  {
    slug: "acacia-growth",
    client: "Acacia",
    title: "Integrated SEO and paid media relaunch for a skincare brand",
    industry: "DTC beauty",
    services: ["SEO & Content", "Paid Advertising", "Content Creation"],
    timeline: "6 months",
    year: "2024",
    outcome: "3.2x ROAS",
    // Draft only: no source evidence for this client or its performance figures is stored in this repository.
    published: false,
    challenge: "Acacia's initial growth had leveled off. Paid acquisition efficiency had declined, organic visibility was static, and the content plan was not clearly connected to commercial priorities.",
    approach: [
      "Reorganized the keyword strategy around commercially important pages and relevant customer needs.",
      "Introduced a creative testing framework covering six distinct hypotheses each week.",
      "Combined paid, organic, and email performance in one reporting view.",
    ],
    solution: [
      "A technical SEO audit followed by prioritised fixes and structured data implementation.",
      "120 short-form creative assets produced for Meta and TikTok.",
      "Weekly budget reviews guided by an agreed blended ROAS target.",
    ],
    results: [
      { value: "3.2x", label: "blended ROAS" },
      { value: "+112%", label: "increase in organic sessions" },
      { value: "-28%", label: "reduction in CAC" },
    ],
  },
  {
    slug: "draglab-germany",
    client: "DragLab Germany",
    title: "Multilingual B2B platform for a laboratory equipment manufacturer",
    industry: "B2B laboratory equipment",
    services: ["Website Development", "UI/UX Design", "SEO & Content", "Analytics & Reporting"],
    timeline: "Not publicly disclosed",
    year: "Not publicly disclosed",
    outcome: "Content administration across 5 languages",
    published: true,
    challenge: "DragLab required a global digital platform that combined a multilingual product catalogue, structured customer-submission workflows, content publishing, and an administrative interface suitable for non-technical staff.",
    approach: [
      "Organised products, models, articles, case studies, FAQs, and glossary entries within a unified multilingual content architecture.",
      "Designed an administrative CMS that enabled authorized users to publish content, update records, and manage inquiries without editing code.",
      "Created 6 public submission flows, with status-based handling where applicable, PDF generation for quote and distributor forms, and automated confirmation and internal notification emails.",
      "Protected public forms with a nonce-based Content Security Policy (CSP), CSRF tokens, and Google reCAPTCHA Enterprise.",
    ],
    solution: [
      "A Node.js and Express MVC platform with EJS server-side rendering to support performance and SEO requirements.",
      "18 Mongoose models covering products, nested model variants, accessories, 6 submission types, articles, case studies, FAQs, a glossary, testimonials, and industry landing pages.",
      "A 5-language publishing system (EN, DE, ES, TR, FR) with language-specific publishing controls and hreflang annotations across relevant routes.",
      "An image workflow using Cloudinary CDN and Sharp, PDF generation with pdf-lib and pdfkit, and subscriber exports to Excel through ExcelJS.",
      "A weighted MongoDB full-text search index covering product names, descriptions, and keyword tags in all 5 supported languages.",
    ],
    results: [
      { value: "5", label: "supported languages" },
      { value: "18", label: "data models" },
      { value: "6", label: "customer-facing submission workflows" },
    ],
    titleAr: "منصة B2B متعددة اللغات لشركة مصنّعة لمعدات المختبرات",
    outcomeAr: "إدارة المحتوى عبر 5 لغات",
    challengeAr: "احتاجت DragLab إلى منصة رقمية عالمية تجمع بين دليل منتجات متعدد اللغات ومسارات منظّمة لاستقبال نماذج العملاء ونظام لنشر المحتوى ولوحة إدارة مناسبة للموظفين غير التقنيين.",
    approachAr: [
      "نظّمنا المنتجات والطرازات والمقالات ودراسات الحالة والأسئلة الشائعة ومعجم المصطلحات ضمن بنية محتوى موحّدة ومتعددة اللغات.",
      "صممنا لوحة إدارة CMS تتيح للمستخدمين المخوّلين نشر المحتوى وتحديث السجلات وإدارة الطلبات دون تعديل الكود.",
      "أنشأنا 6 مسارات عامة لاستقبال النماذج، مع إدارة الحالات عند الحاجة، وتوليد ملفات PDF لطلبات عروض الأسعار وطلبات الموزعين، وإرسال رسائل تأكيد وتنبيهات داخلية تلقائياً.",
      "حمينا النماذج العامة بسياسة CSP تعتمد على nonce، إلى جانب رموز CSRF وGoogle reCAPTCHA Enterprise.",
    ],
    solutionAr: [
      "منصة مبنية بـ Node.js وExpress وفق نمط MVC، مع التصيير من جانب الخادم عبر EJS لدعم متطلبات الأداء وSEO.",
      "18 نموذج بيانات في Mongoose تشمل المنتجات وطرازاتها الفرعية والملحقات و6 أنواع من النماذج، إضافة إلى المقالات ودراسات الحالة والأسئلة الشائعة ومعجم المصطلحات وشهادات العملاء وصفحات القطاعات.",
      "نظام نشر يدعم 5 لغات (EN, DE, ES, TR, FR)، مع التحكم في حالة النشر لكل لغة وإضافة hreflang إلى المسارات المعنية.",
      "معالجة الصور عبر Cloudinary CDN وSharp، وتوليد ملفات PDF باستخدام pdf-lib وpdfkit، وتصدير بيانات المشتركين إلى Excel عبر ExcelJS.",
      "فهرس MongoDB مرجّح للبحث النصي يشمل أسماء المنتجات وأوصافها وكلماتها المفتاحية باللغات الخمس المدعومة.",
    ],
    resultsAr: [
      { value: "5", label: "لغات مدعومة" },
      { value: "18", label: "نموذج بيانات" },
      { value: "6", label: "مسارات للنماذج الموجّهة للعملاء" },
    ],
    publishedAr: true,
  },
  // Client WordPress builds with SEO, delivered August–December 2026.
  {
    slug: "mobile-command-control",
    client: "Mobile Command Control",
    title: "WordPress website and SEO for a mobile command and control vehicle specialist",
    industry: "Specialist vehicles",
    services: ["Website Development", "Search Engine Optimization"],
    timeline: "Aug – Sep 2026",
    year: "2026",
    outcome: "Live WordPress site built for performance and search visibility",
    published: true,
    challenge: "Mobile Command Control builds mobile command and control vehicles for a specialist buyer audience. The company needed a website that presented these vehicles clearly, loaded quickly, and could be found by organisations searching for command and incident-control solutions.",
    approach: [
      "Planned a site structure around the company's vehicle types and the questions buyers ask when evaluating a command vehicle.",
      "Built the website on WordPress so the team can maintain pages and content without developer support.",
      "Treated performance, SEO, and online visibility as core requirements from the first page template onward.",
    ],
    solution: [
      "A WordPress website presenting the company's mobile command and control vehicles and capabilities.",
      "On-page SEO across key pages: titles, meta descriptions, heading hierarchy, and internal linking.",
      "Technical SEO and performance work, including image optimisation and a crawlable, indexable page structure.",
    ],
    results: [
      { value: "WordPress", label: "website built and launched" },
      { value: "SEO", label: "technical and on-page optimisation" },
      { value: "Live", label: "mobilecommandcontrol.com" },
    ],
  },
  {
    slug: "toyota-ambulance",
    client: "Toyota Ambulance",
    title: "Product-focused WordPress website for Toyota-based ambulance vehicles",
    industry: "Ambulance vehicles",
    services: ["Website Development", "Search Engine Optimization", "Custom UI/UX Design"],
    timeline: "Aug – Sep 2026",
    year: "2026",
    outcome: "Clearer product structure, search visibility, and user experience",
    published: true,
    challenge: "Toyota-based ambulance vehicles needed a dedicated online home where buyers could understand the available models and configurations. The website had to make the product range easy to browse and visible in search.",
    approach: [
      "Organised the website around the ambulance product range so visitors can move quickly from an overview to specific vehicles.",
      "Built and optimised the site on WordPress with a focus on website structure, search visibility, and user experience.",
      "Targeted the search terms buyers use when looking for Toyota ambulance vehicles.",
    ],
    solution: [
      "A product-focused WordPress website showcasing Toyota-based ambulance vehicles.",
      "An improved website structure with clear navigation and internal links between product pages.",
      "On-page and technical SEO, including optimised titles, meta descriptions, headings, and images.",
    ],
    results: [
      { value: "WordPress", label: "product website built and optimised" },
      { value: "SEO", label: "structure and on-page optimisation" },
      { value: "Live", label: "toyotaambulance.com" },
    ],
  },
  {
    slug: "land-cruiser-ambulance",
    client: "Land Cruiser Ambulance",
    title: "SEO-led WordPress website for Land Cruiser ambulance vehicles",
    industry: "Ambulance vehicles",
    services: ["Website Development", "Search Engine Optimization", "Content Creation"],
    timeline: "Sep – Oct 2026",
    year: "2026",
    outcome: "Stronger website presentation and digital presence",
    published: true,
    challenge: "Land Cruiser ambulance vehicles serve a specialised market where buyers research carefully before making contact. The website needed to present the vehicles well and give search engines a clear, well-structured view of the content.",
    approach: [
      "Reviewed how the vehicles were presented and restructured the content around what buyers need to evaluate them.",
      "Built and optimised the WordPress website with SEO, content structure, and website optimisation as the main priorities.",
      "Aligned page content and headings with relevant Land Cruiser ambulance search queries.",
    ],
    solution: [
      "A WordPress website presenting Land Cruiser ambulance vehicles.",
      "A clear content structure with a logical heading hierarchy and internal linking.",
      "On-page and technical SEO, plus website optimisation for faster, more reliable page loads.",
    ],
    results: [
      { value: "WordPress", label: "website built and optimised" },
      { value: "SEO", label: "content structure and on-page optimisation" },
      { value: "Live", label: "landcruiserambulance.com" },
    ],
  },
  {
    slug: "hiace-ambulance",
    client: "Hiace Ambulance",
    title: "WordPress website and SEO for a Toyota Hiace ambulance product line",
    industry: "Ambulance vehicles",
    services: ["Website Development", "Search Engine Optimization"],
    timeline: "Sep – Oct 2026",
    year: "2026",
    outcome: "Dedicated, search-optimised site for the Hiace ambulance range",
    published: true,
    challenge: "The Toyota Hiace ambulance range is a specialised product line that needed its own website. The goal was to present the models clearly and make the range easy to find for buyers searching for Hiace-based ambulances.",
    approach: [
      "Planned a focused site dedicated to the Hiace ambulance product line.",
      "Built the website on WordPress and optimised it for search from the outset.",
      "Structured pages and content around the Hiace models and the search terms buyers use.",
    ],
    solution: [
      "A WordPress website for ambulance vehicles based on Toyota Hiace models.",
      "SEO optimisation across the site: titles, meta descriptions, headings, image alt text, and internal links.",
      "Technical SEO foundations for crawling and indexing, with attention to page speed.",
    ],
    results: [
      { value: "WordPress", label: "website built and launched" },
      { value: "SEO", label: "technical and on-page optimisation" },
      { value: "Live", label: "hiaceambulance.com" },
    ],
  },
  {
    slug: "ford-transit-ambulance",
    client: "Ford Transit Ambulance",
    title: "Dedicated WordPress website for Ford Transit ambulance conversions",
    industry: "Ambulance vehicles",
    services: ["Website Development", "Search Engine Optimization", "Custom UI/UX Design"],
    timeline: "Oct – Nov 2026",
    year: "2026",
    outcome: "Clear product presentation with stronger digital visibility",
    published: true,
    challenge: "Ford Transit ambulance conversions needed a dedicated website that showed the conversions clearly and could compete for visibility in search results for Ford Transit ambulances.",
    approach: [
      "Designed the website around product presentation so visitors can understand each conversion at a glance.",
      "Built and optimised the site on WordPress with SEO and digital visibility as core goals.",
      "Mapped pages to the search terms buyers use for Ford Transit ambulance conversions.",
    ],
    solution: [
      "A dedicated WordPress website showcasing Ford Transit ambulance conversions.",
      "Clear product pages with a consistent layout and internal linking across the range.",
      "On-page and technical SEO, including optimised metadata, headings, and images.",
    ],
    results: [
      { value: "WordPress", label: "dedicated product website" },
      { value: "SEO", label: "technical and on-page optimisation" },
      { value: "Live", label: "fordtransitambulance.com" },
    ],
  },
  {
    slug: "mercedes-ambulances",
    client: "Mercedes Ambulances",
    title: "WordPress website, SEO, and content for Mercedes-based ambulance vehicles",
    industry: "Ambulance vehicles",
    services: ["Website Development", "Search Engine Optimization", "Content Creation"],
    timeline: "Oct – Nov 2026",
    year: "2026",
    outcome: "Improved digital presence through development, SEO, and content",
    published: true,
    challenge: "Mercedes-based ambulance vehicles needed a stronger digital presence: a website that presented the vehicles well, ranked for relevant searches, and gave buyers useful content.",
    approach: [
      "Reviewed the existing presentation of the vehicles and identified gaps in content and search optimisation.",
      "Built and improved the WordPress website with search engine optimisation as a central requirement.",
      "Refined page content so it answers buyer questions and matches relevant Mercedes ambulance searches.",
    ],
    solution: [
      "A WordPress website presenting Mercedes-based ambulance vehicles.",
      "Search engine optimisation across key pages: metadata, headings, internal links, and image optimisation.",
      "Content improvements that make the vehicle pages clearer and more useful for buyers.",
    ],
    results: [
      { value: "WordPress", label: "website built and improved" },
      { value: "SEO", label: "search optimisation and content" },
      { value: "Live", label: "mercedesambulances.com" },
    ],
  },
  {
    slug: "infinity-chassis-units",
    client: "Infinity Chassis Units",
    title: "WordPress website, technical SEO, and digital marketing for a specialist vehicle manufacturer",
    industry: "Specialist vehicle manufacturing",
    services: ["Website Development", "Search Engine Optimization"],
    timeline: "Nov – Dec 2026",
    year: "2026",
    outcome: "Technical SEO and performance improvements for online visibility",
    published: true,
    challenge: "Infinity Chassis Units is a specialised vehicle manufacturing business. It needed a well-performing website and a stronger technical SEO foundation so its products could be found online.",
    approach: [
      "Assessed the website for technical SEO and performance issues.",
      "Built and optimised the WordPress website, prioritising technical SEO and website performance.",
      "Supported the company's digital marketing with a focus on online visibility.",
    ],
    solution: [
      "A WordPress website for the company's specialist vehicles.",
      "Technical SEO improvements covering crawlability, indexing, metadata, and page structure.",
      "Website performance optimisation, including image optimisation and faster page loads.",
    ],
    results: [
      { value: "WordPress", label: "website built and optimised" },
      { value: "Technical SEO", label: "crawling, indexing, and performance" },
      { value: "Live", label: "infinitychassis.com" },
    ],
  },
]

const services = DEFAULT_SERVICES

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log("Connected to MongoDB")

  const postResult = await BlogPostModel.bulkWrite(
    posts.map((post) => ({
      updateOne: {
        filter: { slug: post.slug },
        update: { $set: post },
        upsert: true,
      },
    })),
  )
  console.log(
    `Blog posts: ${postResult.upsertedCount} created, ${postResult.modifiedCount} updated, ${postResult.matchedCount} matched`,
  )

  const portfolioResult = await CaseStudyModel.bulkWrite(
    portfolio.map((study) => ({
      updateOne: {
        filter: { slug: study.slug },
        update: {
          $set: study,
          $unset: { testimonial: '', testimonialAr: '' },
        },
        upsert: true,
      },
    })),
  )
  console.log(
    `Case studies: ${portfolioResult.upsertedCount} created, ${portfolioResult.modifiedCount} updated, ${portfolioResult.matchedCount} matched`,
  )

  const serviceResult = await ServiceModel.bulkWrite(
    services.map((service) => ({
      updateOne: {
        filter: { slug: service.slug },
        update: { $set: service },
        upsert: true,
      },
    })),
  )
  console.log(
    `Services: ${serviceResult.upsertedCount} created, ${serviceResult.modifiedCount} updated, ${serviceResult.matchedCount} matched`,
  )

  await mongoose.disconnect()
  console.log("Done.")
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
