import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, notFound, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect, createContext, useContext } from "react";
import { toast, Toaster as Toaster$1 } from "sonner";
const appCss = "/assets/styles-CbpSn7CM.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const dict = {
  en: {
    brand: "MOSIQATI",
    tagline: "Jordan's home of fine instruments",
    nav: { home: "Home", store: "Store", gifts: "Gifts", offers: "Special Offers", about: "About Us", contact: "Contact", cart: "Cart" },
    skipToContent: "Skip to content",
    search: "Search instruments...",
    hero: {
      eyebrow: "Est. Amman, Jordan",
      title: "Where every note finds its instrument.",
      sub: "From the warmth of an Arabic oud to the bite of a Stratocaster — discover instruments handpicked for musicians who care about sound.",
      ctaShop: "Shop the store",
      ctaOffers: "View offers"
    },
    sections: {
      featuredCategories: "Featured Categories",
      featuredProducts: "Featured Products",
      whyUs: "Why choose MOSIQATI",
      testimonials: "What our musicians say",
      offers: "Limited-time offers",
      related: "You may also like",
      reviews: "Customer reviews",
      leaveReview: "Leave a review"
    },
    benefits: {
      curated: { t: "Curated selection", d: "Every instrument tested by working musicians." },
      delivery: { t: "Fast delivery across Jordan", d: "Free shipping over JOD 200." },
      warranty: { t: "12-month warranty", d: "On all new instruments, no questions asked." },
      service: { t: "Setup & support", d: "Free in-store setup with every purchase." }
    },
    product: {
      addToCart: "Add to cart",
      viewDetails: "View details",
      quantity: "Quantity",
      specifications: "Specifications",
      description: "Description",
      inCart: "In cart",
      reviews: "reviews",
      currency: "JOD",
      writeReview: "Write a review",
      yourName: "Your name",
      yourReview: "Your review",
      submit: "Submit review",
      rating: "Rating",
      noReviews: "No reviews yet — be the first!"
    },
    cart: {
      title: "Your Cart",
      empty: "Your cart is empty.",
      continue: "Continue shopping",
      subtotal: "Subtotal",
      shipping: "Shipping",
      total: "Estimated total",
      checkout: "Proceed to checkout",
      remove: "Remove",
      free: "Free"
    },
    categories: {
      oud: "Oud",
      acoustic: "Acoustic Guitars",
      electric: "Electric Guitars",
      piano: "Pianos",
      drums: "Drums",
      percussion: "Percussion",
      studio: "Studio Equipment",
      accessories: "Accessories"
    },
    filters: { all: "All categories", sort: "Sort by", priceAsc: "Price: low to high", priceDesc: "Price: high to low", rating: "Top rated" },
    about: {
      title: "Our story",
      story: "MOSIQATI was founded in the heart of Amman by a small group of musicians who believed Jordan deserved a music store run by people who actually play. A decade later we still believe it.",
      missionT: "Mission",
      mission: "To make exceptional instruments accessible to every musician in the region.",
      visionT: "Vision",
      vision: "A Jordan where every aspiring artist can find — and afford — the right instrument.",
      valuesT: "Our values",
      values: ["Honest advice", "Lifelong support", "Respect for craft", "Love of music"],
      teamT: "Meet the team",
      team: [
        { name: "Yousef Haddad", role: "Founder & Luthier" },
        { name: "Layla Mansour", role: "Head of Curation" },
        { name: "Omar Khalil", role: "Studio Specialist" }
      ],
      whyT: "Why choose MOSIQATI"
    },
    contact: {
      title: "Get in touch",
      sub: "Questions, custom orders, or just want to talk gear? Drop us a line.",
      name: "Full name",
      email: "Email",
      phone: "Phone number",
      subject: "Subject",
      message: "Message",
      send: "Send message",
      sent: "Thanks — we'll reply within one business day.",
      info: "Contact information",
      address: "Rainbow Street, Amman, Jordan",
      hours: "Sat–Thu: 10am – 9pm",
      location: "Visit our store",
      errors: { required: "This field is required", email: "Please enter a valid email", phone: "Please enter a valid phone number" }
    },
    gifts: {
      title: "Gifts for music lovers",
      sub: "Hand-picked gifts that any musician — beginner or seasoned — will actually use.",
      cardsT: "MOSIQATI gift cards",
      cards: "Not sure what to pick? A MOSIQATI gift card lets them choose. Available in any amount.",
      buyCard: "Buy gift card"
    },
    offers: {
      title: "Special offers",
      sub: "Limited-time discounts and bundle deals — refreshed every week.",
      bundleT: "Studio Starter Bundle",
      bundle: "Mic + headphones + interface — save 25%.",
      seasonalT: "Ramadan & Eid promotions",
      seasonal: "Up to 30% off select instruments during our seasonal sale.",
      shopOffer: "Shop the offer"
    },
    footer: {
      tagline: "Jordan's home of fine instruments since 2014.",
      quick: "Quick links",
      contact: "Contact",
      follow: "Follow us",
      rights: "All rights reserved."
    },
    testimonials: [
      { quote: "The team helped me pick my first oud — and it sounds incredible. Best music store in Amman.", name: "Nour A.", role: "Conservatory student" },
      { quote: "Setup on my Strat was flawless. These people actually play.", name: "Karim B.", role: "Session guitarist" },
      { quote: "Bought my home studio gear here. Honest advice, fair prices, fast shipping.", name: "Salma R.", role: "Producer" }
    ],
    theme: { dark: "Dark mode", light: "Light mode" },
    lang: { switch: "العربية" },
    onSale: "Sale",
    added: "Added to cart"
  },
  ar: {
    brand: "موسيقاتي",
    tagline: "وجهة الأردن للآلات الموسيقية الفاخرة",
    nav: { home: "الرئيسية", store: "المتجر", gifts: "الهدايا", offers: "العروض", about: "من نحن", contact: "اتصل بنا", cart: "السلة" },
    skipToContent: "تخطي إلى المحتوى",
    search: "ابحث عن آلة...",
    hero: {
      eyebrow: "تأسس في عمّان، الأردن",
      title: "حيث تجد كل نغمة آلتها.",
      sub: "من دفء العود العربي إلى حدة الستراتوكاستر — اكتشف آلات منتقاة لموسيقيين يهتمون بالصوت.",
      ctaShop: "تسوق المتجر",
      ctaOffers: "شاهد العروض"
    },
    sections: {
      featuredCategories: "الفئات المميزة",
      featuredProducts: "المنتجات المميزة",
      whyUs: "لماذا موسيقاتي",
      testimonials: "ماذا يقول عملاؤنا",
      offers: "عروض لفترة محدودة",
      related: "قد يعجبك أيضاً",
      reviews: "تقييمات العملاء",
      leaveReview: "أضف تقييماً"
    },
    benefits: {
      curated: { t: "تشكيلة مختارة", d: "كل آلة مُجربة من قبل موسيقيين محترفين." },
      delivery: { t: "توصيل سريع داخل الأردن", d: "شحن مجاني للطلبات فوق 200 دينار." },
      warranty: { t: "ضمان 12 شهراً", d: "على جميع الآلات الجديدة دون أي شروط." },
      service: { t: "إعداد ودعم", d: "ضبط مجاني داخل المتجر مع كل عملية شراء." }
    },
    product: {
      addToCart: "أضف للسلة",
      viewDetails: "عرض التفاصيل",
      quantity: "الكمية",
      specifications: "المواصفات",
      description: "الوصف",
      inCart: "في السلة",
      reviews: "تقييم",
      currency: "د.أ",
      writeReview: "اكتب تقييماً",
      yourName: "اسمك",
      yourReview: "تقييمك",
      submit: "أرسل التقييم",
      rating: "التقييم",
      noReviews: "لا توجد تقييمات بعد — كن الأول!"
    },
    cart: {
      title: "سلة التسوق",
      empty: "سلتك فارغة.",
      continue: "متابعة التسوق",
      subtotal: "المجموع الفرعي",
      shipping: "الشحن",
      total: "المجموع التقديري",
      checkout: "إتمام الشراء",
      remove: "حذف",
      free: "مجاني"
    },
    categories: {
      oud: "العود",
      acoustic: "غيتار أكوستيك",
      electric: "غيتار كهربائي",
      piano: "بيانو",
      drums: "درامز",
      percussion: "آلات إيقاع",
      studio: "معدات استوديو",
      accessories: "إكسسوارات"
    },
    filters: { all: "كل الفئات", sort: "ترتيب حسب", priceAsc: "السعر: من الأقل", priceDesc: "السعر: من الأعلى", rating: "الأعلى تقييماً" },
    about: {
      title: "قصتنا",
      story: "تأسست موسيقاتي في قلب عمّان على يد مجموعة من الموسيقيين الذين آمنوا أن الأردن يستحق متجر موسيقى يديره من يعزفون فعلاً. وبعد عقد من الزمن، ما زلنا نؤمن بذلك.",
      missionT: "الرسالة",
      mission: "جعل الآلات الاستثنائية في متناول كل موسيقي في المنطقة.",
      visionT: "الرؤية",
      vision: "أردن يستطيع فيه كل فنان طموح أن يجد آلته المناسبة.",
      valuesT: "قيمنا",
      values: ["نصيحة صادقة", "دعم مدى الحياة", "احترام الحرفة", "حب الموسيقى"],
      teamT: "تعرف على الفريق",
      team: [
        { name: "يوسف حداد", role: "المؤسس وصانع آلات" },
        { name: "ليلى منصور", role: "مسؤولة الانتقاء" },
        { name: "عمر خليل", role: "اختصاصي الاستوديو" }
      ],
      whyT: "لماذا موسيقاتي"
    },
    contact: {
      title: "تواصل معنا",
      sub: "أسئلة أو طلبات خاصة أو تريد فقط الحديث عن الآلات؟ تواصل معنا.",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      subject: "الموضوع",
      message: "الرسالة",
      send: "إرسال الرسالة",
      sent: "شكراً — سنرد خلال يوم عمل واحد.",
      info: "معلومات التواصل",
      address: "شارع الرينبو، عمّان، الأردن",
      hours: "السبت–الخميس: 10ص – 9م",
      location: "زر متجرنا",
      errors: { required: "هذا الحقل مطلوب", email: "يرجى إدخال بريد صالح", phone: "يرجى إدخال رقم هاتف صالح" }
    },
    gifts: {
      title: "هدايا لعشاق الموسيقى",
      sub: "هدايا مختارة بعناية يستخدمها أي موسيقي — مبتدئاً كان أم محترفاً.",
      cardsT: "بطاقات هدايا موسيقاتي",
      cards: "لا تعرف ماذا تختار؟ بطاقة هدية موسيقاتي تتيح له الاختيار. متاحة بأي قيمة.",
      buyCard: "اشترِ بطاقة هدية"
    },
    offers: {
      title: "العروض الخاصة",
      sub: "خصومات وعروض حصرية لفترة محدودة — تتجدد كل أسبوع.",
      bundleT: "حزمة بداية الاستوديو",
      bundle: "مايك + سماعات + كرت صوت — وفر 25%.",
      seasonalT: "عروض رمضان والعيد",
      seasonal: "خصم حتى 30% على آلات مختارة خلال موسم العروض.",
      shopOffer: "تسوق العرض"
    },
    footer: {
      tagline: "وجهة الأردن للآلات الموسيقية الفاخرة منذ 2014.",
      quick: "روابط سريعة",
      contact: "تواصل",
      follow: "تابعنا",
      rights: "جميع الحقوق محفوظة."
    },
    testimonials: [
      { quote: "ساعدني الفريق على اختيار أول عود لي — وصوته رائع. أفضل متجر موسيقى في عمّان.", name: "نور ع.", role: "طالبة في المعهد" },
      { quote: "ضبط الستراتوكاستر كان مثالياً. هؤلاء الناس يعزفون فعلاً.", name: "كريم ب.", role: "غيتاريست محترف" },
      { quote: "اشتريت معدات استوديو منزلي من هنا. نصيحة صادقة وأسعار عادلة وشحن سريع.", name: "سلمى ر.", role: "منتجة موسيقية" }
    ],
    theme: { dark: "الوضع الداكن", light: "الوضع الفاتح" },
    lang: { switch: "English" },
    onSale: "تخفيض",
    added: "تمت الإضافة"
  }
};
const Ctx$2 = createContext({
  lang: "en",
  setLang: () => {
  },
  t: dict.en,
  dir: "ltr"
});
function I18nProvider({ children }) {
  const [lang, setLangState] = useState("en");
  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("mosiqati-lang");
    if (saved === "en" || saved === "ar") setLangState(saved);
  }, []);
  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    localStorage.setItem("mosiqati-lang", lang);
  }, [lang]);
  const t = dict[lang];
  return /* @__PURE__ */ jsx(Ctx$2.Provider, { value: { lang, setLang: setLangState, t, dir: lang === "ar" ? "rtl" : "ltr" }, children });
}
const useI18n = () => useContext(Ctx$2);
const Ctx$1 = createContext({ theme: "light", toggle: () => {
} });
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    const saved = localStorage.getItem("mosiqati-theme");
    const initial = saved ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("mosiqati-theme", theme);
  }, [theme]);
  return /* @__PURE__ */ jsx(Ctx$1.Provider, { value: { theme, toggle: () => setTheme((t) => t === "dark" ? "light" : "dark") }, children });
}
const useTheme = () => useContext(Ctx$1);
const oud = "/assets/oud-DzdMCoI6.jpg";
const acoustic = "/assets/acoustic-D4lD_YgO.jpg";
const electric = "/assets/electric-DmN_SR9q.jpg";
const piano = "/assets/piano-DIwZIuFq.jpg";
const drums = "/assets/drums-CRp7eTjG.jpg";
const percussion = "/assets/percussion-DIZjmgzA.jpg";
const studio = "/assets/studio-D_6a1F3-.jpg";
const accessories = "/assets/accessories-BZ3A8m1h.jpg";
const CATEGORIES = [
  { key: "oud", image: oud },
  { key: "acoustic", image: acoustic },
  { key: "electric", image: electric },
  { key: "piano", image: piano },
  { key: "drums", image: drums },
  { key: "percussion", image: percussion },
  { key: "studio", image: studio },
  { key: "accessories", image: accessories }
];
const PRODUCTS = [
  {
    id: "oud-syrian-pro",
    name: { en: "Syrian Pro Oud", ar: "عود سوري احترافي" },
    category: "oud",
    price: 420,
    oldPrice: 520,
    rating: 4.8,
    reviewCount: 42,
    image: oud,
    description: {
      en: "Handcrafted Syrian oud with deep, resonant tone and inlaid rosette. Perfect for professionals and serious students.",
      ar: "عود سوري مصنوع يدوياً بنغمة عميقة ورنانة وزخرفة منقوشة. مثالي للمحترفين والطلاب الجادين."
    },
    specs: {
      en: ["Solid spruce top", "Walnut back & sides", "11 strings", "Includes hardcase"],
      ar: ["وجه من خشب الشوح", "الظهر والجوانب من الجوز", "11 وتر", "يشمل صندوق صلب"]
    },
    featured: true,
    onSale: true
  },
  {
    id: "acoustic-yamaha-fg",
    name: { en: "Yamaha FG800 Acoustic", ar: "غيتار ياماها FG800 أكوستيك" },
    category: "acoustic",
    price: 320,
    rating: 4.7,
    reviewCount: 128,
    image: acoustic,
    description: {
      en: "The legendary Yamaha FG dreadnought delivers powerful sound and exceptional value.",
      ar: "غيتار ياماها FG الأسطوري يقدم صوتاً قوياً وقيمة استثنائية."
    },
    specs: {
      en: ["Solid spruce top", "Nato back & sides", "Rosewood fingerboard"],
      ar: ["وجه من خشب الشوح", "نوع وغطاء", "لوحة أصابع من الورد"]
    },
    featured: true
  },
  {
    id: "electric-strat-sb",
    name: { en: "Stratocaster Sunburst", ar: "غيتار ستراتوكاستر صنبيرست" },
    category: "electric",
    price: 680,
    oldPrice: 780,
    rating: 4.9,
    reviewCount: 76,
    image: electric,
    description: {
      en: "Iconic shape, three single-coil pickups, and that legendary tone. Made for stage and studio.",
      ar: "تصميم أيقوني وثلاث لاقطات سينغل كويل بصوت أسطوري. صُمم للمسرح والاستوديو."
    },
    specs: {
      en: ["Alder body", "Maple neck", "3 SSS pickups", "Tremolo bridge"],
      ar: ["جسم من خشب الألدر", "رقبة من خشب القيقب", "3 لاقطات", "جسر تريمولو"]
    },
    featured: true,
    onSale: true
  },
  {
    id: "piano-roland-fp30",
    name: { en: "Roland FP-30X Digital Piano", ar: "بيانو رولاند FP-30X الرقمي" },
    category: "piano",
    price: 950,
    rating: 4.8,
    reviewCount: 54,
    image: piano,
    description: {
      en: "88 weighted keys with Roland's SuperNATURAL Piano engine for an authentic touch and tone.",
      ar: "88 مفتاحاً موزون مع محرك سوبر ناتشورال من رولاند لإحساس وصوت أصيل."
    },
    specs: { en: ["88 weighted keys", "PHA-4 keyboard", "Bluetooth MIDI"], ar: ["88 مفتاح موزون", "لوحة PHA-4", "بلوتوث ميدي"] },
    featured: true
  },
  {
    id: "drums-pearl-export",
    name: { en: "Pearl Export 5-Piece Kit", ar: "طقم درامز بيرل إكسبورت 5 قطع" },
    category: "drums",
    price: 740,
    rating: 4.6,
    reviewCount: 38,
    image: drums,
    description: {
      en: "A complete pro-grade 5-piece shell pack with cymbals and hardware. Tour-ready power.",
      ar: "طقم درامز كامل من 5 قطع مع صنوج وأدوات تثبيت احترافية."
    },
    specs: { en: ["Poplar/Asian Mahogany shells", "Includes cymbals", "Heavy duty hardware"], ar: ["أصداف خشب", "صنوج مرفقة", "أدوات تثبيت قوية"] }
  },
  {
    id: "perc-darbuka-brass",
    name: { en: "Brass Darbuka", ar: "دربكة نحاسية" },
    category: "percussion",
    price: 95,
    rating: 4.7,
    reviewCount: 64,
    image: percussion,
    description: {
      en: "Hand-engraved brass darbuka with synthetic head for warm, projecting tone.",
      ar: "دربكة نحاسية محفورة يدوياً برأس صناعي لصوت دافئ ومتميز."
    },
    specs: { en: ["Brass shell", "Tunable head", "Decorative engraving"], ar: ["جسم نحاسي", "رأس قابل للضبط", "نقوش زخرفية"] },
    isGift: true
  },
  {
    id: "studio-rode-nt1",
    name: { en: "Rode NT1 Studio Mic", ar: "مايك استوديو رود NT1" },
    category: "studio",
    price: 260,
    rating: 4.9,
    reviewCount: 210,
    image: studio,
    description: { en: "Ultra-low noise condenser microphone — the studio standard.", ar: "مايك كوندنسر منخفض الضجيج — معيار الاستوديو." },
    specs: { en: ["Cardioid pattern", "Includes shock mount", "XLR output"], ar: ["نمط كارديود", "حامل صدمات", "خرج XLR"] },
    featured: true
  },
  {
    id: "acc-strings-bundle",
    name: { en: "Guitar Strings & Picks Bundle", ar: "حزمة أوتار وريش غيتار" },
    category: "accessories",
    price: 28,
    oldPrice: 40,
    rating: 4.5,
    reviewCount: 312,
    image: accessories,
    description: { en: "Premium phosphor bronze strings plus a 12-pack of celluloid picks.", ar: "أوتار برونز فوسفورية ممتازة مع 12 ريشة." },
    specs: { en: ["3 sets of strings", "12 picks", "Free string winder"], ar: ["3 أطقم أوتار", "12 ريشة", "ملف أوتار مجاناً"] },
    onSale: true,
    isGift: true
  }
];
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const relatedProducts = (p, n = 3) => PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, n);
const Ctx = createContext({ items: [], count: 0, add: () => {
}, remove: () => {
}, setQty: () => {
}, clear: () => {
}, resolved: [], subtotal: 0 });
function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("mosiqati-cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {
    }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) localStorage.setItem("mosiqati-cart", JSON.stringify(items));
  }, [items, hydrated]);
  const add = (id, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) return prev.map((i) => i.id === id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { id, qty }];
    });
    toast.success("Added to cart");
  };
  const remove = (id) => setItems((p) => p.filter((i) => i.id !== id));
  const setQty = (id, qty) => setItems((p) => qty <= 0 ? p.filter((i) => i.id !== id) : p.map((i) => i.id === id ? { ...i, qty } : i));
  const clear = () => setItems([]);
  const resolved = items.map((i) => {
    const product = PRODUCTS.find((p) => p.id === i.id);
    return product ? { product, qty: i.qty } : null;
  }).filter(Boolean);
  const subtotal = resolved.reduce((s, r) => s + r.product.price * r.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  return /* @__PURE__ */ jsx(Ctx.Provider, { value: { items, count, add, remove, setQty, clear, resolved, subtotal }, children });
}
const useCart = () => useContext(Ctx);
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-dvh items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-display text-gold", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "This page hit a wrong note." }),
    /* @__PURE__ */ jsx(Link, { to: "/", className: "mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90", children: "Go home" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-dvh items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold", children: "Something went off-key" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex justify-center gap-2", children: [
      /* @__PURE__ */ jsx("button", { onClick: () => {
        router2.invalidate();
        reset();
      }, className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground", children: "Try again" }),
      /* @__PURE__ */ jsx("a", { href: "/", className: "rounded-md border px-4 py-2 text-sm font-medium", children: "Go home" })
    ] })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MOSIQATI — Jordan's home of fine musical instruments" },
      { name: "description", content: "Shop ouds, guitars, pianos, drums, and studio gear at MOSIQATI, Amman's premier music store." },
      { property: "og:title", content: "MOSIQATI — Jordan's home of fine musical instruments" },
      { property: "og:description", content: "Shop ouds, guitars, pianos, drums, and studio gear at MOSIQATI." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "MOSIQATI" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Cairo:wght@400;600;700&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(ThemeProvider, { children: /* @__PURE__ */ jsx(I18nProvider, { children: /* @__PURE__ */ jsxs(CartProvider, { children: [
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Toaster, {})
  ] }) }) }) });
}
const $$splitComponentImporter$7 = () => import("./store-Bmg3yKFq.js");
const Route$8 = createFileRoute("/store")({
  validateSearch: (s) => ({
    category: s.category || void 0,
    q: s.q || void 0
  }),
  head: () => ({
    meta: [{
      title: "Store — MOSIQATI"
    }, {
      name: "description",
      content: "Browse all musical instruments at MOSIQATI: ouds, guitars, pianos, drums, percussion and studio gear."
    }, {
      property: "og:title",
      content: "Store — MOSIQATI"
    }, {
      property: "og:description",
      content: "All instruments and studio gear, in one place."
    }],
    links: [{
      rel: "canonical",
      href: "/store"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const BASE_URL = "";
const Route$7 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const paths = ["/", "/store", "/gifts", "/offers", "/about", "/contact"];
        const urls = paths.map((p) => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }
        });
      }
    }
  }
});
const $$splitComponentImporter$6 = () => import("./offers-B3vXkjB8.js");
const Route$6 = createFileRoute("/offers")({
  head: () => ({
    meta: [{
      title: "Special Offers — MOSIQATI"
    }, {
      name: "description",
      content: "Discounts, bundle deals and seasonal promotions on musical instruments."
    }, {
      property: "og:title",
      content: "Special Offers — MOSIQATI"
    }, {
      property: "og:description",
      content: "Discounts, bundle deals and seasonal promotions."
    }],
    links: [{
      rel: "canonical",
      href: "/offers"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./gifts-B18KcCuD.js");
const Route$5 = createFileRoute("/gifts")({
  head: () => ({
    meta: [{
      title: "Gifts — MOSIQATI"
    }, {
      name: "description",
      content: "Music gifts and gift cards for every musician."
    }, {
      property: "og:title",
      content: "Gifts — MOSIQATI"
    }, {
      property: "og:description",
      content: "Hand-picked music gifts and gift cards."
    }],
    links: [{
      rel: "canonical",
      href: "/gifts"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-AmDSKeRd.js");
const Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — MOSIQATI"
    }, {
      name: "description",
      content: "Get in touch with MOSIQATI. Visit our store on Rainbow Street, Amman or message us."
    }, {
      property: "og:title",
      content: "Contact — MOSIQATI"
    }, {
      property: "og:description",
      content: "Get in touch with MOSIQATI in Amman, Jordan."
    }],
    links: [{
      rel: "canonical",
      href: "/contact"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./cart-DVUfnYvT.js");
const Route$3 = createFileRoute("/cart")({
  head: () => ({
    meta: [{
      title: "Cart — MOSIQATI"
    }, {
      name: "description",
      content: "Review your cart and checkout."
    }],
    links: [{
      rel: "canonical",
      href: "/cart"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./about-B35vOYiQ.js");
const Route$2 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About Us — MOSIQATI"
    }, {
      name: "description",
      content: "MOSIQATI is Amman's music store run by musicians, for musicians. Our story, mission and values."
    }, {
      property: "og:title",
      content: "About Us — MOSIQATI"
    }, {
      property: "og:description",
      content: "Founded in Amman by musicians, for musicians."
    }],
    links: [{
      rel: "canonical",
      href: "/about"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-C-LSIIC-.js");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "MOSIQATI — Jordan's home of fine musical instruments"
    }, {
      name: "description",
      content: "Ouds, guitars, pianos, drums and studio gear, curated by musicians in Amman."
    }, {
      property: "og:title",
      content: "MOSIQATI"
    }, {
      property: "og:description",
      content: "Ouds, guitars, pianos, drums and studio gear in Amman, Jordan."
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitErrorComponentImporter = () => import("./product._id-DjmvsM9J.js");
const $$splitNotFoundComponentImporter = () => import("./product._id-CRycSdUm.js");
const $$splitComponentImporter = () => import("./product._id-fL8qFjtZ.js");
const Route = createFileRoute("/product/$id")({
  loader: ({
    params
  }) => {
    const p = findProduct(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({
    loaderData
  }) => ({
    meta: [{
      title: `${loaderData?.name.en ?? "Product"} — MOSIQATI`
    }, {
      name: "description",
      content: loaderData?.description.en ?? ""
    }, {
      property: "og:title",
      content: loaderData?.name.en ?? "Product"
    }, {
      property: "og:description",
      content: loaderData?.description.en ?? ""
    }, {
      property: "og:type",
      content: "product"
    }, {
      property: "og:image",
      content: loaderData?.image ?? ""
    }],
    links: loaderData ? [{
      rel: "canonical",
      href: `/product/${loaderData.id}`
    }] : []
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent")
});
const StoreRoute = Route$8.update({
  id: "/store",
  path: "/store",
  getParentRoute: () => Route$9
});
const SitemapDotxmlRoute = Route$7.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$9
});
const OffersRoute = Route$6.update({
  id: "/offers",
  path: "/offers",
  getParentRoute: () => Route$9
});
const GiftsRoute = Route$5.update({
  id: "/gifts",
  path: "/gifts",
  getParentRoute: () => Route$9
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$9
});
const CartRoute = Route$3.update({
  id: "/cart",
  path: "/cart",
  getParentRoute: () => Route$9
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const ProductIdRoute = Route.update({
  id: "/product/$id",
  path: "/product/$id",
  getParentRoute: () => Route$9
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  CartRoute,
  ContactRoute,
  GiftsRoute,
  OffersRoute,
  SitemapDotxmlRoute,
  StoreRoute,
  ProductIdRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  CATEGORIES as C,
  PRODUCTS as P,
  Route$8 as R,
  useCart as a,
  Route as b,
  useTheme as c,
  router as d,
  relatedProducts as r,
  useI18n as u
};
