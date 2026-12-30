/**
 * MHB Portfolio Application Controller
 * Bilingual (EN LTR / AR RTL), Base-Path Aware (/ and /ar/),
 * Synchronized with Three.js Spatial Engine (window.MHBScene).
 */
(() => {
  'use strict';

  const BASE = document.documentElement.dataset.base || './';
  const PAGE_DEFAULT_LANG = document.documentElement.dataset.defaultLang === 'ar' ? 'ar' : 'en';

  function assetPath(relPath) {
    const clean = relPath.replace(/^\.\//, '');
    return BASE + clean;
  }

  const UI_TEXT = {
    en: {
      pageTitle: 'Mohammed Hashem Bdier (محمد هاشم بدير) — Software & AI Engineer',
      brandSub: 'Software & AI',
      navCraft: 'Craft',
      navProjects: 'Projects',
      navExperience: 'Experience',
      navEducation: 'Education',
      navSkills: 'Tech Stack',
      navContact: 'Contact',
      heroBadge: 'Open to Remote Software & AI Engineering Roles',
      bilingualAlt: 'محمد هاشم بدير',
      bilingualTag: 'MHB · Spatial Systems',
      heroTitle: 'Mohammed Hashem <span class="accent">Bdier</span>',
      heroSubtitle:
        'Software &amp; AI Engineer specializing in <strong>Flutter</strong> (15k+ users), <strong>Applied AI &amp; Arabic NLP</strong>, <strong>Computer Vision</strong>, <strong>ROS 2 Robotics</strong>, and <strong>Clean Architecture</strong>.',
      heroQuote: '"A designer who sees through code... A developer who paints with logic!"',
      ctaProjects: 'Explore 16 Projects',
      ctaCV: 'Download CV (PDF)',
      teleUsers: 'Users',
      teleGpa: 'WASC B.S. CS',
      teleAi: 'Damascus Univ.',
      metricUsers: 'Production App Users (99.5% Crash-Free)',
      metricGPA: 'WASC-Accredited B.S. CS (Full Scholarship)',
      metricRepos: 'Open-Source Repositories & Systems',
      metricAI: 'Informatics Engineering • Damascus Univ.',
      craftEyebrow: '02 // ENGINEERING PHILOSOPHY',
      craftTitle: 'How I Architect &amp; Ship Systems',
      projectsEyebrow: '03 // PORTFOLIO SHOWCASE',
      projectsTitle: 'Featured Engineering Projects',
      filterAll: 'All',
      filterFlutter: 'Flutter & Mobile',
      filterAI: 'AI & Vision',
      filterRobotics: 'Robotics',
      filterSystems: 'Desktop & Systems',
      inspectLabel: 'Case Study →',
      spotlightBadge: '01 // FLAGSHIP CASE STUDY',
      readCaseStudy: 'Read Case Study →',
      githubShort: 'GitHub ↗',
      openGithubAria: 'Open repository on GitHub',
      proprietaryAria: 'Commercial proprietary production app',
      expEyebrow: '04 // CAREER TRACK',
      expTitle: 'Experience',
      eduEyebrow: '04B // ACADEMIC FOUNDATION',
      eduTitle: 'Dual Education &amp; Credentials',
      skillsEyebrow: '05 // TECHNICAL ARSENAL',
      skillsTitle: 'Core Tech Stack',
      contactEyebrow: '06 // LET\'S BUILD TOGETHER',
      contactTitle: 'Ready to Ship Scalable Mobile &amp; AI Systems?',
      contactDesc:
        'Available for remote Software Engineering, Flutter, and Applied AI roles across Saudi Arabia, GCC, and international teams.',
      copyEmail: 'Copy Email: mohammed.hashem.bdier@gmail.com',
      copiedToast: 'Email copied to clipboard!',
      viewGithub: 'View on GitHub ↗',
      commercialNote: 'Commercial Production App (Proprietary)',
      prevProject: '← Previous',
      nextProject: 'Next →',
      fxOn: '3D ON',
      fxOff: '3D OFF',
      fxLabel: 'Toggle 3D spatial motion',
      drawerMenuTitle: 'Navigation',
      footerRights: '© 2026 Mohammed Hashem Bdier — محمد هاشم بدير',
      footerMeta: 'Damascus, Syria • Flutter • AI & NLP • ROS 2 • 3D Systems',
      railLabels: ['01 Hero', '02 Craft', '03 Projects', '04 Career', '05 Stack', '06 Contact']
    },
    ar: {
      pageTitle: 'محمد هاشم بدير (Mohammed Hashem Bdier) — مهندس برمجيات وذكاء اصطناعي',
      brandSub: 'برمجيات وذكاء اصطناعي',
      navCraft: 'المنهجية',
      navProjects: 'المشاريع',
      navExperience: 'الخبرات',
      navEducation: 'التعليم',
      navSkills: 'التقنيات',
      navContact: 'التواصل',
      heroBadge: 'متاح لفرص العمل عن بُعد في هندسة البرمجيات والذكاء الاصطناعي',
      bilingualAlt: 'Mohammed Hashem Bdier',
      bilingualTag: 'MHB · هندسة الأنظمة والذكاء الاصطناعي',
      heroTitle: 'محمد هاشم <span class="accent">بدير</span>',
      heroSubtitle:
        'مهندس برمجيات وذكاء اصطناعي مختص في <bdi dir="ltr"><strong>Flutter</strong></bdi> (+15 ألف مستخدم)، <strong>الذكاء الاصطناعي ومعالجة العربية <bdi dir="ltr">NLP</bdi></strong>، <strong>الرؤية الحاسوبية</strong>، <strong>روبوتات <bdi dir="ltr">ROS 2</bdi></strong>، ومعمارية <bdi dir="ltr"><strong>Clean Architecture</strong></bdi>.',
      heroQuote: '"مصمم يرى من خلال الكود... ومطوّر يرسم بالمنطق!"',
      ctaProjects: 'استعرض 16 مشروعاً',
      ctaCV: 'تحميل السيرة الذاتية (PDF)',
      teleUsers: 'مستخدم',
      teleGpa: 'بكالوريوس WASC',
      teleAi: 'جامعة دمشق',
      metricUsers: 'مستخدم لتطبيقات إنتاجية (99.5% استقرار)',
      metricGPA: 'بكالوريوس CS معتمد من WASC (منحة كاملة)',
      metricRepos: 'مستودعاً ومشروعاً مفتوح المصدر',
      metricAI: 'هندسة الذكاء الصنعي و NLP • جامعة دمشق',
      craftEyebrow: '02 // المنهجية الهندسية',
      craftTitle: 'كيف أصمم وأبني الأنظمة البرمجية',
      projectsEyebrow: '03 // معرض الأعمال الهندسية',
      projectsTitle: 'أبرز المشاريع التقنية',
      filterAll: 'الكل',
      filterFlutter: 'Flutter وموبايل',
      filterAI: 'ذكاء اصطناعي ورؤية',
      filterRobotics: 'روبوتية',
      filterSystems: 'أنظمة وسطح مكتب',
      inspectLabel: 'التفاصيل ←',
      spotlightBadge: '01 // دراسة حالة رائدة',
      readCaseStudy: 'اقرأ دراسة الحالة ←',
      githubShort: 'GitHub ↗',
      openGithubAria: 'عرض المستودع على GitHub',
      proprietaryAria: 'تطبيق إنتاجي تجاري مغلق المصدر',
      expEyebrow: '04 // المسار المهني',
      expTitle: 'الخبرات العملية',
      eduEyebrow: '04B // التأسيس الأكاديمي',
      eduTitle: 'التعليم المزدوج والشهادات',
      skillsEyebrow: '05 // الترسانة التقنية',
      skillsTitle: 'التقنيات الأساسية',
      contactEyebrow: '06 // لنبني شيئاً عظيماً معاً',
      contactTitle: 'جاهز لبناء أنظمة موبايل وذكاء اصطناعي قابلة للتوسع؟',
      contactDesc:
        'متاح لفرص العمل عن بُعد في تطوير Flutter وهندسة البرمجيات والذكاء الاصطناعي مع شركات السعودية والخليج والفرق العالمية.',
      copyEmail: 'نسخ البريد: mohammed.hashem.bdier@gmail.com',
      copiedToast: 'تم نسخ البريد الإلكتروني!',
      viewGithub: 'عرض الكود على GitHub ↗',
      commercialNote: 'تطبيق إنتاجي تجاري (مغلق المصدر)',
      prevProject: 'السابق →',
      nextProject: '← التالي',
      fxOn: '3D مفعّل',
      fxOff: '3D متوقف',
      fxLabel: 'تبديل حركة المشهد ثلاثي الأبعاد',
      drawerMenuTitle: 'القائمة الرئيسية',
      footerRights: '© 2026 محمد هاشم بدير — Mohammed Hashem Bdier',
      footerMeta: 'دمشق، سوريا • Flutter • الذكاء الاصطناعي و NLP • ROS 2',
      railLabels: ['01 البداية', '02 المنهجية', '03 المشاريع', '04 الخبرات', '05 التقنيات', '06 التواصل']
    }
  };

  const DOMAIN_ICONS = {
    mobile: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M9 6h6M9 10h6M12 18h.01"/></svg>',
    ai: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/></svg>',
    systems: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"/><path d="M12 22V12M12 12 3 7M12 12l9-5"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
  };

  const PILLARS = [
    {
      code: '01 //',
      icon: 'mobile',
      filter: 'flutter',
      title: {
        en: 'Production Mobile & Clean Architecture',
        ar: 'تطبيقات إنتاجية ومعمارية نظيفة'
      },
      desc: {
        en: 'Engineering multi-platform Flutter apps (Android, iOS, Web, Desktop) with strict Clean Architecture, MVVM, BLoC/Cubit, encrypted Hive/SQLite offline sync, and 60fps UI/UX precision.',
        ar: 'بناء تطبيقات Flutter متعددة المنصات (أندرويد، iOS، ويب، سطح مكتب) بمعمارية Clean Architecture و MVVM و BLoC/Cubit وتخزين أوفلاين مشفّر بـ Hive/SQLite وتجربة 60fps.'
      },
      meta: {
        en: 'Hyper Cash • Hyper Net • Al-Fateh • Bookly • Kafaa',
        ar: 'Hyper Cash • Hyper Net • الفتح • Bookly • كفاءة'
      }
    },
    {
      code: '02 //',
      icon: 'ai',
      filter: 'ai',
      title: {
        en: 'Applied AI, Arabic NLP & Computer Vision',
        ar: 'الذكاء الاصطناعي ومعالجة العربية والرؤية'
      },
      desc: {
        en: 'Combining 22-model clinical Arabic NLP ensembles (PyTorch, DAPT-MLM) with zero-ML 41 FPS OpenCV augmented reality pipelines and from-scratch Pure NumPy deep neural networks.',
        ar: 'الجمع بين منظومات NLP طبية عربية بـ +22 نموذجاً (PyTorch و DAPT-MLM)، ومحركات رؤية حاسوبية فورية 41 FPS بـ OpenCV، وشبكات عصبية عميقة مبنية من الصفر بـ Pure NumPy.'
      },
      meta: {
        en: 'Arabic Clinical NLP • AR Word Search • Green Mind • bdier-mini-nn',
        ar: 'تصنيف طبي عربي • واقع معزز فوري • Green Mind • bdier-mini-nn'
      }
    },
    {
      code: '03 //',
      icon: 'systems',
      filter: 'systems',
      title: {
        en: 'Robotics, 3D Graphics & Core Systems',
        ar: 'الروبوتية، الرسوميات ثلاثية الأبعاد والأنظمة'
      },
      desc: {
        en: 'From cooperative KUKA youBot ROS 2 Jazzy manipulation and C++ OpenGL 3.3 GLSL shaders to Three.js WebGL physics, PySide6 prepress studios, and custom Java SQL compilers.',
        ar: 'من التنسيق التعاوني لروبوتات KUKA youBot عبر ROS 2 Jazzy ومظللات OpenGL 3.3 GLSL، إلى محاكاة Three.js الفيزيائية، استوديو PressForge بـ PySide6، ومترجم SQL بلغة Java.'
      },
      meta: {
        en: 'ROS 2 youBot • PressForge • OpenGL 3.3 • Three.js • SQLCompiler',
        ar: 'ROS 2 youBot • PressForge • OpenGL 3.3 • Three.js • SQLCompiler'
      }
    }
  ];

  // All 16 engineering projects preserved 100% verbatim
  const PROJECTS = [
    {
      id: 'arabic-medical-nlp',
      category: 'ai',
      catLabel: { en: 'Arabic NLP • PyTorch', ar: 'NLP طبي • PyTorch' },
      metric: { en: '0.88527 F1', ar: '0.88527 F1' },
      spotlightKpis: {
        en: [
          ['0.88527', 'Macro F1 LB'],
          ['22 Models', '3 Families'],
          ['72.6k', 'Arabic Q&As']
        ],
        ar: [
          ['0.88527', 'Macro F1'],
          ['+22 نموذجاً', '3 عائلات'],
          ['72.6 ألف', 'سؤال طبي']
        ]
      },
      date: { en: 'Dec 2026', ar: 'ديسمبر 2026' },
      thumb: 'assets/thumbs/thumb_arabic_nlp.png',
      url: 'https://github.com/MohammedHashemBdier/arabic-medical-question-classification',
      title: {
        en: 'Arabic Medical Question Classification',
        ar: 'تصنيف الأسئلة الطبية العربية — NLP Ensemble'
      },
      summary: {
        en: '22-model 3-family Arabic Clinical NLP ensemble on 72,669 Altibbi Q&As (10 specialties), achieving 0.88527 Kaggle LB Macro F1 & 89.68% Val Accuracy with strict zero-leakage.',
        ar: 'منظومة NLP طبية عربية تدمج +22 نموذجاً عبر 3 عائلات على 72,669 سؤالاً طبياً (10 اختصاصات)، حققت 0.88527 Macro F1 على Kaggle ودقة تحقق 89.68% دون أي تسرب بيانات.'
      },
      highlights: {
        en: [
          '3-Family Diversity: TF-IDF/NB-SVM + custom WideDeepHybridSparseNet v2 (0.8564 Macro F1, beating mDeBERTa-v3) + Domain-Adaptive Arabic BERTs (AraBERTv02-Large, ARBERTv2, MARBERTv2, CAMeLBERT-Mix).',
          "Arabic Tokenizer [UNK] Forensics & DAPT-MLM on 58,101 medical questions (lifting blood-pressure '/' accuracy from 91.08% to 91.69%).",
          'WLP4 + [CLS]+Mean+Attention Fusion + LLRD 0.92 + OOF-GeoMean blending (98.4% win rate across 1,000 bootstrap splits) & zero-leakage ethics.'
        ],
        ar: [
          'دمج 3 عائلات مختلفة (+22 نموذجاً): نماذج خطية (TF-IDF/NB-SVM) + شبكة عصبية هجينة مصممة خصيصاً تفوّقت على mDeBERTa-v3 + محوّلات عربية متكيفة طبياً.',
          'تشخيص رموز [UNK] وتدريب DAPT-MLM على 58,101 سؤال طبي، مما رفع دقة أسئلة الضغط من 91.08% إلى 91.69%.',
          'دمج إحصائي موثّق (نسبة تفوّق 98.4% في 1,000 اختبار Bootstrap) مع التزام تام بالنزاهة العلمية واستبعاد تسرب الـ ID.'
        ]
      },
      tags: ['PyTorch', 'Arabic NLP', 'Transformers', 'DAPT-MLM', '0.88527 F1']
    },
    {
      id: 'alfateh',
      category: 'flutter',
      catLabel: { en: 'Flutter • Enterprise', ar: 'Flutter • مؤسسي' },
      metric: { en: '71/71 Tests', ar: '71/71 اختبار' },
      date: { en: 'Sep 2026 – Oct 2026', ar: 'سبتمبر 2026 – أكتوبر 2026' },
      thumb: 'assets/thumbs/thumb_alfateh.png',
      url: 'https://github.com/MohammedHashemBdier/Al_Fateh_Management',
      title: { en: 'Al-Fateh Management System', ar: 'منظومة الفتح لإدارة مزودي الإنترنت' },
      summary: {
        en: '4-platform enterprise ISP operations suite (Windows, Web, Android, iOS) with GPS geofencing, 7-role RBAC, encrypted offline caching, and 71/71 passing tests.',
        ar: 'منظومة مؤسسية على 4 منصات (ويندوز، ويب، أندرويد، iOS) تدمج تذاكر الدعم الفني، الحضور بالـ GPS Geofencing، نظام صلاحيات RBAC لـ 7 أدوار، وتخزين أوفلاين مشفّر مع 71/71 اختباراً ناجحاً.'
      },
      highlights: {
        en: [
          'Clean Architecture + MVVM + BLoC/Cubit + GoRouter + get_it DI with 0 static analysis warnings.',
          'GPS Geofencing module with OpenStreetMap (50m HQ perimeter) and anti-tampering Mock GPS detection.',
          'Zero-plaintext SHA-256 authentication, encrypted local cache, offline sync queue, and Arabic RTL / English LTR.'
        ],
        ar: [
          'معمارية Clean Architecture + MVVM + BLoC/Cubit + GoRouter مع 0 تحذيرات Static Analysis.',
          'وحدة حضور بالـ GPS عبر OpenStreetMap (نطاق 50 متراً) وكشف المواقع الوهمية (Mock GPS).',
          'تشفير كامل للتخزين المحلي، مصادقة SHA-256، مزامنة أوفلاين، ودعم عربي RTL وإنجليزي LTR.'
        ]
      },
      tags: ['Flutter', 'Clean MVVM', 'BLoC', 'GPS Geofencing', '71/71 Tests']
    },
    {
      id: 'pressforge',
      category: 'systems',
      catLabel: { en: 'Python • Prepress', ar: 'Python • طباعة' },
      metric: { en: '1M+ VDP', ar: '+1M قسيمة' },
      date: { en: 'Dec 2026 – Present', ar: 'ديسمبر 2026 – الآن' },
      thumb: 'assets/thumbs/thumb_pressforge.png',
      url: 'https://github.com/MohammedHashemBdier/BookletMaker',
      title: { en: 'PressForge Studio', ar: 'PressForge Studio — استوديو المطبعة الذكي' },
      summary: {
        en: 'Unified offline-first desktop & CLI prepress studio for print imposition, Arabic RTL cover design, and 1M+ Cut-and-Stack VDP vouchers with CI/CD builds.',
        ar: 'استوديو مفتوح المصدر لمعالجة ما قبل الطباعة والترقيم التجاري (VDP) بدعم كامل للعربية RTL، يجمع المونتاج الطباعي وتصميم الأغلفة وتوليد أكثر من مليون قسيمة مرقمة بـ QR.'
      },
      highlights: {
        en: [
          'Imposition Engine: Saddle-Stitch, Signatures (8/16/32), Creep compensation, Bleed/Crop marks & 180° duplex.',
          'Smart Cover Studio: 12 designer templates, automatic PDF palette extraction & GSM spine-width calculator.',
          '25 automated pytest tests + GitHub Actions building dual Windows EXEs (PressForgeStudio & ReceiptMaker).'
        ],
        ar: [
          'محرك مونتاج طباعي رياضي: Saddle-Stitch، ملازم 8/16/32، تعويض الزحف Creep، وعلامات القص.',
          '12 قالب غلاف ذكي، استخراج لوحة ألوان تلقائي من الـ PDF، وحساب عرض الكعب حسب وزن الورق GSM.',
          '25 اختبار pytest مؤتمت وخطوط GitHub Actions تبني نسختي Windows EXE تلقائياً.'
        ]
      },
      tags: ['Python', 'PySide6', 'PyMuPDF', 'Arabic RTL', 'GitHub Actions']
    },
    {
      id: 'ar-solver',
      category: 'ai',
      catLabel: { en: 'Vision • AR', ar: 'رؤية • واقع معزز' },
      metric: { en: '31–41 FPS', ar: '31–41 FPS' },
      date: { en: 'Nov 2026 – Dec 2026', ar: 'نوفمبر 2026 – ديسمبر 2026' },
      thumb: 'assets/thumbs/thumb_ar_wordsearch.png',
      url: 'https://github.com/MohammedHashemBdier/real-time-ar-word-search-solver',
      title: {
        en: 'Real-Time AR Word Search Solver',
        ar: 'محرك حل الألغاز بالواقع المعزز الفوري'
      },
      summary: {
        en: 'Zero-ML/zero-OCR live video AR solver running at 31–41 FPS (720p) with LK+RANSAC+ECC tracking, hand-occlusion masking, EN + 28 Arabic letters & 44/44 unit tests.',
        ar: 'محرك رؤية حاسوبية كلاسيكية يعمل بسرعة 31–41 إطار/ثانية دون أي نماذج ML أو OCR، مع تتبع LK+RANSAC+ECC، عزل إعاقة اليد، وتعرف على الإنجليزية و28 حرفاً عربياً.'
      },
      highlights: {
        en: [
          '5-state FSM (SEARCH → LOCK → READ → TRACK ↔ LOST) with 1.75–2.44 px corner reprojection error.',
          '98.4%–100% letter recognition via NCC + geometric disambiguation & Trie-pruned Wasla search (1.9 ms).',
          'Pure-NumPy re-implementations of DLT+RANSAC, bilinear warping, integral-image NCC & connected components.'
        ],
        ar: [
          'آلة حالات 5-state FSM بدقة إعادة إسقاط 1.75–2.44 بكسل وتتبع مقاوم لحجب اليد.',
          'دقة تعرف 98.4%–100% للحروف العربية والإنجليزية وبحث Trie بزمن وسطي 1.9 مللي ثانية.',
          'إعادة بناء خوارزميات CV من الصفر بـ Pure NumPy مع 44/44 اختبار وحدة ناجح.'
        ]
      },
      tags: ['OpenCV', 'Pure NumPy', '31–41 FPS', 'Arabic CV', '44/44 Tests']
    },
    {
      id: 'youbot',
      category: 'robotics',
      catLabel: { en: 'ROS 2 • Robotics', ar: 'ROS 2 • روبوتية' },
      metric: { en: '±1.5mm IK', ar: '±1.5mm IK' },
      date: { en: 'Dec 2026', ar: 'ديسمبر 2026' },
      thumb: 'assets/thumbs/thumb_youbot.png',
      url: 'https://github.com/MohammedHashemBdier/robotics-youbot-ros2-project',
      title: {
        en: 'Cooperative Dual-Robot Cube Sorting',
        ar: 'نظام فرز تعاوني لروبوتين KUKA youBot'
      },
      summary: {
        en: 'Cooperative KUKA youBot multi-robot manipulation system in Webots & ROS 2 Jazzy with onboard RGB vision, analytical 5-DOF IK (±1.5mm), and ACK topic handoffs.',
        ar: 'نظام روبوتي تعاوني بروبوتين KUKA youBot في Webots و ROS 2 Jazzy لفرز ونقل المكعبات عبر منصة وسطية باستخدام كاميرات RGB وكينماتيكا عكسية 5-DOF وتنسيق ROS 2.'
      },
      highlights: {
        en: [
          'Dynamic onboard RGB camera scanning (floor_cam, cube_cam) with zero Supervisor cheats.',
          'Omnidirectional Mecanum-wheel GPS+IMU stabilization (±1.5 mm) & simultaneous 2-cube batching.',
          'Decoupled robot1_node & robot2_node coordinating over ROS 2 topics with reliable ACK handshakes.'
        ],
        ar: [
          'رؤية ديناميكية كاملة عبر كاميرات الروبوت دون أي استخدام لصلاحيات Supervisor.',
          'ملاحة Mecanum بدقة ±1.5 مم ونقل مكعبين معاً (القبضة + الظهر) مع كينماتيكا عكسية تحليلية.',
          'تنسيق كامل بين عقدتي ROS 2 عبر رسائل وبروتوكول ACK موثوق.'
        ]
      },
      tags: ['ROS 2 Jazzy', 'Webots', 'Python', '5-DOF IK', 'RGB Vision']
    },
    {
      id: 'hyper',
      category: 'flutter',
      catLabel: { en: 'Flutter • Production', ar: 'Flutter • إنتاجي' },
      metric: { en: '15k+ Users', ar: '+15 ألف مستخدم' },
      date: { en: 'Nov 2024 – Sep 2025', ar: 'نوفمبر 2024 – سبتمبر 2025' },
      thumb: 'assets/thumbs/thumb_hyper.png',
      url: null,
      title: { en: 'Hyper Cash & Hyper Net ISP', ar: 'تطبيقا Hyper Cash و Hyper Net التجاريان' },
      summary: {
        en: 'Commercial Flutter fintech wallet & telecom self-service apps serving 15,000+ active subscribers with 99.5%+ crash-free sessions and 60% fewer API roundtrips.',
        ar: 'تطبيقان تجاريان بـ Flutter للدفع الإلكتروني وخدمات الإنترنت يَخدمان أكثر من 15,000 مشترك نشط بنسبة استقرار تتجاوز 99.5% وتخفيض طلبات الـ API بنسبة 60%.'
      },
      highlights: {
        en: [
          'Hyper Cash: Biometric authentication, instant checkout workflows & custom micro-animations (-25% drop-off).',
          'Hyper Net ISP: Multi-language self-service portal, dynamic theming & push notifications.',
          'Clean Architecture + MVVM with BLoC/Cubit and Hive/SQLite offline-first caching.'
        ],
        ar: [
          'Hyper Cash: محفظة إلكترونية بمصادقة بيومترية وتجربة دفع فورية خفّضت التراجع بنسبة 25%.',
          'Hyper Net ISP: بوابة خدمة ذاتية متعددة اللغات مع ثيمات ديناميكية وإشعارات فورية.',
          'معمارية Clean Architecture + MVVM مع Hive/SQLite للعمل السلس دون إنترنت.'
        ]
      },
      tags: ['Flutter', '15,000+ Users', '99.5% Crash-Free', 'FinTech', 'BLoC']
    },
    {
      id: 'greenmind',
      category: 'ai',
      catLabel: { en: 'Deep AI • FastAPI', ar: 'تعلم عميق • FastAPI' },
      metric: { en: '96.2% Acc', ar: 'دقة 96.2%' },
      date: { en: 'Jul 2026 – Sep 2026', ar: 'يوليو 2026 – سبتمبر 2026' },
      thumb: 'assets/thumbs/thumb_greenmind.png',
      url: 'https://github.com/MohammedHashemBdier/Green-Mind-AI-Service',
      title: {
        en: 'Green Mind — AI Plant Disease Microservice',
        ar: 'Green Mind — خدمة تشخيص أمراض النباتات'
      },
      summary: {
        en: 'TensorFlow/Keras CNN microservice achieving 96.2% diagnostic accuracy across 38 crop disease classes (50k+ images) with sub-200ms async FastAPI inference.',
        ar: 'خدمة تعلم عميق باستخدام TensorFlow/Keras تحقق دقة 96.2% عبر 38 مرضاً نباتياً (50 ألف صورة) مع واجهة FastAPI سريعة بزمن استجابة أقل من 200 مللي ثانية.'
      },
      highlights: {
        en: [
          'Trained deep CNN on 50,000+ leaf images achieving 96.2% classification accuracy across 38 classes.',
          'Asynchronous FastAPI REST microservice delivering sub-200ms inference latency.',
          'Integrated with a localized Agricultural Knowledge Base for actionable crop remedies.'
        ],
        ar: [
          'تدريب شبكة عصبية التفافية CNN على أكثر من 50,000 صورة بدقة 96.2%.',
          'نشر واجهة FastAPI غير متزامنة بزمن استجابة أقل من 200 مللي ثانية.',
          'ربط التنبؤات بقاعدة معرفية زراعية لتقديم خطط علاج محلية دقيقة.'
        ]
      },
      tags: ['TensorFlow', 'Keras', 'FastAPI', '96.2% Acc', 'Sub-200ms']
    },
    {
      id: 'mininn',
      category: 'ai',
      catLabel: { en: 'AI • Pure NumPy', ar: 'تعلم عميق • NumPy' },
      metric: { en: '97.4% MNIST', ar: '97.4% MNIST' },
      date: { en: 'Aug 2026 – Sep 2026', ar: 'أغسطس 2026 – سبتمبر 2026' },
      thumb: 'assets/thumbs/thumb_bdier_nn.png',
      url: 'https://github.com/MohammedHashemBdier/bdier-mini-nn',
      title: {
        en: 'bdier-mini-nn — Pure NumPy Neural Net',
        ar: 'bdier-mini-nn — مكتبة شبكات عصبية بـ Pure NumPy'
      },
      summary: {
        en: 'Custom deep neural network library engineered entirely from scratch in Pure NumPy with zero ML dependencies, achieving 97.4% test accuracy on MNIST.',
        ar: 'مكتبة شبكات عصبية عميقة مبنية بالكامل من الصفر باستخدام Pure NumPy دون أي مكتبات تعلم آلي جاهزة، حققت دقة 97.4% على MNIST.'
      },
      highlights: {
        en: [
          'Manual forward/backward tensor propagation, gradient computation & modular layers from first principles.',
          'Numerically stable ReLU, Sigmoid, Softmax activations & cross-entropy loss implementations.',
          'Achieved 97.4% MNIST accuracy without TensorFlow or PyTorch.'
        ],
        ar: [
          'بناء خوارزميات الانتشار الأمامي والخلفي وحساب التدرجات من المبادئ الرياضية الأولى.',
          'تنفيذ دوال التفعيل ReLU و Sigmoid و Softmax ودالة الخسارة Cross-Entropy.',
          'تحقيق دقة اختبار 97.4% على MNIST بدون TensorFlow أو PyTorch.'
        ]
      },
      tags: ['Pure NumPy', 'Python', 'Backpropagation', '97.4% MNIST']
    },
    {
      id: 'bookly',
      category: 'flutter',
      catLabel: { en: 'Flutter • Clean Arch', ar: 'Flutter • معمارية' },
      metric: { en: 'Hive Offline', ar: 'Hive أوفلاين' },
      date: { en: 'Nov 2024 – Dec 2024', ar: 'نوفمبر 2024 – ديسمبر 2024' },
      thumb: 'assets/thumbs/thumb_bookly.png',
      url: 'https://github.com/MohammedHashemBdier/Bookly-App-Clean-Architecture',
      title: {
        en: 'Bookly App — Clean Architecture Showcase',
        ar: 'تطبيق Bookly — مرجع Clean Architecture'
      },
      summary: {
        en: 'Production Flutter reference architecture implementing strict Domain, Data, and Presentation layers with Cubit and zero-latency Hive NoSQL offline caching.',
        ar: 'تطبيق مرجعي بـ Flutter يطبق فصلاً صارماً لطبقات Domain و Data و Presentation باستخدام Cubit وتخزين محلي فوري عبر Hive NoSQL.'
      },
      highlights: {
        en: [
          '100% decoupling between UI, business logic, and remote APIs via Repository contracts.',
          'Zero-latency Hive local caching with background sync, pagination & repository unit tests.'
        ],
        ar: [
          'فصل كامل بين واجهة المستخدم ومنطق العمل والـ APIs الخارجية.',
          'تخزين أوفلاين فوري بـ Hive مع Pagination واختبارات وحدة لطبقة المستودعات.'
        ]
      },
      tags: ['Flutter', 'Clean Architecture', 'Cubit', 'Hive NoSQL']
    },
    {
      id: 'kafaa',
      category: 'flutter',
      catLabel: { en: 'Flutter • 4-Platform', ar: 'Flutter • 4 أنظمة' },
      metric: { en: '+65% KPI', ar: '+65% كفاءة' },
      date: { en: 'Jun 2024 – Aug 2024', ar: 'يونيو 2024 – أغسطس 2024' },
      thumb: 'assets/thumbs/thumb_kafaa.png',
      url: 'https://github.com/MohammedHashemBdier/Kafaa',
      title: {
        en: 'Kafaa — Multi-Platform KPI & Incentive Suite',
        ar: 'منصة كفاءة — تقييم الأداء والحوافز'
      },
      summary: {
        en: 'Enterprise employee evaluation & automated bonus platform running natively across Android, iOS, Windows & macOS from a single Flutter codebase (+65% efficiency).',
        ar: 'نظام مؤسسي لتقييم أداء الموظفين وحساب الحوافز تلقائياً يعمل على 4 أنظمة (Android, iOS, Windows, macOS) من كود واحد مع رفع الكفاءة بنسبة 65%.'
      },
      highlights: {
        en: [
          'Adaptive responsive dashboards across mobile and desktop form factors.',
          'Automated KPI tracking, milestone evaluation & bonus calculation engine (+65% efficiency).'
        ],
        ar: [
          'واجهات متجاوبة بالكامل بين الموبايل وسطح المكتب.',
          'محرك آلي لتتبع الأهداف وحساب المكافآت الإدارية بكفاءة أعلى بـ 65%.'
        ]
      },
      tags: ['Flutter', '4 Platforms', 'KPI Engine', '+65% Efficiency']
    },
    {
      id: 'sqlcompiler',
      category: 'systems',
      catLabel: { en: 'Java • Compiler', ar: 'Java • مترجمات' },
      metric: { en: 'Java AST', ar: 'Java AST' },
      date: { en: '2026', ar: '2026' },
      thumb: 'assets/thumbs/thumb_sqlcompiler.png',
      url: 'https://github.com/MohammedHashemBdier/SQLCompiler',
      title: {
        en: 'SQLCompiler — Custom SQL Engine & Parser',
        ar: 'SQLCompiler — مترجم ومحرك استعلامات SQL'
      },
      summary: {
        en: 'Custom SQL lexical analyzer, syntax parser, AST generator, and semantic validator engineered from scratch in Java.',
        ar: 'محلل معجمي ونحوي ومترجم استعلامات SQL مخصص مبني من الصفر بلغة Java مع توليد شجرة AST والتحقق الدلالي.'
      },
      highlights: {
        en: [
          'Custom Lexer & Parser evaluating formal SQL grammar rules and constructing Abstract Syntax Trees.',
          'Semantic validation routines demonstrating formal language and compiler construction mastery.'
        ],
        ar: [
          'بناء Lexer و Parser مخصصين لتحليل قواعد SQL وتوليد شجرة AST.',
          'خوارزميات تحقق دلالي ونحوي متكاملة.'
        ]
      },
      tags: ['Java', 'Lexer & Parser', 'AST', 'Compiler Design']
    },
    {
      id: 'patterndoctor',
      category: 'ai',
      catLabel: { en: 'Expert AI • Rete', ar: 'ذكاء رمزي • Rete' },
      metric: { en: 'Rete AI', ar: 'خوارزمية Rete' },
      date: { en: '2026', ar: '2026' },
      thumb: 'assets/thumbs/thumb_pattern_doctor.png',
      url: 'https://github.com/MohammedHashemBdier/Pattern-Doctor',
      title: {
        en: 'Pattern Doctor — GoF Expert System',
        ar: 'Pattern Doctor — نظام خبير بأنماط التصميم'
      },
      summary: {
        en: 'Bilingual rule-based AI expert system using the Rete algorithm (Experta/Python) to diagnose architectural bottlenecks and recommend Gang of Four design patterns.',
        ar: 'نظام خبير ثنائي اللغة يطبق خوارزمية Rete عبر Experta لتشخيص المشاكل المعمارية واقتراح أنسب أنماط التصميم (GoF).'
      },
      highlights: {
        en: [
          'Rete inference engine evaluating architectural symptoms across all 23 GoF design patterns.',
          'Interactive bilingual diagnostic decision-tree workflow.'
        ],
        ar: [
          'محرك استنتاج بخوارزمية Rete يغطي أنماط التصميم الـ 23.',
          'شجرة قرار تشخيصية تفاعلية باللغتين العربية والإنجليزية.'
        ]
      },
      tags: ['Python', 'Experta', 'Rete Algorithm', 'GoF Patterns']
    },
    {
      id: 'pixellab',
      category: 'systems',
      catLabel: { en: 'C# .NET • Imaging', ar: 'C# .NET • صور' },
      metric: { en: 'Convolution', ar: 'ترشيح مكاني' },
      date: { en: '2026', ar: '2026' },
      thumb: 'assets/thumbs/thumb_pixellab.png',
      url: 'https://github.com/MohammedHashemBdier/PixelLab',
      title: {
        en: 'PixelLab — Digital Image Processing Studio',
        ar: 'PixelLab — استوديو معالجة الصور الرقمية'
      },
      summary: {
        en: 'C# .NET desktop multimedia studio implementing custom spatial convolution kernels (Sobel, Prewitt, Gaussian), multi-color-space transforms, and histogram equalization.',
        ar: 'تطبيق سطح مكتب بـ C# .NET لمعالجة الصور الرقمية يضم مرشحات التفاف مكانية مخصصة (Sobel, Gaussian)، تحويلات فضاءات الألوان، ومعادلة المدرج التكراري.'
      },
      highlights: {
        en: [
          'Custom spatial filters: Gaussian blur, Sobel/Prewitt edge detection, sharpening & noise reduction.',
          'RGB, HSV, HSL, CMYK transformations & interactive histogram/contrast stretching.'
        ],
        ar: [
          'مرشحات مكانية مخصصة لكشف الحواف وتنعيم الصور وتقليل الضجيج.',
          'تحويلات فضاءات الألوان RGB/HSV/CMYK ومعادلة التباين التفاعلية.'
        ]
      },
      tags: ['C# .NET', 'Convolution', 'Sobel/Gaussian', 'Histograms']
    },
    {
      id: 'opengl',
      category: 'systems',
      catLabel: { en: 'C++ • OpenGL 3D', ar: 'C++ • رسوميات 3D' },
      metric: { en: 'GLSL 3.3', ar: 'GLSL 3.3' },
      date: { en: '2026', ar: '2026' },
      thumb: 'assets/thumbs/thumb_opengl.png',
      url: 'https://github.com/MohammedHashemBdier/3D-OpenGL-Car-Showroom',
      title: {
        en: '3D OpenGL Car Showroom',
        ar: 'معرض سيارات ثلاثي الأبعاد بـ OpenGL'
      },
      summary: {
        en: 'Interactive 3D virtual car showroom engineered in C++ with Modern OpenGL 3.3 Core, custom GLSL Phong lighting shaders, GLM matrices, and Wavefront .OBJ parser.',
        ar: 'محاكاة ثلاثية الأبعاد تفاعلية بلغة C++ و OpenGL 3.3 Core مع مظللات GLSL مخصصة للإضاءة ومحلل ملفات .OBJ وكاميرا منظور أول.'
      },
      highlights: {
        en: [
          'Custom vertex & fragment GLSL shaders implementing ambient, diffuse, and specular lighting.',
          'Wavefront .OBJ 3D model parser and interactive first-person camera navigation.'
        ],
        ar: [
          'كتابة مظللات GLSL مخصصة لنماذج الإضاءة الواقعية.',
          'تطوير محلل نماذج .OBJ ثلاثية الأبعاد مع تحكم كاميرا تفاعلي.'
        ]
      },
      tags: ['C++', 'OpenGL 3.3', 'GLSL', 'GLM', 'SFML']
    },
    {
      id: 'scientific',
      category: 'systems',
      catLabel: { en: 'Three.js • WebGL', ar: 'Three.js • فيزياء' },
      metric: { en: 'WebGL 60fps', ar: 'WebGL 60fps' },
      date: { en: '2024', ar: '2024' },
      thumb: 'assets/thumbs/thumb_scientific.png',
      url: 'https://github.com/MohammedHashemBdier/Scientific-Calculations',
      title: {
        en: 'Scientific Calculations — 3D Physics Engine',
        ar: 'محرك المحاكاة الفيزيائية والرياضية 3D'
      },
      summary: {
        en: 'Web-based 3D physics & mathematical simulation engine using Three.js and WebGL for interactive real-time numerical visualization at 60fps.',
        ar: 'محرك محاكاة رياضية وفيزيائية ثلاثي الأبعاد على الويب باستخدام Three.js و WebGL يعمل بسلاسة 60 إطاراً بالثانية.'
      },
      highlights: {
        en: [
          'Real-time physical simulation models with interactive parameter controls & dynamic 3D lighting.',
          'Optimized WebGL scene graphs achieving smooth 60fps browser execution.'
        ],
        ar: [
          'نماذج محاكاة فيزيائية فورية مع تحكم تفاعلي بالمتغيرات وإضاءة ثلاثية الأبعاد.',
          'تحسين مشاهد WebGL لتحقيق 60 إطاراً بالثانية داخل المتصفح.'
        ]
      },
      tags: ['Three.js', 'WebGL', 'JavaScript', '60 FPS']
    },
    {
      id: 'chroma',
      category: 'ai',
      catLabel: { en: 'Search AI • Pygame', ar: 'بحث ذكي • Pygame' },
      metric: { en: 'A* / BFS', ar: 'A* / BFS' },
      date: { en: '2025', ar: '2025' },
      thumb: 'assets/thumbs/thumb_chroma.png',
      url: 'https://github.com/MohammedHashemBdier/The-Chroma-Escape',
      title: {
        en: 'The Chroma Escape — Search Pathfinding AI',
        ar: 'The Chroma Escape — ذكاء خوارزميات البحث'
      },
      summary: {
        en: 'Interactive puzzle & pathfinding AI visualizer implementing A*, Greedy Best-First, BFS & DFS with Manhattan/Euclidean heuristics in Python & Pygame.',
        ar: 'محاكاة تفاعلية لخوارزميات البحث الذكية (A* و Greedy و BFS و DFS) مع دوال إرشادية وتصوير حي خطوة بخطوة بـ Python و Pygame.'
      },
      highlights: {
        en: [
          'Implements informed & uninformed search strategies with Manhattan and Euclidean heuristics.',
          'Real-time step-by-step algorithmic execution visualizer.'
        ],
        ar: [
          'تنفيذ خوارزميات البحث الموجهة وغير الموجهة مع المسافات الإرشادية.',
          'محرك عرض بصري حي لتتبع خطوات البحث لحظياً.'
        ]
      },
      tags: ['Python', 'Pygame', 'A* / BFS / DFS', 'Heuristics']
    }
  ];

  const EXPERIENCE = {
    en: [
      {
        title: 'Application Software Developer (Flutter)',
        org: 'Hyper Technology · Full-time',
        date: 'Nov 2024 – Sep 2025',
        badges: ['15,000+ Users', '99.5% Crash-Free', '-60% API Calls'],
        desc: 'Spearheaded iOS & Android Flutter development for Hyper Cash & Hyper Net (15,000+ users). Reduced cycle time by 40%, cut API roundtrips by 60% via Hive/SQLite offline caching, and maintained 99.5%+ crash-free sessions.'
      },
      {
        title: 'Mobile Application Developer (Flutter)',
        org: 'Freelance',
        date: 'Jan 2022 – Present',
        badges: ['Clean Architecture', 'BLoC / Cubit', '60fps UI'],
        desc: 'Architecting cross-platform Flutter apps with Clean Architecture, BLoC/Cubit, REST/Firebase/Supabase integrations, and 60fps responsive UI.'
      },
      {
        title: 'Technical Support & Network Operations Specialist',
        org: 'Hypernet ISP',
        date: 'Sep 2022 – Sep 2025',
        badges: ['Tier-2 Diagnostics', '90%+ FCR'],
        desc: 'Delivered Tier-2 diagnostics for corporate & consumer DSL gateways with 90%+ first-contact resolution and streamlined CRM incident escalation pipelines.'
      },
      {
        title: 'UI/UX & Product Designer',
        org: 'Freelance',
        date: '2018 – Present',
        badges: ['25+ Design Systems', 'Figma & Lottie'],
        desc: 'Delivered 25+ end-to-end UI/UX design systems, Figma prototypes, and Lottie micro-animations, boosting dev handoff efficiency by 50%.'
      }
    ],
    ar: [
      {
        title: 'مطوّر تطبيقات برمجية (Flutter)',
        org: 'هايبر تكنولوجي · دوام كامل',
        date: 'نوفمبر 2024 – سبتمبر 2025',
        badges: ['+15 ألف مستخدم', '99.5% استقرار', '-60% طلبات API'],
        desc: 'قيادة تطوير تطبيقي Hyper Cash و Hyper Net (+15 ألف مستخدم) باستخدام Clean Architecture و BLoC/Cubit، مع تقليص زمن التطوير 40%، خفض طلبات الـ API بـ 60% عبر Hive/SQLite، والحفاظ على استقرار +99.5%.'
      },
      {
        title: 'مطوّر تطبيقات موبايل (Flutter)',
        org: 'عمل حر (Freelance)',
        date: 'يناير 2022 – الآن',
        badges: ['Clean Architecture', 'BLoC / Cubit', 'أداء 60fps'],
        desc: 'هندسة وتطوير تطبيقات متعددة المنصات بـ Flutter و Clean Architecture وربطها بـ REST APIs و Firebase و Supabase بأداء 60fps.'
      },
      {
        title: 'أخصائي دعم تقني وعمليات الشبكات',
        org: 'مزود خدمة الإنترنت هايبر نت',
        date: 'سبتمبر 2022 – سبتمبر 2025',
        badges: ['تشخيص Tier-2', '+90% حل فوري'],
        desc: 'تقديم تشخيص تقني متقدم (Tier-2) لبوابات الشركات والأفراد بنسبة حل من أول تواصل تتجاوز 90% وإدارة مسارات التصعيد عبر CRM.'
      },
      {
        title: 'مصمم منتجات وتجربة مستخدم (UI/UX)',
        org: 'عمل حر (Freelance)',
        date: '2018 – الآن',
        badges: ['+25 نظام تصميم', 'Figma و Lottie'],
        desc: 'تصميم أكثر من 25 مشروع UI/UX متكامل وأنظمة تصميم على Figma وحركات Lottie، مما رفع كفاءة التسليم للمطورين بنسبة 50%.'
      }
    ]
  };

  const EDUCATION = {
    en: [
      {
        title: 'B.S. in Computer Science (WASC Accredited)',
        org: 'University of the People · California, USA',
        date: 'Graduated Jun 2026',
        badges: ['WASC Accredited', '3.47 / 4.0 GPA', 'Full Scholarship'],
        desc: 'WASC (WSCUC) Regionally Accredited • GPA: 3.47 / 4.00 (126 Credits) • Full Academic Scholarship. Earned Undergraduate Certificates in Data Science (Oct 2026) and Network & Application Security (Feb 2026).'
      },
      {
        title: 'B.Eng. in Informatics Engineering (AI & NLP)',
        org: 'Damascus University · Faculty of ITE',
        date: '2021 – Present (Senior)',
        badges: ['AI & NLP Dept.', 'Computer Vision', 'Robotics'],
        desc: 'Department of Artificial Intelligence & Natural Language Processing. Core & specialization coursework: Machine Learning, Neural Networks, Computer Vision, NLP, Robotics, Knowledge-Based Systems, Compilers, Linear Algebra & Numerical Analysis.'
      },
      {
        title: 'Academic Credentials & Honors',
        org: 'UoPeople & Harvard CS50 AI',
        date: '2021 – 2026',
        badges: ['Data Science Cert', 'Network Security Cert'],
        desc: "Full 4-Year Academic Scholarship (UoPeople) • Undergraduate Certificates in Data Science & Network Security • CS50's Introduction to AI with Python (Harvard University, 100% score)."
      }
    ],
    ar: [
      {
        title: 'بكالوريوس في علوم الحاسوب (معتمد من WASC)',
        org: 'University of the People · كاليفورنيا، أمريكا',
        date: 'تخرج يونيو 2026',
        badges: ['اعتماد WASC', 'معدل 3.47 / 4.0', 'منحة كاملة'],
        desc: 'اعتماد إقليمي أمريكي WASC (WSCUC) • معدل تراكمي 3.47 / 4.00 (126 ساعة معتمدة) • منحة دراسية كاملة، مع شهادتين جامعيتين في علم البيانات وأمن الشبكات والتطبيقات.'
      },
      {
        title: 'الهندسة المعلوماتية (الذكاء الصنعي و NLP)',
        org: 'جامعة دمشق · كلية الهندسة المعلوماتية',
        date: '2021 – الآن (السنة الخامسة)',
        badges: ['قسم الذكاء الصنعي و NLP', 'الرؤية الحاسوبية', 'الروبوتية'],
        desc: 'قسم هندسة الذكاء الصنعي ومعالجة اللغات الطبيعية: التعلم الآلي، الشبكات العصبونية، الرؤية الحاسوبية، NLP، الروبوتية، نظم قواعد المعرفة، المترجمات، الجبر الخطي، والتحليل العددي.'
      },
      {
        title: 'الشهادات الأكاديمية والتكريمات',
        org: 'UoPeople و Harvard CS50 AI',
        date: '2021 – 2026',
        badges: ['شهادة علم البيانات', 'شهادة أمن الشبكات'],
        desc: 'منحة دراسية كاملة لمدة 4 سنوات (UoPeople) • شهادتان جامعيتان في علم البيانات وأمن الشبكات • شهادة CS50 AI من جامعة هارفارد (درجة 100%).'
      }
    ]
  };

  const SKILLS = [
    {
      code: 'S-01',
      icon: 'mobile',
      title: { en: 'Mobile & Desktop', ar: 'الموبايل وسطح المكتب' },
      items: [
        'Flutter (iOS/Android/Web/Desktop)',
        'Dart',
        'BLoC / Cubit',
        'Clean Architecture & MVVM',
        'GoRouter',
        'Hive & SQLite',
        'PySide6 (Qt)'
      ]
    },
    {
      code: 'S-02',
      icon: 'ai',
      title: { en: 'AI, Vision & Robotics', ar: 'الذكاء الاصطناعي والروبوتية' },
      items: [
        'Python',
        'PyTorch & Transformers',
        'TensorFlow / Keras',
        'OpenCV',
        'Pure NumPy',
        'ROS 2 Jazzy',
        'Webots',
        'NLP & Information Retrieval',
        'Experta (Rete)'
      ]
    },
    {
      code: 'S-03',
      icon: 'systems',
      title: { en: 'Backend, Systems & Tools', ar: 'الخلفية، الأنظمة والأدوات' },
      items: [
        'FastAPI',
        'RESTful APIs',
        'Firebase & Supabase',
        'C++ / OpenGL 3.3',
        'Three.js / WebGL',
        'Java (Compilers)',
        'C# .NET',
        'GitHub Actions CI/CD',
        'Figma & Design Systems'
      ]
    }
  ];

  // Resolve initial language: URL ?lang= overrides page default, otherwise honor page canonical lang (/ vs /ar/)
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let currentLang = urlLang === 'ar' || urlLang === 'en' ? urlLang : PAGE_DEFAULT_LANG;
  let currentTheme = localStorage.getItem('mhb_theme') === 'light' ? 'light' : 'dark';
  let currentFilter = 'all';
  let motionEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeModalId = null;
  let lastFocusedEl = null;

  const SUN_SVG =
    '<svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG =
    '<svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function syncScene(fn) {
    if (window.MHBScene) {
      fn(window.MHBScene);
    }
  }

  window.addEventListener('mhb:scene-ready', () => {
    syncScene((scene) => {
      scene.setTheme(currentTheme);
      scene.setRTL(currentLang === 'ar');
      scene.setCategory(currentFilter);
      scene.setMotionEnabled(motionEnabled);
    });
  });

  function updateThemeMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#F3F6FA' : '#00101C');
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('mhb_theme', currentTheme);
    updateThemeMeta(currentTheme);

    const icon = currentTheme === 'dark' ? SUN_SVG : MOON_SVG;
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = icon;
      btn.setAttribute(
        'aria-label',
        currentTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    });

    syncScene((scene) => scene.setTheme(currentTheme));
  }

  function applyMotion(enabled) {
    motionEnabled = Boolean(enabled);
    document.documentElement.classList.toggle('motion-paused', !motionEnabled);
    const labelText = motionEnabled ? UI_TEXT[currentLang].fxOn : UI_TEXT[currentLang].fxOff;
    document.querySelectorAll('[data-fx-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(motionEnabled));
      const span = btn.querySelector('.fx-label');
      if (span) span.textContent = labelText;
    });
    syncScene((scene) => scene.setMotionEnabled(motionEnabled));
  }

  function applyLang(lang, isUserToggle = false) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isRTL = currentLang === 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.title = UI_TEXT[currentLang].pageTitle;

    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.textContent = isRTL ? 'EN' : 'العربية';
      btn.setAttribute('aria-label', isRTL ? 'Switch language to English' : 'التبديل إلى اللغة العربية');
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (UI_TEXT[currentLang][key] !== undefined) {
        el.innerHTML = UI_TEXT[currentLang][key];
      }
    });

    // Update chapter rail tooltips
    const railTips = document.querySelectorAll('.rail-tooltip');
    UI_TEXT[currentLang].railLabels.forEach((lbl, idx) => {
      if (railTips[idx]) railTips[idx].textContent = lbl;
    });

    applyMotion(motionEnabled);
    renderFilterCounts();
    renderPillars();
    renderProjects();
    renderTimeline('experienceList', EXPERIENCE[currentLang]);
    renderTimeline('educationList', EDUCATION[currentLang]);
    renderSkills();

    if (activeModalId) {
      populateModal(activeModalId);
    }

    syncScene((scene) => {
      scene.setRTL(isRTL);
      if (isUserToggle) scene.pulseTransition();
    });
  }

  function getFilteredProjects() {
    return currentFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === currentFilter);
  }

  function renderFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      flutter: PROJECTS.filter((p) => p.category === 'flutter').length,
      ai: PROJECTS.filter((p) => p.category === 'ai').length,
      robotics: PROJECTS.filter((p) => p.category === 'robotics').length,
      systems: PROJECTS.filter((p) => p.category === 'systems').length
    };
    document.querySelectorAll('#filterBar .filter-btn').forEach((btn) => {
      const cat = btn.dataset.filter;
      const badge = btn.querySelector('.filter-count');
      if (badge && counts[cat] !== undefined) {
        badge.textContent = String(counts[cat]);
      }
    });
  }

  function renderPillars() {
    const grid = document.getElementById('pillarsGrid');
    if (!grid) return;
    grid.innerHTML = PILLARS.map(
      (p) => `
      <article class="pillar-card glass-panel mhb-card tilt-card" data-pillar-filter="${p.filter}" tabindex="0" role="button">
        <span class="mhb-bracket-tl" aria-hidden="true"></span>
        <span class="mhb-bracket-br" aria-hidden="true"></span>
        <div class="pillar-top">
          <div class="pillar-head-left">
            <span class="mhb-icon-badge" aria-hidden="true">${DOMAIN_ICONS[p.icon] || ''}</span>
            <span class="pillar-idx mono">${p.code}</span>
          </div>
          <span class="pillar-arrow" aria-hidden="true">↗</span>
        </div>
        <h3 class="pillar-title">${p.title[currentLang]}</h3>
        <p class="pillar-desc">${p.desc[currentLang]}</p>
        <div class="pillar-meta mono">${p.meta[currentLang]}</div>
      </article>
    `
    ).join('');

    grid.querySelectorAll('.pillar-card').forEach((card) => {
      const activate = () => {
        const filter = card.dataset.pillarFilter || 'all';
        setActiveFilter(filter);
        const sec = document.getElementById('projects');
        if (sec) sec.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'auto' });
      };
      card.addEventListener('click', activate);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    bindTiltCards(grid.querySelectorAll('.tilt-card'));
  }

  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    const filtered = getFilteredProjects();
    const inspectText = UI_TEXT[currentLang].inspectLabel;
    const showSpotlight = currentFilter === 'all';

    grid.innerHTML = filtered
      .map((p, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const dateStr = typeof p.date === 'string' ? p.date : p.date[currentLang];
        const metricStr = p.metric ? p.metric[currentLang] : '';

        // Flagship Spotlight Horizontal Showcase Card for #01 when viewing All (1 full-width + 5x3 = 16 balanced grid!)
        if (showSpotlight && idx === 0 && p.spotlightKpis) {
          const kpis = p.spotlightKpis[currentLang] || [];
          const bullets = (p.highlights[currentLang] || []).slice(0, 2);
          return `
          <article class="project-card glass-panel mhb-card tilt-card is-spotlight" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.title[currentLang]}">
            <span class="mhb-bracket-tl" aria-hidden="true"></span>
            <span class="mhb-bracket-br" aria-hidden="true"></span>
            <div class="project-thumb-wrap">
              <img src="${assetPath(p.thumb)}" alt="${p.title[currentLang]}" class="project-thumb" loading="eager" width="640" height="360" />
            </div>
            <div class="project-body">
              <div class="project-top">
                <span class="spotlight-eyebrow mono">${UI_TEXT[currentLang].spotlightBadge}</span>
                <span class="mono project-date">${dateStr}</span>
              </div>
              <div class="project-cat-group">
                <span class="project-cat">${p.catLabel[currentLang]}</span>
              </div>
              <h3 class="project-title">${p.title[currentLang]}</h3>
              <p class="project-desc">${p.summary[currentLang]}</p>
              <div class="spotlight-kpis">
                ${kpis.map(([val, lbl]) => `<span class="spotlight-kpi"><strong>${val}</strong> ${lbl}</span>`).join('')}
              </div>
              <ul class="spotlight-bullets">
                ${bullets.map((b) => `<li>${b}</li>`).join('')}
              </ul>
              <div class="spotlight-actions">
                <span class="btn btn-primary" aria-hidden="true">${UI_TEXT[currentLang].readCaseStudy}</span>
                ${
                  p.url
                    ? `<a href="${p.url}" target="_blank" rel="noopener" class="btn btn-outline card-direct-link">${UI_TEXT[currentLang].githubShort}</a>`
                    : ''
                }
              </div>
            </div>
          </article>`;
        }

        const directActionHtml = p.url
          ? `<a href="${p.url}" target="_blank" rel="noopener" class="card-gh-btn card-direct-link" aria-label="${UI_TEXT[currentLang].openGithubAria}: ${p.title[currentLang]}" title="GitHub ↗">${DOMAIN_ICONS.github}</a>`
          : `<span class="card-prop-icon" title="${UI_TEXT[currentLang].commercialNote}" aria-label="${UI_TEXT[currentLang].proprietaryAria}">${DOMAIN_ICONS.lock}</span>`;

        return `
        <article class="project-card glass-panel mhb-card tilt-card" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.title[currentLang]}">
          <span class="mhb-bracket-tl" aria-hidden="true"></span>
          <span class="mhb-bracket-br" aria-hidden="true"></span>
          <div class="project-thumb-wrap">
            <img src="${assetPath(p.thumb)}" alt="${p.title[currentLang]}" class="project-thumb" loading="lazy" width="640" height="360" />
          </div>
          <div class="project-body">
            <div class="project-top">
              <div class="project-cat-group">
                <span class="project-idx mono">${num}</span>
                <span class="project-cat">${p.catLabel[currentLang]}</span>
              </div>
              <span class="mono project-date">${dateStr}</span>
            </div>
            <h3 class="project-title">${p.title[currentLang]}</h3>
            <p class="project-desc">${p.summary[currentLang]}</p>
            ${metricStr ? `<div class="project-kpi-row"><span class="project-kpi-pill">${metricStr}</span></div>` : ''}
            <div class="project-foot">
              <div class="tag-row">
                ${p.tags
                  .slice(0, 2)
                  .map((t) => `<span class="tag">${t}</span>`)
                  .join('')}
              </div>
              <div class="card-foot-actions">
                ${directActionHtml}
                <span class="project-inspect" aria-hidden="true">${inspectText}</span>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('.card-direct-link').forEach((link) => {
      link.addEventListener('click', (e) => e.stopPropagation());
    });

    grid.querySelectorAll('.project-card').forEach((card) => {
      const open = () => openModal(card.dataset.id, card);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    bindTiltCards(grid.querySelectorAll('.tilt-card'));
  }

  function renderTimeline(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = items
      .map(
        (item) => `
      <article class="timeline-card glass-panel mhb-card">
        <div class="tl-head">
          <h3 class="tl-title">${item.title}</h3>
          <span class="tl-date">${item.date}</span>
        </div>
        <div class="tl-org">${item.org}</div>
        <p class="tl-desc">${item.desc}</p>
        ${
          item.badges && item.badges.length
            ? `<div class="tl-badges">${item.badges.map((b) => `<span class="tl-pill">${b}</span>`).join('')}</div>`
            : ''
        }
      </article>
    `
      )
      .join('');
  }

  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;
    grid.innerHTML = SKILLS.map(
      (group) => `
      <article class="skill-box glass-panel mhb-card">
        <span class="mhb-bracket-tl" aria-hidden="true"></span>
        <span class="mhb-bracket-br" aria-hidden="true"></span>
        <div class="skill-box-head">
          <div class="skill-head-left">
            <span class="mhb-icon-badge" aria-hidden="true">${DOMAIN_ICONS[group.icon] || ''}</span>
            <h3>${group.title[currentLang]}</h3>
          </div>
          <span class="skill-code mono">${group.code}</span>
        </div>
        <div class="tag-row">
          ${group.items.map((s) => `<span class="tag">${s}</span>`).join('')}
        </div>
      </article>
    `
    ).join('');
  }

  // Desktop Pointer-Tracked 3D Tilt + Copper Specular Glint
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  function bindTiltCards(cards) {
    if (!finePointerQuery.matches) return;
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (!motionEnabled) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * 7.5;
        const rotX = (0.5 - y) * 6.5;
        card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Case Study Modal with Prev/Next Navigation
  function populateModal(id) {
    const list = getFilteredProjects();
    let idx = list.findIndex((x) => x.id === id);
    const activeList = idx !== -1 ? list : PROJECTS;
    if (idx === -1) idx = PROJECTS.findIndex((x) => x.id === id);
    const p = activeList[idx];
    if (!p) return;

    activeModalId = p.id;
    const thumb = document.getElementById('modalThumb');
    thumb.src = assetPath(p.thumb);
    thumb.alt = p.title[currentLang];

    const dateStr = typeof p.date === 'string' ? p.date : p.date[currentLang];
    document.getElementById('modalCounter').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(activeList.length).padStart(2, '0')}`;
    document.getElementById('modalCategory').textContent = p.catLabel[currentLang];
    document.getElementById('modalDate').textContent = dateStr;
    document.getElementById('modalTitle').textContent = p.title[currentLang];
    document.getElementById('modalSummary').textContent = p.summary[currentLang];
    document.getElementById('modalHighlights').innerHTML = p.highlights[currentLang]
      .map((h) => `<li>${h}</li>`)
      .join('');
    document.getElementById('modalTags').innerHTML = p.tags
      .map((t) => `<span class="tag">${t}</span>`)
      .join('');

    const linkEl = document.getElementById('modalLink');
    const propEl = document.getElementById('modalProprietary');
    if (p.url) {
      linkEl.href = p.url;
      linkEl.textContent = UI_TEXT[currentLang].viewGithub;
      linkEl.hidden = false;
      if (propEl) propEl.hidden = true;
    } else {
      linkEl.removeAttribute('href');
      linkEl.hidden = true;
      if (propEl) {
        const txt = propEl.querySelector('.prop-text');
        if (txt) txt.textContent = UI_TEXT[currentLang].commercialNote;
        propEl.hidden = false;
      }
    }

    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');
    if (prevBtn) prevBtn.textContent = UI_TEXT[currentLang].prevProject;
    if (nextBtn) nextBtn.textContent = UI_TEXT[currentLang].nextProject;
  }

  function openModal(id, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    populateModal(id);
    const modal = document.getElementById('projectModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    syncScene((scene) => scene.pulseTransition());

    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = document.getElementById('projectModal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeModalId = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function stepModal(delta) {
    if (!activeModalId) return;
    const list = getFilteredProjects();
    const activeList = list.some((x) => x.id === activeModalId) ? list : PROJECTS;
    const idx = activeList.findIndex((x) => x.id === activeModalId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + activeList.length) % activeList.length;
    populateModal(activeList[nextIdx].id);
    const card = document.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
    syncScene((scene) => scene.pulseTransition());
  }

  // Filter Bar Controller
  function setActiveFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll('#filterBar .filter-btn').forEach((b) => {
      const active = b.dataset.filter === filter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderProjects();
    syncScene((scene) => scene.setCategory(filter));
  }

  // Accessible Mobile Frosted Glass Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.getElementById('drawerClose');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (drawerBackdrop) drawerBackdrop.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && drawerClose) {
      drawerClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('open');
      setDrawerOpen(!isOpen);
    });
  }
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // Active Chapter Highlighting (Navbar + Rail + Drawer)
  const CHAPTER_IDS = ['top', 'craft', 'projects', 'experience', 'skills', 'contact'];

  let activeNavOverride = null;
  let lastChapterIdx = 0;
  let revealSweep = () => {};

  function getDocTop(el) {
    return el ? el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) : 0;
  }

  function updateActiveChapterUI(chapterIdx) {
    lastChapterIdx = chapterIdx;
    let id = CHAPTER_IDS[chapterIdx] || 'top';
    document.querySelectorAll('.rail-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === chapterIdx);
      dot.setAttribute('aria-current', i === chapterIdx ? 'true' : 'false');
    });

    // Distinguish Education cleanly when stacked below Experience on mobile/tablet or explicitly navigated
    if (id === 'experience') {
      const eduEl = document.getElementById('education');
      const expEl = document.getElementById('experience');
      if (eduEl && expEl) {
        const eduTop = getDocTop(eduEl);
        const expTop = getDocTop(expEl);
        if (eduTop > expTop + 120) {
          const probe = (window.scrollY || 0) + window.innerHeight * 0.35;
          if (probe >= eduTop) id = 'education';
        } else if (activeNavOverride === 'education') {
          id = 'education';
        }
      }
    } else {
      activeNavOverride = null;
    }

    document.querySelectorAll('.nav-links a, .drawer-link').forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${id}`);
    });
  }

  document.querySelectorAll('a[href="#education"]').forEach((a) => {
    a.addEventListener('click', () => {
      activeNavOverride = 'education';
      updateActiveChapterUI(3);
    });
  });

  document.querySelectorAll('a[href="#experience"]').forEach((a) => {
    a.addEventListener('click', () => {
      activeNavOverride = null;
      updateActiveChapterUI(3);
    });
  });

  // Live Vertical Copper Progress Rail synced to 3D Scroll Path
  const chapterRail = document.getElementById('chapterRail');
  const railPctEl = document.getElementById('railPct');

  function updateRailProgress(progress) {
    const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
    if (chapterRail) {
      chapterRail.style.setProperty('--scroll-progress', clamped.toFixed(4));
    }
    if (railPctEl) {
      railPctEl.textContent = `${Math.round(clamped * 100)}%`;
    }
  }

  window.addEventListener('mhb:scroll-progress', (e) => {
    updateRailProgress(e.detail.progress);
  });

  window.addEventListener('mhb:chapter', (e) => {
    updateActiveChapterUI(e.detail.index);
  });

  // Scroll listener for navbar elevation, eager reveal sweeps, stacked #education tracking & non-WebGL sync
  const navbar = document.querySelector('.navbar');
  function onScrollUI() {
    const y = window.scrollY || 0;
    if (navbar) navbar.classList.toggle('scrolled', y > 24);
    revealSweep();
    if (!window.MHBScene || !window.MHBScene.getState().webgl) {
      const maxS = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      updateRailProgress(y / maxS);
      const mid = y + window.innerHeight * 0.4;
      let active = 0;
      CHAPTER_IDS.forEach((cid, i) => {
        const sec = document.getElementById(cid);
        if (sec && mid >= sec.offsetTop) active = i;
      });
      updateActiveChapterUI(active);
    } else if (lastChapterIdx === 3) {
      // Keep stacked #education independently tracked when WebGL chapter stays on 3
      updateActiveChapterUI(3);
    }
  }
  window.addEventListener('scroll', onScrollUI, { passive: true });
  onScrollUI();

  // Spatial Chapter Rail Jump Links
  document.querySelectorAll('.rail-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'auto' });
      }
    });
  });

  // Fail-Safe Snappy 3D Perspective Scroll Reveal
  function initScrollReveals() {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('reveal-ready');

    const revealInViewOrPassed = () => {
      const cutoff = window.innerHeight * 1.15;
      nodes.forEach((n) => {
        if (n.classList.contains('is-visible')) return;
        const rect = n.getBoundingClientRect();
        if (rect.top < cutoff) {
          n.classList.add('is-visible');
        }
      });
    };
    revealSweep = revealInViewOrPassed;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
    );

    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
        n.classList.add('is-visible');
      } else {
        io.observe(n);
      }
    });

    window.addEventListener('hashchange', () => setTimeout(revealInViewOrPassed, 40));
    setTimeout(revealInViewOrPassed, 500);
  }

  // Controls Wiring
  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(currentLang === 'en' ? 'ar' : 'en', true));
  });

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));
  });

  document.querySelectorAll('[data-fx-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => applyMotion(!motionEnabled));
  });

  const filterBar = document.getElementById('filterBar');
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      setActiveFilter(btn.dataset.filter);
    });
  }

  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('projectModal');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target.id === 'projectModal') closeModal();
    });
  }
  if (modalPrev) modalPrev.addEventListener('click', () => stepModal(-1));
  if (modalNext) modalNext.addEventListener('click', () => stepModal(1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      if (mobileDrawer && mobileDrawer.classList.contains('open')) setDrawerOpen(false);
    } else if (activeModalId) {
      const isRTL = currentLang === 'ar';
      if (e.key === 'ArrowRight') stepModal(isRTL ? -1 : 1);
      if (e.key === 'ArrowLeft') stepModal(isRTL ? 1 : -1);
    }
  });

  // Email Copy with Fallback
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'mohammed.hashem.bdier@gmail.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
      } catch {
        // Silent fallback
      }
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = UI_TEXT[currentLang].copiedToast;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
      }
    });
  }

  // Boot Sequence
  applyTheme(currentTheme);
  applyLang(currentLang, false);
  initScrollReveals();
})();
