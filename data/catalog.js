/* ==========================================================================
   Souq Mix App (تطبيق سوق ميكس) — Unified Config, Categories, Catalog & i18n
   All local paths are strictly relative (no leading '/') so the exact same
   bundle runs on localhost, GitHub Pages subpaths, and Android WebView assets.
   ========================================================================== */

window.SOUQMIX_APP_DATA = {
  config: {
    affiliateTag: "souqmix-21",
    appVersion: "1.5.4",
    catalogVersion: "1.5.4",
    autoDeleteExpiredDeals: true,
    defaultDealDays: 7,
    contactEmail: "hello@souqmix.example",
    maxCompare: 4,
    apkPath: "downloads/souqmix-android.apk",
    announcementEnabled: false,
    announcementText: { ar: "", en: "" }
  },

  categories: [
    { id: "tech", ar: "التقنية", en: "Tech" },
    { id: "home", ar: "المنزل", en: "Home" },
    { id: "beauty", ar: "الجمال والعناية", en: "Beauty & Care" },
    { id: "fitness", ar: "اللياقة", en: "Fitness" },
    { id: "office", ar: "المكتب", en: "Office" },
    { id: "automotive", ar: "السيارات", en: "Automotive" },
    { id: "fashion", ar: "الأزياء", en: "Fashion" }
  ],

  products: [
    {
      id: "logitech-g-pro-2-lightspeed-mouse",
      asin: "B0CJ4QM7R7",
      category: "office",
      featured: true,
      deal: true,
      price: 529,
      originalPrice: 631,
      rating: 4.8,
      reviews: 2160,
      badge: {
        ar: "خصم 16%",
        en: "16% off",
        tone: "accent"
      },
      title: {
        ar: "ماوس لوجيتك G PRO 2 Lightspeed اللاسلكي الاحترافي أبيض متماثل",
        en: "Logitech G PRO 2 Lightspeed Symmetrical Wireless Mouse"
      },
      description: {
        ar: "ماوس لاسلكي خفيف الوزن بمستشعر HERO 2 عالي الدقة وزمن استجابة فائق للأعمال الإبداعية والألعاب.",
        en: "Lightweight symmetrical wireless mouse with Lightspeed connectivity, HERO 2 sensor precision, and crisp switches."
      },
      highlights: {
        ar: [
          "اتصال لاسلكي Lightspeed بدون أي تأخير واستجابة احترافية.",
          "تصميم متماثل يناسب كلتا اليدين مع أزرار جانبية مغناطيسية.",
          "مستشعر فائق الدقة يمنح تحكمًا مثاليًا في التصميم واللعب."
        ],
        en: [
          "Lag-free Lightspeed wireless tuned for pro-level responsiveness.",
          "Ambidextrous symmetrical shell with customizable magnetic side buttons.",
          "Flagship precision optical tracking for design work and gaming."
        ]
      },
      image: "https://m.media-amazon.com/images/I/21fDNI7dh7L._AC_SL1000_.jpg",
      addedAt: "2026-12-31T13:59:40Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "samsonite-paradiver-light-55cm",
      asin: "B0GGC98HFT",
      category: "fashion",
      featured: true,
      deal: true,
      price: 1043.51,
      originalPrice: 1249,
      rating: 4.7,
      reviews: 1120,
      badge: {
        ar: "خصم 16%",
        en: "16% off",
        tone: "accent"
      },
      title: {
        ar: "حقيبة سفر سامسونايت Paradiver Light كابين 55 سم بعجلات ووضعية ظهر 51 لتر",
        en: "Samsonite Paradiver Light 55cm Wheeled Cabin Duffle Backpack 51L"
      },
      description: {
        ar: "حقيبة كابين فاخرة مقاومة للماء وخفيفة الوزن تجمع بين سهولة العجلات وإمكانية حملها كحقيبة ظهر.",
        en: "Water-repellent 51L cabin carry-on combining smooth rolling wheels with stowable backpack straps."
      },
      highlights: {
        ar: [
          "مقاس كابين 55 سم بسعة 51 لتر مناسبة لمعظم شركات الطيران.",
          "استخدام مزدوج: سحب بالعجلات أو حمل مريح على الظهر.",
          "قماش متين مقاوم للماء والاهتراء بلمسة سامسونايت الفاخرة."
        ],
        en: [
          "55cm cabin-ready size offering a roomy 51L travel capacity.",
          "Convertible wheeled duffle and padded backpack design.",
          "Tough water-repellent coated fabric built for frequent flyers."
        ]
      },
      image: "https://m.media-amazon.com/images/I/413K-qukZSL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T13:59:41Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "meta-quest-3s-128gb-vr-headset",
      asin: "B0F2GYMC8H",
      category: "tech",
      featured: true,
      deal: true,
      price: 1550,
      originalPrice: 1899,
      rating: 4.7,
      reviews: 8450,
      badge: {
        ar: "خصم 18%",
        en: "18% off",
        tone: "accent"
      },
      title: {
        ar: "نظارة الواقع المختلط ميتا كويست Meta Quest 3S سعة 128 جيجابايت",
        en: "Meta Quest 3S 128GB All-in-One Mixed Reality Headset"
      },
      description: {
        ar: "تجربة واقع افتراضي ومختلط متكاملة بدون أسلاك للألعاب والترفيه والتمارين الرياضية والتطبيقات.",
        en: "Standalone wireless mixed-reality headset for immersive gaming, cinema screens, fitness apps, and virtual workspaces."
      },
      highlights: {
        ar: [
          "تعمل لاسلكيًا بالكامل بدون كمبيوتر أو أجهزة خارجية.",
          "دعم الواقع المختلط الملون لرؤية محيطك ودمجه مع الشاشات.",
          "تشمل أذرع تحكم Touch Plus وسعة تخزين 128 جيجابايت."
        ],
        en: [
          "All-in-one wireless VR/MR experience with no PC or cables required.",
          "Full-color passthrough lets you blend digital screens into your room.",
          "Includes responsive Touch Plus controllers and 128GB storage."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31Qvzpk+CPL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T13:59:42Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "garmin-venu-4-45mm-amoled-gps",
      asin: "B0FRG6L4M6",
      category: "fitness",
      featured: true,
      deal: true,
      price: 2529,
      originalPrice: 2899,
      rating: 4.8,
      reviews: 740,
      badge: {
        ar: "خصم 13%",
        en: "13% off",
        tone: "accent"
      },
      title: {
        ar: "ساعة قارمن الرياضية Garmin Venu 4 مقاس 45 مم بشاشة AMOLED وبطارية 12 يومًا",
        en: "Garmin Venu 4 45mm AMOLED GPS Smartwatch with 12-Day Battery"
      },
      description: {
        ar: "ساعة رياضية وصحية متطورة بإطار معدني خفيف وشاشة AMOLED مقاس 1.4 بوصة وتتبع GPS دقيق.",
        en: "Advanced wellness and GPS smartwatch featuring a bright 1.4-inch AMOLED screen, metal bezel, and up to 12-day battery."
      },
      highlights: {
        ar: [
          "بطارية مذهلة تدوم حتى 12 يومًا بشحنة واحدة.",
          "شاشة AMOLED زاهية مقاس 1.4 بوصة بإطار معدني خفيف وأنيق.",
          "تحليلات متقدمة للنوم واللياقة ومستوى الاستشفاء والـ GPS."
        ],
        en: [
          "Up to 12 days of battery life in smartwatch mode.",
          "Vivid 1.4-inch AMOLED display framed by a lightweight metal bezel.",
          "Comprehensive GPS, sleep coaching, recovery, and wellness tracking."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41N1W80WRkL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T13:59:43Z",
      expiresAt: "2027-01-13T20:59:59Z"
    },
    {
      id: "jbl-wind-3-fm-bluetooth-speaker",
      asin: "B0C37SMRQF",
      category: "tech",
      featured: false,
      deal: true,
      price: 352.33,
      originalPrice: 445,
      rating: 4.6,
      reviews: 1240,
      badge: {
        ar: "خصم 21%",
        en: "21% off",
        tone: "accent"
      },
      title: {
        ar: "سماعة JBL Wind 3 المحمولة ببلوتوث وراديو FM وتثبيت للرحلات والدراجات",
        en: "JBL Wind 3 Portable Bluetooth & FM Radio Handlebar Speaker"
      },
      description: {
        ar: "مكبر صوت مخصص للخارج والدراجات والرحلات مع شاشة LED ومشابك تثبيت ومقاومة الماء IP67.",
        en: "Outdoor-ready portable speaker featuring Bluetooth, built-in FM radio, LED display, handlebar mount, and IP67 rating."
      },
      highlights: {
        ar: [
          "مقاومة ماء وغبار IP67 مثالية للاستخدام الخارجي والرحلات.",
          "تدعم بلوتوث وراديو FM وتشغيل مباشر مع مشبك تثبيت مدمج.",
          "أوضاع صوت مختلفة تناسب الداخل والهواء الطلق."
        ],
        en: [
          "IP67 waterproof and dustproof enclosure built for outdoor rides.",
          "Supports Bluetooth streaming, FM radio, and secure handlebar mounting.",
          "Switchable EQ modes tailored for sport and bass playback."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41mNXU39tBL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T11:47:50Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "neutrogena-ultra-sheer-spf70-3pack",
      asin: "B01LTI056K",
      category: "beauty",
      featured: true,
      deal: true,
      price: 195.25,
      originalPrice: 245,
      rating: 4.7,
      reviews: 14600,
      badge: {
        ar: "خصم 20%",
        en: "20% off",
        tone: "accent"
      },
      title: {
        ar: "واقي شمس نيتروجينا Ultra Sheer Dry-Touch بمعامل SPF 70 (عبوة 3 قطع)",
        en: "Neutrogena Ultra Sheer Dry-Touch Sunscreen SPF 70 (3-Pack)"
      },
      description: {
        ar: "حماية عالية واسعة الطيف ضد أشعة الشمس بلمسة جافة غير دهنية ومقاومة للماء، عبوة اقتصادية من 3 قطع.",
        en: "Lightweight broad-spectrum SPF 70 sunscreen with non-greasy Dry-Touch finish and water resistance in a value 3-pack."
      },
      highlights: {
        ar: [
          "تركيبة Dry-Touch سريعة الامتصاص بدون لمعان دهني أو ثقل.",
          "حماية واسعة الطيف UVA/UVB مثالية لأجواء المملكة المشمسة.",
          "عبوة اقتصادية 3 قطع مناسبة للعائلة والسفر."
        ],
        en: [
          "Fast-absorbing Dry-Touch finish leaves no greasy shine.",
          "Broad-spectrum UVA/UVB SPF 70 shield ideal for sunny climates.",
          "Value 3-pack travel-ready tubes for family daily protection."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41IA5dtTPsL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T11:47:51Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "logitech-c930e-hd-business-webcam",
      asin: "B07NDZ5PZH",
      category: "office",
      featured: true,
      deal: true,
      price: 319,
      originalPrice: 410,
      rating: 4.6,
      reviews: 5920,
      badge: {
        ar: "خصم 22%",
        en: "22% off",
        tone: "accent"
      },
      title: {
        ar: "كاميرا ويب لوجيتك C930e بدقة Full HD 1080p وزاوية عريضة 90° للاجتماعات",
        en: "Logitech C930e 1080p Full HD Wide-Angle Business Webcam"
      },
      description: {
        ar: "كاميرا اجتماعات احترافية بعدسة زجاجية وزاوية رؤية 90 درجة وتصحيح تلقائي للإضاءة ومايكروفون مزدوج.",
        en: "Pro-grade 1080p webcam with 90-degree wide field of view, RightLight 2 auto adjustment, and dual stereo mics."
      },
      highlights: {
        ar: [
          "فيديو Full HD 1080p حاد مع زاوية رؤية عريضة 90 درجة.",
          "تقنية تصحيح إضاءة ذكية وميكروفونان مدمجان لعزل الضوضاء.",
          "توافق فوري مع Zoom وMicrosoft Teams وGoogle Meet."
        ],
        en: [
          "Sharp 1080p Full HD glass lens with 90-degree wide framing.",
          "RightLight 2 auto-balance and dual omnidirectional microphones.",
          "Plug-and-play compatibility across Zoom, Teams, and Google Meet."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41ZPerxzMAL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T11:47:52Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "under-armour-project-rock-bsr5",
      asin: "B0D2JHKPCQ",
      category: "fitness",
      featured: false,
      deal: true,
      price: 337.61,
      originalPrice: 429,
      rating: 4.6,
      reviews: 1390,
      badge: {
        ar: "خصم 21%",
        en: "21% off",
        tone: "accent"
      },
      title: {
        ar: "حذاء تدريب أندر آرمر Project Rock BSR 5 للنادي والتمارين المكثفة",
        en: "Under Armour Project Rock BSR 5 Training Gym Shoes"
      },
      description: {
        ar: "حذاء تمارين عالية الشدة بقاعدة ثابتة لرفع الأثقال وتوسيد مريح للجري السريع داخل النادي.",
        en: "Versatile gym trainer combining UA TriBase stability for lifting with responsive cushioning for HIIT sessions."
      },
      highlights: {
        ar: [
          "ثبات عالٍ أثناء تمارين القوة ورفع الأثقال بفضل نعل TriBase.",
          "توسيد متوازن يمتص الصدمات في التمارين المتفجرة والجري القصير.",
          "جزء علوي شبكي متين يسمح بالتهوية طوال التمرين."
        ],
        en: [
          "TriBase outsole maximizes ground contact and stability on heavy lifts.",
          "Charged Cushioning midsole absorbs shock during agile drills.",
          "Breathable durable upper built to withstand intense gym sessions."
        ]
      },
      image: "https://m.media-amazon.com/images/I/310puck2CjL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T11:47:53Z",
      expiresAt: "2027-01-13T20:59:59Z"
    },
    {
      id: "anker-347-powercore-40k-usbc",
      asin: "B09VP9QJSS",
      category: "tech",
      featured: true,
      deal: true,
      price: 399,
      originalPrice: 479,
      rating: 4.7,
      reviews: 6840,
      badge: {
        ar: "خصم 17%",
        en: "17% off",
        tone: "accent"
      },
      title: {
        ar: "باور بانك أنكر 347 بسعة ضخمة 40,000mAh وشحن سريع USB-C للرحلات",
        en: "Anker 347 PowerCore 40,000mAh High-Capacity USB-C Power Bank"
      },
      description: {
        ar: "بطارية متنقلة ضخمة تشحن هاتفك عدة أيام متواصلة مع 4 منافذ USB-C وUSB-A ونظام حماية MultiProtect.",
        en: "Ultra-high-capacity 40,000mAh battery pack with 30W USB-C charging, 4 output ports, and ActiveShield safety."
      },
      highlights: {
        ar: [
          "سعة عملاقة 40,000mAh تكفي لشحن الهواتف حتى 8 مرات تقريبًا.",
          "4 منافذ (2 USB-C و2 USB-A) لشحن عدة أجهزة في نفس الوقت.",
          "مثالية للرحلات البرية والسفر الطويل مع حماية كاملة للحرارة."
        ],
        en: [
          "Massive 40,000mAh capacity keeps devices powered for multi-day trips.",
          "Four ports (2 USB-C, 2 USB-A) charge multiple devices concurrently.",
          "ActiveShield temperature monitoring ensures safe fast charging."
        ]
      },
      image: "https://m.media-amazon.com/images/I/313rmYe+cuL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T11:47:54Z",
      expiresAt: "2027-01-14T20:59:59Z"
    },
    {
      id: "casio-blue-sunburst-gents-watch",
      asin: "B0F37R5LPJ",
      category: "fashion",
      featured: false,
      deal: true,
      price: 239,
      originalPrice: 299,
      rating: 4.6,
      reviews: 840,
      badge: {
        ar: "خصم 20%",
        en: "20% off",
        tone: "accent"
      },
      title: {
        ar: "ساعة كاسيو رجالية أنيقة بميناء أزرق وسوار معدني متين",
        en: "Casio Gents Blue Dial Classic Quartz Wrist Watch"
      },
      description: {
        ar: "ساعة رجالية عصرية بميناء أزرق جذاب وحركة كوارتز دقيقة مثالية للإطلالات اليومية والهدايا.",
        en: "Sharp men's quartz wristwatch featuring a striking blue dial and classic everyday durability."
      },
      highlights: {
        ar: [
          "ميناء أزرق بارز يضفي لمسة عصرية وأنيقة.",
          "حركة كوارتز يابانية دقيقة بعمر بطارية طويل.",
          "خيار مثالي كهدية عملية للعمل والمناسبات."
        ],
        en: [
          "Refined blue dial pairs effortlessly with smart or casual wear.",
          "Reliable Japanese quartz movement with long battery endurance.",
          "Durable finish makes it a dependable daily watch or gift."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41f6b8XBB+L._AC_SL1000_.jpg",
      addedAt: "2026-12-31T11:47:55Z",
      expiresAt: "2027-01-15T20:59:59Z"
    },
    {
      id: "xiaomi-smart-band-7-amoled",
      asin: "B0B2DK5YCP",
      category: "fitness",
      featured: true,
      deal: true,
      price: 159,
      originalPrice: 219,
      rating: 4.6,
      reviews: 9820,
      badge: {
        ar: "خصم 27%",
        en: "27% off",
        tone: "accent"
      },
      title: {
        ar: "سوار شاومي الذكي Smart Band 7 بشاشة AMOLED ومقاومة ماء 5ATM",
        en: "Xiaomi Smart Band 7 AMOLED Fitness Tracker 5ATM Waterproof"
      },
      description: {
        ar: "متتبع لياقة خفيف بشاشة AMOLED قياس 1.62 بوصة وأكثر من 100 وضع رياضي مع تتبع النوم والنبض.",
        en: "Slim fitness band with a 1.62-inch AMOLED screen, 100+ workout modes, SpO2 monitoring, and 5ATM water resistance."
      },
      highlights: {
        ar: [
          "شاشة AMOLED واضحة قياس 1.62 بوصة مع دعم Always-On Display.",
          "أكثر من 100 وضع رياضي ومقاومة ماء حتى عمق 50 مترًا (5ATM).",
          "بطارية طويلة العمر مع شحن مغناطيسي سريع وتوافق iOS وAndroid."
        ],
        en: [
          "Crisp 1.62-inch AMOLED display with Always-On Display support.",
          "100+ sports modes paired with 5ATM water resistance for swimming.",
          "Long battery life, magnetic snap charging, and iOS/Android sync."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31RFKga9aAL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T05:23:29Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "philips-norelco-5500-beard-trimmer",
      asin: "B07L4JWWTM",
      category: "beauty",
      featured: true,
      deal: true,
      price: 249,
      originalPrice: 319,
      rating: 4.6,
      reviews: 7540,
      badge: {
        ar: "خصم 22%",
        en: "22% off",
        tone: "accent"
      },
      title: {
        ar: "ماكينة تشذيب اللحية والشعر فيليبس Series 5500 اللاسلكية القابلة للغسل",
        en: "Philips Norelco Series 5500 Cordless Beard & Hair Trimmer"
      },
      description: {
        ar: "ماكينة دقيقة بشفرات ذاتية الشحذ قابلة للغسل بالكامل دون الحاجة لتزييت مع تحكم متعدد الأطوال.",
        en: "Washable cordless trimmer with dual-sharpened steel blades, adjustable precision lengths, and zero oil maintenance."
      },
      highlights: {
        ar: [
          "تقنية DualCut لقص متساوٍ وسريع من تمريرة واحدة.",
          "قابلة للغسل تحت الماء بالكامل بدون حاجة لزيت شفرات.",
          "تشغيل لاسلكي عملي مع أمشاط تشذيب متعددة الأطوال."
        ],
        en: [
          "Dual-sided precision blades lift and cut hairs evenly in one pass.",
          "Fully washable head for quick rinsing — no blade oil needed.",
          "Cordless battery convenience with multi-length beard and hair guards."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41-P2jngPVL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T05:23:30Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "casio-classic-stainless-quartz-watch",
      asin: "B00GP05BVW",
      category: "fashion",
      featured: false,
      deal: true,
      price: 169,
      originalPrice: 219,
      rating: 4.5,
      reviews: 5190,
      badge: {
        ar: "خصم 23%",
        en: "23% off",
        tone: "accent"
      },
      title: {
        ar: "ساعة كاسيو الكلاسيكية بعقارب وحركة كوارتز يابانية مقاومة للماء",
        en: "Casio Collection Classic Analogue Quartz Water-Resistant Watch"
      },
      description: {
        ar: "تصميم أنيق وخالد يناسب الدوام والمناسبات اليومية بدقة حركة كوارتز يابانية موثوقة.",
        en: "Timeless everyday analogue watch powered by reliable Japanese quartz movement with water-resistant construction."
      },
      highlights: {
        ar: [
          "حركة كوارتز يابانية عالية الدقة وسهلة القراءة.",
          "مقاومة للاستخدام اليومي ورذاذ الماء.",
          "مظهر كلاسيكي عملي يسهل تنسيقه مع الملابس الرسمية والكاجوال."
        ],
        en: [
          "Accurate Japanese quartz analogue movement with clean dial.",
          "Water-resistant build suited for reliable daily wear.",
          "Versatile classic styling for office and casual outfits."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41iR8ITO+KL._AC_SL1000_.jpg",
      addedAt: "2026-12-31T05:23:31Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "tefal-easy-fry-grill-xxl-2000w",
      asin: "B09CQBF1TQ",
      category: "home",
      featured: true,
      deal: true,
      price: 629,
      originalPrice: 799,
      rating: 4.7,
      reviews: 4380,
      badge: {
        ar: "خصم 21%",
        en: "21% off",
        tone: "accent"
      },
      title: {
        ar: "قلاية هوائية وفرن تيفال Easy Fry XXL بقوة 2000 واط سعة عائلية",
        en: "Tefal Easy Fry & Grill Oven 9-in-1 2000W Family Capacity"
      },
      description: {
        ar: "جهاز متعدد الاستخدامات يجمع القلي الهوائي والشواء والتحميص لوجبات عائلية مقرمشة بأقل زيت.",
        en: "High-power 2000W multi-function air fryer oven combining crisping, grilling, roasting, and baking for families."
      },
      highlights: {
        ar: [
          "قدرة عالية 2000 واط لطهي سريع وتوزيع حرارة متساوٍ.",
          "سعة عائلية كبيرة تناسب تحضير عدة أطباق دفعة واحدة.",
          "برامج طهي جاهزة تقلل الحاجة إلى الزيت وتحفظ القرمشة."
        ],
        en: [
          "Powerful 2000W heating delivers crisp golden results quickly.",
          "Generous family capacity handles multi-tray meals effortlessly.",
          "Preset cooking programs let you air fry, grill, bake, and roast."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41wTMU3Aq6L._AC_SL1000_.jpg",
      addedAt: "2026-12-31T05:23:32Z",
      expiresAt: "2027-01-13T20:59:59Z"
    },
    {
      id: "anker-100w-3port-gan-smart-charger",
      asin: "B0FL2DR4TH",
      category: "tech",
      featured: true,
      deal: true,
      price: 218.89,
      originalPrice: 279,
      rating: 4.8,
      reviews: 1680,
      badge: {
        ar: "خصم 22%",
        en: "22% off",
        tone: "accent"
      },
      title: {
        ar: "شاحن أنكر 100 واط GaN بـ 3 منافذ مع شاشة رقمية ذكية باللمس",
        en: "Anker 100W Max 3-Port GaN USB-C Charger with Smart Display"
      },
      description: {
        ar: "شاحن جداري فائق الصغر بقوة 100 واط وشاشة لعرض القدرة الحية لشحن اللابتوب والآيفون والآيباد بأمان.",
        en: "Ultra-compact 100W 3-port GaN charger featuring a live power display for MacBook, iPad, and iPhone fast charging."
      },
      highlights: {
        ar: [
          "قدرة شحن إجمالية حتى 100 واط تكفي لأجهزة اللابتوب الحديثة.",
          "شاشة ذكية باللمس تعرض توزيع الطاقة ودرجة الحرارة لحظيًا.",
          "تقنية GaN بحجم مدمج مثالي للسفر والمكتب."
        ],
        en: [
          "Up to 100W fast charging output for laptops, tablets, and phones.",
          "Smart touch display shows real-time wattage distribution and protection status.",
          "Compact GaN engineering designed for travel and desk setups."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41iA1nTEdcL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T13:39:12Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "logitech-m170-wireless-mouse",
      asin: "B0BPP8M5JW",
      category: "office",
      featured: false,
      deal: true,
      price: 69,
      originalPrice: 95,
      rating: 4.5,
      reviews: 18400,
      badge: {
        ar: "خصم 27%",
        en: "27% off",
        tone: "accent"
      },
      title: {
        ar: "ماوس لوجيتك M170 اللاسلكي المدمج بتوصيل USB فوري وبطارية 12 شهرًا",
        en: "Logitech M170 Compact Wireless Mouse with USB Receiver"
      },
      description: {
        ar: "ماوس عملي وخفيف للاستخدام اليومي مع مدى اتصال 2.4GHz مستقر وتوافق كامل مع ويندوز وماك.",
        en: "Compact ambidextrous wireless mouse offering plug-and-play 2.4GHz USB reliability and up to 12-month battery life."
      },
      highlights: {
        ar: [
          "توصيل وتشغيل فوري خلال ثوانٍ عبر مستقبل USB صغير.",
          "عمر بطارية يصل إلى 12 شهرًا ببطارية AA واحدة.",
          "تصميم مريح يناسب اليد اليمنى واليسرى وسهل الحمل في حقيبة اللابتوب."
        ],
        en: [
          "Instant plug-and-play setup via compact 2.4GHz USB nano receiver.",
          "Up to 12 months of battery life from a single AA cell.",
          "Ambidextrous pocket-ready shape ideal for Windows, macOS, and ChromeOS."
        ]
      },
      image: "https://m.media-amazon.com/images/I/21Tgq6XzViL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T13:39:13Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "jbl-go-5-bluetooth-speaker",
      asin: "B0GPQ9J35S",
      category: "tech",
      featured: true,
      deal: true,
      price: 169,
      originalPrice: 219,
      rating: 4.7,
      reviews: 1840,
      badge: {
        ar: "خصم 23%",
        en: "23% off",
        tone: "accent"
      },
      title: {
        ar: "مكبر صوت جيه بي إل Go 5 اللاسلكي المحمول المقاوم للماء والغبار",
        en: "JBL Go 5 Portable Waterproof Bluetooth Speaker"
      },
      description: {
        ar: "سماعة بلوتوث صغيرة الحجم بصوت JBL Pro القوي ومقاومة عالية للماء والغبار للرحلات والشاطئ.",
        en: "Pocket-sized portable Bluetooth speaker delivering punchy JBL Pro Sound with rugged waterproof and dustproof protection."
      },
      highlights: {
        ar: [
          "صوت JBL Pro نقي مع بيس واضح رغم الحجم المدمج.",
          "مقاومة ممتازة للماء والغبار مناسبة للرحلات والاستخدام الخارجي.",
          "اتصال بلوتوث سريع مع حلقة حمل مدمجة وعمر بطارية ليوم كامل."
        ],
        en: [
          "Crisp JBL Pro Sound with rich bass from an ultra-compact body.",
          "Waterproof and dustproof build ready for beach, pool, and travel.",
          "Fast Bluetooth pairing with integrated carry loop for grab-and-go audio."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41dTOKHzx6L._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:55:00Z",
      expiresAt: "2027-01-16T20:59:59Z"
    },
    {
      id: "anker-zolo-70w-4port-gan-charger",
      asin: "B0H98GHV2X",
      category: "tech",
      featured: true,
      deal: true,
      price: 149,
      originalPrice: 189,
      rating: 4.7,
      reviews: 1420,
      badge: {
        ar: "خصم 21%",
        en: "21% off",
        tone: "accent"
      },
      title: {
        ar: "شاحن أنكر Zolo بقدرة 70 واط وتقنية GaN مع 4 منافذ سريعة",
        en: "Anker Zolo 70W 4-Port GaN Fast Wall Charger"
      },
      description: {
        ar: "شاحن جداري أنيق بقدرة 70 واط لشحن اللابتوب والجوال والسماعة في آن واحد بأمان حراري عالٍ.",
        en: "Sleek 70W 4-port GaN wall charger powering laptops, phones, and accessories simultaneously with ActiveShield thermal safety."
      },
      highlights: {
        ar: [
          "شحن سريع حتى 70 واط يكفي لأجهزة ماك بوك وأندرويد وآيفون.",
          "4 منافذ (USB-C وUSB-A) تغنيك عن حمل عدة شواحن أثناء السفر.",
          "نظام ActiveShield لمراقبة الحرارة وحماية البطارية على مدار الساعة."
        ],
        en: [
          "Up to 70W single-port output handles laptops, tablets, and flagship phones.",
          "4 versatile USB-C and USB-A ports replace multiple travel bricks.",
          "ActiveShield protection monitors temperature to safeguard connected devices."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31czqzrcL5L._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:54:00Z",
      expiresAt: "2027-01-16T20:59:59Z"
    },
    {
      id: "anker-prime-20000-200w-powerbank",
      asin: "B0C812422R",
      category: "tech",
      featured: true,
      deal: true,
      price: 475,
      originalPrice: 579,
      rating: 4.8,
      reviews: 3120,
      badge: {
        ar: "خصم 18%",
        en: "18% off",
        tone: "accent"
      },
      title: {
        ar: "باور بانك أنكر Prime سعة 20000mAh بقدرة 200 واط مع شاشة رقمية",
        en: "Anker Prime 20,000mAh 200W Power Bank with Smart Digital Display"
      },
      description: {
        ar: "بطارية متنقلة فائقة القدرة تشحن جهازي لابتوب في وقت واحد بفضل خرج 200 واط وشاشة عرض دقيقة.",
        en: "High-output portable battery capable of charging two laptops at once with 200W total power and a real-time digital readout."
      },
      highlights: {
        ar: [
          "سعة 20,000mAh مع خرج إجمالي 200 واط لشحن اللابتوب بسرعة فائقة.",
          "شاشة ذكية تعرض نسبة الشحن والقدرة الداخلة والخارجة لحظيًا.",
          "إعادة شحن سريعة بقدرة 100 واط لتكون جاهزة خلال وقت قياسي."
        ],
        en: [
          "20,000mAh capacity with 200W combined output powers laptops effortlessly.",
          "Smart LCD screen displays live wattage, battery health, and remaining runtime.",
          "Supports rapid 100W input recharging to stay ready for every trip."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31vtNhgEOUL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:53:00Z",
      expiresAt: "2027-01-15T20:59:59Z"
    },
    {
      id: "tefal-lightmix-portable-blender",
      asin: "B0FK3T3T51",
      category: "home",
      featured: true,
      deal: true,
      price: 198.45,
      originalPrice: 259,
      rating: 4.6,
      reviews: 960,
      badge: {
        ar: "خصم 23%",
        en: "23% off",
        tone: "accent"
      },
      title: {
        ar: "خلاط تيفال Lightmix المحمول القابل للشحن لتحضير العصائر والسموذي",
        en: "Tefal Lightmix Rechargeable Portable Smoothie Blender"
      },
      description: {
        ar: "خلاط شخصي خفيف ومقاوم للتسرب يحضّر عصائر طازجة في المكتب أو النادي الرياضي بلمسة زر.",
        en: "Lightweight leak-proof cordless personal blender built for fresh smoothies and protein shakes anywhere in seconds."
      },
      highlights: {
        ar: [
          "تصميم لاسلكي قابل للشحن يكفي لعدة خلطات في الشحنة الواحدة.",
          "كوب عملي مانع للتسرب سهل الغسل والحمل في حقيبة النادي.",
          "شفرات ستانلس ستيل قوية لخلط الفواكه والثلج الخفيف بسرعة."
        ],
        en: [
          "Cordless rechargeable motor prepares multiple shakes on a single charge.",
          "Leak-proof lightweight bottle doubles as a grab-and-go tumbler.",
          "Durable stainless-steel blades blend fruits, yogurt, and soft ice smoothly."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41AAnaVVP-L._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:52:00Z",
      expiresAt: "2027-01-15T20:59:59Z"
    },
    {
      id: "delonghi-dolce-gusto-piccolo-xs",
      asin: "B07VTMQLY1",
      category: "home",
      featured: true,
      deal: true,
      price: 340.57,
      originalPrice: 449,
      rating: 4.6,
      reviews: 6450,
      badge: {
        ar: "خصم 24%",
        en: "24% off",
        tone: "accent"
      },
      title: {
        ar: "ماكينة قهوة ديلونجي دولتشي غوستو Piccolo XS بضغط 15 بار",
        en: "De'Longhi Nescafe Dolce Gusto Piccolo XS 15-Bar Pod Coffee Machine"
      },
      description: {
        ar: "ماكينة كبسولات مدمجة وأنيقة للمطبخ أو المكتب تحضر الإسبريسو واللاتيه والقهوة الباردة بسهولة.",
        en: "Compact pod coffee machine delivering café-style crema at 15-bar pressure for hot or cold specialty drinks."
      },
      highlights: {
        ar: [
          "ضغط احترافي 15 بار لاستخلاص كريمي غني في كل كوب.",
          "حجم فائق الصغر يناسب ركن القهوة أو المكتب دون ازدحام.",
          "تحضير المشروبات الساخنة والباردة مع وضع توفير الطاقة التلقائي."
        ],
        en: [
          "15-bar high-pressure pump extracts dense, velvety café crema.",
          "Ultra-compact footprint fits cleanly on small counters or desks.",
          "Brew both hot and cold pods with automatic eco shut-off mode."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31RP1fgynfL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:51:00Z",
      expiresAt: "2027-01-14T20:59:59Z"
    },
    {
      id: "black-decker-dustbuster-pivot-vacuum",
      asin: "B07D2C3SYK",
      category: "home",
      featured: false,
      deal: true,
      price: 410,
      originalPrice: 499,
      rating: 4.5,
      reviews: 3890,
      badge: {
        ar: "خصم 18%",
        en: "18% off",
        tone: "accent"
      },
      title: {
        ar: "مكنسة يدوية لاسلكية بلاك آند ديكر Dustbuster برأس محوري مرن",
        en: "BLACK+DECKER Dustbuster Pivot Cordless Handheld Vacuum"
      },
      description: {
        ar: "مكنسة محمولة قوية بفوهة قابلة للدوران للوصول إلى الزوايا الصعبة داخل السيارة والأرائك والرفوف.",
        en: "Powerful cordless handheld vacuum with a pivoting nozzle engineered to reach high shelves, sofas, and car crevices."
      },
      highlights: {
        ar: [
          "فوهة محورية دوّارة تسهل تنظيف الأماكن الضيقة والعالية.",
          "شفط قوي يعمل ببطارية ليثيوم مع وعاء غبار سهل التفريغ والغسل.",
          "مثالية لتنظيف السيارة والفتات اليومي حول طاولة الطعام والمكتب."
        ],
        en: [
          "Pivoting slim nozzle maneuvers effortlessly into tight corners and under seats.",
          "Strong lithium-ion suction with a quick-empty, washable dirt bowl.",
          "Great companion for car interiors, crumbs, and pet hair touch-ups."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31i9lGRJAmL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:50:00Z",
      expiresAt: "2027-01-14T20:59:59Z"
    },
    {
      id: "oral-b-pro-100-electric-toothbrush",
      asin: "B0B6KKXWQV",
      category: "beauty",
      featured: true,
      deal: true,
      price: 186.91,
      originalPrice: 239,
      rating: 4.6,
      reviews: 4120,
      badge: {
        ar: "خصم 22%",
        en: "22% off",
        tone: "accent"
      },
      title: {
        ar: "فرشاة أسنان كهربائية أورال-بي Pro 100 القابلة للشحن بحركة دائرية 3D",
        en: "Oral-B Pro 100 Rechargeable Electric Toothbrush with 3D Clean"
      },
      description: {
        ar: "فرشاة أسنان كهربائية تزيل البلاك بفعالية أعلى من اليدوية مع مؤقت دقيقتين موصى به طبيًا.",
        en: "Dentist-inspired oscillating electric toothbrush with 3D cleaning motion and a built-in 2-minute quadrant timer."
      },
      highlights: {
        ar: [
          "حركة دائرية متذبذبة ونابضة لإزالة البلاك بعمق ولطف على اللثة.",
          "مؤقت مدمج ينبّهك كل 30 ثانية لضمان تنظيف متوازن لجميع الفكوك.",
          "بطارية قابلة للشحن متوافقة مع رؤوس Oral-B البديلة المتنوعة."
        ],
        en: [
          "Oscillating, rotating, and pulsating head lifts up to 100% more plaque.",
          "Built-in 2-minute timer pulses every 30 seconds for balanced brushing.",
          "Rechargeable handle compatible with Oral-B replacement brush heads."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41AXuUUgBuL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:49:00Z",
      expiresAt: "2027-01-13T20:59:59Z"
    },
    {
      id: "nivea-creme-moisturizing-jar-480g",
      asin: "B0B5FGR554",
      category: "beauty",
      featured: false,
      deal: true,
      price: 120.78,
      originalPrice: 149,
      rating: 4.8,
      reviews: 8940,
      badge: {
        ar: "خصم 19%",
        en: "19% off",
        tone: "accent"
      },
      title: {
        ar: "كريم نيفيا المرطب الكلاسيكي للعناية بالبشرة الجافة حجم عائلي 480 جم",
        en: "NIVEA Creme Rich All-Purpose Moisturizing Jar (480g Family Size)"
      },
      description: {
        ar: "تركيبة نيفيا الأصلية الغنية لترطيب الوجه واليدين والجسم بعمق وحماية البشرة طوال اليوم.",
        en: "Iconic intensive moisturizing cream enriched with Eucerit to nourish and protect dry face, hands, and body skin."
      },
      highlights: {
        ar: [
          "ترطيب كثيف ومستمر للبشرة الجافة والخشنة طوال الفصول.",
          "مناسب للوجه واليدين والجسم ولكافة أفراد العائلة.",
          "عبوة اقتصادية كبيرة 480 جم تدوم طويلًا دون مواد حافظة قاسية."
        ],
        en: [
          "Rich Eucerit-powered formula delivers deep, lasting hydration for dry skin.",
          "Gentle all-purpose care suitable for face, hands, elbows, and body.",
          "Generous 480g family jar offers long-lasting daily value."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41Xw5nz4bGL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:48:00Z",
      expiresAt: "2027-01-13T20:59:59Z"
    },
    {
      id: "logitech-mx-master-3s-wireless-mouse",
      asin: "B0FHHSHJ5L",
      category: "office",
      featured: true,
      deal: true,
      price: 339,
      originalPrice: 449,
      rating: 4.8,
      reviews: 12400,
      badge: {
        ar: "خصم 24%",
        en: "24% off",
        tone: "accent"
      },
      title: {
        ar: "ماوس لوجيتك MX Master 3S الاحترافي اللاسلكي بدقة 8000 DPI",
        en: "Logitech MX Master 3S Performance Wireless Mouse (8000 DPI)"
      },
      description: {
        ar: "ماوس الإنتاجية الأول للمصممين والمبرمجين بنقرات هادئة وعجلة تمرير مغناطيسية MagSpeed فائقة السرعة.",
        en: "Flagship ergonomic productivity mouse with quiet clicks, 8000 DPI glass tracking, and ultra-fast MagSpeed electromagnetic scrolling."
      },
      highlights: {
        ar: [
          "عجلة MagSpeed المغناطيسية لتمرير 1000 سطر في الثانية بدقة تامة.",
          "نقرات صامتة وحساس 8000 DPI يعمل حتى على الأسطح الزجاجية.",
          "ربط سلس مع 3 أجهزة وشحن سريع عبر USB-C يدوم حتى 70 يومًا."
        ],
        en: [
          "MagSpeed wheel scrolls up to 1,000 lines per second with pinpoint stops.",
          "Quiet-click buttons paired with an 8000 DPI sensor that tracks on glass.",
          "Connect up to 3 devices with USB-C quick charging lasting up to 70 days."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31AFIt7bG+L._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:47:00Z",
      expiresAt: "2027-01-13T20:59:59Z"
    },
    {
      id: "amazon-basics-electronic-safe-33l",
      asin: "B01BGY6GPG",
      category: "office",
      featured: false,
      deal: true,
      price: 219,
      originalPrice: 319,
      rating: 4.5,
      reviews: 9750,
      badge: {
        ar: "خصم 31%",
        en: "31% off",
        tone: "accent"
      },
      title: {
        ar: "خزنة فولاذية إلكترونية أمازون بيسكس سعة 33 لترًا بلوحة مفاتيح رقمية",
        en: "Amazon Basics Steel Electronic Home & Office Safe (33L)"
      },
      description: {
        ar: "خزنة معدنية آمنة لحفظ المستندات والجوازات والأجهزة الصغيرة مع رقم سري ومفاتيح طوارئ.",
        en: "Reinforced steel security safe featuring a programmable digital keypad, dual live-door bolts, and backup emergency keys."
      },
      highlights: {
        ar: [
          "هيكل فولاذي متين مع مزلاجي قفل ومفصلات داخلية مخفية.",
          "قفل إلكتروني سهل البرمجة مع مفتاحين احتياطيين للطوارئ.",
          "سعة داخلية 33 لترًا وبطانة ناعمة لحماية الوثائق والمقتنيات."
        ],
        en: [
          "Heavy-duty steel construction with two live-door bolts and concealed hinges.",
          "Programmable electronic keypad plus two emergency override keys.",
          "Spacious 33L carpeted interior protects passports, cash, and electronics."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41d3JRDpV4L._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:46:00Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "hikvision-c6s-4k-gps-dashcam",
      asin: "B0BJTQT3G6",
      category: "automotive",
      featured: true,
      deal: true,
      price: 399,
      originalPrice: 472,
      rating: 4.5,
      reviews: 1580,
      badge: {
        ar: "خصم 15%",
        en: "15% off",
        tone: "accent"
      },
      title: {
        ar: "داش كام هيكفيجن C6S بدقة 4K مع واي فاي وGPS وتصوير ليلي واضح",
        en: "Hikvision C6S 4K UHD Dash Cam with Built-In Wi-Fi & GPS"
      },
      description: {
        ar: "كاميرا سيارة بدقة 4K حقيقية توثق الطريق ولوحات المركبات ليلًا ونهارًا مع ربط مباشر بتطبيق الجوال.",
        en: "4K UHD car dash camera delivering sharp license-plate clarity day and night, paired with GPS logging and mobile app preview."
      },
      highlights: {
        ar: [
          "تسجيل فائق الوضوح بدقة 4K مع عدسة واسعة الزاوية لتغطية الطريق.",
          "نظام GPS مدمج لتوثيق السرعة ومسار الرحلة بدقة.",
          "واي فاي مدمج وحساس صدمات G-Sensor لحفظ لقطات الطوارئ تلقائيًا."
        ],
        en: [
          "Crisp 4K UHD recording with wide-angle optics for clear plate capture.",
          "Built-in GPS logs speed and route coordinates alongside every clip.",
          "App Wi-Fi transfer and G-Sensor auto-lock safeguard incident footage."
        ]
      },
      image: "https://m.media-amazon.com/images/I/4141spCvwqL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:45:00Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "fowawu-22800mah-2500a-jump-starter",
      asin: "B09P8HHL13",
      category: "automotive",
      featured: true,
      deal: true,
      price: 279.99,
      originalPrice: 369.99,
      rating: 4.5,
      reviews: 2340,
      badge: {
        ar: "خصم 24%",
        en: "24% off",
        tone: "accent"
      },
      title: {
        ar: "جهاز اشتراك سيارة Fowawu سعة 22800mAh وتيار 2500A مع منفاخ إطارات",
        en: "Fowawu 22,800mAh 2500A Car Jump Starter & Air Compressor"
      },
      description: {
        ar: "حقيبة طوارئ متكاملة للسيارة تجمع بين تشغيل البطارية الفارغة ومنفاخ هواء رقمي وباور بانك وكشاف LED.",
        en: "All-in-one roadside emergency kit combining a 2500A jump starter, digital tire inflator, portable power bank, and LED light."
      },
      highlights: {
        ar: [
          "تيار تشغيل قوي 2500A مناسب لمعظم سيارات البنزين والديزل.",
          "منفاخ إطارات مدمج بشاشة ضغط رقمية لإيقاف النفخ تلقائيًا.",
          "منافذ USB لشحن الجوالات ومصباح LED للطوارئ الليلية."
        ],
        en: [
          "2500A peak current safely jump-starts dead 12V passenger and SUV batteries.",
          "Integrated digital air compressor with preset PSI auto shut-off.",
          "Doubles as a USB emergency power bank and bright multi-mode LED torch."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41fJ3qnWMGL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:44:00Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "songmics-2in1-adjustable-dumbbells-20kg",
      asin: "B07W6NHZXW",
      category: "fitness",
      featured: true,
      deal: true,
      price: 205.19,
      originalPrice: 270,
      rating: 4.6,
      reviews: 5610,
      badge: {
        ar: "خصم 24%",
        en: "24% off",
        tone: "accent"
      },
      title: {
        ar: "طقم دمبل وبار قابل للتعديل 2 في 1 من Songmics بوزن إجمالي 20 كجم",
        en: "SONGMICS 2-in-1 Adjustable Dumbbells & Barbell Set (20kg Total)"
      },
      description: {
        ar: "مجموعة أوزان منزلية مرنة تتحول بسهولة من دمبل إلى بار تمرين كامل مع قبضات مانعة للانزلاق.",
        en: "Versatile home strength set that converts between dumbbells and a connected barbell with non-slip textured grips."
      },
      highlights: {
        ar: [
          "تحويل سريع بين الدمبل والبار باستخدام وصلة الأمان المرفقة.",
          "مقابض مريحة مضادة للانزلاق مع حلقات تثبيت محكمة للأقراص.",
          "وزن إجمالي 20 كجم يناسب تمارين المقاومة المنزلية وتوفير المساحة."
        ],
        en: [
          "Convert seamlessly from dual dumbbells to a full barbell with connector bar.",
          "Non-slip ergonomic handles and spin-lock collars keep plates secure.",
          "Compact 20kg total weight set saves space in any home workout corner."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41W6XgPbRZL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:43:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "under-armour-charged-speed-swift",
      asin: "B0C8JTT95J",
      category: "fitness",
      featured: false,
      deal: true,
      price: 259,
      originalPrice: 329,
      rating: 4.6,
      reviews: 2890,
      badge: {
        ar: "خصم 21%",
        en: "21% off",
        tone: "accent"
      },
      title: {
        ar: "حذاء جري أندر آرمر Charged Speed Swift بوسادة خفيفة وتهوية عالية",
        en: "Under Armour Charged Speed Swift Lightweight Running Shoes"
      },
      description: {
        ar: "حذاء جري وتدريب مرن بجزء علوي شبكي مسامي ونعل Charged Cushioning لامتصاص الصدمات.",
        en: "Breathable running shoes featuring a lightweight mesh upper and responsive Charged Cushioning midsole for brisk daily runs."
      },
      highlights: {
        ar: [
          "بطانة Charged Cushioning تحوّل الصدمات إلى ارتداد مرن في كل خطوة.",
          "نسيج شبكي خفيف يعزز التهوية ويحافظ على برودة القدم.",
          "نعل خارجي مطاطي متين يمنح ثباتًا ممتازًا على المسارات والأسفلت."
        ],
        en: [
          "Responsive Charged Cushioning midsole absorbs impact and energizes strides.",
          "Translucent lightweight mesh upper keeps feet cool during workouts.",
          "Durable rubber outsole delivers reliable traction on track and pavement."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41-pejEQYPL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:42:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "casio-gshock-resin-sports-watch",
      asin: "B01LEEEUP6",
      category: "fashion",
      featured: true,
      deal: true,
      price: 480.87,
      originalPrice: 579,
      rating: 4.7,
      reviews: 6320,
      badge: {
        ar: "خصم 17%",
        en: "17% off",
        tone: "accent"
      },
      title: {
        ar: "ساعة كاسيو جي-شوك الرياضية المقاومة للصدمات والماء بسوار ريزن",
        en: "Casio G-Shock Shock-Resistant Digital-Analog Sports Watch"
      },
      description: {
        ar: "ساعة رياضية أيقونية شديدة التحمل مقاومة للصدمات والماء حتى 200 متر مناسبة للمغامرات اليومية.",
        en: "Iconic rugged G-Shock timepiece built for shock resistance and 200m water protection with crisp dual time readability."
      },
      highlights: {
        ar: [
          "هيكل مقاوم للصدمات والماء حتى عمق 200 متر للاستخدام الشاق.",
          "سوار ريزن مرن ومريح مع إضاءة خلفية واضحة للقراءة الليلية.",
          "وظائف عملية تشمل المنبه وساعة الإيقاف والتقويم التلقائي."
        ],
        en: [
          "Shock-resistant housing with 200m water resistance for active wear.",
          "Comfortable durable resin strap paired with high-visibility LED backlight.",
          "Packed with stopwatch, countdown timer, world time, and auto calendar."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41Dl9VE3PPL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:41:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "american-tourister-flashline-78cm",
      asin: "B0CNXRGS63",
      category: "fashion",
      featured: true,
      deal: true,
      price: 550,
      originalPrice: 689,
      rating: 4.6,
      reviews: 1940,
      badge: {
        ar: "خصم 20%",
        en: "20% off",
        tone: "accent"
      },
      title: {
        ar: "حقيبة سفر أمريكان توريستر Flashline صلبة مقاس 78 سم بـ 4 عجلات دوّارة",
        en: "American Tourister Flashline 78cm Hardside Spinner Suitcase"
      },
      description: {
        ar: "حقيبة سفر كبيرة وخفيفة بهيكل صلب مقاوم للخدش وقفل TSA وأربع عجلات مزدوجة سلسة الحركة.",
        en: "Spacious large check-in hardside spinner suitcase featuring scratch-resistant shell, TSA lock, and smooth double wheels."
      },
      highlights: {
        ar: [
          "مقاس عائلي كبير 78 سم مثالي للرحلات الطويلة والسفر الدولي.",
          "4 عجلات مزدوجة دوّارة 360 درجة لحركة انسيابية في المطارات.",
          "هيكل صلب متين مزود بقفل أمان TSA ومقسمات داخلية منظمة."
        ],
        en: [
          "Generous 78cm check-in capacity tailored for extended trips and families.",
          "Four smooth 360-degree dual spinner wheels glide effortlessly through terminals.",
          "Scratch-resistant hard shell with integrated TSA lock and interior tie-downs."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31anY6AwRiL._AC_SL1000_.jpg",
      addedAt: "2026-12-30T04:40:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "skechers-summits-colsin-slipins",
      asin: "B0BY47B326",
      category: "fashion",
      featured: true,
      deal: true,
      price: 251.1,
      originalPrice: 279,
      rating: 4.6,
      reviews: 2190,
      badge: {
        ar: "خصم 10%",
        en: "10% off",
        tone: "accent"
      },
      title: {
        ar: "حذاء سكتشرز Summits Colsin سهل الارتداء بدون يدين للرجال",
        en: "Skechers Men's Summits Colsin Hands-Free Slip-Ins Shoe"
      },
      description: {
        ar: "تصميم Slip-Ins مريح بدون انحناء مع وسادة Memory Foam خفيفة للمشي والعمل طوال اليوم.",
        en: "Hands-free Slip-Ins heel pillow with Air-Cooled Memory Foam cushioning for all-day walking comfort."
      },
      highlights: {
        ar: [
          "ارتداء فوري بدون استخدام اليدين بفضل دعامة الكعب المدمجة.",
          "نعل داخلي Memory Foam يمتص الصدمات في المشي الطويل.",
          "خامات شبكية خفيفة التهوية ومناسبة للاستخدام اليومي."
        ],
        en: [
          "Hands-free Slip-Ins molded heel panel for instant step-in convenience.",
          "Air-Cooled Memory Foam cushioned comfort insole absorbs daily impact.",
          "Breathable athletic mesh upper built for work and everyday wear."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41DqbPMhgCL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:17:00Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "skechers-tresmen-garo-sandal",
      asin: "B07WHF9FY5",
      category: "fashion",
      featured: true,
      deal: true,
      price: 190.31,
      originalPrice: 238,
      rating: 4.5,
      reviews: 4820,
      badge: {
        ar: "خصم 20%",
        en: "20% off",
        tone: "accent"
      },
      title: {
        ar: "صندل سكتشرز رجالي مريح Tresmen Garo بتبطين Luxe Foam",
        en: "Skechers Men's Tresmen Garo Luxe Foam Comfort Sandal"
      },
      description: {
        ar: "صندل خارجي متين ومقاوم للماء بقصة Relaxed Fit المريحة وأحزمة قابلة للتعديل لثبات مثالي.",
        en: "Water-resistant outdoor comfort sandal with Relaxed Fit roominess, Luxe Foam footbed, and adjustable straps."
      },
      highlights: {
        ar: [
          "بطانة Luxe Foam مبطنة تمنح راحة فائقة للقدم أثناء المشي.",
          "قصة Relaxed Fit أوسع عند مقدمة القدم لتهوية وحرية أكبر.",
          "خامات متينة مقاومة للماء مع نعل سفلي مانع للانزلاق."
        ],
        en: [
          "Sculpted Luxe Foam cushioned footbed supports extended walking.",
          "Relaxed Fit design gives extra room across the toe and forefoot.",
          "Water-resistant synthetic straps with a grippy shock-absorbing sole."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71S29w3faoL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:16:00Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "70mai-a800se-4k-dual-64gb",
      asin: "B0GSF23ZG3",
      category: "automotive",
      featured: true,
      deal: true,
      price: 569.99,
      originalPrice: 639,
      rating: 4.5,
      reviews: 640,
      badge: {
        ar: "خصم 11%",
        en: "11% off",
        tone: "accent"
      },
      title: {
        ar: "داش كام 70mai A800SE بدقة 4K أمامية وخلفية مع ذاكرة 64GB",
        en: "70mai A800SE 4K Front + 1080P Rear Dash Cam (64GB Included)"
      },
      description: {
        ar: "تصوير 4K HDR ليلي فائق الوضوح مع مكثف حراري Supercapacitor مناسب لحرارة أجواء السعودية وGPS مدمج.",
        en: "4K HDR front + 1080P rear dash cam built with a heat-resistant supercapacitor, built-in GPS, ADAS, and 64GB microSD."
      },
      highlights: {
        ar: [
          "تعمل بمكثف Supercapacitor المقاوم لحرارة الصيف العالية داخل السيارة.",
          "تشمل كاميرا خلفية 1080P وبطاقة ذاكرة 64GB جاهزة للتسجيل فوراً.",
          "رؤية ليلية HDR بفتحة عدسة F1.55 مع شاشة 3 بوصة وGPS مدمج."
        ],
        en: [
          "Heat-tolerant supercapacitor design engineered for hot cabin climates.",
          "Comes complete with 1080P rear camera and a 64GB microSD card.",
          "F1.55 HDR night vision, 3-inch IPS display, built-in GPS, and ADAS alerts."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71P0+9q3SDL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:15:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "70mai-a810-4k-dual-dashcam",
      asin: "B0C9TBZF8X",
      category: "automotive",
      featured: true,
      deal: true,
      price: 499,
      originalPrice: 640,
      rating: 4.4,
      reviews: 2063,
      badge: {
        ar: "خصم 22%",
        en: "22% off",
        tone: "accent"
      },
      title: {
        ar: "داش كام 70mai A810-2 المزدوجة 4K بمستشعر Sony STARVIS 2",
        en: "70mai 4K Dash Cam A810-2 Front & Rear with Sony STARVIS 2"
      },
      description: {
        ar: "كاميرا سيارة أمامية 4K وخلفية 1080P بمستشعر سوني STARVIS 2 لقراءة اللوحات ليلاً مع GPS وتنبيهات ADAS.",
        en: "Dual-channel 4K + 1080P car camera powered by Sony STARVIS 2 IMX678 HDR night vision, built-in GPS, and AI motion detection."
      },
      highlights: {
        ar: [
          "مستشعر Sony STARVIS 2 IMX678 يلتقط تفاصيل اللوحات بوضوح ليلاً ونهاراً.",
          "كشف حركة ذكي بالذكاء الاصطناعي مع GPS مدمج لتسجيل المسار والسرعة.",
          "خصم مميز يوفر 141 ر.س على الباقة الأمامية والخلفية."
        ],
        en: [
          "Sony STARVIS 2 IMX678 sensor delivers sharp license-plate clarity day and night.",
          "Built-in multi-satellite GPS, Wi-Fi app transfer, and AI parking motion detection.",
          "Saves 141 SAR off the previous front-and-rear bundle price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71-qX88h37L._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:14:00Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "logitech-pebble-keys-2-k380s",
      asin: "B07W5JKJ4F",
      category: "office",
      featured: true,
      deal: true,
      price: 205.78,
      originalPrice: 294,
      rating: 4.6,
      reviews: 3190,
      badge: {
        ar: "خصم 30%",
        en: "30% off",
        tone: "accent"
      },
      title: {
        ar: "كيبورد لوجيتك اللاسلكي Pebble Keys 2 K380s متعدد الأجهزة",
        en: "Logitech Pebble Keys 2 K380s Multi-Device Bluetooth Keyboard"
      },
      description: {
        ar: "لوحة مفاتيح بلوتوث نحيفة وهادئة تتصل بـ 3 أجهزة في وقت واحد (لابتوب، آيباد، جوال) ببطارية تدوم حتى 3 سنوات.",
        en: "Slim, quiet Bluetooth keyboard with Easy-Switch across 3 devices (Windows, Mac, iPad, iPhone, Android) and 36-month battery life."
      },
      highlights: {
        ar: [
          "تبديل فوري بضغطة زر بين 3 أجهزة عبر أزرار Easy-Switch.",
          "مفاتيح دائرية مريحة ومنخفضة الضجيج للعمل المكتبي والمقاهي.",
          "عمر بطارية استثنائي يصل إلى 36 شهراً مع وزن خفيف سهل الحمل."
        ],
        en: [
          "One-tap Easy-Switch pairs seamlessly with up to 3 Bluetooth devices.",
          "Scooped low-profile quiet keys for comfortable, distraction-free typing.",
          "Up to 36 months of battery life in a compact travel-ready frame."
        ]
      },
      image: "https://m.media-amazon.com/images/I/614GcB0jpvL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:13:00Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "logitech-mx-creative-console",
      asin: "B0DDPZK8SV",
      category: "office",
      featured: true,
      deal: true,
      price: 699,
      originalPrice: 864,
      rating: 4.5,
      reviews: 380,
      badge: {
        ar: "خصم 19%",
        en: "19% off",
        tone: "accent"
      },
      title: {
        ar: "منصة التحكم الاحترافية Logitech MX Creative Console للمصممين والمونتاج",
        en: "Logitech MX Creative Console Programmable LCD Keypad & Dialpad"
      },
      description: {
        ar: "لوحة اختصارات ذكية بـ 9 أزرار شاشة LCD قابلة للتخصيص مع قرص تحكم دقيق لتسريع المونتاج والتصميم والإنتاجية.",
        en: "9 customizable LCD display keys paired with a precision analog dialpad for video editing, design, and studio workflows."
      },
      highlights: {
        ar: [
          "9 مفاتيح بشاشات LCD قابلة للبرمجة مع قرص دوار فائق الدقة.",
          "تكامل جاهز مع برامج التصميم والمونتاج وتطبيقات المكتب اليومية.",
          "توفير مباشر 165 ر.س مقارنة بالسعر السابق على Amazon.sa."
        ],
        en: [
          "9 dynamic LCD keys plus a tactile aluminum dial for rapid tool control.",
          "Deep native plugins for creative suites, streaming, and daily productivity.",
          "Direct 165 SAR markdown off its previous 864 SAR price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41WBZn8zo4L._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:12:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "amazfit-active-max-amoled",
      asin: "B0G4F6ZCSV",
      category: "fitness",
      featured: true,
      deal: true,
      price: 618.68,
      originalPrice: 799,
      rating: 4.6,
      reviews: 520,
      badge: {
        ar: "خصم 23%",
        en: "23% off",
        tone: "accent"
      },
      title: {
        ar: "ساعة ذكية Amazfit Active Max بشاشة AMOLED 1.5 بوصة وبطارية 25 يوماً",
        en: "Amazfit Active Max Smartwatch (1.5\" AMOLED, 25-Day Battery, GPS)"
      },
      description: {
        ar: "ساعة رياضية ساطعة بقوة 3000 شمعة مع خرائط بدون إنترنت وذاكرة 4GB وأكثر من 170 وضعاً رياضياً ومقاومة ماء 5ATM.",
        en: "3000-nit 1.5-inch AMOLED GPS smartwatch with 25-day battery life, offline maps, 4GB music storage, and 170+ sport modes."
      },
      highlights: {
        ar: [
          "بطارية تدوم حتى 25 يوماً بشحنة واحدة مع شاشة AMOLED فائقة السطوع.",
          "نظام GPS مدمج مع خرائط بدون اتصال وذاكرة 4GB للملفات الصوتية.",
          "متوافقة مع آيفون وأندرويد مع تتبع دقيق للنبض والنوم والتعافي."
        ],
        en: [
          "Up to 25-day battery life with an ultra-bright 3000-nit 1.5\" AMOLED screen.",
          "Built-in GPS with turn-by-turn offline maps and 4GB onboard storage.",
          "5 ATM water resistance and 24/7 heart-rate, SpO2, and sleep coaching."
        ]
      },
      image: "https://m.media-amazon.com/images/I/61eLhGc40TL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:11:00Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "amazfit-helio-strap-tracker",
      asin: "B0F9J3TFMB",
      category: "fitness",
      featured: true,
      deal: true,
      price: 499,
      originalPrice: 624,
      rating: 4.5,
      reviews: 410,
      badge: {
        ar: "خصم 20%",
        en: "20% off",
        tone: "accent"
      },
      title: {
        ar: "سوار اللياقة والتعافي Amazfit Helio Strap بدون اشتراك شهري",
        en: "Amazfit Helio Strap 24/7 Fitness & Sleep Recovery Wristband"
      },
      description: {
        ar: "سوار رياضي خفيف لتتبع النشاط والنوم ومعدل النبض على مدار الساعة ببطارية 10 أيام و27 وضع تمرين بدون أي رسوم اشتراك.",
        en: "Screen-free 24/7 recovery, sleep, and heart-rate fitness strap with 10-day battery life and zero monthly subscription fees."
      },
      highlights: {
        ar: [
          "جميع تحليلات النوم والتعافي متاحة مجاناً بدون اشتراك شهري.",
          "بطارية تدوم حتى 10 أيام بوزن خفيف مريح للنوم والتمارين.",
          "يدعم 27 وضعاً رياضياً بما فيها تمارين القوة والجري مع آيفون وأندرويد."
        ],
        en: [
          "Full recovery, sleep, and BioCharge analytics with no monthly subscription.",
          "Featherlight comfortable strap delivers up to 10 days of continuous battery.",
          "27 sports modes including strength training and running for iOS & Android."
        ]
      },
      image: "https://m.media-amazon.com/images/I/416O4StdwQL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:10:00Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "braun-satin-hair-3-hd380",
      asin: "B071NQ7P76",
      category: "beauty",
      featured: true,
      deal: true,
      price: 124,
      originalPrice: 180,
      rating: 4.5,
      reviews: 1640,
      badge: {
        ar: "خصم 31%",
        en: "31% off",
        tone: "accent"
      },
      title: {
        ar: "مجفف الشعر الأيوني براون Satin Hair 3 بقوة 2000 واط (HD380)",
        en: "Braun Satin Hair 3 Ionic Hair Dryer 2000W (HD380)"
      },
      description: {
        ar: "تجفيف سريع بوزن خفيف مع تقنية الأيونات لتقليل الهيشان وزر الهواء البارد لتثبيت التسريحة بلمعان طبيعي.",
        en: "Lightweight 2000W ionic blow dryer engineered to tame frizz, distribute heat evenly, and lock styles with a cool shot."
      },
      highlights: {
        ar: [
          "خاصية الأيونات تقلل تطاير الشعر وتمنحه نعومة ولمعاناً واضحاً.",
          "قدرة 2000 واط في هيكل خفيف الوزن ومريح للاستخدام اليومي.",
          "إعدادات حرارة وسرعة متعددة مع دفعة هواء بارد لتثبيت التصفيف."
        ],
        en: [
          "Ionic function noticeably reduces static and frizz for smoother shine.",
          "2000W fast-drying airflow in an ergonomic, lightweight body.",
          "Multiple heat/speed settings plus a dedicated cool-shot button."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71himUYOKkL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:09:00Z",
      expiresAt: "2027-01-07T20:59:59Z"
    },
    {
      id: "philips-multigroom-7000-mg7910",
      asin: "B0BQN7TMFS",
      category: "beauty",
      featured: true,
      deal: true,
      price: 404.1,
      originalPrice: 569,
      rating: 4.6,
      reviews: 2780,
      badge: {
        ar: "خصم 29%",
        en: "29% off",
        tone: "accent"
      },
      title: {
        ar: "ماكينة الحلاقة والتشذيب الشاملة فيليبس Series 7000 المقاومة للماء",
        en: "Philips Norelco Multigroom Series 7000 All-in-One Trimmer (MG7910)"
      },
      description: {
        ar: "طقم عناية متكامل للوجه والرأس والجسم بشفرات فولاذية ذاتية الشحذ ومقاومة كاملة للماء وبطارية طويلة العمر.",
        en: "All-in-one stainless-steel trimmer kit for beard, hair, and body with BeardSense power adaptation and showerproof build."
      },
      highlights: {
        ar: [
          "شفرات ستانلس ستيل ذاتية الشحذ تبقى حادة بدون الحاجة إلى تزييت.",
          "مقاومة للماء بالكامل للاستخدام الجاف أو أثناء الاستحمام وسهلة الغسل.",
          "توفير 164.90 ر.س عن السعر السابق لطقم العناية المتكامل."
        ],
        en: [
          "Self-sharpening stainless-steel blades stay sharp with zero blade oil needed.",
          "100% showerproof design for convenient wet/dry grooming and rinsing.",
          "Saves nearly 165 SAR off the previous price on Amazon.sa."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41PYDgmFpKL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:08:00Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "eufy-video-doorbell-c30",
      asin: "B0DHRYZ4JJ",
      category: "home",
      featured: true,
      deal: true,
      price: 219,
      originalPrice: 249,
      rating: 4.3,
      reviews: 955,
      badge: {
        ar: "خصم 12%",
        en: "12% off",
        tone: "accent"
      },
      title: {
        ar: "جرس باب ذكي لاسلكي بكاميرا eufy Video Doorbell C30 بدقة 2K",
        en: "eufy Security Video Doorbell C30 (2K FHD Wireless, No Monthly Fee)"
      },
      description: {
        ar: "جرس باب يعمل بالبطارية بدون تمديد أسلاك مع مكالمة فيديو فورية للجوال وكشف ذكي للأشخاص والطرود بدون رسوم شهرية.",
        en: "Battery-powered 2K FHD wireless video doorbell with live smartphone video calls, 16:9 wide view, and local microSD storage."
      },
      highlights: {
        ar: [
          "تركيب لاسلكي سهل بالبطارية مع تخزين محلي بدون أي اشتراك شهري.",
          "مكالمة فيديو حية وصوت ثنائي الاتجاه مباشرة على جوالك عند ضغط الجرس.",
          "دقة 2K واضحة بزاوية عريضة 16:9 مع تمييز ذكي للبشر والطرود."
        ],
        en: [
          "Wire-free battery installation with local storage and zero monthly fees.",
          "Instant live video call notifications with two-way talk on your phone.",
          "2K FHD clarity in an expansive 16:9 view with AI human detection."
        ]
      },
      image: "https://m.media-amazon.com/images/I/61mqtVFitPL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:07:00Z",
      expiresAt: "2027-01-08T20:59:59Z"
    },
    {
      id: "eufy-x8-pro-robot-vacuum",
      asin: "B0C4MZBCVK",
      category: "home",
      featured: true,
      deal: true,
      price: 1499,
      originalPrice: 1972,
      rating: 4.5,
      reviews: 940,
      badge: {
        ar: "خصم 24%",
        en: "24% off",
        tone: "accent"
      },
      title: {
        ar: "مكنسة الروبوت والماسحة eufy Clean X8 Pro بمحرك مزدوج 2×4000Pa",
        en: "eufy Clean X8 Pro Robot Vacuum & Mop (Twin-Turbine 2×4,000Pa)"
      },
      description: {
        ar: "شفط مزدوج قوي للسجاد والأرضيات مع فرشاة فك تشابك الشعر تلقائياً وملاحة ليزر iPath لرسم خرائط دقيقة للمنزل.",
        en: "Twin-Turbine 2×4,000Pa suction robot vacuum and mop with active self-detangling roller brush and iPath laser mapping."
      },
      highlights: {
        ar: [
          "محرك Twin-Turbine مزدوج بقوة 2×4,000Pa لتنظيف عميق للسجاد.",
          "فرشاة ذكية تفك تشابك الشعر تلقائياً دون عناء التنظيف اليدوي.",
          "ملاحة ليزر iPath دقيقة مع توفير 473 ر.س عن السعر السابق."
        ],
        en: [
          "Twin-Turbine 2×4,000Pa suction lifts embedded dust and hair from carpets.",
          "Active detangling roller brush clears wrapped hair automatically.",
          "Precise iPath laser multi-floor mapping saving 473 SAR off list price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/61W7DyV3ZCL.jpg",
      addedAt: "2026-12-29T20:06:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "eufy-indoor-cam-s350-4k",
      asin: "B0CD9YQMKS",
      category: "home",
      featured: true,
      deal: true,
      price: 499,
      originalPrice: 665,
      rating: 4.6,
      reviews: 1850,
      badge: {
        ar: "خصم 25%",
        en: "25% off",
        tone: "accent"
      },
      title: {
        ar: "كاميرا مراقبة منزلية مزدوجة العدسات eufy Indoor Cam S350 بدقة 4K",
        en: "eufy Security 4K Indoor Cam S350 (Dual Cameras, 8× Zoom, 360°)"
      },
      description: {
        ar: "عدستان 4K مع تقريب هجين 8× وتغطية 360° وتتبع ذكي للأطفال والمنزل مع دعم Wi-Fi 6 ووضع خصوصية بدون اشتراك.",
        en: "Dual-lens 4K UHD + 2K telephoto indoor security camera with 8× hybrid zoom, 360° pan-tilt, Wi-Fi 6, and no monthly fee."
      },
      highlights: {
        ar: [
          "عدسة 4K عريضة وعدسة تقريب تمنح زووم 8× وتغطية شاملة 360 درجة.",
          "تتبع ذكي للحركة ورؤية ليلية واضحة حتى 10 أمتار بدون رسوم شهرية.",
          "دعم شبكات Wi-Fi 6 المزدوجة مع توفير 166 ر.س عن السعر السابق."
        ],
        en: [
          "4K wide-angle + 2K telephoto dual cameras enable crisp 8× hybrid zoom.",
          "360° pan-tilt AI tracking and clear night vision with zero monthly fees.",
          "Dual-band Wi-Fi 6 connectivity at 25% off (166 SAR savings)."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41ABLZ+umAL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:05:00Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "baseus-bc1-open-ear-clip",
      asin: "B0FN4GNDK4",
      category: "tech",
      featured: true,
      deal: true,
      price: 149,
      originalPrice: 200,
      rating: 4.4,
      reviews: 290,
      badge: {
        ar: "خصم 26%",
        en: "26% off",
        tone: "accent"
      },
      title: {
        ar: "سماعة بيسوس المفتوحة Baseus Bass BC1 بتصميم مشبك مريح للأذن",
        en: "Baseus Bass BC1 Open-Ear Clip-On Wireless Earbuds (38H, IP55)"
      },
      description: {
        ar: "سماعات لاسلكية مفتوحة الأذن خفيفة ومريحة طوال اليوم مع 4 ميكروفونات لعزل الضوضاء في المكالمات ومقاومة ماء IP55.",
        en: "Featherlight clip-on open-ear earbuds with SuperBass sound, 4-mic clear calls, IP55 water resistance, and 38-hour playtime."
      },
      highlights: {
        ar: [
          "تصميم مفتوح بمشبك مرن يبقيك منتبهاً لما حولك دون ضغط داخل الأذن.",
          "بطارية إجمالية تصل إلى 38 ساعة مع مقاومة التعرق والماء IP55.",
          "4 ميكروفونات مدعومة بتقليل الضجيج لمكالمات واضحة أثناء التنقل."
        ],
        en: [
          "Open-ring clip-on comfort eliminates ear-canal pressure during long wear.",
          "Up to 38 hours total battery life with IP55 sweat and splash resistance.",
          "Quad-mic noise reduction keeps voice calls crisp outdoors."
        ]
      },
      image: "https://m.media-amazon.com/images/I/317BRDJVcJL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:04:00Z",
      expiresAt: "2027-01-07T20:59:59Z"
    },
    {
      id: "soundcore-space-one-anc",
      asin: "B0C6KJ3R71",
      category: "tech",
      featured: true,
      deal: true,
      price: 248.98,
      originalPrice: 349,
      rating: 4.5,
      reviews: 4150,
      badge: {
        ar: "خصم 29%",
        en: "29% off",
        tone: "accent"
      },
      title: {
        ar: "سماعة الرأس اللاسلكية Soundcore Space One من أنكر بعزل ضوضاء متكيف",
        en: "Soundcore by Anker Space One Adaptive ANC Headphones (LDAC, 40H)"
      },
      description: {
        ar: "عزل ضوضاء متكيف يخفض الأصوات المحيطة بفعالية عالية مع صوت Hi-Res LDAC وبطارية تدوم 40 ساعة مع تفعيل العزل.",
        en: "Adaptive active noise cancelling over-ear headphones with 2× stronger voice reduction, LDAC Hi-Res Wireless audio, and 40H ANC battery."
      },
      highlights: {
        ar: [
          "عزل ضوضاء متكيف ذكي مع دعم صوت عالي الدقة LDAC Hi-Res.",
          "بطارية تدوم 40 ساعة مع العزل النشط (وحتى 55 ساعة بدون العزل).",
          "وسائد أذن مرنة بزاوية 8 درجات لراحة طويلة في السفر والعمل."
        ],
        en: [
          "Adaptive ANC actively targets ambient noise and human voices.",
          "40 hours of playtime with ANC on (55 hours ANC off) plus fast charging.",
          "8° floating-axis earcups and soft headband for all-day travel comfort."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31X8dWbACML._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:03:00Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "soundcore-p40i-anc-earbuds",
      asin: "B0D35YY27Q",
      category: "tech",
      featured: true,
      deal: true,
      price: 148,
      originalPrice: 229,
      rating: 4.5,
      reviews: 3420,
      badge: {
        ar: "خصم 35%",
        en: "35% off",
        tone: "accent"
      },
      title: {
        ar: "سماعة أنكر اللاسلكية Soundcore P40i بعزل ضوضاء متكيف وبطارية 60 ساعة",
        en: "Soundcore P40i by Anker Adaptive ANC Wireless Earbuds (60H)"
      },
      description: {
        ar: "عزل ضوضاء تلقائي يتكيف مع البيئة المحيطة مع صوت Bass قوي وبطارية ضخمة 60 ساعة وعلبة شحن تعمل كحامل للجوال.",
        en: "Smart adaptive noise-cancelling earbuds with 11mm drivers, 60-hour total battery life, wireless charging, and a 2-in-1 phone-stand case."
      },
      highlights: {
        ar: [
          "بطارية تدوم حتى 12 ساعة للسماعة و60 ساعة مع علبة الشحن اللاسلكي.",
          "علبة مبتكرة 2 في 1 تتحول إلى حامل مدمج للجوال لمشاهدة الفيديو.",
          "عزل ضوضاء متكيف مع 6 ميكروفونات مدعومة بالذكاء الاصطناعي للمكالمات."
        ],
        en: [
          "Massive 60-hour total playtime (12 hours single charge) with wireless charging.",
          "Clever 2-in-1 charging case doubles as a hands-free smartphone stand.",
          "Adaptive ANC plus 6-mic AI call clarity at 35% off on Amazon.sa."
        ]
      },
      image: "https://m.media-amazon.com/images/I/6124sv69cNL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T20:02:00Z",
      expiresAt: "2027-01-08T20:59:59Z"
    },
    {
      id: "roborock-qrevo-s-pro",
      asin: "B0GVQLB88P",
      category: "home",
      featured: true,
      deal: true,
      price: 1859,
      originalPrice: 3599,
      rating: 4.5,
      reviews: 320,
      badge: { ar: "خصم 48%", en: "48% off", tone: "accent" },
      title: {
        ar: "مكنسة الروبوت Roborock Qrevo S Pro مع قاعدة تفريغ وتجفيف",
        en: "Roborock Qrevo S Pro Robot Vacuum & Mop"
      },
      description: {
        ar: "كنس ومسح ذكي مع رفع تلقائي للممسحة وقاعدة متعددة الوظائف للتفريغ والتنظيف والتجفيف الذاتي.",
        en: "Smart vacuum and mop with auto-lift pads and an all-in-one dock for self-emptying, washing, and drying."
      },
      highlights: {
        ar: [
          "قاعدة متكاملة تفرّغ الغبار وتغسل المماسح وتجففها تلقائيًا.",
          "رفع ذكي للممسحة عند المرور فوق السجاد لحمايته من البلل.",
          "خصم استثنائي يوفر 1,740 ر.س مقارنة بالسعر السابق."
        ],
        en: [
          "All-in-one dock empties dust, washes mop pads, and dries them automatically.",
          "Auto-lift mop technology protects carpets while transitioning between floors.",
          "Major markdown saving 1,740 SAR compared to the previous list price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/61wFZInkMjL._AC_SF226,226_QL85_.jpg",
      addedAt: "2026-12-27T09:30:00Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "ring-indoor-cam-2",
      asin: "B0B6GKHRYZ",
      category: "tech",
      featured: true,
      deal: true,
      price: 79,
      originalPrice: 149,
      rating: 4.4,
      reviews: 2500,
      badge: { ar: "خصم 47%", en: "47% off", tone: "accent" },
      title: {
        ar: "كاميرا المراقبة الداخلية Ring Indoor Camera (الجيل الثاني)",
        en: "Ring Indoor Camera (2nd Gen)"
      },
      description: {
        ar: "تصوير HD واضح مع صوت ثنائي الاتجاه وتنبيهات حركة فورية وغطاء خصوصية يدوي لمتابعة المنزل بسهولة.",
        en: "Crisp HD video, two-way talk, instant motion alerts, and a manual privacy cover for everyday home monitoring."
      },
      highlights: {
        ar: [
          "غطاء خصوصية يدوي مدمج يوقف الصوت والصورة بلمسة واحدة.",
          "صوت ثنائي الاتجاه وتنبيهات فورية على الجوال عند اكتشاف الحركة.",
          "سهلة التركيب على الطاولة أو الجدار بسعر مناسب جدًا بعد الخصم."
        ],
        en: [
          "Built-in manual privacy cover disables both camera and mic in one slide.",
          "Two-way audio with instant smartphone alerts whenever motion is detected.",
          "Flexible tabletop or wall mounting at nearly half its previous price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/51tunvuSK+L._AC_SF226,226_QL85_.jpg",
      addedAt: "2026-12-27T09:35:00Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "efomao-executive-chair",
      asin: "B0F4QXKWZ9",
      category: "office",
      featured: true,
      deal: true,
      price: 914,
      originalPrice: 1499,
      rating: 4.3,
      reviews: 180,
      badge: { ar: "خصم 39%", en: "39% off", tone: "accent" },
      title: {
        ar: "كرسي مكتب تنفيذي مريح Efomao Big & Tall",
        en: "Efomao Big & Tall Executive Office Chair"
      },
      description: {
        ar: "مقعد واسع مبطن مع مسند ظهر قابل للإمالة من 90° إلى 135° ومسند قدم مدمج لساعات العمل الطويلة.",
        en: "Wide cushioned seating with 90°–135° recline and an extendable footrest built for long desk hours."
      },
      highlights: {
        ar: [
          "مسند ظهر يميل حتى 135° مع مسند قدم قابل للسحب للاستراحة.",
          "تصميم واسع ومتين يتحمل ساعات العمل المكتبي الطويلة براحة.",
          "توفير مباشر قدره 585 ر.س مقارنة بالسعر السابق."
        ],
        en: [
          "Reclines smoothly from 90° to 135° with a pull-out footrest for breaks.",
          "Spacious padded frame crafted for comfortable full-day desk sessions.",
          "Direct 585 SAR savings below its previous retail listing."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71wZWHZH-CL._AC_SF226,226_QL85_.jpg",
      addedAt: "2026-12-27T09:40:00Z",
      expiresAt: "2027-01-09T20:59:59Z"
    },
    {
      id: "qv-skin-care-cream-100g",
      asin: "B009F72YUI",
      category: "beauty",
      featured: true,
      deal: true,
      price: 29,
      originalPrice: 86.25,
      rating: 4.3,
      reviews: 12581,
      badge: { ar: "خصم 66%", en: "66% off", tone: "accent" },
      title: {
        ar: "كريم كيو في المرطب للعناية بالبشرة الجافة والحساسة (100 جم)",
        en: "QV Skin Care Moisturising Cream (100g)"
      },
      description: {
        ar: "تركيبة لطيفة خالية من العطور لترطيب البشرة الجافة والحساسة وحفظ الرطوبة طوال اليوم.",
        en: "Gentle fragrance-free daily cream designed to lock moisture into dry and sensitive skin."
      },
      highlights: {
        ar: [
          "حجم 100 جم عملي للسفر والحقيبة اليومية وسريع الامتصاص.",
          "خالٍ من العطور والألوان الصناعية ومناسب للبشرة الحساسة.",
          "خصم استثنائي بنسبة 66% يوفر 57.25 ر.س مقارنة بالسعر السابق."
        ],
        en: [
          "Compact 100g travel-friendly tube suitable for daily on-the-go care.",
          "Fragrance- and color-free formula tailored for dry, sensitive skin.",
          "Deep 66% markdown saving 57.25 SAR below the previous retail price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/61pScs5dtQL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T14:45:00Z",
      expiresAt: "2027-01-05T20:59:59Z"
    },
    {
      id: "asus-tuf-vg279qm5a-27-240hz",
      asin: "B0GF9GP9B7",
      category: "tech",
      featured: true,
      deal: true,
      price: 499,
      originalPrice: 825,
      rating: 4.2,
      reviews: 114,
      badge: { ar: "خصم 40%", en: "40% off", tone: "accent" },
      title: {
        ar: "شاشة ألعاب ASUS TUF Gaming مقاس 27 بوصة FHD بتردد 240Hz",
        en: "ASUS TUF Gaming Series 5 27\" FHD 240Hz Fast IPS Monitor"
      },
      description: {
        ar: "لوحة Fast IPS سريعة بتردد 240 هرتز وزمن استجابة 0.3 مللي ثانية مع دعم G-SYNC وFreeSync.",
        en: "27-inch Fast IPS gaming display with 240Hz refresh rate, 0.3ms response time, G-SYNC and FreeSync."
      },
      highlights: {
        ar: [
          "تردد 240Hz واستجابة 0.3ms لحركة فائقة السلاسة في الألعاب التنافسية.",
          "دعم NVIDIA G-SYNC وAMD FreeSync Premium لمنع تقطّع الصورة.",
          "خصم 40% يوفر 326 ر.س مقارنة بالسعر السابق."
        ],
        en: [
          "240Hz refresh rate and 0.3ms response time deliver ultra-fluid motion.",
          "Supports both NVIDIA G-SYNC and AMD FreeSync Premium tear-free sync.",
          "Saves 326 SAR (40% off) compared with the previous list price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/61iSM33bpsL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T14:47:00Z",
      expiresAt: "2027-01-06T20:59:59Z"
    },
    {
      id: "efomao-leather-chair-gray",
      asin: "B0B127CVGF",
      category: "office",
      featured: true,
      deal: true,
      price: 868.99,
      originalPrice: 1399,
      rating: 4.4,
      reviews: 4739,
      badge: { ar: "خصم 38%", en: "38% off", tone: "accent" },
      title: {
        ar: "كرسي مكتب تنفيذي جلد Efomao مع مسند قدم ودعم قطني (رمادي)",
        en: "Efomao Executive Leather Office Chair with Footrest (Gray)"
      },
      description: {
        ar: "كرسي مكتبي مريح بارتفاع قابل للتعديل ودعم لأسفل الظهر مع مسند قدم مدمج وهيكل معدني متين.",
        en: "Adjustable ergonomic executive chair featuring lumbar support, extendable footrest, and sturdy metal base."
      },
      highlights: {
        ar: [
          "تقييم مرتفع (4.4 من أكثر من 4,700 مراجعة) لراحة العمل والألعاب.",
          "دعم قطني مدمج ومسند قدم قابل للسحب للاستراحة بين الجلسات.",
          "خصم 38% يوفر 530 ر.س مقارنة بالسعر السابق."
        ],
        en: [
          "Proven 4.4 rating backed by over 4,700 buyer reviews.",
          "Built-in lumbar cushion and pull-out footrest for long work sessions.",
          "Major 38% discount saving 530 SAR off the previous listing."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71uHKIRKl1L._AC_SL1000_.jpg",
      addedAt: "2026-12-29T14:49:00Z",
      expiresAt: "2027-01-07T20:59:59Z"
    },
    {
      id: "baseus-mini-tire-inflator",
      asin: "B09TRNM4M3",
      category: "automotive",
      featured: true,
      deal: true,
      price: 123.9,
      originalPrice: 198,
      rating: 4.4,
      reviews: 860,
      badge: { ar: "خصم 37%", en: "37% off", tone: "accent" },
      title: {
        ar: "منفاخ إطارات سيارة رقمي محمول Baseus مع إضاءة LED وكابل 3 متر",
        en: "Baseus Portable Digital Car Tire Inflator with LED Light"
      },
      description: {
        ar: "ضاغط هواء رقمي ذكي مدمج لسياراتك مع شاشة قياس ضغط PSI وتوقف تلقائي وإضاءة طوارئ.",
        en: "Compact 12V digital air compressor with PSI auto-shutoff display, built-in LED light, and 3m cable."
      },
      highlights: {
        ar: [
          "قياس ضغط رقمي دقيق وتوقف تلقائي عند الوصول للضغط المحدد.",
          "كابل بطول 3 متر وإضاءة LED مدمجة لسهولة الاستخدام الليلي.",
          "توفير مباشر قدره 74.10 ر.س (خصم 37%)."
        ],
        en: [
          "Accurate digital PSI readout with automatic shutoff protection.",
          "3-meter power cord and integrated LED flashlight for roadside ease.",
          "Direct 74.10 SAR savings (37% off) versus prior listing price."
        ]
      },
      image: "assets/img/item-inflator.png",
      addedAt: "2026-12-29T14:51:00Z",
      expiresAt: "2027-01-05T20:59:59Z"
    },
    {
      id: "efomao-fabric-pocket-spring-chair",
      asin: "B0FWY4Z964",
      category: "office",
      featured: false,
      deal: true,
      price: 968.99,
      originalPrice: 1499,
      rating: 3.8,
      reviews: 197,
      badge: { ar: "خصم 35%", en: "35% off", tone: "accent" },
      title: {
        ar: "كرسي مكتب قماش للمقاسات الكبيرة Efomao بوسادة نوابض ومسند قدم",
        en: "Efomao Big & Tall Fabric Pocket-Spring Office Chair"
      },
      description: {
        ar: "وسادة مقعد سميكة بنوابض جيبية مريحة بسمك 14.5 سم وقماش متنفّس وإمالة 130° بسعة 180 كجم.",
        en: "Breathable fabric big-and-tall chair with 14.5cm pocket-spring cushion, 130° recline, and 180kg capacity."
      },
      highlights: {
        ar: [
          "مقعد بنوابض جيبية بمستوى المراتب وسمك 14.5 سم لتقليل الضغط.",
          "خامة قماش رمادية تسمح بالتهوية وتناسب أجواء المكاتب الدافئة.",
          "خصم 35% يوفر 530 ر.س عن السعر السابق."
        ],
        en: [
          "14.5cm pocket-spring cushion provides mattress-like all-day support.",
          "Breathable gray fabric upholstery stays cooler during long hours.",
          "Saves 530 SAR (35% off) compared with the previous list price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71N98CupS8L._AC_SL1000_.jpg",
      addedAt: "2026-12-29T14:53:00Z",
      expiresAt: "2027-01-08T20:59:59Z"
    },
    {
      id: "philips-daily-coffee-maker-hd7461",
      asin: "B00R04CAH0",
      category: "home",
      featured: true,
      deal: true,
      price: 215.59,
      originalPrice: 284,
      rating: 4.2,
      reviews: 1420,
      badge: { ar: "خصم 24%", en: "24% off", tone: "accent" },
      title: {
        ar: "ماكينة تحضير القهوة المقطرة Philips Daily Collection سعة 1.2 لتر",
        en: "Philips Daily Collection 1.2L Drip Coffee Maker (HD7461/20)"
      },
      description: {
        ar: "ماكينة قهوة عملية بفوهة Aroma Twister لمزج النكهة وإيقاف تلقائي وإبريق زجاجي سعة 1.2 لتر.",
        en: "1.2L filter coffee maker featuring Aroma Twister circulation, drip-stop spout, and auto shut-off."
      },
      highlights: {
        ar: [
          "فوهة Aroma Twister توزع القهوة داخل الإبريق لنكهة متوازنة من أول كوب.",
          "سعة 1.2 لتر تكفي حتى 15 كوبًا صغيرًا مع أجزاء قابلة للغسل في غسالة الصحون.",
          "توفير 68.41 ر.س (خصم 24%) عن السعر السابق."
        ],
        en: [
          "Aroma Twister nozzle circulates coffee for consistent flavor in every cup.",
          "1.2L glass carafe brews up to 15 small cups with dishwasher-safe parts.",
          "Saves 68.41 SAR (24% off) compared to the previous list price."
        ]
      },
      image: "assets/img/item-coffeemaker.png",
      addedAt: "2026-12-29T14:55:00Z",
      expiresAt: "2027-01-06T20:59:59Z"
    },
    {
      id: "lontek-foldable-incline-treadmill",
      asin: "B0H6L99VCW",
      category: "fitness",
      featured: true,
      deal: true,
      price: 999.98,
      originalPrice: 1299.99,
      rating: 4.1,
      reviews: 1944,
      badge: { ar: "خصم 23%", en: "23% off", tone: "accent" },
      title: {
        ar: "جهاز سير ومشي منزلي قابل للطي بميل 16% ومحرك 3.0 حصان",
        en: "Foldable Home Treadmill with 16% Incline & 3.0HP Motor"
      },
      description: {
        ar: "جهاز مشي هادئ للمنزل والمكتب بسرعة تصل إلى 12 كم/ساعة وزاوية ميل 16% وتحمّل حتى 181 كجم.",
        en: "Quiet folding treadmill reaching 12km/h with 16% incline, 3.0HP motor, and 181kg max load."
      },
      highlights: {
        ar: [
          "محرك 3.0 حصان منخفض الضوضاء مناسب للمنزل والمكتب دون إزعاج.",
          "قابل للطي بسهولة للتخزين مع زاوية ميل 16% لحرق سعرات أعلى.",
          "خصم 23% يوفر 300 ر.س مقارنة بالسعر السابق."
        ],
        en: [
          "Low-noise 3.0HP motor built for apartments and home-office walks.",
          "Compact foldable frame with 16% incline for higher-intensity workouts.",
          "Direct 300 SAR discount (23% off) below the prior listing price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/71INVq2hrlL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T14:57:00Z",
      expiresAt: "2027-01-10T20:59:59Z"
    },
    {
      id: "anker-powercore-iii-10k",
      asin: "B09P8T5LCL",
      category: "tech",
      featured: true,
      deal: true,
      price: 115,
      originalPrice: 149,
      rating: 4.5,
      reviews: 3200,
      badge: { ar: "خصم 23%", en: "23% off", tone: "accent" },
      title: {
        ar: "باور بانك أنكر PowerCore III النحيف بسعة 10,000mAh ومنفذ USB-C PD",
        en: "Anker PowerCore III 10K Slim 10,000mAh Portable Charger"
      },
      description: {
        ar: "بطارية متنقلة نحيفة وخفيفة من أنكر بمنفذي USB-A ومنفذ شحن سريع USB-C PD للاستخدام اليومي والسفر.",
        en: "Slim pocket-ready 10,000mAh power bank with dual USB-A outputs and fast USB-C PD input."
      },
      highlights: {
        ar: [
          "تصميم نحيف وخفيف سهل الحمل في الجيب أو الحقيبة اليومية.",
          "سعة 10,000mAh مع منظومة الحماية المتعددة من أنكر PowerIQ.",
          "خصم 23% يوفر 34 ر.س عن السعر المرجعي المعتاد."
        ],
        en: [
          "Ultra-slim chassis slips effortlessly into pockets and travel bags.",
          "10,000mAh capacity backed by Anker PowerIQ and MultiProtect safety.",
          "Saves 34 SAR (23% off) relative to its standard retail price."
        ]
      },
      image: "assets/img/item-powerbank.png",
      addedAt: "2026-12-29T14:59:00Z",
      expiresAt: "2027-01-07T20:59:59Z"
    },
    {
      id: "asus-rog-oled-xg27aqwmg",
      asin: "B0FP152SJW",
      category: "tech",
      featured: true,
      deal: true,
      price: 1949,
      originalPrice: 2499,
      rating: 3.9,
      reviews: 347,
      badge: { ar: "خصم 22%", en: "22% off", tone: "accent" },
      title: {
        ar: "شاشة ألعاب ASUS ROG Strix مقاس 26.5 بوصة QHD Tandem OLED بتردد 280Hz",
        en: "ASUS ROG Strix XG27AQWMG 26.5\" QHD 280Hz OLED Gaming Monitor"
      },
      description: {
        ar: "شاشة ألعاب رائدة بلوحة Tandem OLED لامعة TrueBlack وتردد 280 هرتز واستجابة 0.03ms لأجهزة PC وPS5 وXbox.",
        en: "Flagship 26.5\" QHD Tandem OLED monitor featuring 280Hz, 0.03ms response, DisplayHDR 500, and G-SYNC."
      },
      highlights: {
        ar: [
          "لوحة Tandem OLED بتباين أسود حقيقي واستجابة شبه لحظية 0.03ms.",
          "دقة QHD وتردد 280Hz مثالية لأجهزة الحاسب وPS5 وXbox.",
          "توفير ضخم قدره 550 ر.س (خصم 22%)."
        ],
        en: [
          "TrueBlack Tandem OLED panel delivers infinite contrast and 0.03ms speed.",
          "QHD resolution at 280Hz built for competitive PC, PS5, and Xbox play.",
          "Substantial 550 SAR savings (22% off) versus the previous listing."
        ]
      },
      image: "https://m.media-amazon.com/images/I/91UlQpj-YkL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T15:01:00Z",
      expiresAt: "2027-01-11T20:59:59Z"
    },
    {
      id: "philips-airfryer-2000-na220",
      asin: "B0D95VM5NK",
      category: "home",
      featured: true,
      deal: true,
      price: 322.15,
      originalPrice: 399,
      rating: 4.6,
      reviews: 940,
      badge: { ar: "خصم 19%", en: "19% off", tone: "accent" },
      title: {
        ar: "قلاية هوائية فيليبس السلسلة 2000 سعة 4.2 لتر مع نافذة طهي وشاشة لمس",
        en: "Philips 2000 Series 4.2L Touchscreen Airfryer with Cooking Window"
      },
      description: {
        ar: "قلاية هوائية بقدرة 1500 واط وتقنية RapidAir مع نافذة شفافة لمتابعة الطعام وتطبيق HomeID للوصفات.",
        en: "1500W RapidAir air fryer with 4.2L basket, see-through cooking window, touchscreen, and HomeID app."
      },
      highlights: {
        ar: [
          "نافذة طهي شفافة تتيح متابعة التحمير دون فتح السلة وفقدان الحرارة.",
          "تقنية RapidAir تطهو الطعام بدهون أقل حتى 90% وبقدرة 1500 واط.",
          "توفير 76.85 ر.س (خصم 19%) مقارنة بالسعر السابق."
        ],
        en: [
          "Transparent window lets you check progress without opening the basket.",
          "1500W RapidAir circulation crisps food with up to 90% less fat.",
          "Saves 76.85 SAR (19% off) below the standard retail price."
        ]
      },
      image: "assets/img/item-airfryer.png",
      addedAt: "2026-12-29T15:03:00Z",
      expiresAt: "2027-01-08T20:59:59Z"
    },
    {
      id: "asus-tuf-vg249qm5a-24-240hz",
      asin: "B0FXMQWXC1",
      category: "tech",
      featured: false,
      deal: true,
      price: 399,
      originalPrice: 469,
      rating: 4.4,
      reviews: 195,
      badge: { ar: "خصم 15%", en: "15% off", tone: "accent" },
      title: {
        ar: "شاشة ألعاب ASUS TUF Gaming مقاس 23.8 بوصة FHD بتردد 240Hz واستجابة 0.3ms",
        en: "ASUS TUF Gaming Series 5 23.8\" FHD 240Hz Gaming Monitor"
      },
      description: {
        ar: "خيار اقتصادي متميز للاعبين بشاشة Fast IPS مقاس 23.8 بوصة وتغطية ألوان sRGB 99% وتردد 240Hz.",
        en: "Value-packed 23.8\" Fast IPS 240Hz gaming monitor with 0.3ms response time and 99% sRGB color."
      },
      highlights: {
        ar: [
          "حجم 23.8 بوصة مثالي للمكاتب الصغيرة مع تردد 240Hz حقيقي.",
          "تغطية ألوان 99% sRGB وزمن استجابة 0.3ms للوضوح السريع.",
          "سعر اقتصادي بعد خصم 15% بتوفير 70 ر.س."
        ],
        en: [
          "Compact 23.8\" footprint delivering true 240Hz competitive refresh rate.",
          "99% sRGB color coverage paired with crisp 0.3ms motion clarity.",
          "Saves 70 SAR (15% off) compared with the previous list price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/41kAB3fvQkL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T15:05:00Z",
      expiresAt: "2027-01-12T20:59:59Z"
    },
    {
      id: "jw-pei-lucia-classic-handbag",
      asin: "B0DWF4J3B9",
      category: "fashion",
      featured: true,
      deal: true,
      price: 358.7,
      originalPrice: 422,
      rating: 4.1,
      reviews: 143,
      badge: { ar: "خصم 15%", en: "15% off", tone: "accent" },
      title: {
        ar: "حقيبة يد كلاسيكية للنساء JW PEI Lucia بتصميم عصري أنيق",
        en: "JW PEI Lucia Classic Women's Top-Handle Handbag"
      },
      description: {
        ar: "شنطة يد نسائية أنيقة بتصميم كلاسيكي من جيه دبليو بي اي اي تناسب الإطلالات اليومية والمناسبات.",
        en: "Structured classic top-handle handbag from JW PEI crafted for clean everyday and evening styling."
      },
      highlights: {
        ar: [
          "تصميم كلاسيكي راقٍ وسهل التنسيق مع الأزياء اليومية والرسمية.",
          "حجم عملي متوازن لحمل الأساسيات اليومية بأناقة.",
          "خصم 15% يوفر 63.30 ر.س عن السعر السابق."
        ],
        en: [
          "Timeless structured silhouette pairs effortlessly with casual or formal looks.",
          "Balanced everyday compartment fits daily essentials comfortably.",
          "Saves 63.30 SAR (15% off) compared to its previous price."
        ]
      },
      image: "https://m.media-amazon.com/images/I/61JWsDqlWEL._AC_SL1000_.jpg",
      addedAt: "2026-12-29T15:07:00Z",
      expiresAt: "2027-01-06T20:59:59Z"
    },
    {
      id: "apple-earpods-usbc",
      asin: "B0DD413Q9J",
      category: "tech",
      featured: true,
      deal: false,
      price: 79,
      originalPrice: null,
      rating: 4.5,
      reviews: 1101,
      badge: { ar: "الأكثر مبيعًا", en: "Bestseller", tone: "dark" },
      title: {
        ar: "سماعات Apple EarPods بمنفذ USB-C",
        en: "Apple EarPods (USB-C)"
      },
      description: {
        ar: "تصميم مريح داخل الأذن مع ميكروفون واضح وتحكم مدمج بالصوت والمكالمات دون الحاجة للشحن.",
        en: "Comfortable wired fit with a clear built-in mic and inline controls — zero charging required."
      },
      highlights: {
        ar: [
          "توصيل فوري عبر USB-C مع هواتف iPhone الحديثة وأجهزة iPad وMac.",
          "ميكروفون سلكي واضح جدًا للمكالمات والاجتماعات اليومية.",
          "لا تحتاج شحنًا أو اقتران Bluetooth — عملية دائمًا في الحقيبة."
        ],
        en: [
          "Plug-and-play USB-C connection for modern iPhone, iPad, and Mac devices.",
          "Consistently crisp wired microphone for calls and online meetings.",
          "Zero batteries or pairing headaches — ready whenever you need them."
        ]
      },
      image: "https://m.media-amazon.com/images/I/31F-shG0yAL._AC_.jpg",
      addedAt: "2026-12-27T08:00:00Z",
      expiresAt: null
    },
    {
      id: "fujifilm-instax-mini-10",
      asin: "B0000AISMR",
      category: "tech",
      featured: true,
      deal: false,
      price: 35,
      originalPrice: null,
      rating: 4.5,
      reviews: 227660,
      badge: { ar: "رائج جدًا", en: "Trending", tone: "dark" },
      title: {
        ar: "فيلم فوري Fujifilm instax Mini (10 صور)",
        en: "Fujifilm instax Mini Instant Film (10 Exposures)"
      },
      description: {
        ar: "عبوة 10 صور فورية بألوان مشرقة متوافقة مع كاميرات instax Mini لتوثيق اللحظات والذكريات فورًا.",
        en: "10 crisp, vibrant instant prints compatible with all instax Mini cameras for quick keepsakes."
      },
      highlights: {
        ar: [
          "تقييم مرتفع عبر أكثر من 227 ألف مراجعة عالميًا.",
          "متوافق مع جميع كاميرات سلسلة instax Mini والطابعات الفورية.",
          "حجم عملي مثالي للهدايا والألبومات والمناسبات."
        ],
        en: [
          "Battle-tested favorite backed by over 227,000 customer reviews.",
          "Works with every instax Mini camera and compatible pocket printer.",
          "Credit-card sized glossy prints ideal for albums and gifting."
        ]
      },
      image: "assets/img/item-instax.jpg",
      addedAt: "2026-12-27T08:05:00Z",
      expiresAt: null
    },
    {
      id: "alfanar-extension-3",
      asin: "B09X5J7R6T",
      category: "home",
      featured: true,
      deal: false,
      price: 39.29,
      originalPrice: null,
      rating: 4.6,
      reviews: 1453,
      badge: { ar: "الأعلى تقييمًا", en: "Top rated", tone: "success" },
      title: {
        ar: "توصيلة كهربائية الفنار 13 أمبير (3 مخارج)",
        en: "alfanar 13A Extension Cord (3 Sockets)"
      },
      description: {
        ar: "توصيلة كهربائية موثوقة بثلاثة مخارج وحماية من زيادة الحمل مناسبة للاستخدام المنزلي والمكتبي اليومي.",
        en: "Reliable 3-socket power strip with overload protection designed for safe home and desk use."
      },
      highlights: {
        ar: [
          "علامة محلية معروفة باعتمادية الأمان والجودة في المنازل السعودية.",
          "حماية مدمجة من التحميل الزائد مع مفتاح تحكم واضح.",
          "مثالية لتشغيل أجهزة المكتب أو غرفة المعيشة بأمان."
        ],
        en: [
          "Trusted Saudi brand known for dependable home electrical safety.",
          "Built-in overload protection paired with a sturdy master switch.",
          "Great everyday fit for living room corners and workstation setups."
        ]
      },
      image: "assets/img/item-extension.png",
      addedAt: "2026-12-27T08:10:00Z",
      expiresAt: null
    },
    {
      id: "loreal-elvive-oil-100",
      asin: "B07MTYJXLS",
      category: "beauty",
      featured: true,
      deal: false,
      price: 29.95,
      originalPrice: null,
      rating: 4.6,
      reviews: 1304,
      badge: { ar: "الأعلى تقييمًا", en: "Top rated", tone: "success" },
      title: {
        ar: "سيروم زيت الشعر L'Oréal Elvive Extraordinary Oil (100 مل)",
        en: "L'Oréal Paris Elvive Extraordinary Oil Serum (100ml)"
      },
      description: {
        ar: "زيت خفيف بتركيبة مغذية يمنح الشعر لمعانًا ونعومة ويحمي من الجفاف والحرارة دون إثقال.",
        en: "Lightweight nourishing hair oil that tames frizz, boosts shine, and shields against heat without residue."
      },
      highlights: {
        ar: [
          "تركيبة خفيفة غير دهنية مناسبة للاستخدام قبل أو بعد التصفيف.",
          "يخفف الهيشان ويمنح لمعانًا ناعمًا يدوم خلال اليوم.",
          "عبوة 100 مل تدوم طويلًا بسعر اقتصادي أقل من 30 ر.س."
        ],
        en: [
          "Non-greasy lightweight blend suited for damp or dry styling.",
          "Smooths frizz and leaves a natural glossy finish all day.",
          "100ml bottle delivers lasting value under 30 SAR."
        ]
      },
      image: "https://images-eu.ssl-images-amazon.com/images/I/511R1bI-0hL._AC_UL600_SR600,400_.jpg",
      addedAt: "2026-12-27T08:15:00Z",
      expiresAt: null
    },
    {
      id: "qv-cream-500g",
      asin: "B01AVQUFUW",
      category: "beauty",
      featured: true,
      deal: false,
      price: 70,
      originalPrice: null,
      rating: 4.2,
      reviews: 12495,
      badge: { ar: "اختيار عائلي", en: "Family pick", tone: "dark" },
      title: {
        ar: "كريم مرطب للبشرة الجافة QV Cream بضغاط (500 جم)",
        en: "QV Cream Moisturiser Pump (500g)"
      },
      description: {
        ar: "ترطيب يومي غني وخالٍ من العطور مناسب للبشرة الجافة والحساسة مع عبوة ضغاط عملية للمنزل.",
        en: "Fragrance-free daily hydration tailored for dry and sensitive skin in an easy-use family pump bottle."
      },
      highlights: {
        ar: [
          "خالٍ من العطور ومناسب للبشرة الحساسة والجافة لجميع أفراد العائلة.",
          "عبوة ضغاط عملية بسعة 500 جم تقلل الفوضى وسهلة الاستخدام يوميًا.",
          "موثوق لدى أكثر من 12 ألف مراجع في قوائم العناية بالبشرة."
        ],
        en: [
          "Fragrance-free formula gentle enough for sensitive, dry skin.",
          "Convenient 500g pump dispenser built for daily family routines.",
          "Backed by over 12,000 skincare shopper ratings."
        ]
      },
      image: "assets/img/item-qv.jpg",
      addedAt: "2026-12-27T08:20:00Z",
      expiresAt: null
    },
    {
      id: "nivea-hyaluron-625",
      asin: "B07P8P7ZX6",
      category: "beauty",
      featured: false,
      deal: false,
      price: 26.46,
      originalPrice: null,
      rating: 4.4,
      reviews: 4202,
      badge: { ar: "اختيار شائع", en: "Popular", tone: "dark" },
      title: {
        ar: "لوشن الجسم NIVEA بالهيالورونيك (625 مل)",
        en: "NIVEA Hyaluron Moisturising Body Lotion (625ml)"
      },
      description: {
        ar: "لوشن سريع الامتصاص بحمض الهيالورونيك لترطيب عميق يدوم طويلًا بحجم اقتصادي.",
        en: "Fast-absorbing body lotion enriched with hyaluronic acid for lasting hydration in a generous size."
      },
      highlights: {
        ar: [
          "سريع الامتصاص لا يترك إحساسًا لزجًا بعد الاستخدام.",
          "مدعّم بحمض الهيالورونيك لترطيب عميق يدوم طويلًا.",
          "حجم عائلي كبير 625 مل بسعر اقتصادي ممتاز."
        ],
        en: [
          "Quick-absorbing texture that avoids sticky residue.",
          "Enriched with hyaluronic acid for deep everyday moisture.",
          "Generous 625ml pump bottle at a budget-friendly price."
        ]
      },
      image: "https://images-eu.ssl-images-amazon.com/images/I/61k-9YsumtL._AC_UL600_SR600,400_.jpg",
      addedAt: "2026-12-27T08:25:00Z",
      expiresAt: null
    },
    {
      id: "garnier-avocado-shampoo",
      asin: "B0CM9Z3SQC",
      category: "beauty",
      featured: false,
      deal: false,
      price: 19.95,
      originalPrice: null,
      rating: 4.4,
      reviews: 1997,
      badge: { ar: "قيمة ممتازة", en: "Great value", tone: "success" },
      title: {
        ar: "شامبو Garnier Ultra Doux بالأفوكادو والشيا (1000 مل)",
        en: "Garnier Ultra Doux Avocado & Shea Shampoo (1000ml)"
      },
      description: {
        ar: "شامبو مغذٍ للشعر الجاف أو المتجعد بزيت الأفوكادو وزبدة الشيا في عبوة لتر كاملة.",
        en: "Nourishing shampoo with avocado oil and shea butter for dry hair, sized in a value 1L bottle."
      },
      highlights: {
        ar: [
          "عبوة لتر كاملة (1000 مل) بسعر أقل من 20 ر.س.",
          "مغذٍ بزيت الأفوكادو وزبدة الشيا لتنعيم الشعر الجاف.",
          "مثالي للاستخدام اليومي وللعائلات."
        ],
        en: [
          "Full 1-liter family bottle priced under 20 SAR.",
          "Infused with avocado oil and shea butter to soften dry hair.",
          "Balanced daily value with strong repeat-buyer ratings."
        ]
      },
      image: "https://images-eu.ssl-images-amazon.com/images/I/51k1B2Yz9XL._AC_UL600_SR600,400_.jpg",
      addedAt: "2026-12-27T08:30:00Z",
      expiresAt: null
    },
    {
      id: "huawei-band-11",
      asin: "B0GKRGHNQ1",
      category: "fitness",
      featured: true,
      deal: false,
      price: 149,
      originalPrice: null,
      rating: 4.5,
      reviews: 1067,
      badge: { ar: "لياقة ذكية", en: "Smart pick", tone: "success" },
      title: {
        ar: "سوار اللياقة الذكي HUAWEI Band 11",
        en: "HUAWEI Band 11 Fitness Tracker"
      },
      description: {
        ar: "تصميم نحيف وخفيف لتتبع النوم والنشاط البدني والمؤشرات الصحية طوال اليوم مع توافق iOS وAndroid.",
        en: "Ultra-slim everyday wearable with sleep tracking, all-day health monitoring, and iOS/Android support."
      },
      highlights: {
        ar: [
          "وزن خفيف وتصميم نحيف مريح للارتداء أثناء النوم والتمرين.",
          "يتتبع الخطوات ومعدل النبض وجودة النوم على مدار اليوم.",
          "متوافق مع أجهزة iPhone وAndroid بتكلفة أقل من الساعات الذكية الكبيرة."
        ],
        en: [
          "Featherlight slim band built for 24/7 sleep and workout comfort.",
          "Tracks steps, heart rate, and sleep stages throughout the day.",
          "Compatible with both iOS and Android at a fraction of smartwatch cost."
        ]
      },
      image: "assets/img/item-band.jpg",
      addedAt: "2026-12-27T08:35:00Z",
      expiresAt: null
    },
    {
      id: "niyikow-hand-grip",
      asin: "B0838G23M1",
      category: "fitness",
      featured: false,
      deal: false,
      price: 11,
      originalPrice: null,
      rating: 4.3,
      reviews: 4000,
      badge: { ar: "سعر اقتصادي", en: "Budget pick", tone: "dark" },
      title: {
        ar: "مقوي قبضة اليد القابل للتعديل NIYIKOW",
        en: "NIYIKOW Adjustable Hand Grip Strengthener"
      },
      description: {
        ar: "أداة عملية لتقوية اليد والساعد مع مقاومة قابلة للتعديل وحجم مدمج يناسب المنزل أو المكتب.",
        en: "Compact adjustable-resistance grip trainer for forearm strength at home, at the gym, or by your desk."
      },
      highlights: {
        ar: [
          "مقاومة قابلة للتدرّج تناسب المبتدئين والمتقدمين.",
          "مقابض مريحة وحجم صغير سهل الحمل في الجيب أو الحقيبة.",
          "سعر رمزي 11 ر.س مع أكثر من 4 آلاف تقييم."
        ],
        en: [
          "Dial-adjustable resistance fits beginners through daily lifters.",
          "Ergonomic non-slip grip compact enough for any desk drawer or bag.",
          "Only 11 SAR with 4,000+ verified shopper ratings."
        ]
      },
      image: "assets/img/item-handgrip.png",
      addedAt: "2026-12-27T08:40:00Z",
      expiresAt: null
    },
    {
      id: "double-a-paper-a4",
      asin: "B000OZEY3A",
      category: "office",
      featured: false,
      deal: false,
      price: 29,
      originalPrice: null,
      rating: 4.6,
      reviews: 4718,
      badge: { ar: "الأعلى تقييمًا", en: "Top rated", tone: "success" },
      title: {
        ar: "ورق طباعة Double A مقاس A4 (500 ورقة)",
        en: "Double A Copy Paper A4 (500 Sheets)"
      },
      description: {
        ar: "ورق طباعة عالي الجودة ناعم السطح يقلل من انحشار الطابعة ويمنح نصًا واضحًا على الوجهين.",
        en: "Smooth, jam-free A4 paper designed for crisp double-sided office and home printing."
      },
      highlights: {
        ar: [
          "ملمس ناعم وسمك ممتاز للطباعة على الوجهين بدون تشويش.",
          "يقلل احتمالية انحشار الورق في الطابعات المنزلية والمكتبية.",
          "تقييم 4.6 من أكثر من 4,700 مراجعة."
        ],
        en: [
          "Smooth high-opacity finish built for sharp double-sided prints.",
          "Engineered to minimize jams in home and office printers.",
          "4.6-star average across more than 4,700 reviews."
        ]
      },
      image: "https://images-na.ssl-images-amazon.com/images/P/B000OZEY3A.01.L.jpg",
      addedAt: "2026-12-27T08:45:00Z",
      expiresAt: null
    },
    {
      id: "nano-double-sided-tape",
      asin: "B089K5VM66",
      category: "office",
      featured: false,
      deal: false,
      price: 4,
      originalPrice: null,
      rating: 4.1,
      reviews: 1817,
      badge: { ar: "سعر اقتصادي", en: "Budget pick", tone: "dark" },
      title: {
        ar: "شريط لاصق نانو شفاف قابل للغسل وإعادة الاستخدام",
        en: "Washable Reusable Nano Double-Sided Tape"
      },
      description: {
        ar: "حل عملي لتثبيت الكوابل والإكسسوارات والسجاد دون ثقب الجدران أو ترك أثر لاصق.",
        en: "Practical no-drill silicone tape for securing cables, small decor, and mats without residue."
      },
      highlights: {
        ar: [
          "يُزال بسهولة دون ترك بقايا لاصقة على المكاتب والجدران.",
          "قابل للغسل بالماء وإعادة الاستخدام عدة مرات.",
          "حل اقتصادي ذكي بسعر 4 ر.س فقط."
        ],
        en: [
          "Peels away cleanly without leaving sticky marks on desks or walls.",
          "Rinse with water and air-dry to restore grip multiple times.",
          "Ultra-handy organizer staple at just 4 SAR."
        ]
      },
      image: "https://images-na.ssl-images-amazon.com/images/P/B089K5VM66.01.L.jpg",
      addedAt: "2026-12-27T08:50:00Z",
      expiresAt: null
    },
    {
      id: "skytouch-microfiber-towels",
      asin: "B0DKF7F996",
      category: "automotive",
      featured: true,
      deal: false,
      price: 13.9,
      originalPrice: null,
      rating: 4.5,
      reviews: 8174,
      badge: { ar: "قيمة ممتازة", en: "Great value", tone: "success" },
      title: {
        ar: "مناشف مايكروفايبر لتنظيف وتلميع السيارة SKY TOUCH",
        en: "SKY TOUCH Microfiber Car Cleaning Towels"
      },
      description: {
        ar: "مناشف عالية الامتصاص وناعمة على الطلاء لتجفيف وتنظيف السيارة من الداخل والخارج دون خدش.",
        en: "Soft, high-absorbency detailing cloths safe on paint and interior trim for streak-free finishes."
      },
      highlights: {
        ar: [
          "ألياف ناعمة وآمنة على طلاء السيارة والزجاج والشاشات الداخلية.",
          "قدرة امتصاص عالية لتجفيف سريع دون خطوط أو وبر.",
          "الأعلى شعبية في قسم السيارات بأكثر من 8,100 تقييم."
        ],
        en: [
          "Lint-free fibers safe on clear coat, glass, and cabin touchscreens.",
          "High absorbency cuts drying time after every wash.",
          "Automotive crowd favorite with 8,100+ buyer reviews."
        ]
      },
      image: "https://images-na.ssl-images-amazon.com/images/P/B0DKF7F996.01.L.jpg",
      addedAt: "2026-12-27T08:55:00Z",
      expiresAt: null
    },
    {
      id: "areon-car-freshener",
      asin: "B00INZWF5M",
      category: "automotive",
      featured: false,
      deal: false,
      price: 5.3,
      originalPrice: null,
      rating: 4.4,
      reviews: 12000,
      badge: { ar: "سعر اقتصادي", en: "Budget pick", tone: "dark" },
      title: {
        ar: "معطر سيارة معلق Areon",
        en: "Areon Hanging Car Air Freshener"
      },
      description: {
        ar: "معطر سيارة كلاسيكي برائحة منعشة تدوم طويلًا وسهل التعليق على المرآة الداخلية.",
        en: "Classic long-lasting hanging air freshener for a clean, pleasant cabin scent on daily drives."
      },
      highlights: {
        ar: [
          "رائحة منعشة ومتوازنة لا تسبب إزعاجًا في الرحلات اليومية.",
          "حجم خفيف وسهل التعليق بسعر 5.30 ر.س.",
          "أكثر من 12,000 تقييم إيجابي من المستخدمين."
        ],
        en: [
          "Balanced fresh scent suited for everyday commuting.",
          "Simple hanging design at an easy 5.30 SAR price.",
          "Over 12,000 shopper reviews globally."
        ]
      },
      image: "https://images-na.ssl-images-amazon.com/images/P/B00INZWF5M.01.L.jpg",
      addedAt: "2026-12-27T09:00:00Z",
      expiresAt: null
    },
    {
      id: "liqui-moly-injector-cleaner",
      asin: "B001CZKC3M",
      category: "automotive",
      featured: false,
      deal: false,
      price: 43.35,
      originalPrice: null,
      rating: 4.4,
      reviews: 6224,
      badge: null,
      title: {
        ar: "منظف بخاخات الوقود Liqui Moly (300 مل)",
        en: "Liqui Moly Fuel Injection Cleaner (300ml)"
      },
      description: {
        ar: "يساعد على إزالة الترسبات من نظام الوقود وتحسين استجابة المحرك وكفاءة الاستهلاك.",
        en: "Helps clear fuel-system deposits to support smoother engine response and efficient combustion."
      },
      highlights: {
        ar: [
          "علامة ألمانية متخصصة في العناية بالمحركات وأنظمة الوقود.",
          "يُضاف مباشرة إلى خزان الوقود بسهولة دون أدوات.",
          "موثوق بأكثر من 6,200 تقييم وتكرار شراء مستمر."
        ],
        en: [
          "German engineering specialty additive for fuel-injection care.",
          "Direct pour-in bottle requires zero tools or shop visit.",
          "Over 6,200 reviews from drivers maintaining smooth performance."
        ]
      },
      image: "https://images-na.ssl-images-amazon.com/images/P/B001CZKC3M.01.L.jpg",
      addedAt: "2026-12-27T09:05:00Z",
      expiresAt: null
    },
    {
      id: "showtop-drying-towel",
      asin: "B08GS6N8MF",
      category: "automotive",
      featured: false,
      deal: false,
      price: 13.9,
      originalPrice: null,
      rating: 4.2,
      reviews: 3474,
      badge: null,
      title: {
        ar: "منشفة تجفيف سيارة فائقة الامتصاص ShowTop",
        en: "ShowTop Microfiber Car Drying Towel"
      },
      description: {
        ar: "قماش مايكروفايبر كثيف لتجفيف سريع بعد غسيل السيارة وتقليل بقع الماء على الزجاج والبدن.",
        en: "Plush microfiber weave that absorbs water rapidly after washes to cut down on water spots."
      },
      highlights: {
        ar: [
          "نسيج كثيف يلتقط قطرات الماء بسرعة بعد الغسيل.",
          "قابلة للغسل وإعادة الاستخدام لعشرات المرات.",
          "سعر اقتصادي منافس لعدة غسيل السيارة المنزلية."
        ],
        en: [
          "Dense plush pile picks up water drops rapidly without scratching.",
          "Washable and reusable across dozens of weekend car washes.",
          "Affordable essential for any home detailing kit."
        ]
      },
      image: "https://images-na.ssl-images-amazon.com/images/P/B08GS6N8MF.01.L.jpg",
      addedAt: "2026-12-27T09:10:00Z",
      expiresAt: null
    },
    {
      id: "thermal-base-layer",
      asin: "B0H5WMNQVF",
      category: "fashion",
      featured: true,
      deal: false,
      price: 49.99,
      originalPrice: null,
      rating: 4.2,
      reviews: 850,
      badge: { ar: "رائج موسميًا", en: "Seasonal pick", tone: "dark" },
      title: {
        ar: "طقم ملابس حرارية داخلية قابلة للتنفس",
        en: "Breathable Thermal Underwear Base Layer"
      },
      description: {
        ar: "طقم شتوي مريح يحفظ دفء الجسم مع نسيج مرن يسمح بالتهوية للاستخدام اليومي أو السفر.",
        en: "Warm, breathable winter base layer with flexible comfort for chilly mornings and travel."
      },
      highlights: {
        ar: [
          "نسيج دافئ وخفيف تحت الملابس دون إحساس بالثقل.",
          "مناسب لأجواء الشتاء في المملكة والرحلات الباردة.",
          "سعر متوازن أقل من 50 ر.س."
        ],
        en: [
          "Warm, lightweight layering fabric that sits smoothly under outerwear.",
          "Well suited for cool desert nights and winter travel.",
          "Priced right under 50 SAR."
        ]
      },
      image: "assets/img/item-thermal.png",
      addedAt: "2026-12-27T09:15:00Z",
      expiresAt: null
    },
    {
      id: "infino-cotton-socks-5",
      asin: "B0CR7CPJDV",
      category: "fashion",
      featured: false,
      deal: false,
      price: 39.99,
      originalPrice: null,
      rating: 4.3,
      reviews: 1200,
      badge: { ar: "عبوة 5 أزواج", en: "5-pack", tone: "success" },
      title: {
        ar: "جوارب قطنية يومية infino (5 أزواج)",
        en: "infino Combed Cotton Socks (5 Pairs)"
      },
      description: {
        ar: "مجموعة 5 أزواج من الجوارب القطنية المريحة بألوان محايدة عملية تناسب العمل والرياضة.",
        en: "Everyday pack of 5 soft cotton crew socks in versatile neutral shades for work and casual wear."
      },
      highlights: {
        ar: [
          "قيمة عملية (حوالي 8 ر.س للزوج الواحد).",
          "ألوان محايدة يسهل تنسيقها مع الأحذية اليومية والرسمية.",
          "مريحة وتسمح بالتهوية طوال اليوم."
        ],
        en: [
          "Smart everyday value at roughly 8 SAR per pair.",
          "Neutral tones pair effortlessly with sneakers or dress shoes.",
          "Breathable cotton blend built for all-day wear."
        ]
      },
      image: "assets/img/item-socks.png",
      addedAt: "2026-12-27T09:20:00Z",
      expiresAt: null
    }
  ],

  i18n: {
    ar: {
      pageTitle: "تطبيق سوق ميكس | اختيارات وعروض Amazon.sa",
      metaDesc: "تطبيق سوق ميكس (PWA + Android): اكتشف وقارن واحفظ أفضل منتجات وعروض Amazon.sa بالريال السعودي بالعربية والإنجليزية.",
      brand: "سوق ميكس",
      brandSub: "تطبيق الاختيارات الذكية",
      langToggle: "English",
      langToggleAria: "Switch language to English",
      themeToDark: "الوضع الداكن",
      themeToLight: "الوضع الفاتح",
      themeToggleAria: "تبديل مظهر التطبيق",
      searchShortcutAria: "البحث في المنتجات",
      installBtnShort: "تثبيت",

      navHome: "الرئيسية",
      navDeals: "العروض",
      navExplore: "الكتالوج",
      navCompare: "المقارنة",
      navSaved: "حسابي",

      homeEyebrow: "مختارات اليوم · بالريال السعودي",
      homeTitle: "اختيارات تستحق وقتك وميزانيتك.",
      homeSubtitle: "نبحث، نرتّب، ونجمع لك منتجات عملية من Amazon.sa في تطبيق واحد سريع بدون ازدحام.",
      homeSearchPlaceholder: "ابحث عن سماعة، مكنسة، عناية، سيارة...",
      homeExploreBtn: "استكشف الكتالوج",
      homeDealsBtn: "تصفح العروض",
      spotlightKicker: "عرض اليوم الأبرز",
      spotlightSavings: (amt) => `وفّر ${amt}`,
      categoriesHeading: "تصفّح حسب الفئة",
      categoriesAllBtn: "الكل",
      trendingHeading: "الأكثر طلبًا الآن",
      trendingSub: "منتجات مجربة بتقييمات مرتفعة",
      budgetHeading: "اختيارات ذكية أقل من 50 ر.س",
      budgetSub: "عملية للمنزل والمكتب والسيارة بميزانية مريحة",
      seeAll: "عرض الكل",
      installBannerTitle: "ثبّت تطبيق سوق ميكس على جوالك",
      installBannerSub: "يعمل فورًا على iPhone كـ PWA وعلى Android كـ APK مباشر.",
      installBannerCta: "خيارات التثبيت",

      dealsTitle: "أبرز العروض والتخفيضات",
      dealsSub: "مقارنة شفافة بين السعر الحالي والسابق بالريال السعودي.",
      dealsTotalLabel: "إجمالي التوفير المتاح في العروض الحالية",
      dealsChipAll: "كل العروض",
      dealsChip35: "خصم 35% فأعلى",
      dealsChipUnder100: "أقل من 100 ر.س",
      dealsSavedTag: (amt) => `توفير ${amt}`,

      exploreTitle: "كتالوج سوق ميكس",
      exploreSub: "80 منتجًا وعرضًا منقّحًا ومرتبطًا مباشرة بصفحات Amazon.sa.",
      searchPlaceholder: "ابحث بالاسم أو الفئة أو الاستخدام...",
      sortLabel: "ترتيب المنتجات",
      sortFeatured: "مميز",
      sortRating: "الأعلى تقييمًا",
      sortReviews: "الأكثر مراجعة",
      sortPriceAsc: "السعر: الأقل أولًا",
      sortPriceDesc: "السعر: الأعلى أولًا",
      ratingLabel: "التقييم",
      ratingAll: "كل التقييمات",
      rating45: "4.5 فأعلى",
      rating43: "4.3 فأعلى",
      maxPriceLabel: "الحد الأعلى:",
      resetAll: "إعادة ضبط الكل",
      categoryFavs: "المفضلة",
      resultsCount: (n) => (n === 1 ? "منتج واحد" : n === 2 ? "منتجان" : n >= 3 && n <= 10 ? `${n} منتجات` : `${n} منتجًا`),
      reviewsShort: (n) => `${n.toLocaleString("en-US")} تقييم`,
      currency: "ر.س",
      emptyTitle: "لا توجد منتجات مطابقة",
      emptySub: "جرّب تعديل كلمات البحث أو إعادة ضبط الفلاتر لعرض جميع الاختيارات.",
      emptyFavTitle: "قائمة المفضلة فارغة حاليًا",
      emptyFavSub: "اضغط أيقونة القلب على أي منتج لحفظه والرجوع إليه وحساب الإجمالي.",

      compareTitle: "المقارنة الذكية",
      compareSub: (max) => `قارن حتى ${max} منتجات جنبًا إلى جنب لاختيار الأنسب لميزانيتك.`,
      compareClear: "مسح الكل",
      compareEmptyTitle: "ابدأ المقارنة في ثوانٍ",
      compareEmptySub: "أضف منتجين على الأقل لمشاهدة فرق السعر والتقييم والمزايا مباشرة.",
      compareQuickAdd: "إضافة سريعة للمقارنة",
      compareRowProduct: "المنتج",
      compareRowCategory: "التصنيف",
      compareRowPrice: "السعر",
      compareRowRating: "التقييم",
      compareRowHighlights: "أبرز النقاط",
      compareRowAction: "الانتقال",
      compareBestPrice: "أقل سعر",
      compareBestRating: "أعلى تقييم",
      compareRemove: "إزالة",
      compareOpenAmazon: "افتح في Amazon.sa",
      compareSwipeHint: "اسحب أفقيًا لمشاهدة جميع المنتجات المقارنة ↔",

      savedTitle: "قائمتي والتطبيق",
      savedSub: "منتجاتك المحفوظة، حاسبة الإجمالي، وتثبيت التطبيق على جهازك.",
      sharedListBanner: "تم فتح قائمة مختارات مشاركة معك وإضافتها إلى مفضلاتك.",
      savedEmptyTitle: "لم تحفظ منتجات بعد",
      savedEmptySub: "اضغط القلب على أي منتج لبناء قائمتك الخاصة وحساب قيمتها الإجمالية.",
      bundleTotalLabel: "إجمالي المنتجات المحفوظة",
      bundleItemsLabel: (n) => `${n} ${n === 1 ? "منتج" : n === 2 ? "منتجان" : "منتجات"}`,
      shareListWhatsApp: "مشاركة واتساب",
      copyListLink: "نسخ رابط القائمة",

      installCenterTitle: "تثبيت تطبيق سوق ميكس",
      installCenterSub: "استمتع بوصول سريع وتصفح دون اتصال من شاشتك الرئيسية.",
      installPwaTitle: "تطبيق الويب التقدمي (PWA)",
      installPwaDesc: "مثالي لـ iPhone وAndroid وسطح المكتب بدون متجر.",
      installPwaBtn: "تثبيت التطبيق الآن",
      installPwaInstalled: "التطبيق مثبّت بالفعل",
      iosGuideTitle: "التثبيت على iPhone / iPad (Safari)",
      iosStep1: "اضغط زر المشاركة (المربع مع السهم للأعلى) في شريط Safari.",
      iosStep2: "اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).",
      iosStep3: "اضغط «إضافة» وسيظهر تطبيق سوق ميكس كأيقونة مستقلة.",
      androidApkTitle: "تطبيق أندرويد الأصلي (APK)",
      androidApkDesc: "نسخة v1.0.1 · يعمل على Android 7.0+ (تصفح + دعم زر الرجوع).",
      androidApkBtn: "تحميل APK للأندرويد",

      prefsTitle: "إعدادات التطبيق",
      prefLangLabel: "لغة التطبيق",
      prefThemeLabel: "المظهر",

      suggestTitle: "اقترح منتجًا أو اطلب تنبيه سعر",
      suggestSub: "تبحث عن منتج معين في Amazon.sa؟ أرسله لنا لنراجعه ونضيفه للكتالوج.",
      suggestInputPlaceholder: "اسم المنتج أو رابط Amazon.sa...",
      suggestEmailPlaceholder: "بريدك الإلكتروني (اختياري)",
      suggestBtn: "إرسال الاقتراح",
      suggestError: "يرجى كتابة اسم المنتج أو رابطه.",
      suggestSuccess: "شكرًا! تم تسجيل اقتراحك بنجاح.",
      suggestOffline: "تم حفظ اقتراحك محليًا وسيُرسل عند الاتصال بالخادم.",

      newsTitle: "نشرة العروض الجديدة",
      newsSub: "بريد واحد مختصر عند توفر تخفيضات تستحق وقتك.",
      newsPlaceholder: "بريدك الإلكتروني",
      newsBtn: "اشتراك",
      newsError: "يرجى إدخال بريد إلكتروني صحيح.",
      newsSuccess: "شكرًا لاشتراكك! تم تسجيل بريدك بنجاح.",
      newsOffline: "تم حفظ اشتراكك محليًا في هذا الجهاز.",

      legalTitle: "الشفافية والسياسات",
      linkAbout: "من نحن",
      linkPrivacy: "سياسة الخصوصية",
      linkTerms: "الشروط وإفصاح الروابط التابعة",
      linkAdmin: "لوحة إدارة التطبيق (Admin)",
      footerCopyright: "© 2026 سوق ميكس · v1.5.4",
      footerDisclosure: "بصفتنا شريكًا في برنامج أمازون، نحقق عائدًا من عمليات الشراء المؤهلة دون أي تكلفة إضافية عليك.",

      sheetHighlightsTitle: "لماذا اخترناه؟",
      sheetAddFav: "حفظ في المفضلة",
      sheetSavedFav: "محفوظ في المفضلة",
      sheetAddCompare: "أضف للمقارنة",
      sheetInCompare: "في المقارنة",
      sheetShare: "مشاركة المنتج",
      sheetBuyAmazon: "عرض وشراء من Amazon.sa",
      sheetCloseAria: "إغلاق النافذة",

      cardDetails: "التفاصيل",
      cardCompare: "قارن",
      cardCompared: "مضاف",
      cardBuy: "أمازون",
      cardFavAddAria: "إضافة إلى المفضلة",
      cardFavRemoveAria: "إزالة من المفضلة",

      toastCopied: "تم النسخ بنجاح",
      toastFavAdded: "أُضيف إلى المفضلة",
      toastFavRemoved: "أُزيل من المفضلة",
      toastCompAdded: "أُضيف إلى المقارنة",
      toastCompRemoved: "أُزيل من المقارنة",
      toastCompMax: (n) => `يمكن مقارنة حتى ${n} منتجات فقط`,
      toastReset: "تمت إعادة ضبط جميع الفلاتر والترتيب",
      toastInstallIos: "للتثبيت على iPhone: اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية»",
      shareMessage: "شاهد اختيارات سوق ميكس من Amazon.sa:",
      shareListMessage: "قائمة مختاراتي على سوق ميكس:",
      whatsAppText: "واتساب",
      xText: "𝕏 إكس",
      closeText: "إغلاق",

      legal: {
        about: {
          title: "من نحن",
          body: `
            <p>تطبيق <strong>سوق ميكس</strong> نقطة بداية هادئة تساعد المتسوقين في المملكة العربية السعودية على الوصول السريع إلى منتجات عملية وموثوقة من <strong>Amazon.sa</strong> دون التشتت بين آلاف القوائم المكررة.</p>
            <h3>كيف نختار المنتجات؟</h3>
            <ul>
              <li>نراجع التقييمات والمراجعات الحقيقية والأسعار بالريال السعودي.</li>
              <li>نلخّص فائدة كل منتج في 3 نقاط واضحة باللغتين العربية والإنجليزية.</li>
              <li>نوفر مقارنة جانبية وحاسبة إجمالي وقوائم قابلة للمشاركة قبل الشراء.</li>
            </ul>
            <h3>التواصل</h3>
            <p>للاستفسارات أو اقتراح منتجات: <a href="mailto:hello@souqmix.example" style="color:var(--accent);text-decoration:underline;">hello@souqmix.example</a></p>
          `
        },
        privacy: {
          title: "سياسة الخصوصية",
          body: `
            <p>لا يتطلب استخدام تطبيق سوق ميكس إنشاء حساب، ولا يحتوي على أي أدوات تتبع إعلانية من جهات خارجية.</p>
            <h3>التخزين المحلي</h3>
            <ul>
              <li>نستخدم التخزين المحلي (<code>localStorage</code>) لحفظ اللغة، المظهر، المفضلة، وقائمة المقارنة على جهازك فقط.</li>
              <li>تُحفظ الاقتراحات أو الاشتراكات البريدية فقط عند إرسالها طوعًا من النماذج داخل التطبيق.</li>
            </ul>
            <h3>الروابط الخارجية</h3>
            <p>عند الانتقال إلى صفحة أي منتج، ستُفتح على <strong>Amazon.sa</strong> وتخضع هناك لسياسة خصوصية أمازون.</p>
          `
        },
        terms: {
          title: "الشروط وإفصاح الروابط التابعة",
          body: `
            <p>بصفتنا شريكًا في برنامج شركاء أمازون (Amazon Associates)، قد نحقق عمولة من عمليات الشراء المؤهلة التي تتم عبر روابطنا إلى <strong>Amazon.sa</strong>، وذلك <strong>دون أي تكلفة إضافية عليك</strong>.</p>
            <h3>دقة الأسعار والتوفر</h3>
            <p>تعكس الأسعار والتقييمات البيانات وقت المراجعة وقد تتغير على موقع Amazon.sa في أي وقت. السعر النهائي وتكلفة الشحن وسياسة الاسترجاع هي دائمًا كما تظهر في صفحة الدفع لدى أمازون.</p>
            <h3>طبيعة الخدمة</h3>
            <p>تطبيق سوق ميكس دليل ترشيح ومقارنة معلوماتية فقط، ولا يبيع المنتجات مباشرة أو يتولى الدفع أو الشحن.</p>
          `
        }
      }
    },

    en: {
      pageTitle: "Souq Mix App | Curated Amazon.sa Picks & Deals",
      metaDesc: "Souq Mix App (PWA + Android): Discover, compare, and bookmark curated Amazon.sa products and deals in Saudi Riyals.",
      brand: "Souq Mix",
      brandSub: "Smart Curation App",
      langToggle: "العربية",
      langToggleAria: "التبديل إلى اللغة العربية",
      themeToDark: "Dark mode",
      themeToLight: "Light mode",
      themeToggleAria: "Toggle color theme",
      searchShortcutAria: "Search products",
      installBtnShort: "Install",

      navHome: "Home",
      navDeals: "Deals",
      navExplore: "Explore",
      navCompare: "Compare",
      navSaved: "App",

      homeEyebrow: "Today's picks · Priced in SAR",
      homeTitle: "Choices worth your time and budget.",
      homeSubtitle: "We search, sort, and gather practical Amazon.sa essentials into one calm, fast app.",
      homeSearchPlaceholder: "Search earbuds, vacuum, skincare, car...",
      homeExploreBtn: "Explore catalog",
      homeDealsBtn: "Browse deals",
      spotlightKicker: "Deal of the day",
      spotlightSavings: (amt) => `Save ${amt}`,
      categoriesHeading: "Browse by category",
      categoriesAllBtn: "All",
      trendingHeading: "Trending now",
      trendingSub: "Proven picks backed by strong buyer feedback",
      budgetHeading: "Smart picks under 50 SAR",
      budgetSub: "Everyday home, desk, and car upgrades without overspending",
      seeAll: "See all",
      installBannerTitle: "Install Souq Mix on your phone",
      installBannerSub: "Runs natively as a PWA on iPhone and direct APK on Android.",
      installBannerCta: "Install options",

      dealsTitle: "Featured deals & markdowns",
      dealsSub: "Clear side-by-side comparison of current and previous SAR prices.",
      dealsTotalLabel: "Total savings across active deals",
      dealsChipAll: "All deals",
      dealsChip35: "35%+ off",
      dealsChipUnder100: "Under 100 SAR",
      dealsSavedTag: (amt) => `Save ${amt}`,

      exploreTitle: "Souq Mix catalog",
      exploreSub: "80 curated products and deals linked directly to Amazon.sa.",
      searchPlaceholder: "Search by name, category, or use...",
      sortLabel: "Sort products",
      sortFeatured: "Featured",
      sortRating: "Highest rated",
      sortReviews: "Most reviewed",
      sortPriceAsc: "Price: Low to high",
      sortPriceDesc: "Price: High to low",
      ratingLabel: "Rating",
      ratingAll: "All ratings",
      rating45: "4.5 and up",
      rating43: "4.3 and up",
      maxPriceLabel: "Max:",
      resetAll: "Reset all",
      categoryFavs: "Saved",
      resultsCount: (n) => (n === 1 ? "1 product" : `${n} products`),
      reviewsShort: (n) => `${n.toLocaleString("en-US")} reviews`,
      currency: "SAR",
      emptyTitle: "No matching products",
      emptySub: "Try changing your search keywords or resetting filters to view every item.",
      emptyFavTitle: "Your saved list is empty",
      emptyFavSub: "Tap the heart icon on any item to bookmark it and track your total budget.",

      compareTitle: "Side-by-side compare",
      compareSub: (max) => `Compare up to ${max} products to choose the strongest value.`,
      compareClear: "Clear all",
      compareEmptyTitle: "Start comparing in seconds",
      compareEmptySub: "Add at least two items to weigh prices, ratings, and key highlights.",
      compareQuickAdd: "Quick-add to compare",
      compareRowProduct: "Product",
      compareRowCategory: "Category",
      compareRowPrice: "Price",
      compareRowRating: "Rating",
      compareRowHighlights: "Highlights",
      compareRowAction: "Store",
      compareBestPrice: "Lowest price",
      compareBestRating: "Top rated",
      compareRemove: "Remove",
      compareOpenAmazon: "Open on Amazon.sa",
      compareSwipeHint: "Swipe horizontally to see all compared items ↔",

      savedTitle: "Saved & App Hub",
      savedSub: "Your bookmarked picks, budget calculator, and install tools.",
      sharedListBanner: "A shared Souq Mix list has been imported into your saved items.",
      savedEmptyTitle: "No saved items yet",
      savedEmptySub: "Tap the heart icon on any product to build a shareable shortlist.",
      bundleTotalLabel: "Saved bundle total",
      bundleItemsLabel: (n) => `${n} ${n === 1 ? "item" : "items"}`,
      shareListWhatsApp: "Share on WhatsApp",
      copyListLink: "Copy list link",

      installCenterTitle: "Install the Souq Mix app",
      installCenterSub: "Fast offline-ready access straight from your home screen.",
      installPwaTitle: "Progressive Web App (PWA)",
      installPwaDesc: "Best for iPhone, Android, and desktop — no app store needed.",
      installPwaBtn: "Install web app",
      installPwaInstalled: "Already installed",
      iosGuideTitle: "Install on iPhone / iPad (Safari)",
      iosStep1: "Tap the Share icon (square with upward arrow) in Safari.",
      iosStep2: "Scroll down and choose \"Add to Home Screen\".",
      iosStep3: "Tap \"Add\" to launch Souq Mix like a standalone app.",
      androidApkTitle: "Native Android App (APK)",
      androidApkDesc: "Build v1.0.1 · Android 7.0+ with native back navigation.",
      androidApkBtn: "Download Android APK",

      prefsTitle: "App preferences",
      prefLangLabel: "Language",
      prefThemeLabel: "Appearance",

      suggestTitle: "Suggest a product or price check",
      suggestSub: "Looking for something specific on Amazon.sa? Send it to our curation list.",
      suggestInputPlaceholder: "Product name or Amazon.sa link...",
      suggestEmailPlaceholder: "Your email (optional)",
      suggestBtn: "Send suggestion",
      suggestError: "Please enter a product name or link.",
      suggestSuccess: "Thanks! Your suggestion has been received.",
      suggestOffline: "Saved locally on this device — will sync when online.",

      newsTitle: "New deals digest",
      newsSub: "One concise email whenever worthwhile Amazon.sa markdowns drop.",
      newsPlaceholder: "Your email address",
      newsBtn: "Subscribe",
      newsError: "Please enter a valid email address.",
      newsSuccess: "Subscribed! Thanks for joining Souq Mix.",
      newsOffline: "Saved locally on this device.",

      legalTitle: "Transparency & policies",
      linkAbout: "About us",
      linkPrivacy: "Privacy policy",
      linkTerms: "Terms & affiliate disclosure",
      linkAdmin: "App Admin Dashboard",
      footerCopyright: "© 2026 Souq Mix · v1.5.4",
      footerDisclosure: "As an Amazon Associate, we earn from qualifying purchases at no extra cost to you.",

      sheetHighlightsTitle: "Why we picked it",
      sheetAddFav: "Save item",
      sheetSavedFav: "Saved",
      sheetAddCompare: "Compare",
      sheetInCompare: "In compare",
      sheetShare: "Share",
      sheetBuyAmazon: "View & buy on Amazon.sa",
      sheetCloseAria: "Close sheet",

      cardDetails: "Details",
      cardCompare: "Compare",
      cardCompared: "Added",
      cardBuy: "Amazon",
      cardFavAddAria: "Add to saved",
      cardFavRemoveAria: "Remove from saved",

      toastCopied: "Copied to clipboard",
      toastFavAdded: "Saved to list",
      toastFavRemoved: "Removed from saved",
      toastCompAdded: "Added to compare",
      toastCompRemoved: "Removed from compare",
      toastCompMax: (n) => `You can compare up to ${n} products`,
      toastReset: "All filters and sorting reset",
      toastInstallIos: "On iPhone: tap Share in Safari, then \"Add to Home Screen\"",
      shareMessage: "Check out these Amazon.sa picks on Souq Mix:",
      shareListMessage: "My saved shortlist on Souq Mix:",
      whatsAppText: "WhatsApp",
      xText: "𝕏 Post",
      closeText: "Close",

      legal: {
        about: {
          title: "About Souq Mix",
          body: `
            <p><strong>Souq Mix</strong> is a calm starting point built for shoppers in Saudi Arabia to find practical, well-reviewed products on <strong>Amazon.sa</strong> without wading through repetitive listings.</p>
            <h3>How we curate</h3>
            <ul>
              <li>We evaluate ratings, customer feedback, and live SAR pricing.</li>
              <li>We write concise 3-point highlights in both Arabic and English.</li>
              <li>We provide fast comparison, budget totals, and shareable shortlists.</li>
            </ul>
            <h3>Contact</h3>
            <p>Questions or product requests: <a href="mailto:hello@souqmix.example" style="color:var(--accent);text-decoration:underline;">hello@souqmix.example</a></p>
          `
        },
        privacy: {
          title: "Privacy Policy",
          body: `
            <p>Souq Mix requires no account and ships without third-party advertising trackers.</p>
            <h3>Local storage</h3>
            <ul>
              <li>Browser <code>localStorage</code> keeps your language, theme, saved list, and compare queue strictly on your device.</li>
              <li>Newsletter or product-suggestion submissions are stored only when you voluntarily submit a form.</li>
            </ul>
            <h3>External links</h3>
            <p>Product buttons open <strong>Amazon.sa</strong>, where Amazon's own privacy policy applies.</p>
          `
        },
        terms: {
          title: "Terms & Affiliate Disclosure",
          body: `
            <p>As an Amazon Associate, we earn from qualifying purchases made through our links to <strong>Amazon.sa</strong>, at <strong>no extra cost to you</strong>.</p>
            <h3>Price & stock accuracy</h3>
            <p>Prices and ratings reflect the time of curation and may change on Amazon.sa at any moment. Final checkout price, shipping, and return policies are always governed by Amazon.sa.</p>
            <h3>Service scope</h3>
            <p>Souq Mix is an editorial curation and comparison guide only. We do not sell merchandise, process payments, or fulfill shipping.</p>
          `
        }
      }
    }
  }
};
