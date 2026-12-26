
import {
  ArrowUpRight,
  ArrowLeft,
  Play,
  Menu,
  X,
  BrainCircuit,
  Code2,
  Palette,
  ChartNoAxesCombined,
  Globe2,
  Clock3,
  MoveUpRight,
  Zap,
  ShieldCheck,
} from "lucide-react";

import { useState, useEffect } from "react";
import "./App.css";

const courseImages = [
  "photo-1498050108023-c5249f4df085",
  "photo-1677442136019-21780ecad995",
  "photo-1559028006-448665bd7c7f",
];

const trackIcons = [Code2, Palette, ChartNoAxesCombined, BrainCircuit];
const trackTones = ["cyan", "violet", "lime", "blue"];

const translations = {
  ar: {
    nav: ["المسارات", "الدورات", "تجربتنا", "عن EDURA"],
    start: "ابدأ التعلم",
    eyebrow: "منصة تعلم للجيل القادم",

    heroTitle: (
      <>
        المستقبل لا
        <br />
        ينتظر أحداً<span className="hero-period">.</span>
      </>
    ),

    heroDescription:
      "اكتسب المهارات التي تصنع الفرق. تعلّم من خبراء المجال، واصنع مسارك بثقة في عالم يتغير كل يوم.",

    discover: "اكتشف مسارك",
    how: "كيف تعمل EDURA؟",
    heroFoot: "LEARN / BUILD / EVOLVE",

    sideLabel: "DESIGNED FOR WHAT'S NEXT",
    yourSkill: "YOUR NEXT SKILL",
    possibilities: "Possibilities unlocked",
    level: "LEVEL UP",
    levelText: "Every day, a step forward.",

    signalIntro: "KNOWLEDGE IN MOTION",
    signals: [
      "LEARN WITH PURPOSE",
      "BUILD REAL SKILLS",
      "SHAPE YOUR FUTURE",
    ],

    trackTop: "01 / CHOOSE YOUR DIRECTION",
    trackSubtitle: "المعرفة تبدأ بقرار",

    trackTitle: (
      <>
        أي مستقبل
        <br />
        <span>تريد أن تصنع؟</span>
      </>
    ),

    trackDescription:
      "مسارات مصممة لتأخذك من الفضول إلى الإتقان. اختر المجال الذي يشعل شغفك، ودع الباقي يبدأ من هنا.",

    tracks: [
      {
        title: "البرمجة والتقنية",
        en: "CODE / ENGINEERING",
        count: "48 مساراً",
      },
      {
        title: "التصميم والإبداع",
        en: "DESIGN / CREATIVE",
        count: "32 مساراً",
      },
      {
        title: "الأعمال والبيانات",
        en: "BUSINESS / DATA",
        count: "26 مساراً",
      },
      {
        title: "الذكاء الاصطناعي",
        en: "AI / FUTURE TECH",
        count: "19 مساراً",
      },
    ],

    courseTop: "02 / CURATED FOR YOU",
    courseSubtitle: "تعلّم ما يستحق وقتك",
    courseKicker: "THE LEARNING INDEX",

    courseTitle: (
      <>
        معرفة تتحول
        <br />
        <em>إلى إنجاز.</em>
      </>
    ),

    allCourses: "استكشف جميع الدورات",

    courses: [
      {
        tag: "DEVELOPMENT",
        title: "بناء تطبيقات الويب الحديثة",
        mentor: "أحمد محمد",
        lessons: "24 درساً",
        time: "18 ساعة",
        level: "متوسط",
        price: "$39",
      },
      {
        tag: "ARTIFICIAL INTELLIGENCE",
        title: "ابدأ رحلتك مع الذكاء الاصطناعي",
        mentor: "سارة خالد",
        lessons: "18 درساً",
        time: "12 ساعة",
        level: "مبتدئ",
        price: "$49",
      },
      {
        tag: "DIGITAL DESIGN",
        title: "تصميم تجارب رقمية استثنائية",
        mentor: "ليان عمر",
        lessons: "21 درساً",
        time: "15 ساعة",
        level: "متوسط",
        price: "$35",
      },
    ],

    methodTop: "03 / THE METHOD",
    methodKicker: "NOT JUST ANOTHER COURSE",

    methodTitle: (
      <>
        التعلّم الحقيقي
        <br />
        يحدث عندما <span>تطبّق.</span>
      </>
    ),

    methodDescription:
      "لا نؤمن بتكديس المعلومات. نؤمن بتجربة تقودك إلى الفهم، ثم التطبيق، ثم بناء شيء حقيقي تفتخر به.",

    steps: [
      [
        "تعلّم بتركيز",
        "محتوى واضح ومنظم يقودك خطوة بخطوة.",
      ],
      [
        "طبّق ما تعلّمته",
        "مشاريع وتمارين تحوّل المعرفة إلى مهارة.",
      ],
      [
        "تقدّم بثقة",
        "تابع إنجازك وابنِ ملف أعمالك باستمرار.",
      ],
    ],

    joinKicker: "YOUR FUTURE IS A WORK IN PROGRESS",

    joinTitle: (
      <>
        لا تكتفِ بمشاهدة
        <br />
        المستقبل. <span>اصنعه.</span>
      </>
    ),

    joinDescription:
      "ابدأ بخطوة واحدة. المسار القادم قد يغيّر كل شيء.",

    emailPlaceholder: "أدخل بريدك الإلكتروني",
    joinButton: "أخبرني عند الإطلاق",
    joinNote: "لا رسائل مزعجة. فقط أخبار تستحق انتباهك.",

    success:
      "شكراً لاهتمامك بـ EDURA! سنعلن عن الإطلاق قريباً.",

    footerDescription:
      "نؤمن أن كل مهارة جديدة تفتح باباً لمستقبل مختلف.",

    backTop: "العودة للأعلى ↑",
    footerCode: "LEARN / BUILD / EVOLVE",

    joinSide: (
      <>
        EDURA / NEXT-GEN LEARNING PLATFORM
        <br />
        STATUS: BUILDING THE FUTURE_
      </>
    ),
  },

  en: {
    nav: ["Learning Paths", "Courses", "Our Method", "About EDURA"],
    start: "Start Learning",
    eyebrow: "A Next-Generation Learning Platform",

    heroTitle: (
      <>
        The future
        <br />
        waits for no one<span className="hero-period">.</span>
      </>
    ),

    heroDescription:
      "Gain the skills that make a difference. Learn from industry experts and build your path with confidence in a world that changes every day.",

    discover: "Explore Paths",
    how: "How EDURA Works",
    heroFoot: "LEARN / BUILD / EVOLVE",

    sideLabel: "DESIGNED FOR WHAT'S NEXT",
    yourSkill: "YOUR NEXT SKILL",
    possibilities: "Possibilities unlocked",
    level: "LEVEL UP",
    levelText: "Every day, a step forward.",

    signalIntro: "KNOWLEDGE IN MOTION",

    signals: [
      "LEARN WITH PURPOSE",
      "BUILD REAL SKILLS",
      "SHAPE YOUR FUTURE",
    ],

    trackTop: "01 / CHOOSE YOUR DIRECTION",
    trackSubtitle: "Knowledge starts with a decision",

    trackTitle: (
      <>
        What future
        <br />
        <span>will you create?</span>
      </>
    ),

    trackDescription:
      "Learning paths designed to take you from curiosity to mastery. Choose the field that inspires you, and let your journey begin here.",

    tracks: [
      {
        title: "Programming & Technology",
        en: "CODE / ENGINEERING",
        count: "48 PATHS",
      },
      {
        title: "Design & Creativity",
        en: "DESIGN / CREATIVE",
        count: "32 PATHS",
      },
      {
        title: "Business & Data",
        en: "BUSINESS / DATA",
        count: "26 PATHS",
      },
      {
        title: "Artificial Intelligence",
        en: "AI / FUTURE TECH",
        count: "19 PATHS",
      },
    ],

    courseTop: "02 / CURATED FOR YOU",
    courseSubtitle: "Learn what deserves your time",
    courseKicker: "THE LEARNING INDEX",

    courseTitle: (
      <>
        Knowledge turned
        <br />
        <em>into achievement.</em>
      </>
    ),

    allCourses: "Explore All Courses",

    courses: [
      {
        tag: "DEVELOPMENT",
        title: "Building Modern Web Applications",
        mentor: "Ahmed Mohammed",
        lessons: "24 Lessons",
        time: "18 Hours",
        level: "Intermediate",
        price: "$39",
      },
      {
        tag: "ARTIFICIAL INTELLIGENCE",
        title: "Start Your AI Journey",
        mentor: "Sarah Khaled",
        lessons: "18 Lessons",
        time: "12 Hours",
        level: "Beginner",
        price: "$49",
      },
      {
        tag: "DIGITAL DESIGN",
        title: "Design Exceptional Digital Experiences",
        mentor: "Layan Omar",
        lessons: "21 Lessons",
        time: "15 Hours",
        level: "Intermediate",
        price: "$35",
      },
    ],

    methodTop: "03 / THE METHOD",
    methodKicker: "NOT JUST ANOTHER COURSE",

    methodTitle: (
      <>
        Real learning
        <br />
        happens when you <span>apply.</span>
      </>
    ),

    methodDescription:
      "We don't believe in collecting information. We believe in an experience that leads you to understand, apply, and build something real that you can be proud of.",

    steps: [
      [
        "Learn with Focus",
        "Clear, structured content that guides you step by step.",
      ],
      [
        "Apply What You Learn",
        "Projects and exercises that turn knowledge into skills.",
      ],
      [
        "Progress with Confidence",
        "Track your achievements and build your portfolio.",
      ],
    ],

    joinKicker: "YOUR FUTURE IS A WORK IN PROGRESS",

    joinTitle: (
      <>
        Don't just watch
        <br />
        the future. <span>Create it.</span>
      </>
    ),

    joinDescription:
      "Start with one step. Your next journey could change everything.",

    emailPlaceholder: "Enter your email address",
    joinButton: "Notify Me at Launch",
    joinNote: "No spam. Just updates worth your attention.",

    success:
      "Thank you for your interest in EDURA! We'll announce the launch soon.",

    footerDescription:
      "We believe every new skill opens the door to a different future.",

    backTop: "Back to top ↑",
    footerCode: "LEARN / BUILD / EVOLVE",

    joinSide: (
      <>
        EDURA / NEXT-GEN LEARNING PLATFORM
        <br />
        STATUS: BUILDING THE FUTURE_
      </>
    ),
  },
};

function App() {
  const [lang, setLang] = useState(() => {
    const savedLanguage = localStorage.getItem("edura-language");
    return savedLanguage === "en" ? "en" : "ar";
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  const isArabic = lang === "ar";
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    localStorage.setItem("edura-language", lang);
  }, [lang, isArabic]);

  const toggleLanguage = () => {
    setLang((current) => (current === "ar" ? "en" : "ar"));
    setMenuOpen(false);
  };

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    alert(t.success);
    setEmail("");
  };

  const navTargets = ["#tracks", "#courses", "#method", "#about"];

  return (
    <main className="site-shell" dir={isArabic ? "rtl" : "ltr"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* HEADER */}

      <header className="topbar">
        <a className="brand" href="#home" aria-label="EDURA home">
          <span className="brand-mark">
            <span />
          </span>

          <span>
            EDURA<span className="brand-dot">®</span>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {t.nav.map((item, index) => (
            <a
              href={navTargets[index]}
              key={item}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <div className="mobile-nav-actions">
            <a href="#join" className="nav-cta">
              {t.start}
              <ArrowUpRight size={16} />
            </a>

            <button
              className="language-switch mobile-language"
              onClick={toggleLanguage}
              type="button"
            >
              {isArabic ? "EN" : "عربي"}
              <Globe2 size={15} />
            </button>
          </div>
        </nav>

        <div className="top-actions">
          <button
            className="language-switch"
            onClick={toggleLanguage}
            type="button"
          >
            {isArabic ? "EN" : "عربي"}
            <Globe2 size={15} />
          </button>

          <a href="#join" className="nav-cta">
            {t.start}
            <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          type="button"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" />
            {t.eyebrow}
            <span className="eyebrow-line" />
          </div>

          <h1>{t.heroTitle}</h1>

          <div className="hero-bottom">
            <p className="hero-description">{t.heroDescription}</p>

            <div className="hero-buttons">
              <a className="button-primary" href="#tracks">
                {t.discover}
                <ArrowUpRight size={18} />
              </a>

              <a className="button-play" href="#method">
                <span>
                  <Play size={14} fill="currentColor" />
                </span>
                {t.how}
              </a>
            </div>
          </div>

          <div className="hero-footnote">
            <span>01 — 04</span>
            <span className="footnote-line" />
            <span>{t.heroFoot}</span>
          </div>
        </div>

        {/* HERO ART */}

        <div
          className="hero-art"
          aria-label="Abstract futuristic learning illustration"
        >
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="orbit orbit-c" />

          <div className="core-glow" />

          <div className="core">
            <div className="core-inner">
              <span className="core-symbol">E</span>
              <span className="core-caption">
                KNOWLEDGE
                <br />
                ENGINE
              </span>
            </div>
          </div>

          <div className="float-panel panel-top">
            <span className="panel-label">{t.yourSkill}</span>
            <strong>∞</strong>
            <span className="panel-small">{t.possibilities}</span>
          </div>

          <div className="float-panel panel-bottom">
            <span className="panel-icon">
              <Zap size={15} />
            </span>

            <div>
              <strong>{t.level}</strong>
              <small>{t.levelText}</small>
            </div>
          </div>

          <div className="art-coordinate">
            34° 02' 12.8"N
            <br />
            LEARNING SYSTEM / 2026
          </div>

          <div className="art-index">ED / 001</div>
        </div>

        <div className="hero-side-label">{t.sideLabel}</div>
      </section>

      {/* SIGNAL STRIP */}

      <section className="signal-strip">
        <div className="signal-intro">
          <span className="signal-star">✳</span>
          {t.signalIntro}
        </div>

        <div className="signal-items">
          {[...t.signals, t.signals[0]].map((signal, index) => (
            <span key={index}>
              {index > 0 && <i>✳</i>}
              {signal}
            </span>
          ))}
        </div>
      </section>

      {/* LEARNING PATHS */}

      <section className="tracks section-wrap" id="tracks">
        <div className="section-topline">
          <span>{t.trackTop}</span>
          <span>{t.trackSubtitle}</span>
        </div>

        <div className="section-heading">
          <h2>{t.trackTitle}</h2>
          <p>{t.trackDescription}</p>
        </div>

        <div className="track-grid">
          {t.tracks.map((track, index) => {
            const Icon = trackIcons[index];

            return (
              <a
                className={`track-card ${trackTones[index]}`}
                href="#courses"
                key={index}
              >
                <div className="track-card-top">
                  <span>
                    {String(index + 1).padStart(2, "0")} / 04
                  </span>

                  <MoveUpRight size={19} />
                </div>

                <div className="track-icon">
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <div className="track-card-bottom">
                  <div>
                    <small>{track.en}</small>
                    <h3>{track.title}</h3>
                    <span>{track.count}</span>
                  </div>

                  <ArrowLeft className="track-arrow" size={21} />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* COURSES */}

      <section className="courses-section" id="courses">
        <div className="section-wrap">
          <div className="section-topline">
            <span>{t.courseTop}</span>
            <span>{t.courseSubtitle}</span>
          </div>

          <div className="courses-heading">
            <div>
              <span className="mini-kicker">{t.courseKicker}</span>
              <h2>{t.courseTitle}</h2>
            </div>

            <a href="#join" className="text-arrow">
              {t.allCourses}
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="course-list">
            {t.courses.map((course, index) => (
              <article
                className={`course-row ${["cyan", "violet", "lime"][index]}`}
                key={course.tag}
              >
                <div className="course-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="course-thumb">
                  <img
                    src={`https://images.unsplash.com/${courseImages[index]}?auto=format&fit=crop&w=700&q=85`}
                    alt={course.title}
                    loading="lazy"
                  />

                  <span className="thumb-play">
                    <Play size={15} fill="currentColor" />
                  </span>
                </div>

                <div className="course-info">
                  <span className="course-tag">{course.tag}</span>

                  <h3>{course.title}</h3>

                  <span className="course-mentor">
                    {isArabic ? "بإشراف" : "By"} {course.mentor}
                  </span>
                </div>

                <div className="course-details">
                  <span>
                    <Play size={13} />
                    {course.lessons}
                  </span>

                  <span>
                    <Clock3 size={13} />
                    {course.time}
                  </span>

                  <span>{course.level}</span>
                </div>

                <div className="course-end">
                  <strong>{course.price}</strong>

                  <a href="#join" aria-label="View course">
                    <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD */}

      <section className="method section-wrap" id="method">
        <div className="method-visual">
          <div className="method-grid-bg" />

          <div className="method-orb">
            <div className="method-orb-core">
              ED<span>.</span>
            </div>
          </div>

          <div className="method-tag tag-a">
            FOCUS <span>↗</span>
          </div>

          <div className="method-tag tag-b">
            PRACTICE <span>↗</span>
          </div>

          <div className="method-tag tag-c">
            PROGRESS <span>↗</span>
          </div>

          <span className="method-visual-caption">
            THE EDURA METHOD / 3 STEPS
          </span>
        </div>

        <div className="method-copy">
          <div className="section-topline">
            <span>{t.methodTop}</span>
          </div>

          <span className="mini-kicker">{t.methodKicker}</span>

          <h2>{t.methodTitle}</h2>

          <p>{t.methodDescription}</p>

          <div className="method-steps">
            {t.steps.map((step, index) => (
              <div key={index}>
                <b>{String(index + 1).padStart(2, "0")}</b>

                <span>
                  <strong>{step[0]}</strong>
                  <small>{step[1]}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN */}

      <section className="join-section section-wrap" id="join">
        <div className="join-frame">
          <div className="join-orb" />

          <div className="join-content">
            <span className="mini-kicker">{t.joinKicker}</span>

            <h2>{t.joinTitle}</h2>

            <p>{t.joinDescription}</p>

            <form className="join-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <button type="submit">
                {t.joinButton}
                <ArrowUpRight size={17} />
              </button>
            </form>

            <small className="join-note">
              <ShieldCheck size={14} />
              {t.joinNote}
            </small>
          </div>

          <div className="join-side-code">{t.joinSide}</div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer" id="about">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <span />
          </span>

          <span>
            EDURA<span className="brand-dot">®</span>
          </span>
        </a>

        <p>{t.footerDescription}</p>

        <div className="footer-meta">
          <span>© 2026 EDURA</span>
          <span>{t.footerCode}</span>
          <a href="#home">{t.backTop}</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
