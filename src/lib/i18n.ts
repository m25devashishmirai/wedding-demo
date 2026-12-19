export type LocaleCode = "en" | "fr" | "es" | "hi" | "ar";

export interface LocaleMeta {
  code: LocaleCode;
  label: string;
  nativeLabel: string;
  dir: "ltr" | "rtl";
  intlLocale: string;
}

export const LOCALES: Record<LocaleCode, LocaleMeta> = {
  en: { code: "en", label: "EN", nativeLabel: "English", dir: "ltr", intlLocale: "en-US" },
  fr: { code: "fr", label: "FR", nativeLabel: "Français", dir: "ltr", intlLocale: "fr-FR" },
  es: { code: "es", label: "ES", nativeLabel: "Español", dir: "ltr", intlLocale: "es-ES" },
  hi: { code: "hi", label: "HI", nativeLabel: "हिन्दी", dir: "ltr", intlLocale: "hi-IN" },
  ar: { code: "ar", label: "AR", nativeLabel: "العربية", dir: "rtl", intlLocale: "ar-AE" },
};

export const LOCALE_LIST: LocaleCode[] = ["en", "fr", "es", "hi", "ar"];

type Dict = Record<string, string>;

export const TRANSLATIONS: Record<LocaleCode, Dict> = {
  en: {
    "nav.portfolio": "Portfolio",
    "nav.experience": "Experience",
    "nav.about": "About",
    "nav.journal": "Journal",
    "nav.contact": "Contact",
    "nav.checkDate": "Check your date",
    "hero.eyebrow": "Photography · Cinema · Planning Consultation",
    "hero.title": "Love stories crafted to endure like heirloom cinema.",
    "hero.subtitle":
      "Editorial wedding photography, 35mm-inspired films, and calm creative direction for celebrations across Europe, the Middle East, India, and beyond.",
    "hero.ctaPrimary": "Check your date",
    "hero.ctaSecondary": "Explore the portfolio",
    "hero.scroll": "Scroll to explore",
    "stats.weddings": "Celebrations Documented",
    "stats.countries": "Countries & Islands",
    "stats.years": "Years of Craft",
    "stats.awards": "International Honors",
    "home.featuredEyebrow": "Selected Real Weddings",
    "home.featuredTitle": "Quiet grandeur, honest emotion.",
    "home.viewAllStories": "View all stories",
    "home.approachEyebrow": "Our Approach",
    "home.approachTitle": "Unobtrusive direction meets magazine-caliber craft.",
    "home.approachBody":
      "We work closely with couples, families, and world-class planners months before the wedding weekend. The result is imagery that feels effortlessly lived-in yet composed like a timeless monograph.",
    "home.destinationsEyebrow": "Global Commissions",
    "home.destinationsTitle": "Where we follow the light.",
    "home.packagesEyebrow": "Collections & Consultation",
    "home.packagesTitle": "Tailored commissions for intimate & multi-day celebrations.",
    "home.packagesCta": "Explore experience & packages",
    "home.pressEyebrow": "As Featured In",
    "home.testimonialsEyebrow": "Kind Words",
    "home.testimonialsTitle": "Reflections from our couples.",
    "home.journalEyebrow": "The Journal",
    "home.journalTitle": "Notes on light, design & celebration.",
    "home.journalCta": "Read all essays",
    "home.finalEyebrow": "2027 & 2028 Calendar Open",
    "home.finalTitle": "Tell us where you are gathering.",
    "home.finalBody":
      "We accept eighteen commissions each year so every couple receives our full creative devotion. Share your vision with our concierge to check date availability.",
    "home.finalCta": "Plan with our AI concierge",
    "home.finalSecondary": "Write to the studio",
    "concierge.launcher": "Plan with us",
    "concierge.title": "Maison Éterna Concierge",
    "concierge.subtitle": "Enquiry & date availability assistant",
    "concierge.demoBadge": "Demo Mode · Scripted Concierge",
    "concierge.liveBadge": "Live AI Concierge",
    "concierge.placeholder": "Tell us about your date, destination, or vision…",
    "concierge.send": "Send",
    "concierge.human": "Talk to a human",
    "concierge.whatsapp": "WhatsApp",
    "concierge.bookCall": "Book a consultation",
    "concierge.expand": "Full screen",
    "concierge.collapse": "Compact view",
    "footer.tagline":
      "International wedding photography, cinema, and planning consultation. Taking eighteen commissions annually worldwide.",
    "footer.rights": "All rights reserved.",
    "cookie.message":
      "We use essential cookies and privacy-first analytics to personalize currency, language, and concierge sessions.",
    "cookie.accept": "Accept",
    "cookie.decline": "Essential only",
    "cookie.policy": "Privacy policy",
  },
  fr: {
    "nav.portfolio": "Portfolio",
    "nav.experience": "Expérience",
    "nav.about": "À propos",
    "nav.journal": "Journal",
    "nav.contact": "Contact",
    "nav.checkDate": "Vérifier votre date",
    "hero.eyebrow": "Photographie · Cinéma · Direction Artistique",
    "hero.title": "Des histoires d’amour façonnées comme un cinéma intemporel.",
    "hero.subtitle":
      "Photographie éditoriale de mariage, films inspirés du 35mm et conseil en organisation pour des célébrations en Europe, au Moyen-Orient, en Inde et ailleurs.",
    "hero.ctaPrimary": "Vérifier votre date",
    "hero.ctaSecondary": "Explorer le portfolio",
    "hero.scroll": "Défiler",
    "stats.weddings": "Célébrations Documentées",
    "stats.countries": "Pays & Îles",
    "stats.years": "Années de Savoir-Faire",
    "stats.awards": "Distinctions Internationales",
    "home.featuredEyebrow": "Mariages Sélectionnés",
    "home.featuredTitle": "Grandeur discrète, émotion sincère.",
    "home.viewAllStories": "Voir toutes les histoires",
    "home.approachEyebrow": "Notre Approche",
    "home.approachTitle": "Une direction discrète au service d’une esthétique éditoriale.",
    "home.approachBody":
      "Nous accompagnons les couples et leurs wedding planners des mois avant la célébration afin de créer des images naturelles et intemporelles.",
    "home.destinationsEyebrow": "Commissions Internationales",
    "home.destinationsTitle": "Où la lumière nous porte.",
    "home.packagesEyebrow": "Collections & Conseil",
    "home.packagesTitle": "Des prestations sur mesure pour chaque célébration.",
    "home.packagesCta": "Découvrir nos collections",
    "home.pressEyebrow": "Vu dans la Presse",
    "home.testimonialsEyebrow": "Témoignages",
    "home.testimonialsTitle": "Les mots de nos mariés.",
    "home.journalEyebrow": "Le Journal",
    "home.journalTitle": "Carnets de lumière, de design & de célébration.",
    "home.journalCta": "Lire tous les articles",
    "home.finalEyebrow": "Calendrier 2027 & 2028 Ouvert",
    "home.finalTitle": "Parlez-nous de votre lieu.",
    "home.finalBody":
      "Nous acceptons dix-huit mariages par an pour offrir une présence absolue à chaque couple. Échangez avec notre concierge pour vérifier nos disponibilités.",
    "home.finalCta": "Planifier avec le concierge IA",
    "home.finalSecondary": "Écrire au studio",
    "concierge.launcher": "Planifier",
    "concierge.title": "Concierge Maison Éterna",
    "concierge.subtitle": "Assistant de demande & disponibilité",
    "concierge.demoBadge": "Mode Démo · Concierge Guidé",
    "concierge.liveBadge": "Concierge IA en Direct",
    "concierge.placeholder": "Partagez votre date, destination ou vision…",
    "concierge.send": "Envoyer",
    "concierge.human": "Parler à l’équipe",
    "concierge.whatsapp": "WhatsApp",
    "concierge.bookCall": "Réserver un appel",
    "concierge.expand": "Plein écran",
    "concierge.collapse": "Réduire",
    "footer.tagline":
      "Photographie de mariage internationale, cinéma et conseil en organisation. Dix-huit célébrations par an dans le monde.",
    "footer.rights": "Tous droits réservés.",
    "cookie.message":
      "Nous utilisons des cookies essentiels pour mémoriser votre langue, devise et conversation concierge.",
    "cookie.accept": "Accepter",
    "cookie.decline": "Essentiels uniquement",
    "cookie.policy": "Confidentialité",
  },
  es: {
    "nav.portfolio": "Portafolio",
    "nav.experience": "Experiencia",
    "nav.about": "Nosotros",
    "nav.journal": "Diario",
    "nav.contact": "Contacto",
    "nav.checkDate": "Consultar fecha",
    "hero.eyebrow": "Fotografía · Cine · Consultoría de Bodas",
    "hero.title": "Historias de amor concebidas como cine de autor.",
    "hero.subtitle":
      "Fotografía editorial de bodas, películas inspiradas en 35mm y dirección creativa para celebraciones en Europa, Oriente Medio, India y el mundo.",
    "hero.ctaPrimary": "Consultar fecha",
    "hero.ctaSecondary": "Explorar portafolio",
    "hero.scroll": "Deslizar",
    "stats.weddings": "Celebraciones Documentadas",
    "stats.countries": "Países e Islas",
    "stats.years": "Años de Oficio",
    "stats.awards": "Premios Internacionales",
    "home.featuredEyebrow": "Bodas Destacadas",
    "home.featuredTitle": "Grandeza serena, emoción genuina.",
    "home.viewAllStories": "Ver todas las historias",
    "home.approachEyebrow": "Nuestro Enfoque",
    "home.approachTitle": "Dirección discreta con sensibilidad editorial.",
    "home.approachBody":
      "Trabajamos junto a parejas, familias y wedding planners meses antes de la boda para crear recuerdos atemporales con estética de revista.",
    "home.destinationsEyebrow": "Destinos Globales",
    "home.destinationsTitle": "A donde nos lleva la luz.",
    "home.packagesEyebrow": "Colecciones y Consultoría",
    "home.packagesTitle": "Propuestas a medida para bodas íntimas y de varios días.",
    "home.packagesCta": "Explorar experiencia y tarifas",
    "home.pressEyebrow": "Destacados en",
    "home.testimonialsEyebrow": "Palabras de Amor",
    "home.testimonialsTitle": "Lo que dicen nuestras parejas.",
    "home.journalEyebrow": "El Diario",
    "home.journalTitle": "Notas sobre luz, diseño y celebración.",
    "home.journalCta": "Leer todos los artículos",
    "home.finalEyebrow": "Agenda 2027 & 2028 Abierta",
    "home.finalTitle": "Cuéntanos dónde celebrarán.",
    "home.finalBody":
      "Aceptamos dieciocho bodas al año para dedicar toda nuestra atención creativa. Consulta disponibilidad con nuestro concierge.",
    "home.finalCta": "Planificar con concierge IA",
    "home.finalSecondary": "Escribir al estudio",
    "concierge.launcher": "Planificar",
    "concierge.title": "Concierge Maison Éterna",
    "concierge.subtitle": "Asistente de consultas y disponibilidad",
    "concierge.demoBadge": "Modo Demo · Concierge Guiado",
    "concierge.liveBadge": "Concierge IA en Vivo",
    "concierge.placeholder": "Cuéntanos sobre tu fecha, destino o estilo…",
    "concierge.send": "Enviar",
    "concierge.human": "Hablar con el equipo",
    "concierge.whatsapp": "WhatsApp",
    "concierge.bookCall": "Reservar llamada",
    "concierge.expand": "Pantalla completa",
    "concierge.collapse": "Compactar",
    "footer.tagline":
      "Fotografía internacional de bodas, cine y consultoría de planificación. Dieciocho comisiones anuales en todo el mundo.",
    "footer.rights": "Todos los derechos reservados.",
    "cookie.message":
      "Usamos cookies esenciales para recordar tu idioma, moneda y sesión con el concierge.",
    "cookie.accept": "Aceptar",
    "cookie.decline": "Solo esenciales",
    "cookie.policy": "Privacidad",
  },
  hi: {
    "nav.portfolio": "पोर्टफोलियो",
    "nav.experience": "अनुभव",
    "nav.about": "हमारे बारे में",
    "nav.journal": "जर्नल",
    "nav.contact": "संपर्क",
    "nav.checkDate": "तारीख़ जांचें",
    "hero.eyebrow": "फ़ोटोग्राफ़ी · सिनेमा · प्लानिंग परामर्श",
    "hero.title": "प्रेम कहानियाँ जो कालजयी सिनेमा की तरह संजोई जाती हैं।",
    "hero.subtitle":
      "यूरोप, दुबई, उदयपुर, बाली और दुनिया भर में शाही और आत्मीय शादियों के लिए एडिटोरियल फ़ोटोग्राफ़ी, फ़िल्में और रचनात्मक मार्गदर्शन।",
    "hero.ctaPrimary": "अपनी तारीख़ जांचें",
    "hero.ctaSecondary": "पोर्टफोलियो देखें",
    "hero.scroll": "नीचे स्क्रॉल करें",
    "stats.weddings": "दर्ज शादियाँ",
    "stats.countries": "देश व द्वीप",
    "stats.years": "अनुभव के वर्ष",
    "stats.awards": "अंतर्राष्ट्रीय सम्मान",
    "home.featuredEyebrow": "चुनिंदा वास्तविक शादियाँ",
    "home.featuredTitle": "शांत भव्यता, सच्ची भावनाएँ।",
    "home.viewAllStories": "सभी कहानियाँ देखें",
    "home.approachEyebrow": "हमारा दृष्टिकोण",
    "home.approachTitle": "सहज निर्देशन और मैगज़ीन स्तर की कला।",
    "home.approachBody":
      "हम शादी से महीनों पहले कपल्स, परिवारों और प्लानर्स के साथ मिलकर काम करते हैं ताकि हर तस्वीर आत्मीय और कालजयी बने।",
    "home.destinationsEyebrow": "वैश्विक डेस्टिनेशन",
    "home.destinationsTitle": "जहाँ रोशनी हमें ले जाती है।",
    "home.packagesEyebrow": "कलेक्शंस और परामर्श",
    "home.packagesTitle": "हर आत्मीय या बहु-दिवसीय उत्सव के लिए विशेष पैकेज।",
    "home.packagesCta": "पैकेज और अनुभव देखें",
    "home.pressEyebrow": "प्रमुख प्रकाशन",
    "home.testimonialsEyebrow": "कपल्स के विचार",
    "home.testimonialsTitle": "हमारे परिवारों के अनुभव।",
    "home.journalEyebrow": "जर्नल",
    "home.journalTitle": "रोशनी, डिज़ाइन और उत्सव पर लेख।",
    "home.journalCta": "सभी लेख पढ़ें",
    "home.finalEyebrow": "2027 व 2028 की बुकिंग शुरू",
    "home.finalTitle": "बताएँ आपका उत्सव कहाँ है।",
    "home.finalBody":
      "हम हर साल केवल अट्ठारह शादियाँ स्वीकार करते हैं ताकि हर कपल को हमारा पूरा ध्यान मिले। उपलब्धता जानने के लिए हमारे कंसीयर्ज से बात करें।",
    "home.finalCta": "AI कंसीयर्ज से प्लान करें",
    "home.finalSecondary": "स्टूडियो को लिखें",
    "concierge.launcher": "प्लान करें",
    "concierge.title": "मेज़ॉन एटर्ना कंसीयर्ज",
    "concierge.subtitle": "पूछताछ व तारीख़ उपलब्धता सहायक",
    "concierge.demoBadge": "डेमो मोड · गाइडेड कंसीयर्ज",
    "concierge.liveBadge": "लाइव AI कंसीयर्ज",
    "concierge.placeholder": "अपनी तारीख़, स्थान या पसंद बताएँ…",
    "concierge.send": "भेजें",
    "concierge.human": "टीम से बात करें",
    "concierge.whatsapp": "WhatsApp",
    "concierge.bookCall": "कॉल बुक करें",
    "concierge.expand": "फुल स्क्रीन",
    "concierge.collapse": "छोटा करें",
    "footer.tagline":
      "अंतर्राष्ट्रीय वेडिंग फ़ोटोग्राफ़ी, फ़िल्में और प्लानिंग परामर्श। विश्व स्तर पर प्रति वर्ष केवल 18 शादियाँ।",
    "footer.rights": "सर्वाधिकार सुरक्षित।",
    "cookie.message":
      "हम आपकी भाषा, मुद्रा और कंसीयर्ज सत्र को सहेजने के लिए आवश्यक कुकीज़ का उपयोग करते हैं।",
    "cookie.accept": "स्वीकार करें",
    "cookie.decline": "केवल आवश्यक",
    "cookie.policy": "गोपनीयता नीति",
  },
  ar: {
    "nav.portfolio": "الأعمال",
    "nav.experience": "التجربة",
    "nav.about": "من نحن",
    "nav.journal": "المجلة",
    "nav.contact": "تواصل معنا",
    "nav.checkDate": "تحقق من تاريخك",
    "hero.eyebrow": "تصوير فوتوغرافي · سينما · استشارات التخطيط",
    "hero.title": "قصص حب صيغت لتبقى كالسينما الخالدة.",
    "hero.subtitle":
      "تصوير زفاف تحريري فاخر وأفلام مستوحاة من 35مم وإشراف إبداعي للاحتفالات في أوروبا ودبي والهند وبالي وما وراءها.",
    "hero.ctaPrimary": "تحقق من تاريخك",
    "hero.ctaSecondary": "استكشف الأعمال",
    "hero.scroll": "تصفح المزيد",
    "stats.weddings": "احتفالات موثقة",
    "stats.countries": "دول وجزر",
    "stats.years": "سنوات من الإتقان",
    "stats.awards": "جوائز عالمية",
    "home.featuredEyebrow": "حفلات زفاف مختارة",
    "home.featuredTitle": "فخامة هادئة ومشاعر صادقة.",
    "home.viewAllStories": "عرض جميع القصص",
    "home.approachEyebrow": "أسلوبنا",
    "home.approachTitle": "توجيه عفوي يلتقي بحرفية المجلات العالمية.",
    "home.approachBody":
      "نعمل مع العروسين والعائلات ومنظمي الحفلات قبل أشهر من الزفاف لصناعة صور وأفلام خالدة تنبض بالدفء والأصالة.",
    "home.destinationsEyebrow": "وجهات عالمية",
    "home.destinationsTitle": "أينما يأخذنا الضوء.",
    "home.packagesEyebrow": "الباقات والاستشارات",
    "home.packagesTitle": "خدمات مصممة خصيصًا للحفلات الحميمة والمتعددة الأيام.",
    "home.packagesCta": "استكشف الباقات والتجربة",
    "home.pressEyebrow": "كما ورد في",
    "home.testimonialsEyebrow": "كلمات عملائنا",
    "home.testimonialsTitle": "انطباعات العروسين.",
    "home.journalEyebrow": "المجلة",
    "home.journalTitle": "مقالات عن الضوء والتصميم والاحتفالات.",
    "home.journalCta": "قراءة جميع المقالات",
    "home.finalEyebrow": "الحجوزات مفتوحة لعامي 2027 و2028",
    "home.finalTitle": "أخبرنا أين ستحتفلون.",
    "home.finalBody":
      "نقبل ثمانية عشر حفل زفاف سنويًا لنمنح كل زوجين اهتمامنا الكامل. تواصل مع الكونسيرج للتحقق من توفر التاريخ.",
    "home.finalCta": "خطط مع الكونسيرج الذكي",
    "home.finalSecondary": "راسل الاستوديو",
    "concierge.launcher": "خطط معنا",
    "concierge.title": "كونسيرج ميزون إيتيرنا",
    "concierge.subtitle": "مساعد الاستفسار والتحقق من التواريخ",
    "concierge.demoBadge": "وضع تجريبي · كونسيرج إرشادي",
    "concierge.liveBadge": "كونسيرج ذكاء اصطناعي مباشر",
    "concierge.placeholder": "أخبرنا عن تاريخك أو وجهتك أو رؤيتك…",
    "concierge.send": "إرسال",
    "concierge.human": "تحدث مع الفريق",
    "concierge.whatsapp": "واتساب",
    "concierge.bookCall": "احجز استشارة",
    "concierge.expand": "ملء الشاشة",
    "concierge.collapse": "عرض مصغر",
    "footer.tagline":
      "تصوير زفاف عالمي وسينما واستشارات تخطيط. نقبل ثمانية عشر حجزًا فقط سنويًا حول العالم.",
    "footer.rights": "جميع الحقوق محفوظة.",
    "cookie.message":
      "نستخدم ملفات تعريف الارتباط الأساسية لحفظ لغتك وعملتك وجلسة الكونسيرج.",
    "cookie.accept": "موافق",
    "cookie.decline": "الأساسية فقط",
    "cookie.policy": "سياسة الخصوصية",
  },
};

export function t(locale: LocaleCode, key: string): string {
  return TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

/**
 * Lightweight language detector used on the server so the AI concierge replies
 * in the user's language automatically (supports EN, FR, ES, HI, AR).
 */
export function detectLanguageFromText(text: string, fallback: LocaleCode = "en"): LocaleCode {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  const lower = text.toLowerCase();
  if (
    /\b(bonjour|salut|mariage|nous|merci|date|budget|combien|photographe|film|château|provence|france)\b/.test(
      lower
    ) &&
    /[éèêàç]|bonjour|mariage|nous|merci|combien/.test(lower)
  ) {
    return "fr";
  }
  if (
    /\b(hola|boda|nosotros|gracias|fecha|presupuesto|cuánto|cuanto|fotografía|película|destino)\b/.test(
      lower
    )
  ) {
    return "es";
  }
  return fallback;
}
