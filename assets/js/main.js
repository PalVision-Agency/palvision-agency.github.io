/* PAL Vision Agency site script */

// Flip to true once real client testimonials are added in index.html.
const SHOW_TESTIMONIALS = false;

const I18N = {
  ar: {
    "brand.sub": "agency",
    "nav.home": "الرئيسية",
    "nav.services": "خدماتنا",
    "nav.about": "من نحن",
    "nav.testimonials": "آراء العملاء",
    "nav.contact": "تواصل معنا",

    "hero.badge": "متخصصون في إعلانات ميتا · فيسبوك وإنستغرام",
    "hero.t1": "إعلانات ذكية.",
    "hero.t2": "مبيعات أكثر.",
    "hero.t3": "نتائج حقيقية.",
    "hero.lead": "PAL Vision Agency وكالة تسويق وإعلانات رقمية، نخطط ونطلق ونطوّر حملاتك الإعلانية على منصات ميتا لنساعد عملك على النمو. شريكك لنمو أعمالك.",
    "hero.cta1": "ابدأ حملتك الآن",
    "hero.cta2": "اكتشف خدماتنا",
    "hero.p1": "إدارة الحملات الإعلانية",
    // Hidden for now, will be added later.
    // "hero.p2": "تصاميم احترافية",
    "hero.p3": "زيادة المبيعات",

    "mock.brand": "علامتك التجارية",
    "mock.sponsored": "ممول",
    "mock.offer": "تشكيلة جديدة",
    "mock.cta": "تسوّق الآن",
    "mock.btn": "اطلب",
    "chip.reach": "الوصول",
    "chip.target": "الجمهور المناسب",
    "chip.sales": "المبيعات",

    "services.eyebrow": "ماذا نقدم",
    "services.title": "كل ما تحتاجه إعلاناتك على ميتا في مكان واحد",
    "services.sub": "من الفكرة الأولى حتى البيع، نتولى الاستراتيجية والتصميم والأرقام لتتفرغ أنت لإدارة عملك.",
    "s1.t": "إدارة الحملات الإعلانية",
    "s1.d": "نخطط ونطلق حملاتك على فيسبوك وإنستغرام ونحسّنها يومياً لتحقق ميزانيتك أفضل عائد.",
    // Hidden for now (Professional ad designs), will be added later.
    // "s2.t": "تصاميم احترافية",
    // "s2.d": "صور وفيديوهات وريلز ملفتة تجذب الانتباه وتحوّل المشاهدين إلى عملاء.",
    "s3.t": "زيادة المبيعات",
    "s3.d": "حملات مبنية حول هدف واحد: طلبات أكثر، رسائل أكثر، وأرباح أكثر لعملك.",
    "s4.t": "استهداف الجمهور",
    "s4.d": "نصل إلى الأشخاص الأكثر اهتماماً بالشراء منك عبر جماهير الاهتمامات والجماهير المشابهة وإعادة الاستهداف.",
    // Hidden for now (Pixel & tracking setup), will be added later.
    // "s5.t": "إعداد البكسل والتتبع",
    // "s5.d": "إعداد صحيح لبكسل ميتا وواجهة التحويلات والأحداث، لتُقاس كل نتيجة ويُبنى كل قرار على البيانات.",
    "s6.t": "تقارير واضحة",
    "s6.d": "تقارير بسيطة وصادقة توضّح ما أنفقته وما حققته وما سنطوّره في الخطوة التالية.",

    "process.eyebrow": "كيف نعمل",
    "process.title": "من الفكرة إلى النتائج في أربع خطوات",
    "p1.t": "نتعرّف عليك",
    "p1.d": "نفهم عملك وعملاءك وأهدافك.",
    "p2.t": "نخطط ونصمم",
    "p2.d": "نبني الاستراتيجية والجماهير والتصاميم الإعلانية.",
    "p3.t": "نطلق الحملة",
    "p3.d": "تنطلق حملاتك مع تتبع دقيق من اليوم الأول.",
    "p4.t": "نحسّن ونوسّع",
    "p4.d": "نختبر ونطوّر ونوسّع ما ينجح لزيادة مبيعاتك.",

    "about.badge1": "100%",
    "about.badge2": "تركيز على إعلانات ميتا",
    "about.eyebrow": "من نحن",
    "about.title": "شريكك لنمو أعمالك",
    "about.p1": "PAL Vision Agency وكالة تسويق وإعلانات رقمية من فلسطين، متخصصة في إدارة إعلانات ميتا للأعمال بمختلف أحجامها. نجمع بين التصميم الإبداعي والاستهداف الذكي والتحسين المستمر لنحوّل ميزانيتك الإعلانية إلى مبيعات حقيقية.",
    "about.p2": "نؤمن أن الإعلان الناجح بسيط: الوصول إلى الأشخاص المناسبين، بالرسالة المناسبة، في الوقت المناسب، وقياس كل شيء. هكذا نساعد عملاءنا على النمو.",
    "v1.t": "ذكاء",
    "v1.d": "استراتيجية وبيانات خلف كل إعلان",
    "v2.t": "شفافية",
    "v2.d": "تقارير واضحة بلا مفاجآت",
    "v3.t": "نتائج",
    "v3.d": "نقيس نجاحنا بنمو عملك",

    "t.eyebrow": "آراء العملاء",
    "t.title": "ماذا يقول عملاؤنا",
    "t1.q": "رأي العميل هنا.",
    "t1.n": "اسم العميل",
    "t1.r": "النشاط، المدينة",
    "t2.q": "رأي العميل هنا.",
    "t2.n": "اسم العميل",
    "t2.r": "النشاط، المدينة",
    "t3.q": "رأي العميل هنا.",
    "t3.n": "اسم العميل",
    "t3.r": "النشاط، المدينة",

    "contact.eyebrow": "تواصل معنا",
    "contact.title": "جاهز لتنمو مع إعلانات ميتا؟",
    "contact.sub": "أخبرنا عن عملك وسنعود إليك بخطة. اتصل بنا أو راسلنا عبر البريد الإلكتروني أو واتساب.",
    "contact.wa": "تواصل عبر واتساب",
    "contact.fb": "راسلنا على فيسبوك",
    "c.phone": "الهاتف",
    "c.whatsapp": "واتساب",
    "c.email": "البريد الإلكتروني",
    "c.location": "الموقع",
    "c.city": "جنين، فلسطين",
    "c.copied": "تم النسخ!",
    "c.copy": "نسخ",

    "footer.tag": "إعلانات ذكية · مبيعات أكثر · نتائج حقيقية",
    "footer.rights": "جميع الحقوق محفوظة.",
  },
};

const META = {
  en: { title: "PAL Vision Agency | Meta Ads Management", toggle: "التبديل إلى العربية" },
  ar: { title: "PAL Vision Agency | وكالة إدارة إعلانات ميتا", toggle: "Switch to English" },
};

// Capture the English text already in the HTML so it can be restored.
const nodes = document.querySelectorAll("[data-i18n]");
I18N.en = {};
nodes.forEach((el) => {
  const key = el.dataset.i18n;
  if (!(key in I18N.en)) I18N.en[key] = el.innerHTML;
});

function setLang(lang) {
  const dict = I18N[lang] || I18N.en;
  nodes.forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val !== undefined) el.innerHTML = val;
  });
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = META[lang].title;
  const toggle = document.getElementById("langToggle");
  toggle.dataset.active = lang;
  toggle.setAttribute("aria-label", META[lang].toggle);
  toggle.title = META[lang].toggle;
  const copyLabel = lang === "ar" ? I18N.ar["c.copy"] : "Copy";
  document.querySelectorAll(".copy-btn").forEach((b) => { b.setAttribute("aria-label", copyLabel); b.title = copyLabel; });
  try { localStorage.setItem("pv-lang", lang); } catch (e) {}
}

function initialLang() {
  const params = new URLSearchParams(location.search);
  const q = params.get("lang");
  if (q === "ar" || q === "en") return q;
  try {
    const saved = localStorage.getItem("pv-lang");
    if (saved === "ar" || saved === "en") return saved;
  } catch (e) {}
  return (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
}

setLang(initialLang());
document.getElementById("langToggle").addEventListener("click", () => {
  setLang(document.documentElement.lang === "ar" ? "en" : "ar");
});

// Testimonials visibility
if (SHOW_TESTIMONIALS) {
  document.getElementById("testimonials").hidden = false;
  document.querySelectorAll(".testimonials-link").forEach((a) => (a.hidden = false));
}

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Nav background on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Active nav link
const sections = [...document.querySelectorAll("main section[id]")];
const linkFor = (id) => navLinks.querySelector(`a[href="#${id}"]`);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
        const l = linkFor(e.target.id);
        if (l) l.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Reveal on scroll
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

// Copy contact details to the clipboard
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } finally { ta.remove(); }
  return Promise.resolve();
}
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    copyText(btn.dataset.copy).then(() => {
      btn.classList.add("done");
      clearTimeout(btn._t);
      btn._t = setTimeout(() => btn.classList.remove("done"), 1600);
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
