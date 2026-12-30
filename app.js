const UI_TEXT = {
  en: {
    brandSub: "Software & AI",
    navProjects: "Projects",
    navExperience: "Experience",
    navEducation: "Education",
    navSkills: "Tech Stack",
    navContact: "Contact",
    heroBadge: "Open to Remote Software & AI Engineering Roles",
    heroTitle: 'Mohammed Hashem <span class="accent">Bdier</span>',
    heroSubtitle: 'Software &amp; AI Engineer specializing in <strong>Flutter</strong> (15k+ users), <strong>Computer Vision</strong>, <strong>Applied AI &amp; NLP</strong>, <strong>ROS 2 Robotics</strong>, and <strong>Clean Architecture</strong>.',
    heroQuote: '"A designer who sees through code... A developer who paints with logic!"',
    ctaProjects: "Explore 16 Projects",
    ctaCV: "Download CV (PDF)",
    metricUsers: "Production App Users (99.5% Crash-Free)",
    metricGPA: "WASC-Accredited B.S. CS (Full Scholarship)",
    metricRepos: "Open-Source Repositories & Systems",
    metricAI: "Informatics Engineering • Damascus Univ.",
    projectsEyebrow: "PORTFOLIO SHOWCASE",
    projectsTitle: "Featured Engineering Projects",
    filterAll: "All (16)",
    filterFlutter: "Flutter & Mobile",
    filterAI: "AI & Vision",
    filterRobotics: "Robotics",
    filterSystems: "Desktop & Systems",
    expEyebrow: "CAREER TRACK",
    expTitle: "Experience",
    eduEyebrow: "ACADEMIC FOUNDATION",
    eduTitle: "Dual Education & Credentials",
    skillsEyebrow: "TECHNICAL ARSENAL",
    skillsTitle: "Core Tech Stack",
    contactEyebrow: "LET'S BUILD TOGETHER",
    contactTitle: "Ready to Ship Scalable Mobile & AI Systems?",
    contactDesc: "Available for remote Software Engineering, Flutter, and Applied AI roles across Saudi Arabia, GCC, and international teams.",
    copyEmail: "Copy Email: mohammed.hashem.bdier@gmail.com",
    copiedToast: "Email copied to clipboard!",
    viewGithub: "View on GitHub ↗",
    commercialNote: "Commercial Production App (Proprietary)"
  },
  ar: {
    brandSub: "برمجيات وذكاء اصطناعي",
    navProjects: "المشاريع",
    navExperience: "الخبرات",
    navEducation: "التعليم",
    navSkills: "التقنيات",
    navContact: "التواصل",
    heroBadge: "متاح لفرص العمل عن بُعد في هندسة البرمجيات والذكاء الاصطناعي",
    heroTitle: 'محمد هاشم <span class="accent">بدير</span>',
    heroSubtitle: 'مهندس برمجيات وذكاء اصطناعي مختص في <strong>Flutter</strong> (+15 ألف مستخدم)، <strong>الرؤية الحاسوبية</strong>، <strong>الذكاء الاصطناعي و NLP</strong>، <strong>روبوتات ROS 2</strong>، و<strong>Clean Architecture</strong>.',
    heroQuote: '"مصمم يرى من خلال الكود... ومطوّر يرسم بالمنطق!"',
    ctaProjects: "استعرض 16 مشروعاً",
    ctaCV: "تحميل السيرة الذاتية (PDF)",
    metricUsers: "مستخدم لتطبيقات إنتاجية (99.5% استقرار)",
    metricGPA: "بكالوريوس CS معتمد من WASC (منحة كاملة)",
    metricRepos: "مستودعاً ومشروعاً مفتوح المصدر",
    metricAI: "هندسة الذكاء الصنعي و NLP • جامعة دمشق",
    projectsEyebrow: "معرض الأعمال الهندسية",
    projectsTitle: "أبرز المشاريع التقنية",
    filterAll: "الكل (16)",
    filterFlutter: "Flutter وموبايل",
    filterAI: "ذكاء اصطناعي ورؤية",
    filterRobotics: "روبوتية",
    filterSystems: "أنظمة وسطح مكتب",
    expEyebrow: "المسار المهني",
    expTitle: "الخبرات العملية",
    eduEyebrow: "التأسيس الأكاديمي",
    eduTitle: "التعليم المزدوج والشهادات",
    skillsEyebrow: "الترسانة التقنية",
    skillsTitle: "التقنيات الأساسية",
    contactEyebrow: "لنبني شيئاً عظيماً معاً",
    contactTitle: "جاهز لبناء أنظمة موبايل وذكاء اصطناعي قابلة للتوسع؟",
    contactDesc: "متاح لفرص العمل عن بُعد في تطوير Flutter وهندسة البرمجيات والذكاء الاصطناعي مع شركات السعودية والخليج والفرق العالمية.",
    copyEmail: "نسخ البريد: mohammed.hashem.bdier@gmail.com",
    copiedToast: "تم نسخ البريد الإلكتروني!",
    viewGithub: "عرض الكود على GitHub ↗",
    commercialNote: "تطبيق إنتاجي تجاري (مغلق المصدر)"
  }
};

const PROJECTS = [
  {
    id: "arabic-medical-nlp",
    category: "ai",
    catLabel: { en: "Arabic Clinical NLP • PyTorch", ar: "معالجة لغات طبية • PyTorch" },
    date: "Dec 2026",
    thumb: "./assets/thumbs/thumb_arabic_nlp.png",
    url: "https://github.com/MohammedHashemBdier/arabic-medical-question-classification",
    title: { en: "Arabic Medical Question Classification", ar: "تصنيف الأسئلة الطبية العربية (NLP Ensemble)" },
    summary: {
      en: "22-model 3-family Arabic Clinical NLP ensemble on 72,669 Altibbi Q&As (10 specialties), achieving 0.88527 Kaggle LB Macro F1 & 89.68% Val Accuracy with strict zero-leakage.",
      ar: "منظومة NLP طبية عربية تدمج +22 نموذجاً عبر 3 عائلات على 72,669 سؤالاً طبياً (10 اختصاصات)، حققت 0.88527 Macro F1 على Kaggle ودقة تحقق 89.68% دون أي تسرب بيانات."
    },
    highlights: {
      en: [
        "3-Family Diversity: TF-IDF/NB-SVM + custom WideDeepHybridSparseNet v2 (0.8564 Macro F1, beating mDeBERTa-v3) + Domain-Adaptive Arabic BERTs (AraBERTv02-Large, ARBERTv2, MARBERTv2, CAMeLBERT-Mix).",
        "Arabic Tokenizer [UNK] Forensics & DAPT-MLM on 58,101 medical questions (lifting blood-pressure '/' accuracy from 91.08% to 91.69%).",
        "WLP4 + [CLS]+Mean+Attention Fusion + LLRD 0.92 + OOF-GeoMean blending (98.4% win rate across 1,000 bootstrap splits) & zero-leakage ethics."
      ],
      ar: [
        "دمج 3 عائلات مختلفة (+22 نموذجاً): نماذج خطية (TF-IDF/NB-SVM) + شبكة عصبية هجينة مصممة خصيصاً تفوّقت على mDeBERTa-v3 + محوّلات عربية متكيفة طبياً.",
        "تشخيص رموز [UNK] وتدريب DAPT-MLM على 58,101 سؤال طبي، مما رفع دقة أسئلة الضغط من 91.08% إلى 91.69%.",
        "دمج إحصائي موثّق (نسبة تفوّق 98.4% في 1,000 اختبار Bootstrap) مع التزام تام بالنزاهة العلمية واستبعاد تسرب الـ ID."
      ]
    },
    tags: ["PyTorch", "Arabic NLP", "Transformers", "DAPT-MLM", "0.88527 F1"]
  },
  {
    id: "alfateh",
    category: "flutter",
    catLabel: { en: "Flutter • Enterprise", ar: "Flutter • أنظمة مؤسسية" },
    date: "Sep 2026 – Oct 2026",
    thumb: "./assets/thumbs/thumb_alfateh.png",
    url: "https://github.com/MohammedHashemBdier/Al_Fateh_Management",
    title: { en: "Al-Fateh Management System", ar: "منظومة الفتح لإدارة مزودي الإنترنت" },
    summary: {
      en: "4-platform enterprise ISP operations suite (Windows, Web, Android, iOS) with GPS geofencing, 7-role RBAC, encrypted offline caching, and 71/71 passing tests.",
      ar: "منظومة مؤسسية على 4 منصات (ويندوز، ويب، أندرويد، iOS) تدمج تذاكر الدعم الفني، الحضور بالـ GPS Geofencing، نظام صلاحيات RBAC لـ 7 أدوار، وتخزين أوفلاين مشفّر مع 71/71 اختباراً ناجحاً."
    },
    highlights: {
      en: [
        "Clean Architecture + MVVM + BLoC/Cubit + GoRouter + get_it DI with 0 static analysis warnings.",
        "GPS Geofencing module with OpenStreetMap (50m HQ perimeter) and anti-tampering Mock GPS detection.",
        "Zero-plaintext SHA-256 authentication, encrypted local cache, offline sync queue, and Arabic RTL / English LTR."
      ],
      ar: [
        "معمارية Clean Architecture + MVVM + BLoC/Cubit + GoRouter مع 0 تحذيرات Static Analysis.",
        "وحدة حضور بالـ GPS عبر OpenStreetMap (نطاق 50 متراً) وكشف المواقع الوهمية (Mock GPS).",
        "تشفير كامل للتخزين المحلي، مصادقة SHA-256، مزامنة أوفلاين، ودعم عربي RTL وإنجليزي LTR."
      ]
    },
    tags: ["Flutter", "Clean MVVM", "BLoC", "GPS Geofencing", "71/71 Tests"]
  },
  {
    id: "pressforge",
    category: "systems",
    catLabel: { en: "Python • Desktop Prepress", ar: "Python • تطبيقات سطح مكتب" },
    date: "Dec 2026 – Present",
    thumb: "./assets/thumbs/thumb_pressforge.png",
    url: "https://github.com/MohammedHashemBdier/BookletMaker",
    title: { en: "PressForge Studio", ar: "PressForge Studio — استوديو المطبعة الذكي" },
    summary: {
      en: "Unified offline-first desktop & CLI prepress studio for print imposition, Arabic RTL cover design, and 1M+ Cut-and-Stack VDP vouchers with CI/CD builds.",
      ar: "استوديو مفتوح المصدر لمعالجة ما قبل الطباعة والترقيم التجاري (VDP) بدعم كامل للعربية RTL، يجمع المونتاج الطباعي وتصميم الأغلفة وتوليد أكثر من مليون قسيمة مرقمة بـ QR."
    },
    highlights: {
      en: [
        "Imposition Engine: Saddle-Stitch, Signatures (8/16/32), Creep compensation, Bleed/Crop marks & 180° duplex.",
        "Smart Cover Studio: 12 designer templates, automatic PDF palette extraction & GSM spine-width calculator.",
        "25 automated pytest tests + GitHub Actions building dual Windows EXEs (PressForgeStudio & ReceiptMaker)."
      ],
      ar: [
        "محرك مونتاج طباعي رياضي: Saddle-Stitch، ملازم 8/16/32، تعويض الزحف Creep، وعلامات القص.",
        "12 قالب غلاف ذكي، استخراج لوحة ألوان تلقائي من الـ PDF، وحساب عرض الكعب حسب وزن الورق GSM.",
        "25 اختبار pytest مؤتمت وخطوط GitHub Actions تبني نسختي Windows EXE تلقائياً."
      ]
    },
    tags: ["Python", "PySide6", "PyMuPDF", "Arabic RTL", "GitHub Actions"]
  },
  {
    id: "ar-solver",
    category: "ai",
    catLabel: { en: "Computer Vision • AR", ar: "رؤية حاسوبية • واقع معزز" },
    date: "Nov 2026 – Dec 2026",
    thumb: "./assets/thumbs/thumb_ar_wordsearch.png",
    url: "https://github.com/MohammedHashemBdier/real-time-ar-word-search-solver",
    title: { en: "Real-Time AR Word Search Solver", ar: "محرك حل الألغاز بالواقع المعزز الفوري" },
    summary: {
      en: "Zero-ML/zero-OCR live video AR solver running at 31–41 FPS (720p) with LK+RANSAC+ECC tracking, hand-occlusion masking, EN + 28 Arabic letters & 44/44 unit tests.",
      ar: "محرك رؤية حاسوبية كلاسيكية يعمل بسرعة 31–41 إطار/ثانية دون أي نماذج ML أو OCR، مع تتبع LK+RANSAC+ECC، عزل إعاقة اليد، وتعرف على الإنجليزية و28 حرفاً عربياً."
    },
    highlights: {
      en: [
        "5-state FSM (SEARCH → LOCK → READ → TRACK ↔ LOST) with 1.75–2.44 px corner reprojection error.",
        "98.4%–100% letter recognition via NCC + geometric disambiguation & Trie-pruned Wasla search (1.9 ms).",
        "Pure-NumPy re-implementations of DLT+RANSAC, bilinear warping, integral-image NCC & connected components."
      ],
      ar: [
        "آلة حالات 5-state FSM بدقة إعادة إسقاط 1.75–2.44 بكسل وتتبع مقاوم لحجب اليد.",
        "دقة تعرف 98.4%–100% للحروف العربية والإنجليزية وبحث Trie بزمن وسطي 1.9 مللي ثانية.",
        "إعادة بناء خوارزميات CV من الصفر بـ Pure NumPy مع 44/44 اختبار وحدة ناجح."
      ]
    },
    tags: ["OpenCV", "Pure NumPy", "31–41 FPS", "Arabic CV", "44/44 Tests"]
  },
  {
    id: "youbot",
    category: "robotics",
    catLabel: { en: "ROS 2 • Autonomous Robotics", ar: "ROS 2 • روبوتية ذاتية" },
    date: "Dec 2026",
    thumb: "./assets/thumbs/thumb_youbot.png",
    url: "https://github.com/MohammedHashemBdier/robotics-youbot-ros2-project",
    title: { en: "Cooperative Dual-Robot Cube Sorting", ar: "نظام فرز تعاوني لروبوتين KUKA youBot" },
    summary: {
      en: "Cooperative KUKA youBot multi-robot manipulation system in Webots & ROS 2 Jazzy with onboard RGB vision, analytical 5-DOF IK (±1.5mm), and ACK topic handoffs.",
      ar: "نظام روبوتي تعاوني بروبوتين KUKA youBot في Webots و ROS 2 Jazzy لفرز ونقل المكعبات عبر منصة وسطية باستخدام كاميرات RGB وكينماتيكا عكسية 5-DOF وتنسيق ROS 2."
    },
    highlights: {
      en: [
        "Dynamic onboard RGB camera scanning (floor_cam, cube_cam) with zero Supervisor cheats.",
        "Omnidirectional Mecanum-wheel GPS+IMU stabilization (±1.5 mm) & simultaneous 2-cube batching.",
        "Decoupled robot1_node & robot2_node coordinating over ROS 2 topics with reliable ACK handshakes."
      ],
      ar: [
        "رؤية ديناميكية كاملة عبر كاميرات الروبوت دون أي استخدام لصلاحيات Supervisor.",
        "ملاحة Mecanum بدقة ±1.5 مم ونقل مكعبين معاً (القبضة + الظهر) مع كينماتيكا عكسية تحليلية.",
        "تنسيق كامل بين عقدتي ROS 2 عبر رسائل وبروتوكول ACK موثوق."
      ]
    },
    tags: ["ROS 2 Jazzy", "Webots", "Python", "5-DOF IK", "RGB Vision"]
  },
  {
    id: "hyper",
    category: "flutter",
    catLabel: { en: "Flutter • Commercial Production", ar: "Flutter • إنتاج تجاري" },
    date: "Nov 2024 – Sep 2025",
    thumb: "./assets/thumbs/thumb_hyper.png",
    url: null,
    title: { en: "Hyper Cash & Hyper Net ISP", ar: "تطبيقا Hyper Cash و Hyper Net التجاريان" },
    summary: {
      en: "Commercial Flutter fintech wallet & telecom self-service apps serving 15,000+ active subscribers with 99.5%+ crash-free sessions and 60% fewer API roundtrips.",
      ar: "تطبيقان تجاريان بـ Flutter للدفع الإلكتروني وخدمات الإنترنت يَخدمان أكثر من 15,000 مشترك نشط بنسبة استقرار تتجاوز 99.5% وتخفيض طلبات الـ API بنسبة 60%."
    },
    highlights: {
      en: [
        "Hyper Cash: Biometric authentication, instant checkout workflows & custom micro-animations (-25% drop-off).",
        "Hyper Net ISP: Multi-language self-service portal, dynamic theming & push notifications.",
        "Clean Architecture + MVVM with BLoC/Cubit and Hive/SQLite offline-first caching."
      ],
      ar: [
        "Hyper Cash: محفظة إلكترونية بمصادقة بيومترية وتجربة دفع فورية خفّضت التراجع بنسبة 25%.",
        "Hyper Net ISP: بوابة خدمة ذاتية متعددة اللغات مع ثيمات ديناميكية وإشعارات فورية.",
        "معمارية Clean Architecture + MVVM مع Hive/SQLite للعمل السلس دون إنترنت."
      ]
    },
    tags: ["Flutter", "15,000+ Users", "99.5% Crash-Free", "FinTech", "BLoC"]
  },
  {
    id: "greenmind",
    category: "ai",
    catLabel: { en: "Deep Learning • FastAPI", ar: "تعلم عميق • FastAPI" },
    date: "Jul 2026 – Sep 2026",
    thumb: "./assets/thumbs/thumb_greenmind.png",
    url: "https://github.com/MohammedHashemBdier/Green-Mind-AI-Service",
    title: { en: "Green Mind — AI Plant Disease Microservice", ar: "Green Mind — خدمة تشخيص أمراض النباتات" },
    summary: {
      en: "TensorFlow/Keras CNN microservice achieving 96.2% diagnostic accuracy across 38 crop disease classes (50k+ images) with sub-200ms async FastAPI inference.",
      ar: "خدمة تعلم عميق باستخدام TensorFlow/Keras تحقق دقة 96.2% عبر 38 مرضاً نباتياً (50 ألف صورة) مع واجهة FastAPI سريعة بزمن استجابة أقل من 200 مللي ثانية."
    },
    highlights: {
      en: [
        "Trained deep CNN on 50,000+ leaf images achieving 96.2% classification accuracy across 38 classes.",
        "Asynchronous FastAPI REST microservice delivering sub-200ms inference latency.",
        "Integrated with a localized Agricultural Knowledge Base for actionable crop remedies."
      ],
      ar: [
        "تدريب شبكة عصبية التفافية CNN على أكثر من 50,000 صورة بدقة 96.2%.",
        "نشر واجهة FastAPI غير متزامنة بزمن استجابة أقل من 200 مللي ثانية.",
        "ربط التنبؤات بقاعدة معرفية زراعية لتقديم خطط علاج محلية دقيقة."
      ]
    },
    tags: ["TensorFlow", "Keras", "FastAPI", "96.2% Acc", "Sub-200ms"]
  },
  {
    id: "mininn",
    category: "ai",
    catLabel: { en: "Deep Learning • From Scratch", ar: "تعلم عميق • من الصفر" },
    date: "Aug 2026 – Sep 2026",
    thumb: "./assets/thumbs/thumb_bdier_nn.png",
    url: "https://github.com/MohammedHashemBdier/bdier-mini-nn",
    title: { en: "bdier-mini-nn — Pure NumPy Neural Net", ar: "bdier-mini-nn — مكتبة شبكات عصبية بـ Pure NumPy" },
    summary: {
      en: "Custom deep neural network library engineered entirely from scratch in Pure NumPy with zero ML dependencies, achieving 97.4% test accuracy on MNIST.",
      ar: "مكتبة شبكات عصبية عميقة مبنية بالكامل من الصفر باستخدام Pure NumPy دون أي مكتبات تعلم آلي جاهزة، حققت دقة 97.4% على MNIST."
    },
    highlights: {
      en: [
        "Manual forward/backward tensor propagation, gradient computation & modular layers from first principles.",
        "Numerically stable ReLU, Sigmoid, Softmax activations & cross-entropy loss implementations.",
        "Achieved 97.4% MNIST accuracy without TensorFlow or PyTorch."
      ],
      ar: [
        "بناء خوارزميات الانتشار الأمامي والخلفي وحساب التدرجات من المبادئ الرياضية الأولى.",
        "تنفيذ دوال التفعيل ReLU و Sigmoid و Softmax ودالة الخسارة Cross-Entropy.",
        "تحقيق دقة اختبار 97.4% على MNIST بدون TensorFlow أو PyTorch."
      ]
    },
    tags: ["Pure NumPy", "Python", "Backpropagation", "97.4% MNIST"]
  },
  {
    id: "bookly",
    category: "flutter",
    catLabel: { en: "Flutter • Clean Architecture", ar: "Flutter • معمارية نظيفة" },
    date: "Nov 2024 – Dec 2024",
    thumb: "./assets/thumbs/thumb_bookly.png",
    url: "https://github.com/MohammedHashemBdier/Bookly-App-Clean-Architecture",
    title: { en: "Bookly App — Clean Architecture Showcase", ar: "تطبيق Bookly — مرجع Clean Architecture" },
    summary: {
      en: "Production Flutter reference architecture implementing strict Domain, Data, and Presentation layers with Cubit and zero-latency Hive NoSQL offline caching.",
      ar: "تطبيق مرجعي بـ Flutter يطبق فصلاً صارماً لطبقات Domain و Data و Presentation باستخدام Cubit وتخزين محلي فوري عبر Hive NoSQL."
    },
    highlights: {
      en: [
        "100% decoupling between UI, business logic, and remote APIs via Repository contracts.",
        "Zero-latency Hive local caching with background sync, pagination & repository unit tests."
      ],
      ar: [
        "فصل كامل بين واجهة المستخدم ومنطق العمل والـ APIs الخارجية.",
        "تخزين أوفلاين فوري بـ Hive مع Pagination واختبارات وحدة لطبقة المستودعات."
      ]
    },
    tags: ["Flutter", "Clean Architecture", "Cubit", "Hive NoSQL"]
  },
  {
    id: "kafaa",
    category: "flutter",
    catLabel: { en: "Flutter • 4-Platform Enterprise", ar: "Flutter • 4 أنظمة تشغيل" },
    date: "Jun 2024 – Aug 2024",
    thumb: "./assets/thumbs/thumb_kafaa.png",
    url: "https://github.com/MohammedHashemBdier/Kafaa",
    title: { en: "Kafaa — Multi-Platform KPI & Incentive Suite", ar: "منصة كفاءة — تقييم الأداء والحوافز" },
    summary: {
      en: "Enterprise employee evaluation & automated bonus platform running natively across Android, iOS, Windows & macOS from a single Flutter codebase (+65% efficiency).",
      ar: "نظام مؤسسي لتقييم أداء الموظفين وحساب الحوافز تلقائياً يعمل على 4 أنظمة (Android, iOS, Windows, macOS) من كود واحد مع رفع الكفاءة بنسبة 65%."
    },
    highlights: {
      en: [
        "Adaptive responsive dashboards across mobile and desktop form factors.",
        "Automated KPI tracking, milestone evaluation & bonus calculation engine (+65% efficiency)."
      ],
      ar: [
        "واجهات متجاوبة بالكامل بين الموبايل وسطح المكتب.",
        "محرك آلي لتتبع الأهداف وحساب المكافآت الإدارية بكفاءة أعلى بـ 65%."
      ]
    },
    tags: ["Flutter", "4 Platforms", "KPI Engine", "+65% Efficiency"]
  },
  {
    id: "sqlcompiler",
    category: "systems",
    catLabel: { en: "Java • Compiler Design", ar: "Java • بناء المترجمات" },
    date: "2026",
    thumb: "./assets/thumbs/thumb_sqlcompiler.png",
    url: "https://github.com/MohammedHashemBdier/SQLCompiler",
    title: { en: "SQLCompiler — Custom SQL Engine & Parser", ar: "SQLCompiler — مترجم ومحرك استعلامات SQL" },
    summary: {
      en: "Custom SQL lexical analyzer, syntax parser, AST generator, and semantic validator engineered from scratch in Java.",
      ar: "محلل معجمي ونحوي ومترجم استعلامات SQL مخصص مبني من الصفر بلغة Java مع توليد شجرة AST والتحقق الدلالي."
    },
    highlights: {
      en: [
        "Custom Lexer & Parser evaluating formal SQL grammar rules and constructing Abstract Syntax Trees.",
        "Semantic validation routines demonstrating formal language and compiler construction mastery."
      ],
      ar: [
        "بناء Lexer و Parser مخصصين لتحليل قواعد SQL وتوليد شجرة AST.",
        "خوارزميات تحقق دلالي ونحوي متكاملة."
      ]
    },
    tags: ["Java", "Lexer & Parser", "AST", "Compiler Design"]
  },
  {
    id: "patterndoctor",
    category: "ai",
    catLabel: { en: "Symbolic AI • Expert System", ar: "ذكاء رمزي • أنظمة خبيرة" },
    date: "2026",
    thumb: "./assets/thumbs/thumb_pattern_doctor.png",
    url: "https://github.com/MohammedHashemBdier/Pattern-Doctor",
    title: { en: "Pattern Doctor — GoF Expert System", ar: "Pattern Doctor — نظام خبير بأنماط التصميم" },
    summary: {
      en: "Bilingual rule-based AI expert system using the Rete algorithm (Experta/Python) to diagnose architectural bottlenecks and recommend Gang of Four design patterns.",
      ar: "نظام خبير ثنائي اللغة يطبق خوارزمية Rete عبر Experta لتشخيص المشاكل المعمارية واقتراح أنسب أنماط التصميم (GoF)."
    },
    highlights: {
      en: [
        "Rete inference engine evaluating architectural symptoms across all 23 GoF design patterns.",
        "Interactive bilingual diagnostic decision-tree workflow."
      ],
      ar: [
        "محرك استنتاج بخوارزمية Rete يغطي أنماط التصميم الـ 23.",
        "شجرة قرار تشخيصية تفاعلية باللغتين العربية والإنجليزية."
      ]
    },
    tags: ["Python", "Experta", "Rete Algorithm", "GoF Patterns"]
  },
  {
    id: "pixellab",
    category: "systems",
    catLabel: { en: "C# .NET • Image Processing", ar: "C# .NET • معالجة الصور" },
    date: "2026",
    thumb: "./assets/thumbs/thumb_pixellab.png",
    url: "https://github.com/MohammedHashemBdier/PixelLab",
    title: { en: "PixelLab — Digital Image Processing Studio", ar: "PixelLab — استوديو معالجة الصور الرقمية" },
    summary: {
      en: "C# .NET desktop multimedia studio implementing custom spatial convolution kernels (Sobel, Prewitt, Gaussian), multi-color-space transforms, and histogram equalization.",
      ar: "تطبيق سطح مكتب بـ C# .NET لمعالجة الصور الرقمية يضم مرشحات التفاف مكانية مخصصة (Sobel, Gaussian)، تحويلات فضاءات الألوان، ومعادلة المدرج التكراري."
    },
    highlights: {
      en: [
        "Custom spatial filters: Gaussian blur, Sobel/Prewitt edge detection, sharpening & noise reduction.",
        "RGB, HSV, HSL, CMYK transformations & interactive histogram/contrast stretching."
      ],
      ar: [
        "مرشحات مكانية مخصصة لكشف الحواف وتنعيم الصور وتقليل الضجيج.",
        "تحويلات فضاءات الألوان RGB/HSV/CMYK ومعادلة التباين التفاعلية."
      ]
    },
    tags: ["C# .NET", "Convolution", "Sobel/Gaussian", "Histograms"]
  },
  {
    id: "opengl",
    category: "systems",
    catLabel: { en: "C++ • Computer Graphics", ar: "C++ • رسوميات 3D" },
    date: "2026",
    thumb: "./assets/thumbs/thumb_opengl.png",
    url: "https://github.com/MohammedHashemBdier/3D-OpenGL-Car-Showroom",
    title: { en: "3D OpenGL Car Showroom", ar: "معرض سيارات ثلاثي الأبعاد بـ OpenGL" },
    summary: {
      en: "Interactive 3D virtual car showroom engineered in C++ with Modern OpenGL 3.3 Core, custom GLSL Phong lighting shaders, GLM matrices, and Wavefront .OBJ parser.",
      ar: "محاكاة ثلاثية الأبعاد تفاعلية بلغة C++ و OpenGL 3.3 Core مع مظللات GLSL مخصصة للإضاءة ومحلل ملفات .OBJ وكاميرا منظور أول."
    },
    highlights: {
      en: [
        "Custom vertex & fragment GLSL shaders implementing ambient, diffuse, and specular lighting.",
        "Wavefront .OBJ 3D model parser and interactive first-person camera navigation."
      ],
      ar: [
        "كتابة مظللات GLSL مخصصة لنماذج الإضاءة الواقعية.",
        "تطوير محلل نماذج .OBJ ثلاثية الأبعاد مع تحكم كاميرا تفاعلي."
      ]
    },
    tags: ["C++", "OpenGL 3.3", "GLSL", "GLM", "SFML"]
  },
  {
    id: "scientific",
    category: "systems",
    catLabel: { en: "Three.js • WebGL 60fps", ar: "Three.js • محاكاة فيزيائية" },
    date: "2024",
    thumb: "./assets/thumbs/thumb_scientific.png",
    url: "https://github.com/MohammedHashemBdier/Scientific-Calculations",
    title: { en: "Scientific Calculations — 3D Physics Engine", ar: "محرك المحاكاة الفيزيائية والرياضية 3D" },
    summary: {
      en: "Web-based 3D physics & mathematical simulation engine using Three.js and WebGL for interactive real-time numerical visualization at 60fps.",
      ar: "محرك محاكاة رياضية وفيزيائية ثلاثي الأبعاد على الويب باستخدام Three.js و WebGL يعمل بسلاسة 60 إطاراً بالثانية."
    },
    highlights: {
      en: [
        "Real-time physical simulation models with interactive parameter controls & dynamic 3D lighting.",
        "Optimized WebGL scene graphs achieving smooth 60fps browser execution."
      ],
      ar: [
        "نماذج محاكاة فيزيائية فورية مع تحكم تفاعلي بالمتغيرات وإضاءة ثلاثية الأبعاد.",
        "تحسين مشاهد WebGL لتحقيق 60 إطاراً بالثانية داخل المتصفح."
      ]
    },
    tags: ["Three.js", "WebGL", "JavaScript", "60 FPS"]
  },
  {
    id: "chroma",
    category: "ai",
    catLabel: { en: "Search AI • Pygame", ar: "خوارزميات بحث ذكية" },
    date: "2025",
    thumb: "./assets/thumbs/thumb_chroma.png",
    url: "https://github.com/MohammedHashemBdier/The-Chroma-Escape",
    title: { en: "The Chroma Escape — Search Pathfinding AI", ar: "The Chroma Escape — ذكاء خوارزميات البحث" },
    summary: {
      en: "Interactive puzzle & pathfinding AI visualizer implementing A*, Greedy Best-First, BFS & DFS with Manhattan/Euclidean heuristics in Python & Pygame.",
      ar: "محاكاة تفاعلية لخوارزميات البحث الذكية (A* و Greedy و BFS و DFS) مع دوال إرشادية وتصوير حي خطوة بخطوة بـ Python و Pygame."
    },
    highlights: {
      en: [
        "Implements informed & uninformed search strategies with Manhattan and Euclidean heuristics.",
        "Real-time step-by-step algorithmic execution visualizer."
      ],
      ar: [
        "تنفيذ خوارزميات البحث الموجهة وغير الموجهة مع المسافات الإرشادية.",
        "محرك عرض بصري حي لتتبع خطوات البحث لحظياً."
      ]
    },
    tags: ["Python", "Pygame", "A* / BFS / DFS", "Heuristics"]
  }
];

const EXPERIENCE = {
  en: [
    {
      title: "Application Software Developer (Flutter)",
      org: "Hyper Technology · Full-time",
      date: "Nov 2024 – Sep 2025",
      desc: "Spearheaded iOS & Android Flutter development for Hyper Cash & Hyper Net (15,000+ users). Reduced cycle time by 40%, cut API roundtrips by 60% via Hive/SQLite offline caching, and maintained 99.5%+ crash-free sessions."
    },
    {
      title: "Mobile Application Developer (Flutter)",
      org: "Freelance",
      date: "Jan 2022 – Present",
      desc: "Architecting cross-platform Flutter apps with Clean Architecture, BLoC/Cubit, REST/Firebase/Supabase integrations, and 60fps responsive UI."
    },
    {
      title: "Technical Support & Network Operations Specialist",
      org: "Hypernet ISP",
      date: "Sep 2022 – Sep 2025",
      desc: "Delivered Tier-2 diagnostics for corporate & consumer DSL gateways with 90%+ first-contact resolution and streamlined CRM incident escalation pipelines."
    },
    {
      title: "UI/UX & Product Designer",
      org: "Freelance",
      date: "2018 – Present",
      desc: "Delivered 25+ end-to-end UI/UX design systems, Figma prototypes, and Lottie micro-animations, boosting dev handoff efficiency by 50%."
    }
  ],
  ar: [
    {
      title: "مطوّر تطبيقات برمجية (Flutter)",
      org: "هايبر تكنولوجي · دوام كامل",
      date: "نوفمبر 2024 – سبتمبر 2025",
      desc: "قيادة تطوير تطبيقي Hyper Cash و Hyper Net (+15 ألف مستخدم) باستخدام Clean Architecture و BLoC/Cubit، مع تقليص زمن التطوير 40%، خفض طلبات الـ API بـ 60% عبر Hive/SQLite، والحفاظ على استقرار +99.5%."
    },
    {
      title: "مطوّر تطبيقات موبايل (Flutter)",
      org: "عمل حر (Freelance)",
      date: "يناير 2022 – الآن",
      desc: "هندسة وتطوير تطبيقات متعددة المنصات بـ Flutter و Clean Architecture وربطها بـ REST APIs و Firebase و Supabase بأداء 60fps."
    },
    {
      title: "أخصائي دعم تقني وعمليات الشبكات",
      org: "مزود خدمة الإنترنت هايبر نت",
      date: "سبتمبر 2022 – سبتمبر 2025",
      desc: "تقديم تشخيص تقني متقدم (Tier-2) لبوابات الشركات والأفراد بنسبة حل من أول تواصل تتجاوز 90% وإدارة مسارات التصعيد عبر CRM."
    },
    {
      title: "مصمم منتجات وتجربة مستخدم (UI/UX)",
      org: "عمل حر (Freelance)",
      date: "2018 – الآن",
      desc: "تصميم أكثر من 25 مشروع UI/UX متكامل وأنظمة تصميم على Figma وحركات Lottie، مما رفع كفاءة التسليم للمطورين بنسبة 50%."
    }
  ]
};

const EDUCATION = {
  en: [
    {
      title: "B.S. in Computer Science (WASC Accredited)",
      org: "University of the People · California, USA",
      date: "Graduated Jun 2026",
      desc: "WASC (WSCUC) Regionally Accredited • GPA: 3.47 / 4.00 (126 Credits) • Full Academic Scholarship. Earned Undergraduate Certificates in Data Science (Oct 2026) and Network & Application Security (Feb 2026)."
    },
    {
      title: "B.Eng. in Informatics Engineering (AI & NLP)",
      org: "Damascus University · Faculty of ITE",
      date: "2021 – Present (Senior)",
      desc: "Department of Artificial Intelligence & Natural Language Processing. Core & specialization coursework: Machine Learning, Neural Networks, Computer Vision, NLP, Robotics, Knowledge-Based Systems, Compilers, Linear Algebra & Numerical Analysis."
    },
    {
      title: "Academic Credentials & Honors",
      org: "UoPeople & Harvard CS50 AI",
      date: "2021 – 2026",
      desc: "Full 4-Year Academic Scholarship (UoPeople) • Undergraduate Certificates in Data Science & Network Security • CS50's Introduction to AI with Python (Harvard University, 100% score)."
    }
  ],
  ar: [
    {
      title: "بكالوريوس في علوم الحاسوب (معتمد من WASC)",
      org: "University of the People · كاليفورنيا، أمريكا",
      date: "تخرج يونيو 2026",
      desc: "اعتماد إقليمي أمريكي WASC (WSCUC) • معدل تراكمي 3.47 / 4.00 (126 ساعة معتمدة) • منحة دراسية كاملة، مع شهادتين جامعيتين في علم البيانات وأمن الشبكات والتطبيقات."
    },
    {
      title: "الهندسة المعلوماتية (الذكاء الصنعي و NLP)",
      org: "جامعة دمشق · كلية الهندسة المعلوماتية",
      date: "2021 – الآن (السنة الخامسة)",
      desc: "قسم هندسة الذكاء الصنعي ومعالجة اللغات الطبيعية: التعلم الآلي، الشبكات العصبونية، الرؤية الحاسوبية، NLP، الروبوتية، نظم قواعد المعرفة، المترجمات، الجبر الخطي، والتحليل العددي."
    },
    {
      title: "الشهادات الأكاديمية والتكريمات",
      org: "UoPeople و Harvard CS50 AI",
      date: "2021 – 2026",
      desc: "منحة دراسية كاملة لمدة 4 سنوات (UoPeople) • شهادتان جامعيتان في علم البيانات وأمن الشبكات • شهادة CS50 AI من جامعة هارفارد (درجة 100%)."
    }
  ]
};

const SKILLS = [
  {
    title: { en: "Mobile & Desktop", ar: "الموبايل وسطح المكتب" },
    items: ["Flutter (iOS/Android/Web/Desktop)", "Dart", "BLoC / Cubit", "Clean Architecture & MVVM", "GoRouter", "Hive & SQLite", "PySide6 (Qt)"]
  },
  {
    title: { en: "AI, Vision & Robotics", ar: "الذكاء الاصطناعي والروبوتية" },
    items: ["Python", "TensorFlow / Keras", "OpenCV", "Pure NumPy", "ROS 2 Jazzy", "Webots", "NLP & Information Retrieval", "Experta (Rete)"]
  },
  {
    title: { en: "Backend, Systems & Tools", ar: "الخلفية، الأنظمة والأدوات" },
    items: ["FastAPI", "RESTful APIs", "Firebase & Supabase", "C++ / OpenGL 3.3", "Java (Compilers)", "C# .NET", "GitHub Actions CI/CD", "Figma & Design Systems"]
  }
];

let currentLang = localStorage.getItem("mhb_lang") || "en";
let currentTheme = localStorage.getItem("mhb_theme") || "dark";
let currentFilter = "all";

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("themeToggle").textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("mhb_theme", theme);
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("langToggle").textContent = lang === "en" ? "العربية" : "EN";
  localStorage.setItem("mhb_lang", lang);

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (UI_TEXT[lang][key]) el.innerHTML = UI_TEXT[lang][key];
  });

  renderProjects();
  renderTimeline("experienceList", EXPERIENCE[lang]);
  renderTimeline("educationList", EDUCATION[lang]);
  renderSkills();
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const filtered = currentFilter === "all" ? PROJECTS : PROJECTS.filter(p => p.category === currentFilter);
  grid.innerHTML = filtered.map(p => `
    <article class="project-card" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.title[currentLang]}">
      <div class="project-thumb-wrap">
        <img src="${p.thumb}" alt="${p.title[currentLang]}" class="project-thumb" loading="lazy" />
      </div>
      <div class="project-body">
        <div class="project-top">
          <span class="project-cat">${p.catLabel[currentLang]}</span>
          <span class="mono project-date">${p.date}</span>
        </div>
        <h3 class="project-title">${p.title[currentLang]}</h3>
        <p class="project-desc">${p.summary[currentLang]}</p>
        <div class="tag-row">
          ${p.tags.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".project-card").forEach(card => {
    const open = () => openModal(card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}

function renderTimeline(id, items) {
  document.getElementById(id).innerHTML = items.map(item => `
    <div class="timeline-card">
      <div class="tl-head">
        <h3 class="tl-title">${item.title}</h3>
        <span class="tl-date">${item.date}</span>
      </div>
      <div class="tl-org">${item.org}</div>
      <p class="tl-desc">${item.desc}</p>
    </div>
  `).join("");
}

function renderSkills() {
  document.getElementById("skillsGrid").innerHTML = SKILLS.map(group => `
    <div class="skill-box">
      <h3>${group.title[currentLang]}</h3>
      <div class="tag-row">
        ${group.items.map(s => `<span class="tag">${s}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function openModal(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById("modalThumb").src = p.thumb;
  document.getElementById("modalThumb").alt = p.title[currentLang];
  document.getElementById("modalCategory").textContent = p.catLabel[currentLang];
  document.getElementById("modalDate").textContent = p.date;
  document.getElementById("modalTitle").textContent = p.title[currentLang];
  document.getElementById("modalSummary").textContent = p.summary[currentLang];
  document.getElementById("modalHighlights").innerHTML = p.highlights[currentLang].map(h => `<li>${h}</li>`).join("");
  document.getElementById("modalTags").innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join("");

  const linkEl = document.getElementById("modalLink");
  if (p.url) {
    linkEl.href = p.url;
    linkEl.textContent = UI_TEXT[currentLang].viewGithub;
    linkEl.style.pointerEvents = "auto";
    linkEl.style.opacity = "1";
  } else {
    linkEl.removeAttribute("href");
    linkEl.textContent = UI_TEXT[currentLang].commercialNote;
    linkEl.style.pointerEvents = "none";
    linkEl.style.opacity = "0.75";
  }

  const modal = document.getElementById("projectModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("projectModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("langToggle").addEventListener("click", () => applyLang(currentLang === "en" ? "ar" : "en"));
document.getElementById("themeToggle").addEventListener("click", () => applyTheme(currentTheme === "dark" ? "light" : "dark"));
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("projectModal").addEventListener("click", e => { if (e.target.id === "projectModal") closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

document.getElementById("filterBar").addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderProjects();
});

document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("mohammed.hashem.bdier@gmail.com"); } catch {}
  const toast = document.getElementById("toast");
  toast.textContent = UI_TEXT[currentLang].copiedToast;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
});

applyTheme(currentTheme);
applyLang(currentLang);
