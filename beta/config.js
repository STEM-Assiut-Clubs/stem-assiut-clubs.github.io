// ===== إعدادات التطبيق / App settings =====
window.APP_CONFIG = {
  // ورقة المحتوى (LOs: ملفات وفيديوهات وكويزات) وورقة المواعيد
  // شيت المراجع وشيت المراجعة والامتحانات (كل واحد لوحده)
  // خدمة الحسابات ونتائج الكويزات (Apps Script)
  API_URL: "supabase", // only means "the app has a server"; backend.js does the talking
  SUPABASE_URL: "https://zpvzkxlqcbjbjmyiiulp.supabase.co",
  SUPABASE_KEY: "sb_publishable_TMt0dqG8sTv5qYWyW6IVkg_W-OgmImJ",
  // true = لسه بيقرا الشيتات القديمة جنب المحتوى اللي من التطبيق (من غير تكرار). بعد ما تشغّل importLegacy خليها false.
  // true = also read the old published sheets next to the in-app content. Set false after running importLegacy.
  LEGACY_CSV: false, // everything was moved into the app's own sheets with importLegacy (Dec 2026), so the slow old published sheets are no longer loaded
  LOGOS: { chemistry: "../icons/chemistry_logo.png", physics: "../icons/physics_logo.png", deutsch: "../icons/deutsch_logo.png" },
  // قائمة النوادي / Clubs list. لإضافة نادي جديد: أضف سطر هنا + اسمه في T جوه app.js + اكتب id في عمود club في الشيت.
  // To add a club: add a line here, its name in T (app.js), and use the id in the sheet's "club" column.
  // "joint" القديمة في الشيت = النوادي دي بس / legacy "joint" rows in the sheet mean only these clubs
  JOINT_CLUBS: ["chemistry", "physics"],
  // الجرايد اللي الطالب بيختار منها جوه تاب المادة. لازم عمود grade في الشيتات يحتوي واحد منهم (أو 10+11 أو all).
  // Grades the student picks from inside a club tab. The "grade" column holds one of these (or 10+11, or all).
  GRADES: ["10", "11", "12"],
  // جرايد اتشالت من التطبيق: مفيش لها تاب، والمحتوى اللي متسجل لها بس (مثلًا 12) بيفضل مخفي مش بيظهر في جرايد تانية.
  // Grades that were removed: no tab, and content tagged only with them (for example 12) stays hidden instead of showing in other grades.
  RETIRED_GRADES: [],
  // أكبر حجم لملف يترفع من الجهاز (بالميجا). لازم يبقى نفس الرقم MAX_UPLOAD_MB في Upload.gs.
  // Largest file (in MB) that can be uploaded from the device. Keep it equal to MAX_UPLOAD_MB in Upload.gs.
  MAX_UPLOAD_MB: 200,
  // Each club's colour is taken from its logo (English: the bee's gold, Arabic: the calligraphy's ink navy).
  CLUBS: [
    { id: "chemistry", color: "#5B2A9E", tint: "#F0E9FA", logo: "../icons/chemistry_logo.png" },
    { id: "physics",   color: "#0E4A8A", tint: "#E4EDF7", logo: "../icons/physics_logo.png" },
    { id: "deutsch",   color: "#C2410C", tint: "#FDEDE4", logo: "../icons/deutsch_logo.png" },
    { id: "mechanics", color: "#176B78", tint: "#E2F1F3", logo: "../icons/mechanics_logo.png" },
    { id: "capstone",  color: "#C44A8A", tint: "#FBE6F1", logo: "../icons/capstone_logo.png" },
    { id: "math",      color: "#34363C", tint: "#ECEDEF", logo: "../icons/math_logo.png" },
    { id: "geology",   color: "#6E4A2E", tint: "#F5EDE3", logo: "../icons/geology_logo.png" },
    { id: "english",   color: "#9A7318", tint: "#F7F0DE", logo: "../icons/english_logo.png" },
    { id: "arabic",    color: "#262B57", tint: "#E9EAF3", logo: "../icons/arabic_logo.png" },
    // Opens the Biology club's own website (it has no pages inside the app)
    { id: "biology",   color: "#0B5A46", tint: "#E3F1EB", logo: "../icons/biology_logo.png", external: true, url: "https://biologyteam.github.io/SABC/home.html" },
  ],
};
