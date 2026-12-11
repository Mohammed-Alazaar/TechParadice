/**
 * Countries targeted by the startup landing pages (/startups/...).
 *
 * Each record carries the local detail that makes a country page more than a
 * name swap: main cities, the data protection law a product must respect, the
 * payment methods customers expect at checkout, the channels founders tend to
 * market on, and the language mix of the audience. Keep these facts
 * conservative; they are shown to founders as planning context, not legal
 * advice.
 */

export type Bi = { en: string; ar: string }

export type StartupCountry = {
  slug: string
  name: string
  nameAr: string
  /** "in the UAE" / "في الإمارات" — the phrase used inside headings and copy. */
  inEn: string
  inAr: string
  region: 'gcc' | 'mashreq' | 'north-africa'
  cities: Bi[]
  /** One or two sentences about the local startup scene. */
  ecosystem: Bi
  /** Languages the audience browses and buys in. */
  language: Bi
  /** Payment methods customers expect (website, app and SaaS checkout). */
  payments: Bi
  /** Data protection framework to plan for. */
  dataLaw: Bi
  /** Marketing channels that usually matter most. */
  channels: Bi
  /** Sectors where we see the most startup activity. */
  sectors: Bi
}

export const startupCountries: StartupCountry[] = [
  {
    slug: 'uae',
    name: 'UAE',
    nameAr: 'الإمارات',
    inEn: 'the UAE',
    inAr: 'الإمارات',
    region: 'gcc',
    cities: [
      { en: 'Dubai', ar: 'دبي' },
      { en: 'Abu Dhabi', ar: 'أبوظبي' },
      { en: 'Sharjah', ar: 'الشارقة' },
    ],
    ecosystem: {
      en: 'The UAE is one of the most active startup hubs in the region, with founders launching from free zones and programmes such as DIFC, Dubai Silicon Oasis and Hub71 in Abu Dhabi, and selling to a highly international customer base.',
      ar: 'تُعد الإمارات من أنشط مراكز الشركات الناشئة في المنطقة، إذ ينطلق المؤسسون من المناطق الحرة والبرامج الداعمة مثل مركز دبي المالي العالمي وواحة دبي للسيليكون وHub71 في أبوظبي، ويبيعون لقاعدة عملاء دولية متنوعة.',
    },
    language: {
      en: 'English is the working language for most buyers, but Arabic content builds trust with Emirati and wider Arab audiences, so most startups need a bilingual experience.',
      ar: 'الإنجليزية هي لغة العمل لمعظم المشترين، لكن المحتوى العربي يعزّز الثقة لدى الجمهور الإماراتي والعربي، لذلك تحتاج معظم الشركات الناشئة إلى تجربة ثنائية اللغة.',
    },
    payments: {
      en: 'Card payments, Apple Pay and Google Pay, plus buy-now-pay-later options such as Tabby and Tamara for consumer products.',
      ar: 'الدفع بالبطاقات وApple Pay وGoogle Pay، إضافة إلى خيارات الشراء الآن والدفع لاحقاً مثل تابي وتمارا للمنتجات الاستهلاكية.',
    },
    dataLaw: {
      en: 'The federal Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), with separate regimes inside DIFC and ADGM.',
      ar: 'القانون الاتحادي لحماية البيانات الشخصية (المرسوم بقانون اتحادي رقم 45 لسنة 2021)، مع أنظمة مستقلة داخل مركز دبي المالي العالمي وسوق أبوظبي العالمي.',
    },
    channels: {
      en: 'Google Search, Instagram, LinkedIn for B2B, TikTok and WhatsApp for follow-up.',
      ar: 'بحث Google وإنستغرام ولينكدإن لقطاع الأعمال وتيك توك، وواتساب للمتابعة مع العملاء.',
    },
    sectors: {
      en: 'Fintech, e-commerce, proptech, logistics, hospitality and B2B SaaS.',
      ar: 'التقنية المالية والتجارة الإلكترونية والتقنية العقارية والخدمات اللوجستية والضيافة وبرمجيات الأعمال SaaS.',
    },
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    nameAr: 'السعودية',
    inEn: 'Saudi Arabia',
    inAr: 'السعودية',
    region: 'gcc',
    cities: [
      { en: 'Riyadh', ar: 'الرياض' },
      { en: 'Jeddah', ar: 'جدة' },
      { en: 'Dammam', ar: 'الدمام' },
    ],
    ecosystem: {
      en: 'Saudi Arabia has the largest economy in the Gulf and a fast-growing startup scene supported by Vision 2030, Monsha\'at programmes and an increasingly active venture capital market.',
      ar: 'تمتلك السعودية أكبر اقتصاد في الخليج ومنظومة شركات ناشئة سريعة النمو، تدعمها رؤية 2030 وبرامج منشآت وسوق رأس مال جريء يزداد نشاطاً.',
    },
    language: {
      en: 'Arabic comes first for most Saudi customers. Startups win trust with native Arabic copy and right-to-left design, with English as a second language for investors and B2B buyers.',
      ar: 'العربية هي اللغة الأولى لمعظم العملاء في السعودية. تكسب الشركات الناشئة الثقة بمحتوى عربي أصيل وتصميم من اليمين إلى اليسار، مع الإنجليزية كلغة ثانية للمستثمرين والمشترين من الشركات.',
    },
    payments: {
      en: 'mada debit cards, Apple Pay, STC Pay and credit cards, with Tabby and Tamara popular for instalment payments.',
      ar: 'بطاقات مدى وApple Pay وSTC Pay والبطاقات الائتمانية، مع انتشار تابي وتمارا للدفع بالتقسيط.',
    },
    dataLaw: {
      en: 'The Personal Data Protection Law (PDPL), overseen by the Saudi Data and AI Authority (SDAIA).',
      ar: 'نظام حماية البيانات الشخصية الذي تشرف عليه الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).',
    },
    channels: {
      en: 'Google Search, Snapchat, X, TikTok and Instagram, with WhatsApp for sales follow-up.',
      ar: 'بحث Google وسناب شات وإكس وتيك توك وإنستغرام، وواتساب لمتابعة المبيعات.',
    },
    sectors: {
      en: 'Fintech, e-commerce, logistics, healthtech, edtech, tourism and government-facing B2B services.',
      ar: 'التقنية المالية والتجارة الإلكترونية والخدمات اللوجستية والتقنية الصحية والتعليمية والسياحة وخدمات الأعمال الموجهة للقطاع الحكومي.',
    },
  },
  {
    slug: 'qatar',
    name: 'Qatar',
    nameAr: 'قطر',
    inEn: 'Qatar',
    inAr: 'قطر',
    region: 'gcc',
    cities: [
      { en: 'Doha', ar: 'الدوحة' },
      { en: 'Al Rayyan', ar: 'الريان' },
      { en: 'Lusail', ar: 'لوسيل' },
    ],
    ecosystem: {
      en: 'Qatar\'s startup community centres on Doha, with support from Qatar Development Bank and Qatar Science & Technology Park, and customers who expect a premium, polished digital experience.',
      ar: 'تتركز مجتمعات الشركات الناشئة في قطر حول الدوحة، بدعم من بنك قطر للتنمية وواحة قطر للعلوم والتكنولوجيا، مع عملاء يتوقعون تجربة رقمية راقية ومتقنة.',
    },
    language: {
      en: 'A mix of Arabic-speaking citizens and a large English-speaking expatriate population, so bilingual websites and apps are the norm.',
      ar: 'مزيج من المواطنين الناطقين بالعربية وجالية كبيرة تتحدث الإنجليزية، لذلك تُعد المواقع والتطبيقات ثنائية اللغة هي القاعدة.',
    },
    payments: {
      en: 'Local NAPS debit cards, credit cards, Apple Pay and Google Pay.',
      ar: 'بطاقات الخصم المحلية NAPS والبطاقات الائتمانية وApple Pay وGoogle Pay.',
    },
    dataLaw: {
      en: 'Law No. 13 of 2016 on the Protection of Personal Data Privacy, with separate rules inside the Qatar Financial Centre.',
      ar: 'القانون رقم 13 لسنة 2016 بشأن حماية خصوصية البيانات الشخصية، مع قواعد مستقلة داخل مركز قطر للمال.',
    },
    channels: {
      en: 'Google Search, Instagram, Snapchat, LinkedIn and WhatsApp.',
      ar: 'بحث Google وإنستغرام وسناب شات ولينكدإن وواتساب.',
    },
    sectors: {
      en: 'Fintech, sports and events, hospitality, edtech, logistics and B2B services.',
      ar: 'التقنية المالية والرياضة والفعاليات والضيافة والتقنية التعليمية والخدمات اللوجستية وخدمات الأعمال.',
    },
  },
  {
    slug: 'kuwait',
    name: 'Kuwait',
    nameAr: 'الكويت',
    inEn: 'Kuwait',
    inAr: 'الكويت',
    region: 'gcc',
    cities: [
      { en: 'Kuwait City', ar: 'مدينة الكويت' },
      { en: 'Hawalli', ar: 'حولي' },
      { en: 'Salmiya', ar: 'السالمية' },
    ],
    ecosystem: {
      en: 'Kuwait has a strong consumer market and an entrepreneurial culture built on home-grown brands, supported by the National Fund for SMEs Development and an active Instagram-first commerce scene.',
      ar: 'تتميز الكويت بسوق استهلاكي قوي وثقافة ريادية قائمة على العلامات المحلية، يدعمها الصندوق الوطني لرعاية وتنمية المشروعات الصغيرة والمتوسطة ونشاط تجاري واسع عبر إنستغرام.',
    },
    language: {
      en: 'Arabic-first audiences with strong English use in business, so Arabic and English versions are usually both required.',
      ar: 'جمهور يفضّل العربية مع استخدام واسع للإنجليزية في الأعمال، لذلك تحتاج الشركات غالباً إلى نسختين عربية وإنجليزية.',
    },
    payments: {
      en: 'KNET is essential for local checkout, alongside credit cards and Apple Pay.',
      ar: 'تُعد KNET أساسية لعمليات الدفع المحلية، إلى جانب البطاقات الائتمانية وApple Pay.',
    },
    dataLaw: {
      en: 'The Data Privacy Protection Regulation issued by CITRA, the Communication and Information Technology Regulatory Authority.',
      ar: 'لائحة حماية خصوصية البيانات الصادرة عن هيئة الاتصالات وتقنية المعلومات (CITRA).',
    },
    channels: {
      en: 'Instagram, Snapchat, Google Search, TikTok and WhatsApp.',
      ar: 'إنستغرام وسناب شات وبحث Google وتيك توك وواتساب.',
    },
    sectors: {
      en: 'Food and beverage, e-commerce, delivery, fintech, retail and beauty.',
      ar: 'الأغذية والمشروبات والتجارة الإلكترونية والتوصيل والتقنية المالية والتجزئة والتجميل.',
    },
  },
  {
    slug: 'bahrain',
    name: 'Bahrain',
    nameAr: 'البحرين',
    inEn: 'Bahrain',
    inAr: 'البحرين',
    region: 'gcc',
    cities: [
      { en: 'Manama', ar: 'المنامة' },
      { en: 'Muharraq', ar: 'المحرق' },
      { en: 'Riffa', ar: 'الرفاع' },
    ],
    ecosystem: {
      en: 'Bahrain is a compact, founder-friendly market with Bahrain FinTech Bay, Tamkeen support programmes and a Central Bank regulatory sandbox, which makes it a common launch pad for fintech and Gulf-wide products.',
      ar: 'البحرين سوق مدمج وداعم للمؤسسين، يضم خليج البحرين للتكنولوجيا المالية وبرامج تمكين والبيئة التجريبية التنظيمية لمصرف البحرين المركزي، ما يجعلها منصة انطلاق شائعة للتقنية المالية والمنتجات الموجهة للخليج.',
    },
    language: {
      en: 'Arabic and English are both widely used; products aimed at the wider Gulf need full bilingual support from day one.',
      ar: 'تُستخدم العربية والإنجليزية على نطاق واسع، وتحتاج المنتجات الموجهة للخليج إلى دعم كامل للغتين منذ اليوم الأول.',
    },
    payments: {
      en: 'BenefitPay and local debit cards, plus credit cards and Apple Pay.',
      ar: 'بنفت باي وبطاقات الخصم المحلية، إضافة إلى البطاقات الائتمانية وApple Pay.',
    },
    dataLaw: {
      en: 'The Personal Data Protection Law (Law No. 30 of 2018).',
      ar: 'قانون حماية البيانات الشخصية (القانون رقم 30 لسنة 2018).',
    },
    channels: {
      en: 'Instagram, Google Search, LinkedIn, Snapchat and WhatsApp.',
      ar: 'إنستغرام وبحث Google ولينكدإن وسناب شات وواتساب.',
    },
    sectors: {
      en: 'Fintech, Islamic finance, logistics, e-commerce and B2B SaaS.',
      ar: 'التقنية المالية والتمويل الإسلامي والخدمات اللوجستية والتجارة الإلكترونية وبرمجيات الأعمال SaaS.',
    },
  },
  {
    slug: 'oman',
    name: 'Oman',
    nameAr: 'عُمان',
    inEn: 'Oman',
    inAr: 'عُمان',
    region: 'gcc',
    cities: [
      { en: 'Muscat', ar: 'مسقط' },
      { en: 'Salalah', ar: 'صلالة' },
      { en: 'Sohar', ar: 'صحار' },
    ],
    ecosystem: {
      en: 'Oman\'s startup scene is growing steadily around Muscat, supported by the Oman Technology Fund and national diversification plans under Oman Vision 2040.',
      ar: 'تنمو منظومة الشركات الناشئة في عُمان بثبات حول مسقط، بدعم من صندوق عُمان للتكنولوجيا وخطط التنويع الاقتصادي ضمن رؤية عُمان 2040.',
    },
    language: {
      en: 'Arabic-first audiences, with English common in business, tourism and among expatriates.',
      ar: 'جمهور يفضّل العربية، مع انتشار الإنجليزية في الأعمال والسياحة وبين المقيمين.',
    },
    payments: {
      en: 'OmanNet debit cards, credit cards and Apple Pay, with cash on delivery still common for e-commerce.',
      ar: 'بطاقات الخصم عبر شبكة عُمان نت والبطاقات الائتمانية وApple Pay، مع استمرار انتشار الدفع عند الاستلام في التجارة الإلكترونية.',
    },
    dataLaw: {
      en: 'The Personal Data Protection Law issued by Royal Decree No. 6/2022.',
      ar: 'قانون حماية البيانات الشخصية الصادر بالمرسوم السلطاني رقم 6/2022.',
    },
    channels: {
      en: 'Instagram, Google Search, Snapchat, X and WhatsApp.',
      ar: 'إنستغرام وبحث Google وسناب شات وإكس وواتساب.',
    },
    sectors: {
      en: 'Tourism, logistics, fisheries and food, e-commerce, energy services and edtech.',
      ar: 'السياحة والخدمات اللوجستية والثروة السمكية والغذاء والتجارة الإلكترونية وخدمات الطاقة والتقنية التعليمية.',
    },
  },
  {
    slug: 'egypt',
    name: 'Egypt',
    nameAr: 'مصر',
    inEn: 'Egypt',
    inAr: 'مصر',
    region: 'north-africa',
    cities: [
      { en: 'Cairo', ar: 'القاهرة' },
      { en: 'Alexandria', ar: 'الإسكندرية' },
      { en: 'Giza', ar: 'الجيزة' },
    ],
    ecosystem: {
      en: 'Egypt has the largest population in the Arab world and one of its busiest startup ecosystems, with Cairo producing a steady stream of fintech, e-commerce and logistics companies backed by ITIDA and regional investors.',
      ar: 'تمتلك مصر أكبر عدد سكان في العالم العربي وواحدة من أنشط منظومات الشركات الناشئة، إذ تخرج من القاهرة باستمرار شركات في التقنية المالية والتجارة الإلكترونية والخدمات اللوجستية بدعم من ايتيدا والمستثمرين الإقليميين.',
    },
    language: {
      en: 'Arabic, often in a conversational Egyptian tone, for consumers; English for tech, B2B and investor audiences.',
      ar: 'العربية، وكثيراً بأسلوب مصري قريب من الناس، لجمهور المستهلكين؛ والإنجليزية لجمهور التقنية والشركات والمستثمرين.',
    },
    payments: {
      en: 'Fawry, Meeza cards, InstaPay and mobile wallets, alongside cards and cash on delivery.',
      ar: 'فوري وبطاقات ميزة وإنستاباي والمحافظ الإلكترونية، إلى جانب البطاقات والدفع عند الاستلام.',
    },
    dataLaw: {
      en: 'The Personal Data Protection Law (Law No. 151 of 2020).',
      ar: 'قانون حماية البيانات الشخصية (القانون رقم 151 لسنة 2020).',
    },
    channels: {
      en: 'Facebook, Instagram, TikTok, Google Search and WhatsApp.',
      ar: 'فيسبوك وإنستغرام وتيك توك وبحث Google وواتساب.',
    },
    sectors: {
      en: 'Fintech, e-commerce, logistics, edtech, healthtech and outsourced services.',
      ar: 'التقنية المالية والتجارة الإلكترونية والخدمات اللوجستية والتقنية التعليمية والصحية وخدمات التعهيد.',
    },
  },
  {
    slug: 'jordan',
    name: 'Jordan',
    nameAr: 'الأردن',
    inEn: 'Jordan',
    inAr: 'الأردن',
    region: 'mashreq',
    cities: [
      { en: 'Amman', ar: 'عمّان' },
      { en: 'Irbid', ar: 'إربد' },
      { en: 'Zarqa', ar: 'الزرقاء' },
    ],
    ecosystem: {
      en: 'Jordan is known for strong technical talent and a mature startup community in Amman, with accelerators such as Oasis500 and many founders building products for the wider Gulf from day one.',
      ar: 'يشتهر الأردن بكفاءاته التقنية القوية ومجتمع شركات ناشئة ناضج في عمّان، مع مسرّعات مثل Oasis500 ومؤسسين كثر يبنون منتجاتهم للسوق الخليجي منذ اليوم الأول.',
    },
    language: {
      en: 'Arabic for most consumers, with high English proficiency among professionals and B2B buyers.',
      ar: 'العربية لمعظم المستهلكين، مع إتقان مرتفع للإنجليزية بين المهنيين والمشترين من الشركات.',
    },
    payments: {
      en: 'CliQ instant payments, eFAWATEERcom bill payments, cards and mobile wallets.',
      ar: 'الدفع الفوري عبر كليك ومنصة إي فواتيركم والبطاقات والمحافظ الإلكترونية.',
    },
    dataLaw: {
      en: 'The Personal Data Protection Law (Law No. 24 of 2023).',
      ar: 'قانون حماية البيانات الشخصية (القانون رقم 24 لسنة 2023).',
    },
    channels: {
      en: 'Facebook, Instagram, LinkedIn, Google Search and WhatsApp.',
      ar: 'فيسبوك وإنستغرام ولينكدإن وبحث Google وواتساب.',
    },
    sectors: {
      en: 'B2B SaaS, fintech, edtech, gaming, healthtech and e-commerce.',
      ar: 'برمجيات الأعمال SaaS والتقنية المالية والتعليمية والألعاب والتقنية الصحية والتجارة الإلكترونية.',
    },
  },
  {
    slug: 'iraq',
    name: 'Iraq',
    nameAr: 'العراق',
    inEn: 'Iraq',
    inAr: 'العراق',
    region: 'mashreq',
    cities: [
      { en: 'Baghdad', ar: 'بغداد' },
      { en: 'Erbil', ar: 'أربيل' },
      { en: 'Basra', ar: 'البصرة' },
    ],
    ecosystem: {
      en: 'Iraq is an emerging market with a young, mobile-first population and growing demand for delivery, payments and digital services, which leaves room for startups that move early.',
      ar: 'العراق سوق ناشئ بسكان شباب يعتمدون على الهاتف المحمول، وطلب متزايد على التوصيل والدفع والخدمات الرقمية، ما يفتح المجال للشركات الناشئة التي تتحرك مبكراً.',
    },
    language: {
      en: 'Arabic is essential, and Kurdish matters for audiences in the Kurdistan Region; English is mostly used with partners and investors.',
      ar: 'العربية أساسية، والكردية مهمة لجمهور إقليم كردستان؛ بينما تُستخدم الإنجليزية غالباً مع الشركاء والمستثمرين.',
    },
    payments: {
      en: 'Qi Card, ZainCash and other mobile wallets, with cash on delivery still dominant for e-commerce.',
      ar: 'كي كارد وزين كاش وغيرها من المحافظ الإلكترونية، مع هيمنة الدفع عند الاستلام في التجارة الإلكترونية.',
    },
    dataLaw: {
      en: 'There is no single comprehensive data protection law yet, so we build to international good practice: consent, minimal data collection and secure storage.',
      ar: 'لا يوجد حتى الآن قانون شامل لحماية البيانات، لذلك نعتمد أفضل الممارسات الدولية: الموافقة الصريحة وجمع أقل قدر من البيانات والتخزين الآمن.',
    },
    channels: {
      en: 'Facebook, Instagram, TikTok, Telegram and WhatsApp.',
      ar: 'فيسبوك وإنستغرام وتيك توك وتيليغرام وواتساب.',
    },
    sectors: {
      en: 'Delivery and logistics, fintech, e-commerce, education and healthcare services.',
      ar: 'التوصيل والخدمات اللوجستية والتقنية المالية والتجارة الإلكترونية وخدمات التعليم والرعاية الصحية.',
    },
  },
  {
    slug: 'lebanon',
    name: 'Lebanon',
    nameAr: 'لبنان',
    inEn: 'Lebanon',
    inAr: 'لبنان',
    region: 'mashreq',
    cities: [
      { en: 'Beirut', ar: 'بيروت' },
      { en: 'Tripoli', ar: 'طرابلس' },
      { en: 'Jounieh', ar: 'جونيه' },
    ],
    ecosystem: {
      en: 'Lebanese founders are known for creative, design-led products and a large diaspora network, and many build remote-first companies that sell to the Gulf, Europe and beyond.',
      ar: 'يشتهر المؤسسون اللبنانيون بالمنتجات الإبداعية القائمة على التصميم وبشبكة واسعة من المغتربين، ويبني كثير منهم شركات تعمل عن بُعد وتبيع للخليج وأوروبا وغيرها.',
    },
    language: {
      en: 'Arabic, English and French are all used, often in the same conversation, so copy and navigation should be planned for more than one language.',
      ar: 'تُستخدم العربية والإنجليزية والفرنسية معاً وغالباً في الحديث نفسه، لذلك يجب التخطيط للمحتوى والتنقل بأكثر من لغة.',
    },
    payments: {
      en: 'Cash on delivery and local money-transfer wallets for consumers, and international card or bank payments for products sold abroad.',
      ar: 'الدفع عند الاستلام والمحافظ المحلية لتحويل الأموال للمستهلكين، والدفع بالبطاقات الدولية أو التحويل المصرفي للمنتجات المبيعة خارجياً.',
    },
    dataLaw: {
      en: 'Law No. 81 of 2018 on Electronic Transactions and Personal Data.',
      ar: 'القانون رقم 81 لسنة 2018 المتعلق بالمعاملات الإلكترونية والبيانات ذات الطابع الشخصي.',
    },
    channels: {
      en: 'Instagram, Facebook, LinkedIn, Google Search and WhatsApp.',
      ar: 'إنستغرام وفيسبوك ولينكدإن وبحث Google وواتساب.',
    },
    sectors: {
      en: 'Creative and design services, hospitality, B2B software, e-commerce and remote-first tech.',
      ar: 'الخدمات الإبداعية والتصميم والضيافة وبرمجيات الأعمال والتجارة الإلكترونية والتقنية القائمة على العمل عن بُعد.',
    },
  },
  {
    slug: 'morocco',
    name: 'Morocco',
    nameAr: 'المغرب',
    inEn: 'Morocco',
    inAr: 'المغرب',
    region: 'north-africa',
    cities: [
      { en: 'Casablanca', ar: 'الدار البيضاء' },
      { en: 'Rabat', ar: 'الرباط' },
      { en: 'Marrakech', ar: 'مراكش' },
    ],
    ecosystem: {
      en: 'Morocco\'s startup activity is concentrated in Casablanca and Rabat, with Technopark hubs, government support programmes and founders who often sell to Europe and Francophone Africa as well as locally.',
      ar: 'يتركز نشاط الشركات الناشئة في المغرب في الدار البيضاء والرباط، مع حاضنات تكنوبارك وبرامج دعم حكومية ومؤسسين يبيعون غالباً لأوروبا وأفريقيا الفرنكوفونية إلى جانب السوق المحلي.',
    },
    language: {
      en: 'Arabic and French are both important, and English is growing in tech. Plan the site so a French version can be added without a rebuild.',
      ar: 'العربية والفرنسية كلتاهما مهمتان، والإنجليزية تنمو في قطاع التقنية. خطّط للموقع بحيث يمكن إضافة نسخة فرنسية دون إعادة بناء.',
    },
    payments: {
      en: 'CMI card payments, bank transfers and cash on delivery, which is still widely preferred for online orders.',
      ar: 'الدفع بالبطاقات عبر CMI والتحويلات المصرفية والدفع عند الاستلام الذي لا يزال مفضلاً على نطاق واسع للطلبات عبر الإنترنت.',
    },
    dataLaw: {
      en: 'Law No. 09-08 on the protection of individuals with regard to personal data, supervised by the CNDP.',
      ar: 'القانون رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي، تحت إشراف اللجنة الوطنية CNDP.',
    },
    channels: {
      en: 'Facebook, Instagram, TikTok, Google Search and WhatsApp.',
      ar: 'فيسبوك وإنستغرام وتيك توك وبحث Google وواتساب.',
    },
    sectors: {
      en: 'E-commerce, tourism, fintech, agritech, outsourcing and B2B services.',
      ar: 'التجارة الإلكترونية والسياحة والتقنية المالية والتقنية الزراعية والتعهيد وخدمات الأعمال.',
    },
  },
  {
    slug: 'tunisia',
    name: 'Tunisia',
    nameAr: 'تونس',
    inEn: 'Tunisia',
    inAr: 'تونس',
    region: 'north-africa',
    cities: [
      { en: 'Tunis', ar: 'تونس العاصمة' },
      { en: 'Sfax', ar: 'صفاقس' },
      { en: 'Sousse', ar: 'سوسة' },
    ],
    ecosystem: {
      en: 'Tunisia was one of the first countries in the region to pass a Startup Act (2018), and its founders are known for strong engineering skills and products built for export.',
      ar: 'كانت تونس من أوائل دول المنطقة التي أصدرت قانوناً للشركات الناشئة (Startup Act عام 2018)، ويُعرف مؤسسوها بمهارات هندسية قوية ومنتجات مصممة للتصدير.',
    },
    language: {
      en: 'Arabic and French are both widely used, with English important for export and investor audiences.',
      ar: 'تُستخدم العربية والفرنسية على نطاق واسع، مع أهمية الإنجليزية لجمهور التصدير والمستثمرين.',
    },
    payments: {
      en: 'Local card payments through ClicToPay, e-Dinar cards and cash on delivery.',
      ar: 'الدفع بالبطاقات المحلية عبر ClicToPay وبطاقات e-Dinar والدفع عند الاستلام.',
    },
    dataLaw: {
      en: 'Organic Law No. 2004-63 on the protection of personal data, supervised by the INPDP.',
      ar: 'القانون الأساسي عدد 63 لسنة 2004 المتعلق بحماية المعطيات الشخصية، تحت إشراف الهيئة الوطنية INPDP.',
    },
    channels: {
      en: 'Facebook, Instagram, LinkedIn, Google Search and WhatsApp.',
      ar: 'فيسبوك وإنستغرام ولينكدإن وبحث Google وواتساب.',
    },
    sectors: {
      en: 'Software and IT services, fintech, edtech, e-commerce and tourism.',
      ar: 'البرمجيات وخدمات تقنية المعلومات والتقنية المالية والتعليمية والتجارة الإلكترونية والسياحة.',
    },
  },
]

export function getStartupCountry(slug: string) {
  return startupCountries.find((country) => country.slug === slug) ?? null
}
