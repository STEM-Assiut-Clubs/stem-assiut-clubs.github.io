(() => {
const CFG = window.APP_CONFIG;
const MAX_MB = Number(CFG.MAX_UPLOAD_MB) || 25; // biggest file an admin can upload from the device
const store = {
  // The "beta_" names stay as they are: people who signed in during the trial stay signed in.
  // The look, language and last club chosen in the old app are read once from its own names.
  get(k, d) { try { return localStorage.getItem("beta_" + k) ?? (["theme", "lang", "club", "grade", "installed", "instDismissed"].includes(k) ? localStorage.getItem(k) : null) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("beta_" + k, v); } catch {} },
};

const T = {
  en: { app: "STEM Assiut Students Club", tagline: "Your school clubs in one place", home: "Home", library: "Library", events: "Events", joint: "Joint",
    chemistry: "Chemistry", physics: "Physics", deutsch: "Deutsch", mechanics: "Mechanics", capstone: "Capstone", math: "Math", geology: "Geology", english: "English", arabic: "Arabic", biology: "Biology", extSite: "opens a website", next: "Next meeting", noNext: "No upcoming meetings yet", files: "Files", videos: "Videos", refs: "References",
    filesSub: "Notes, slides, worksheets", videosSub: "Lessons and lab demos", refsSub: "Links and further reading", jointSpace: "Joint space", jointSub: "Shared with other clubs",
    recent: "Recently added", all: "All", search: "Search the library", empty: "Nothing here yet.", upcoming: "Upcoming", jointTitle: "Where our clubs meet",
    jointBlurb: "Topics, events and materials your club shares with other clubs.", shared: "SHARED WITH OTHER CLUBS", sharedMaterials: "Shared materials", jointEvents: "Joint events",
    refreshing: "Refreshing…", updated: "Updated ✓", support: "Support", supportSub: "Ask us anything, we reply here", askTitle: "Ask the team", askPh: "Write your question…", send: "Send", sending: "Sending…", sentOk: "Sent. We will reply here.", myQuestions: "Your questions", teamReply: "Team reply", waiting: "Waiting for a reply", noQuestions: "No questions yet.", signInToAsk: "Sign in to contact the team", supportErr: "Could not load your questions.", err_empty: "Write your question first.", err_too_long: "Message is too long (max 500 characters).", err_too_fast: "You sent many messages. Try again in a little while.", offline: "You're offline. Showing the last saved content.", refresh: "Refresh", lang: "عربي", jointBadge: "Joint", account: "Profile", signIn: "Sign in", createAccount: "Create account", username: "Username", fullName: "Full name", password: "Password", signOut: "Sign out", myResults: "My results", noResults: "No results yet. Your score appears here a few minutes after you finish a quiz.", signInToSee: "Sign in to see your quiz results", signInFirst: "Sign in first to take this quiz", accountNote: "Only you can see your results. Use the same username when a quiz asks for it.", hello: "Signed in as", loadingRes: "Loading your results...", resultsErr: "Could not load results. Try again later.", err_invalid_username: "Username must be 3-20 letters, numbers, dot, dash or underscore.", err_invalid_password: "Password must be at least 6 characters.", err_invalid_name: "Please enter your name.", err_taken: "This username is already taken.", err_bad_credentials: "Wrong username or password.", err_locked: "Too many attempts. Try again in 10 minutes.", err_generic: "Something went wrong. Check your connection and try again.", pleaseWait: "Please wait...", accountSub: "Your private quiz results", quizTakeHint: "Sign in first", general: "General", items: "items", los: "LOs", losSub: "Files, videos and more, by LO", capConn: "Connection files", capConnSub: "Files, videos and more", capRes: "Resources", capResSub: "Links and further reading", refsTitle: "References", refsPageSub: "Links and further reading", back: "Back", download: "Download", downloading: "Downloading…", dlNote: "Download started. Big files can take a few minutes depending on your internet. Follow the progress in your phone's notifications and find the file in Downloads.", openExt: "Open in browser", revision: "Revision", revisionTitle: "Revision & Exams", revisionMaterial: "Revision files", exams: "Exams", revisionSub: "Summaries, revision files and exams", revisionAll: "Revision files and exams from your club and joint ones", quizzes: "Quizzes", quizzesSub: "Test yourself", quizTitle: "Quizzes", quizAll: "Quizzes from your club and joint quizzes" },
  ar: { app: "STEM Assiut Students Club", tagline: "نوادي مدرستك في مكان واحد", home: "الرئيسية", library: "المكتبة", events: "المواعيد", joint: "مشترك",
    chemistry: "الكيمياء", physics: "الفيزياء", deutsch: "الألماني", mechanics: "الميكانيكا", capstone: "الكابستون", math: "الرياضيات", geology: "الجيولوجيا", english: "الإنجليزي", arabic: "العربي", biology: "الأحياء", extSite: "بيفتح موقع", next: "الاجتماع القادم", noNext: "مفيش اجتماعات قادمة لسه", files: "ملفات", videos: "فيديوهات", refs: "مراجع",
    filesSub: "ملخصات وسلايدات وشيتات", videosSub: "شرح وتجارب معملية", refsSub: "لينكات وقراءة إضافية", jointSpace: "المساحة المشتركة", jointSub: "مشترك مع نوادي تانية",
    recent: "أُضيف حديثًا", all: "الكل", search: "ابحث في المكتبة", empty: "مفيش حاجة هنا لسه.", upcoming: "القادم", jointTitle: "حيث تلتقي نوادينا",
    jointBlurb: "موضوعات ومواعيد ومواد ناديك بيشاركها مع نوادي تانية.", shared: "مشترك مع نوادي تانية", sharedMaterials: "مواد مشتركة", jointEvents: "فعاليات مشتركة",
    refreshing: "جاري التحديث…", updated: "تم التحديث ✓", support: "الدعم", supportSub: "اسألنا وهنرد عليك هنا", askTitle: "اسأل الفريق", askPh: "اكتب سؤالك…", send: "إرسال", sending: "جاري الإرسال…", sentOk: "اتبعت. هنرد عليك هنا.", myQuestions: "أسئلتك", teamReply: "رد الفريق", waiting: "في انتظار الرد", noQuestions: "مفيش أسئلة لسه.", signInToAsk: "سجّل دخول عشان تتواصل مع الفريق", supportErr: "مقدرناش نحمّل أسئلتك.", err_empty: "اكتب سؤالك الأول.", err_too_long: "الرسالة طويلة (الحد 500 حرف).", err_too_fast: "بعتّ رسائل كتير. جرّب بعد شوية.", offline: "مفيش إنترنت. بنعرض آخر محتوى محفوظ.", refresh: "تحديث", lang: "EN", jointBadge: "مشترك", account: "حسابي", signIn: "تسجيل الدخول", createAccount: "إنشاء حساب", username: "اسم المستخدم", fullName: "الاسم بالكامل", password: "كلمة المرور", signOut: "تسجيل الخروج", myResults: "نتائجي", noResults: "مفيش نتائج لسه. نتيجتك بتظهر هنا بعد دقايق من ما تخلص الكويز.", signInToSee: "سجّل دخول عشان تشوف نتائج الكويزات", signInFirst: "سجّل دخول الأول عشان تحل الكويز", accountNote: "نتائجك ماحدش يشوفها غيرك. اكتب نفس اسم المستخدم لما الكويز يطلبه.", hello: "داخل باسم", loadingRes: "بنحمّل نتائجك...", resultsErr: "مقدرناش نحمّل النتائج. جرّب بعد شوية.", err_invalid_username: "اسم المستخدم من 3 لـ 20 حرف إنجليزي أو رقم أو . - _", err_invalid_password: "كلمة المرور لازم تكون 6 حروف على الأقل.", err_invalid_name: "اكتب اسمك.", err_taken: "اسم المستخدم ده مستخدم قبل كده.", err_bad_credentials: "اسم المستخدم أو كلمة المرور غلط.", err_locked: "محاولات كتير. جرّب بعد 10 دقايق.", err_generic: "حصلت مشكلة. اتأكد من الإنترنت وجرّب تاني.", pleaseWait: "استنى شوية...", accountSub: "نتائج الكويزات الخاصة بيك", quizTakeHint: "سجّل الدخول الأول", general: "عام", items: "عنصر", los: "LOs", losSub: "ملفات وفيديوهات وأكتر، لكل LO", capConn: "ملفات الربط", capConnSub: "ملفات وفيديوهات وأكتر", capRes: "المصادر", capResSub: "لينكات وقراءة إضافية", refsTitle: "المراجع", refsPageSub: "لينكات وقراءة إضافية", back: "رجوع", download: "تحميل", downloading: "جاري التحميل…", dlNote: "بدأ التحميل. الملفات الكبيرة ممكن ياخدوا كام دقيقة حسب سرعة النت. تابع التحميل من إشعارات الموبايل (الشريط اللي فوق)، وهتلاقي الملف في فولدر Downloads.", openExt: "فتح في المتصفح", revision: "المراجعة", revisionTitle: "المراجعة والامتحانات", revisionMaterial: "ملفات المراجعة", exams: "الامتحانات", revisionSub: "ملخصات وملفات مراجعة وامتحانات", revisionAll: "ملفات المراجعة والامتحانات الخاصة بناديك والمشتركة", quizzes: "الكويزات", quizzesSub: "اختبر نفسك", quizTitle: "الكويزات", quizAll: "كويزات ناديك والكويزات المشتركة" },
};

Object.assign(T.en, {
  admin: "Admin", adminSub: "Manage your club content", adminBadge: "Admin", roleSuper: "Main admin (all clubs)", student: "Student",
  adm_content: "Content", adm_inbox: "Messages", adm_team: "Team",
  addEvent: "+ Event", addResource: "+ Material", fhEvent: "Event", fhRes: "Material",
  edit: "Edit", del: "Delete", cancel: "Cancel", save: "Save", saving: "Saving…", saved: "Saved ✓", deleted: "Deleted ✓", confirmDel: "Delete this item?",
  fClubs: "Clubs", fAll: "All clubs", fTitle: "Title", fDate: "Date", fDateOpt: "Date (optional)", fTime: "Time", fPlace: "Place", fNote: "Note", fType: "Type",
  fDesc: "Description", fCredit: "Shared by (your name or the club's name)", fCreditPh: "e.g. Sara Ali or Math Club", sharedBy: "Shared by", fUrl: "Link (https://…)", fLo: "Group / learning outcome (optional)",
  quizHint: "Paste the Google Form link. Put {user} in the link to pre-fill the student's username.",
  evSection: "Events", resSection: "Materials", nothingYet: "Nothing added from the app yet.",
  legacyNote: "Items that still come from the old sheets can't be edited here. Run importLegacy once in Apps Script to bring them in.",
  noAccess: "This page is for admins only.", replyPh: "Write your reply…", sendReply: "Send reply", updateReply: "Update reply", noMsgs: "No messages.", answered: "Answered",
  changeRole: "Change role", searchUsers: "Search by name or username", roleNote: "A main admin controls every club. Otherwise pick the clubs this person manages.", roleSaved: "Role updated ✓",
  err_forbidden: "You don't have permission for this.", err_invalid_club: "Pick at least one of your clubs.", err_invalid_title: "Enter a title.",
  err_invalid_date: "Check the date.", err_invalid_time: "Check the time.", err_invalid_url: "Enter a valid link starting with https://", err_invalid_type: "Pick a type.",
  err_not_found: "Item not found.", err_self: "You can't change your own role.",
});
Object.assign(T.ar, {
  admin: "الإدارة", adminSub: "إدارة محتوى ناديك", adminBadge: "أدمن", roleSuper: "أدمن رئيسي (كل النوادي)", student: "طالب",
  adm_content: "المحتوى", adm_inbox: "الرسائل", adm_team: "الفريق",
  addEvent: "+ موعد", addResource: "+ مادة", fhEvent: "موعد", fhRes: "مادة",
  edit: "تعديل", del: "حذف", cancel: "إلغاء", save: "حفظ", saving: "جاري الحفظ…", saved: "تم الحفظ ✓", deleted: "تم الحذف ✓", confirmDel: "تحذف العنصر ده؟",
  fClubs: "النوادي", fAll: "كل النوادي", fTitle: "العنوان", fDate: "التاريخ", fDateOpt: "التاريخ (اختياري)", fTime: "الوقت", fPlace: "المكان", fNote: "ملاحظة", fType: "النوع",
  fDesc: "الوصف", fCredit: "تمت المشاركة بواسطة (اسمك أو اسم النادي)", fCreditPh: "مثال: سارة علي أو نادي الرياضيات", sharedBy: "بواسطة", fUrl: "اللينك (https://…)", fLo: "المجموعة / الـ LO (اختياري)",
  quizHint: "الصق لينك الجوجل فورم. لو عايز اسم المستخدم يتملي لوحده حط {user} في اللينك.",
  evSection: "المواعيد", resSection: "المواد", nothingYet: "لسه مفيش حاجة اتضافت من التطبيق.",
  legacyNote: "المحتوى اللي لسه جاي من الشيتات القديمة مش بيتعدل من هنا. شغّل importLegacy مرة واحدة في Apps Script عشان يتنقل.",
  noAccess: "الصفحة دي للأدمن بس.", replyPh: "اكتب ردك…", sendReply: "ابعت الرد", updateReply: "عدّل الرد", noMsgs: "مفيش رسايل.", answered: "اتجاوب",
  changeRole: "تغيير الصلاحية", searchUsers: "دوّر بالاسم أو اسم المستخدم", roleNote: "الأدمن الرئيسي بيتحكم في كل النوادي. غير كده اختار النوادي اللي الشخص ده مسؤول عنها.", roleSaved: "تم تحديث الصلاحية ✓",
  err_forbidden: "معندكش صلاحية لده.", err_invalid_club: "اختار نادي واحد على الأقل من نوادي حسابك.", err_invalid_title: "اكتب عنوان.",
  err_invalid_date: "راجع التاريخ.", err_invalid_time: "راجع الوقت.", err_invalid_url: "اكتب لينك صحيح يبدأ بـ https://", err_invalid_type: "اختار النوع.",
  err_not_found: "العنصر مش موجود.", err_self: "مينفعش تغيّر صلاحيتك أنت.",
});

Object.assign(T.en, {
  pickClubs: "Choose your club(s)", myClubs: "My clubs", saveClubs: "Save my clubs", clubsSaved: "Clubs updated ✓",
  gateLogin: "Sign in or create an account to continue.", gateClubs: "Choose your club to continue.",
  err_pick_club: "Choose at least one club.", err_need_two: "A shared session needs at least two clubs, including yours.",
  questionsWord: "questions", attemptsLbl: "Attempts", attemptsUnl: "Unlimited", attemptsLeft: "Attempts left",
  qzSubmit: "Submit answers", qzAnswerAll: "Answer every question to submit.", qzScore: "Your score", qzRetake: "Try again", qzBack: "Back to quizzes",
  qzRight: "Correct", qzWrong: "Wrong", qzCorrectAns: "Correct answer", qzYour: "Your answer", qzLoadErr: "Couldn't open this quiz.", qzNoAnswer: "No answer",
  err_attempts_done: "You've used all your attempts for this quiz.", err_invalid_questions: "Each question needs text, at least 2 options and one correct answer.",
  addQuiz: "+ Quiz", fhQuiz: "Quiz", question: "Question", option: "Option", correctMark: "Correct answer", addQuestion: "+ Question", addOption: "+ Option",
  explainLbl: "Explanation (optional)", opens: "Opens", noOpens: "Nobody has opened this link yet.", opensSum: "{n} opens by {p} students", results: "Results", noAttempts: "Nobody has taken this quiz yet.", qtMcq: "Multiple choice", qtShort: "Short answer", qtLong: "Paragraph", qTypeLbl: "Question type", qPicAdd: "Add a picture", qPicRemove: "Remove picture", qPicAlt: "Question picture", qPicType: "Pictures must be PNG or JPG.", qPicBig: "The picture is too big (max 8 MB).", qTextOpt: "Question text (optional with a picture)", qtShortPrev: "Students type a short answer here", qtLongPrev: "Students write a paragraph here", qModel: "Model answer (only admins see it, optional)", qModelShort: "Model answer", qWrittenNote: "Written answers are marked by an admin from the Results screen.", qzShortPh: "Your answer", qzLongPh: "Write your answer…", qzPendingOne: "Waiting for marking", qzPendingShort: "some answers waiting for marking", qzPendingNote: "{n} written answer(s) will be marked by the admin. Your score will go up if they are right.", qaMarkRight: "Right", qaMarkWrong: "Wrong", qaToMark: "{n} to mark", qPoints: "Points", tSearchPh: "Search teams: team, student name, username or phone", tSearchN: "{n} teams found", tSearchNone: "No team matches your search.", teamRename: "Rename", teamRenameQ: "New name for the team \"{n}\":", teamRenExists: "There is already a team with this name. Pick another name.", roundMinLbl: "Length of the round (minutes)", roundMinOn: "When you press Start, everyone gets {m} minutes in total for ALL the quizzes of this round — the same clock on every phone and laptop. It ends by itself after {m} minutes, or when you press End.", roundMinOff: "No length set — the round stays open until you press End.", roundWaitNote: "This round hasn't started yet. It opens when the admin presses Start.", roundWaitShort: "Not started", roundEndedNote: "This round has ended.", roundLeftAll: "{m} min left in this round", roundLiveNote: "The round is running.", qzCompNote: "You can leave this quiz and come back while the round is running — it won't use your try, and your answers stay on this device. The round clock keeps running.", teamJoinFirst: "Join a team first", runWait: "Not started — students can't open this round's quizzes yet.", runLive: "▶ Running · {m} min left", runLiveNoEnd: "▶ Running — no time limit, press End to close it.", runEnded: "🏁 Ended", runStart: "Start round", runAgain: "Start again", runEnd: "End round", runStartQ: "Start Round {n} now? Everyone gets {m} minutes from now.", runStartQNoTime: "Start Round {n} now? It stays open until you press End.", runEndQ: "End Round {n} now? Nobody can open its quizzes after this; answers still open are sent as late.", teamDelete: "Delete team", pubLbl: "Send the results to the teams", pubYes: "On — every team sees its own scores and its place (not the other teams' scores).", pubNo: "Off — only you see the results.", pubQ: "Send the results now? Every team will see its own scores per quiz, its net and total, and its place in the ranking.", pubOffQ: "Hide the results from the teams again?", dlBtn: "Download the results (Excel)", dlBusy: "Preparing the file…", dlDone: "Downloaded.", dlFile: "results", dlPlace: "Place", dlTeam: "Team", dlLang: "Language", dlLeader: "Leader", dlMembers: "Members", dlPhones: "Phones", dlToMark: "To mark", dlOutOf: "Total out of", keptNote: "Kept from before it was reopened (not sent again)", myResTitle: "Your team's results", myPlace: "place of {n} teams", myPending: "being marked", elecLbl: "Optional subject (like French or Deutsch) — left out of the net score so teams can be ranked fairly", elecShort: "optional subject", rankBy: "Rank by", rankNetLong: "Net", rankTotalLong: "Total", rankNet: "Net", rankTotal: "Total", rankNetNote: "Ranked by NET points: every competition quiz counts except the optional subjects (French, Deutsch…). The total with them is shown under each team.", rankNoElec: "No quiz is marked as an optional subject yet, so net = total. Edit the French / Deutsch quizzes and tick \"Optional subject\".", oldLbl: "Before it was reopened", oldReopened: "Old — reopened", tqOpen: "Open for this team", tqNotSent: "Not sent yet", tqOpenLeft: "Open · {m} min left", tqMinQ: "Open \"{q}\" for {n} for how many minutes?\n(It opens even if the round ended or the quiz is locked. Only this team.)", tqSentQ: "They already sent this quiz. What they sent will stop counting and they can send it again. Continue?", tqOpened: "\"{q}\" is open for {n} for {m} minutes.", tqCloseQ: "Close \"{q}\" for {n} now?", tqClosed: "Closed for the team.", grantStu: "Open for your team · {m} min left", reopenQ: "Reopen", reopenQQ: "Reopen \"{q}\" for {n}? What they sent for it stops counting and they can send it again. They can only take it while the round is running — if it has ended, also give them extra time.", reopenDone: "\"{q}\" is open again for {n}.", xtBtn: "Extra time for this team", xtTitle: "Extra time for {n}", xtRound: "Round", xtMin: "Minutes", xtRedo: "Let them send again the quizzes they already sent in this round (their old answers stop counting)", xtHint: "Only this team gets the time, starting when you press Start. Other teams are not affected.", xtGo: "Start", xtQ: "Give {n} {m} minutes for Round {r}, starting now?", xtQRedo: "What they already sent in this round will stop counting, and they can send it again.", xtDone: "Extra time started for {n}.", xtUndone: "{n} sent quizzes were reopened.", xtOn: "Extra time running: Round {r} · {m} min left", xtStop: "Stop", xtStopQ: "Stop the extra time of {n} now?", xtStopped: "Extra time stopped.", xtStudent: "Extra time for your team: {m} min left", teamDoneMsg: "Your team already sent this quiz ({n} sent it). Each quiz is sent once for the whole team.", tresTitle: "Team results", tresNone: "Hasn't sent any competition quiz yet.", tresBy: "sent by {n}", tresLate: "late", tresPending: "{n} to mark", tresSentBy: "✓ Sent by {n}", teamDeleteQ: "Delete the team \"{n}\"? Its members leave the team (they can join or create another). Their quiz results stay.", teamDeleted: "Team deleted", qzRoundNote: "Round time: {n} min in total for all the quizzes of this round — the clock keeps running between quizzes.", roundTimeAll: "{m} min for the whole round", roundTimeLeft: "{m} min left for your team", roundOver: "Your team's time for this round is over.", roundOverShort: "Time over", err_invalid_minutes: "Write a number of minutes from 1 to 300 (or leave it empty).", uvCompYes: "Sees the competition", uvCompGrade: "Doesn't see the competition: it's for Grade 10 only (change the grade from the student's Profile)", uvCompOff: "Doesn't see the competition: the competition switch is off", qLock: "Lock", qUnlock: "Open", qLocked: "Locked", qLockedMsg: "Quiz locked — students can't start it now.", qOpenedMsg: "Quiz opened — students can take it now.", err_quiz_locked: "This quiz is locked for now. It will open when the club admin opens it.", draftTitle: "Unsaved quiz: {t}", draftSub: "{n} questions · kept automatically {w}", draftGo: "Continue", draftAsk: "You have an unsaved quiz \"{t}\". Continue it? (Cancel starts fresh and replaces it once you type.)", draftDel: "Discard the unsaved quiz", draftDelQ: "Discard this unsaved quiz? This can't be undone.", untitled: "Untitled", err_quiz_too_big: "This quiz is too long to save (the questions and choices take too much text). Shorten the explanations or split it into two quizzes.", optTitle: "Answering", optReq: "Required — students must answer every question before sending", optOpt: "Optional — students can send even with questions left unanswered (they score 0)", qzOptNote: "You can skip questions in this quiz.", shufTitle: "Shuffle", shufQ: "Mix the order of the questions for each student", shufA: "Mix the answer choices too (multiple choice)", shufHint: "Each student gets their own order. Sections stay in place; questions are mixed inside each section.", secAdd: "New section", secN: "Section {n}", secNamePh: "Section name (e.g. Part A: Mechanics)", secNameLbl: "Section name", secAddQ: "+ Question", secDel: "Remove this section (keep its questions)", compFormLbl: "Application form link (optional)", compFormHint: "If you add a form, students apply with it and you create the teams from its answers (Teams → Import). Leave empty to let students create and join teams in the app.", applyTitle: "Apply as a team", applyBody: "Your team leader fills in the application form once for the whole team. The first name in the form is the leader.", applyBtn: "Open the application form", applyAfter: "When the admins add your team, it appears here. Tip: write your app username (@{u}) in the form so you're found quickly.", impBtn: "Import teams from the form", impS1: "Open the form's responses in Excel (Responses → Open results in Excel).", impS2: "Select the whole table including the header row, and copy it.", impS3: "Paste it below.", impPh: "Paste the responses table here…", impRead: "Read the responses", impNoRows: "Paste the table including its header row.", impNoHeader: "Couldn't find the \"Team name\" and \"member name\" columns. Copy the header row too.", impCheck: "Check the teams", impCheckHint: "Teams are made from the names in the form — no usernames needed. ✓ = already has an app account with this name. ⏳ = no account yet: they join their team by themselves when they sign up (Grade 10) with the same name and open the competition. Untick a team to skip it. ⭐ = leader (first name in the form).", impHas: "has an account", impWait: "joins when they sign up", impDoneWait: "{n} students have no account yet — they join their team when they sign up with the same name.", tsTitle: "Teams in the competition", tsTeams: "Teams", tsStudents: "Students", tsWaiting: "No account yet", impMany: "several matches", impNone: "no account found", impUserPh: "username", impEdit: "Paste again", impMissing: "Type a username for every ✗ (or untick the team):", impCreate: "Create {n} teams", impDone: "{n} teams created", impSkipped: "{n} skipped:", impAgain: "Import more", impWhy_team_exists: "A team with this name already exists.", impWhy_no_leader: "The leader has no account in the app.", impWhy_no_account: "@{u} isn't an account in the app.", impWhy_already_in_team: "@{u} is already in another team.", err_invalid_url: "That link doesn't look right (it must start with https://).", supTo: "Send to", supToGeneral: "Main admin (general question)", supToClub: "{c} club team", clubReply: "Reply from the {c} team", allMsgs: "All", supGeneralShort: "General", msgsSuperNote: "You see every message. Each club team sees only the messages sent to its club.", msgsClubNote: "Messages students sent to your club. Only your club team and the main admin see them.", myGrade: "Your grade", myGradeNone: "Pick your grade so the clubs show the right content.", myGradeSaved: "Your grade is now {g}", viewAccount: "View account", roleLbl: "Role", uvResults: "Quiz results", err_invalid_grade: "That grade isn't available.", joinTitle: "New account", joinOne: "{n} just joined the app", joinMany: "{c} new accounts: {n}", joinsNew: "New members ({n})", joinsSeenBtn: "Mark as seen", joinedOn: "Joined", notifOn: "Turn on notifications for new members", notifReady: "Notifications are on", notifDenied: "Notifications are blocked for this site. Allow them in your browser settings to be alerted about new members.", roundN: "Round {n}", roundLbl: "Round", roundShown: "Shown to students", roundHidden: "Hidden from students (you can prepare it)", roundShowLbl: "Show round {n} to students", roundAddQuiz: "+ Quiz for round {n}", roundsHint: "Prepare any round now. Students only see the rounds you switch on.", allRounds: "All rounds", teamFind: "Join a team", teamCreate: "Create a team", teamCreateHint: "Create your team if you're the leader; your friends ask to join and you accept them. Every member of the team can take the quizzes.", teamCreateBtn: "Create the team", teamCreated: "Team created ✓ You're the leader", teamFindHint: "Search for your team and ask to join. The team leader has to accept you.", teamSearchPh: "Search by team or leader name", teamNoMatch: "No team with that name. Check the spelling or ask your leader.", teamsNoneYet: "No teams yet. Your leader has to create the team first.", teamAsk: "Ask to join", reqSent: "Request sent ✓", reqWaitTitle: "Waiting for the leader", reqWaitBody: "You asked to join {t}. {l} has to accept your request.", reqCancel: "Cancel my request", reqTitleLead: "Requests to join", reqAccept: "Accept", reqDecline: "Decline", reqAccepted: "Added to your team ✓", err_team_exists: "A team with this name already exists. Pick another name, or join it from \"Join a team\".", err_team_missing: "That team no longer exists.", teamJoinTitle: "Join your team", teamJoinHint: "The competition is played in teams. Type your team's name exactly as your teammates do.", teamName: "Team name", teamNamePh: "e.g. The Innovators", teamImLeader: "I'm the team leader", teamLeaderHint: "Each team has one leader, who accepts the members. Every member can take the quizzes.", teamJoinBtn: "Join the team", teamJoined: "You joined the team ✓", teamYouLead: "⭐ You're the leader: you accept who joins your team", teamLeaderIs: "Leader: {n}", teamNoLeader: "No leader yet", teamLeaderTakes: "Leader only", teamMemberNote: "Every member of your team can open the quizzes, but each quiz is sent ONCE for the whole team: when one member sends it, it's closed for everyone in the team. Agree who sends each quiz. You can leave a quiz and come back while the round is running.", compOnly10: "This competition is for Grade 10 students only.", teamsBtn: "Teams", teamsNone: "No teams yet.", teamsAdminHint: "⭐ marks each team's leader. Removing a student lets them join again (for example to fix a typo in the team name).", teamRemove: "Remove", teamRemoveQ: "Remove {n} from their team?", teamMembersN: "{n} members", err_team_has_leader: "This team already has a leader ({n}). Untick \"I'm the team leader\" to join as a member.", err_team_name: "Type a team name.", err_team_already: "You're already in a team.", err_comp_grade: "This competition is for Grade 10 only.", err_not_leader: "Only the team leader can start the quizzes.", err_no_team: "Join a team first.", adm_comp: "Competition", compWord: "COMPETITION", compSub: "School competition", compJoin: "Join", compView: "Open", compOpenN: "{n} quizzes to take", compSoon: "Quizzes coming soon", compClosed: "The competition is closed.", compClosedShort: "Closed", compOffAdmin: "Hidden from students (turned off)", compCloses: "Closes {d}", compBlurb: "Answer the quizzes to show your level", compQuizzes: "Competition quizzes", compNone: "No quizzes yet. Check back soon.", compStart: "Start", compSent: "Submitted ✓", compPrivate: "Your answers go to the admins only. Scores and right answers are not shown.", compSignIn: "Sign in to take part.", compBack: "Back to the competition", compDoneTitle: "Your answers were submitted", compDoneBody: "Thank you! The admins will check them and announce the results.", compOnLbl: "Competition on", compOnYes: "Students can see it on the welcome page", compOnNo: "Hidden from students", compNameLbl: "Competition name", compClosesLbl: "Closing day (optional)", compClosesHint: "After this day students can't start a quiz. Leave empty to keep it open.", compAddQuiz: "+ Competition quiz", compRanking: "Ranking", compAdminNote: "Only the main admin sees this tab, the scores and the ranking.", compFormNote: "This quiz is for the school competition (not a club). Students won't see their score or the right answers.", compRankNote: "Teams ranked by total points: each team sends every competition quiz once (the first member to send it), and those scores are added up. Written answers count once you mark them.", compDoneN: "{n} quizzes", grade10: "Grade 10", grade11: "Grade 11", allGrades: "All", saved: "Saved ✓", err_comp_closed: "The competition is closed.", qdTitle: "Delete this quiz?", qdBody: "You can also delete every student's answers and scores for this quiz. That can't be undone.", qdAll: "Delete quiz and responses", qdQuiz: "Delete quiz only, keep responses", qdDone: "Quiz deleted with {n} responses", qPicUploading: "Saving the picture to Drive…", qTotal: "Total: {n} points", qPt1: "1 point", qPtN: "{n} points", qaPicked: "Answered", qaRight: "Right answer", qaNone: "No answer", qaLate: "Time ran out", qaByStudent: "By student", qaByQuestion: "By question", qaTap: "Tap a student to see their answers.", qaRightCount: "{n} of {t} got it right", qSection: "Quizzes",
  uploadFile: `Pick a file from your device (max ${MAX_MB} MB)`, uploading: "Uploading…", bigBox: `File bigger than ${MAX_MB} MB`, pasteLink: "Paste the link here", bigTitle: "Add it from Google Drive:", bigS1: "Upload the file to your Google Drive.", bigS2: "Tap Share and set it to “Anyone with the link” (Viewer).", bigS3: "Copy the link and paste it below, then save.", deleteAcct: "Delete account", confirmDelete: "Delete this account for good? The person will be signed out and their quiz results stay in the sheet.", userDeleted: "Account deleted", err_is_super: "Remove their main-admin role first, then delete the account.", langTitle: "Language", welcomeHi: "Welcome", welcomePick: "Pick a club to see its grade 10, 11 and 12 content", allClubs: "All clubs", welcomeNote: "Grades 10 · 11 · 12", err_no_file: "Choose a file from your device first.", upPrep: "Preparing the file…", upSaving: "Saving to Drive…", uploaded: "Uploaded ✓", err_too_big: `File is too big (max ${MAX_MB} MB).`, err_invalid_file: "This file type isn't allowed.",
  reqTitle: "Shared sessions", reqEvent: "Request shared event", reqMat: "Request shared material", reqNote: "Note to the main admin (optional)", reqSend: "Send request",
  reqSent: "Request sent ✓", reqHint: "A session shared between clubs needs the main admin's approval. Pick your club plus the other clubs.",
  myRequests: "My requests", adm_requests: "Requests", approve: "Approve", reject: "Reject", pending: "Pending", approved: "Approved", rejected: "Rejected",
  approvedOk: "Approved ✓", rejectedOk: "Rejected", by: "From", noRequests: "No requests.",
});
Object.assign(T.ar, {
  pickClubs: "اختار ناديك (أو نواديك)", myClubs: "نواديّ", saveClubs: "احفظ نواديّ", clubsSaved: "تم تحديث النوادي ✓",
  gateLogin: "سجّل دخولك أو اعمل حساب عشان تكمل.", gateClubs: "اختار ناديك عشان تكمل.",
  err_pick_club: "اختار نادي واحد على الأقل.", err_need_two: "الجلسة المشتركة لازم تبقى بين نادييْن على الأقل، من ضمنهم ناديك.",
  questionsWord: "سؤال", attemptsLbl: "المحاولات", attemptsUnl: "مفتوحة", attemptsLeft: "محاولات متبقية",
  qzSubmit: "سلّم الإجابات", qzAnswerAll: "جاوب على كل الأسئلة عشان تسلّم.", qzScore: "درجتك", qzRetake: "حاول تاني", qzBack: "رجوع للكويزات",
  qzRight: "صح", qzWrong: "غلط", qzCorrectAns: "الإجابة الصح", qzYour: "إجابتك", qzLoadErr: "مقدرناش نفتح الكويز ده.", qzNoAnswer: "من غير إجابة",
  err_attempts_done: "خلّصت كل محاولاتك في الكويز ده.", err_invalid_questions: "كل سؤال لازم يبقى له نص واختيارين على الأقل وإجابة صح واحدة.",
  addQuiz: "+ كويز", fhQuiz: "كويز", question: "سؤال", option: "اختيار", correctMark: "الإجابة الصح", addQuestion: "+ سؤال", addOption: "+ اختيار",
  explainLbl: "شرح (اختياري)", opens: "الفتحات", noOpens: "لسه محدش فتح اللينك ده.", opensSum: "{n} فتحة من {p} طالب", results: "النتائج", noAttempts: "لسه محدش حل الكويز ده.", qtMcq: "اختيار من متعدد", qtShort: "إجابة قصيرة", qtLong: "فقرة", qTypeLbl: "نوع السؤال", qPicAdd: "ضيف صورة", qPicRemove: "شيل الصورة", qPicAlt: "صورة السؤال", qPicType: "الصورة لازم تكون PNG أو JPG.", qPicBig: "الصورة كبيرة أوي (أقصى حاجة 8 ميجا).", qTextOpt: "نص السؤال (اختياري لو فيه صورة)", qtShortPrev: "الطالب يكتب إجابة قصيرة هنا", qtLongPrev: "الطالب يكتب فقرة هنا", qModel: "الإجابة النموذجية (الأدمن بس يشوفها، اختياري)", qModelShort: "الإجابة النموذجية", qWrittenNote: "الإجابات المكتوبة الأدمن بيصححها من شاشة النتائج.", qzShortPh: "إجابتك", qzLongPh: "اكتب إجابتك…", qzPendingOne: "مستني التصحيح", qzPendingShort: "فيه إجابات مستنية التصحيح", qzPendingNote: "{n} إجابة مكتوبة الأدمن هيصححها. درجتك هتزيد لو صح.", qaMarkRight: "صح", qaMarkWrong: "غلط", qaToMark: "{n} للتصحيح", qPoints: "الدرجات", tSearchPh: "دوّر على فريق: اسم الفريق أو الطالب أو اسم المستخدم أو الرقم", tSearchN: "لقيت {n} فريق", tSearchNone: "مفيش فريق مطابق للبحث.", teamRename: "غيّر الاسم", teamRenameQ: "الاسم الجديد لفريق \"{n}\":", teamRenExists: "فيه فريق تاني بالاسم ده. اختار اسم تاني.", roundMinLbl: "مدة الجولة (بالدقايق)", roundMinOn: "لما تدوس ابدأ، الكل بياخد {m} دقيقة في المجموع لكل كويزات الجولة — نفس الوقت على كل موبايل ولابتوب. الجولة بتخلص لوحدها بعد {m} دقيقة أو لما تدوس إنهاء.", roundMinOff: "مفيش مدة — الجولة بتفضل مفتوحة لحد ما تدوس إنهاء.", roundWaitNote: "الجولة دي لسه ما بدأتش. هتتفتح لما الأدمن يدوس ابدأ.", roundWaitShort: "لسه ما بدأتش", roundEndedNote: "الجولة دي خلصت.", roundLeftAll: "فاضل {m} دقيقة في الجولة", roundLiveNote: "الجولة شغالة.", qzCompNote: "تقدر تخرج من الكويز ده وترجعله طول ما الجولة شغالة — مش هتضيع محاولتك، وإجاباتك بتفضل متسجلة على الجهاز ده. وقت الجولة بيفضل ماشي.", teamJoinFirst: "انضم لفريق الأول", runWait: "ما بدأتش — الطلاب مش هيقدروا يفتحوا كويزات الجولة دي لسه.", runLive: "▶ شغالة · فاضل {m} دقيقة", runLiveNoEnd: "▶ شغالة — من غير وقت، دوس إنهاء عشان تقفلها.", runEnded: "🏁 خلصت", runStart: "ابدأ الجولة", runAgain: "ابدأها تاني", runEnd: "إنهاء الجولة", runStartQ: "تبدأ الجولة {n} دلوقتي؟ الكل هياخد {m} دقيقة من دلوقتي.", runStartQNoTime: "تبدأ الجولة {n} دلوقتي؟ هتفضل مفتوحة لحد ما تدوس إنهاء.", runEndQ: "تنهي الجولة {n} دلوقتي؟ محدش هيقدر يفتح كويزاتها بعد كده، والإجابات المفتوحة هتتبعت متأخرة.", teamDelete: "امسح الفريق", pubLbl: "ابعت النتايج للفرق", pubYes: "شغّال — كل فريق شايف درجاته وترتيبه بس (مش درجات الفرق التانية).", pubNo: "مقفول — إنت بس اللي شايف النتايج.", pubQ: "تبعت النتايج دلوقتي؟ كل فريق هيشوف درجاته في كل كويز، والصافي والكلي، وترتيبه.", pubOffQ: "تخبي النتايج عن الفرق تاني؟", dlBtn: "تحميل النتايج (Excel)", dlBusy: "بجهّز الملف…", dlDone: "اتحمّل.", dlFile: "النتايج", dlPlace: "الترتيب", dlTeam: "الفريق", dlLang: "اللغة", dlLeader: "القائد", dlMembers: "الأعضاء", dlPhones: "التليفونات", dlToMark: "محتاج تصحيح", dlOutOf: "الكلي من", keptNote: "محسوبة من قبل ما يتفتح تاني (ما اتبعتش تاني)", myResTitle: "نتايج فريقك", myPlace: "الترتيب من {n} فريق", myPending: "بيتصحح", elecLbl: "مادة اختيارية (زي الفرنساوي أو الألماني) — مش بتدخل في الصافي عشان الترتيب يبقى عادل", elecShort: "مادة اختيارية", rankBy: "الترتيب حسب", rankNetLong: "الصافي", rankTotalLong: "الكلي", rankNet: "الصافي", rankTotal: "الكلي", rankNetNote: "الترتيب حسب الدرجات الصافية: كل كويزات المسابقة بتتحسب ما عدا المواد الاختيارية (فرنساوي، ألماني…). الكلي بيها مكتوب تحت كل فريق.", rankNoElec: "مفيش كويز متعلّم عليه إنه مادة اختيارية لسه، فالصافي = الكلي. عدّل كويزات الفرنساوي والألماني وعلّم على \"مادة اختيارية\".", oldLbl: "قبل ما يتفتح تاني", oldReopened: "قديم — اتفتح تاني", tqOpen: "افتحه للفريق", tqNotSent: "لسه ما اتبعتش", tqOpenLeft: "مفتوح · فاضل {m} دقيقة", tqMinQ: "تفتح \"{q}\" لـ {n} لمدة كام دقيقة؟\n(هيتفتح حتى لو الجولة خلصت أو الكويز مقفول. للفريق ده بس.)", tqSentQ: "الفريق بعت الكويز ده قبل كده. اللي بعتوه مش هيتحسب ويقدروا يبعتوه تاني. تكمّل؟", tqOpened: "\"{q}\" اتفتح لـ {n} لمدة {m} دقيقة.", tqCloseQ: "تقفل \"{q}\" على {n} دلوقتي؟", tqClosed: "اتقفل على الفريق.", grantStu: "مفتوح لفريقك · فاضل {m} دقيقة", reopenQ: "افتحه تاني", reopenQQ: "تفتح \"{q}\" تاني لـ {n}؟ اللي بعتوه فيه مش هيتحسب ويقدروا يبعتوه من جديد. هيقدروا يحلّوه بس والجولة شغالة — لو الجولة خلصت، اديهم وقت إضافي كمان.", reopenDone: "\"{q}\" اتفتح تاني لـ {n}.", xtBtn: "وقت إضافي للفريق ده", xtTitle: "وقت إضافي لـ {n}", xtRound: "الجولة", xtMin: "الدقايق", xtRedo: "اسمح لهم يبعتوا تاني الكويزات اللي بعتوها في الجولة دي (إجاباتهم القديمة مش هتتحسب)", xtHint: "الفريق ده بس هو اللي ياخد الوقت، من لحظة ما تدوس ابدأ. باقي الفرق مش هتتأثر.", xtGo: "ابدأ", xtQ: "تدي {n} وقت {m} دقيقة في الجولة {r} من دلوقتي؟", xtQRedo: "اللي بعتوه في الجولة دي مش هيتحسب، ويقدروا يبعتوه تاني.", xtDone: "الوقت الإضافي بدأ لـ {n}.", xtUndone: "اتفتح {n} كويز كانوا اتبعتوا.", xtOn: "وقت إضافي شغال: الجولة {r} · فاضل {m} دقيقة", xtStop: "وقّفه", xtStopQ: "توقف الوقت الإضافي لـ {n} دلوقتي؟", xtStopped: "الوقت الإضافي اتوقف.", xtStudent: "وقت إضافي لفريقك: فاضل {m} دقيقة", teamDoneMsg: "فريقك بعت الكويز ده خلاص ({n} هو اللي بعته). كل كويز بيتبعت مرة واحدة للفريق كله.", tresTitle: "نتايج الفريق", tresNone: "لسه ما بعتش أي كويز في المسابقة.", tresBy: "بعته {n}", tresLate: "متأخر", tresPending: "{n} محتاج تصحيح", tresSentBy: "✓ بعته {n}", teamDeleteQ: "تمسح فريق \"{n}\"؟ أعضاؤه هيخرجوا من الفريق (يقدروا ينضموا أو يعملوا فريق تاني). نتايج كويزاتهم هتفضل.", teamDeleted: "الفريق اتمسح", qzRoundNote: "وقت الجولة: {n} دقيقة في المجموع لكل كويزات الجولة — الوقت بيفضل شغال بين الكويزات.", roundTimeAll: "{m} دقيقة للجولة كلها", roundTimeLeft: "فاضل لفريقك {m} دقيقة", roundOver: "وقت فريقك في الجولة دي خلص.", roundOverShort: "الوقت خلص", err_invalid_minutes: "اكتب عدد دقايق من 1 لـ 300 (أو سيبها فاضية).", uvCompYes: "المسابقة ظاهرة عنده", uvCompGrade: "المسابقة مش ظاهرة عنده: هي لجريد 10 بس (الطالب يغيّر الجريد من صفحة حسابي)", uvCompOff: "المسابقة مش ظاهرة عنده: زرار تشغيل المسابقة مقفول", qLock: "قفل", qUnlock: "فتح", qLocked: "مقفول", qLockedMsg: "الكويز اتقفل — الطلاب مش هيقدروا يبدأوه دلوقتي.", qOpenedMsg: "الكويز اتفتح — الطلاب يقدروا يحلّوه دلوقتي.", err_quiz_locked: "الكويز ده مقفول دلوقتي. هيتفتح لما أدمن النادي يفتحه.", draftTitle: "كويز مش متحفظ: {t}", draftSub: "{n} سؤال · اتحفظ تلقائي {w}", draftGo: "كمّل", draftAsk: "عندك كويز مش متحفظ \"{t}\". تكمّله؟ (إلغاء يبدأ من جديد ويستبدله أول ما تكتب.)", draftDel: "امسح الكويز اللي مش متحفظ", draftDelQ: "تمسح الكويز ده اللي مش متحفظ؟ مش هيرجع تاني.", untitled: "من غير عنوان", err_quiz_too_big: "الكويز ده طويل أوي ومش هيتحفظ (الأسئلة والاختيارات كلامها كتير). قصّر الشروحات أو قسّمه لكويزين.", optTitle: "الإجابة", optReq: "إجباري — الطالب لازم يجاوب كل الأسئلة قبل ما يبعت", optOpt: "اختياري — الطالب يقدر يبعت حتى لو ساب أسئلة من غير إجابة (بتاخد صفر)", qzOptNote: "تقدر تسيب أسئلة من غير إجابة في الكويز ده.", shufTitle: "ترتيب عشوائي", shufQ: "اخلط ترتيب الأسئلة لكل طالب", shufA: "اخلط الاختيارات كمان (الاختيار من متعدد)", shufHint: "كل طالب بياخد ترتيب مختلف. الأقسام بتفضل في مكانها، والأسئلة بتتخلط جوه كل قسم.", secAdd: "قسم جديد", secN: "قسم {n}", secNamePh: "اسم القسم (مثلاً: الجزء أ: الميكانيكا)", secNameLbl: "اسم القسم", secAddQ: "+ سؤال", secDel: "شيل القسم ده (والأسئلة تفضل)", compFormLbl: "لينك فورم التقديم (اختياري)", compFormHint: "لو حطيت فورم، الطلبة بيقدّموا بيها وانت بتعمل الفرق من ردودها (الفرق ← استيراد). سيبه فاضي عشان الطلبة يعملوا وينضموا للفرق من التطبيق.", applyTitle: "قدّم كفريق", applyBody: "قائد الفريق بيملا فورم التقديم مرة واحدة للفريق كله. أول اسم في الفورم هو القائد.", applyBtn: "افتح فورم التقديم", applyAfter: "لما الأدمن يضيف فريقك هيظهر هنا. نصيحة: اكتب اسم المستخدم بتاعك في التطبيق (@{u}) في الفورم عشان تتلاقى بسرعة.", impBtn: "استيراد الفرق من الفورم", impS1: "افتح ردود الفورم في Excel (Responses ← Open results in Excel).", impS2: "حدد الجدول كله ومعاه صف العناوين، واعمل Copy.", impS3: "اعمل Paste تحت.", impPh: "الصق جدول الردود هنا…", impRead: "اقرأ الردود", impNoRows: "الصق الجدول ومعاه صف العناوين.", impNoHeader: "مش لاقي عمود \"Team name\" وأعمدة أسماء الأعضاء. انسخ صف العناوين كمان.", impCheck: "راجع الفرق", impCheckHint: "الفرق بتتعمل من الأسامي اللي في الفورم — مش محتاج أسماء مستخدمين. ✓ = عنده حساب في التطبيق بنفس الاسم. ⏳ = لسه معندوش حساب: هيدخل فريقه لوحده لما يعمل حساب (جريد 10) بنفس الاسم ويفتح المسابقة. شيل العلامة من أي فريق عشان تتخطاه. ⭐ = القائد (أول اسم في الفورم).", impHas: "عنده حساب", impWait: "هيدخل لما يعمل حساب", impDoneWait: "{n} طالب لسه معندهمش حساب — هيدخلوا فرقهم لما يعملوا حساب بنفس الاسم.", tsTitle: "الفرق المشتركة في المسابقة", tsTeams: "الفرق", tsStudents: "الطلاب", tsWaiting: "لسه من غير حساب", impMany: "أكتر من حساب", impNone: "مفيش حساب", impUserPh: "اسم المستخدم", impEdit: "الصق تاني", impMissing: "اكتب اسم مستخدم لكل ✗ (أو شيل علامة الفريق):", impCreate: "اعمل {n} فرق", impDone: "اتعمل {n} فرق", impSkipped: "اتخطى {n}:", impAgain: "استورد تاني", impWhy_team_exists: "فيه فريق بالاسم ده بالفعل.", impWhy_no_leader: "القائد ملوش حساب في التطبيق.", impWhy_no_account: "@{u} مش حساب في التطبيق.", impWhy_already_in_team: "@{u} في فريق تاني بالفعل.", err_invalid_url: "اللينك شكله مش مظبوط (لازم يبدأ بـ https://).", supTo: "ابعت لـ", supToGeneral: "الأدمن الرئيسي (سؤال عام)", supToClub: "فريق نادي {c}", clubReply: "رد فريق {c}", allMsgs: "الكل", supGeneralShort: "عام", msgsSuperNote: "انت شايف كل الرسايل. كل فريق نادي بيشوف بس الرسايل اللي اتبعتت لناديه.", msgsClubNote: "الرسايل اللي الطلبة بعتوها لناديك. فريق ناديك والأدمن الرئيسي بس اللي بيشوفوها.", myGrade: "صفك", myGradeNone: "اختار صفك عشان النوادي توريك المحتوى الصح.", myGradeSaved: "صفك دلوقتي {g}", viewAccount: "عرض الحساب", roleLbl: "الدور", uvResults: "نتايج الكويزات", err_invalid_grade: "الصف ده مش متاح.", joinTitle: "حساب جديد", joinOne: "{n} انضم للتطبيق دلوقتي", joinMany: "{c} حسابات جديدة: {n}", joinsNew: "أعضاء جداد ({n})", joinsSeenBtn: "تم الاطلاع", joinedOn: "انضم", notifOn: "شغّل الإشعارات للأعضاء الجداد", notifReady: "الإشعارات اشتغلت", notifDenied: "الإشعارات مقفولة للموقع ده. اسمح بيها من إعدادات المتصفح عشان يوصلك تنبيه بالأعضاء الجداد.", roundN: "الجولة {n}", roundLbl: "الجولة", roundShown: "ظاهرة للطلبة", roundHidden: "مخفية عن الطلبة (تقدر تجهّزها)", roundShowLbl: "اظهر الجولة {n} للطلبة", roundAddQuiz: "+ كويز للجولة {n}", roundsHint: "جهّز أي جولة دلوقتي. الطلبة بيشوفوا بس الجولات اللي انت مشغّلها.", allRounds: "كل الجولات", teamFind: "انضم لفريق", teamCreate: "اعمل فريق", teamCreateHint: "اعمل فريقك لو انت القائد، وصحابك هيطلبوا ينضموا وانت توافق عليهم. كل أعضاء الفريق يقدروا يحلّوا الكويزات.", teamCreateBtn: "اعمل الفريق", teamCreated: "اتعمل الفريق ✓ انت القائد", teamFindHint: "دوّر على فريقك واطلب تنضم. لازم قائد الفريق يوافق.", teamSearchPh: "دوّر باسم الفريق أو القائد", teamNoMatch: "مفيش فريق بالاسم ده. راجع الكتابة أو اسأل القائد.", teamsNoneYet: "لسه مفيش فرق. القائد لازم يعمل الفريق الأول.", teamAsk: "اطلب انضمام", reqSent: "اتبعت الطلب ✓", reqWaitTitle: "مستني موافقة القائد", reqWaitBody: "طلبت تنضم لـ {t}. لازم {l} يوافق على طلبك.", reqCancel: "الغي طلبي", reqTitleLead: "طلبات الانضمام", reqAccept: "موافقة", reqDecline: "رفض", reqAccepted: "اتضاف لفريقك ✓", err_team_exists: "فيه فريق بالاسم ده. اختار اسم تاني، أو انضم ليه من \"انضم لفريق\".", err_team_missing: "الفريق ده مبقاش موجود.", teamJoinTitle: "انضم لفريقك", teamJoinHint: "المسابقة بتتلعب فرق. اكتب اسم فريقك بالظبط زي زمايلك.", teamName: "اسم الفريق", teamNamePh: "مثال: المبتكرون", teamImLeader: "أنا قائد الفريق", teamLeaderHint: "كل فريق ليه قائد واحد بيوافق على الأعضاء. وكل الأعضاء يقدروا يحلّوا الكويزات.", teamJoinBtn: "انضم للفريق", teamJoined: "انضميت للفريق ✓", teamYouLead: "⭐ انت القائد: انت اللي بتوافق على اللي ينضم لفريقك", teamLeaderIs: "القائد: {n}", teamNoLeader: "لسه مفيش قائد", teamLeaderTakes: "للقائد بس", teamMemberNote: "كل أعضاء فريقك يقدروا يفتحوا الكويزات، بس كل كويز بيتبعت مرة واحدة بس للفريق كله: أول ما عضو يبعته بيتقفل على باقي الفريق. اتفقوا مين هيبعت كل كويز. تقدر تخرج من الكويز وترجعله طول ما الجولة شغالة.", compOnly10: "المسابقة دي لطلبة الصف العاشر بس.", teamsBtn: "الفرق", teamsNone: "لسه مفيش فرق.", teamsAdminHint: "⭐ جنب قائد كل فريق. لما تشيل طالب يقدر ينضم تاني (مثلاً لو كتب اسم الفريق غلط).", teamRemove: "شيل", teamRemoveQ: "تشيل {n} من فريقه؟", teamMembersN: "{n} أعضاء", err_team_has_leader: "الفريق ده ليه قائد بالفعل ({n}). شيل علامة \"أنا قائد الفريق\" عشان تنضم كعضو.", err_team_name: "اكتب اسم الفريق.", err_team_already: "انت في فريق بالفعل.", err_comp_grade: "المسابقة دي للصف العاشر بس.", err_not_leader: "قائد الفريق بس هو اللي يقدر يبدأ الكويزات.", err_no_team: "انضم لفريق الأول.", adm_comp: "المسابقة", compWord: "مسابقة", compSub: "مسابقة المدرسة", compJoin: "شارك", compView: "افتح", compOpenN: "{n} كويز مستنيينك", compSoon: "الكويزات قريباً", compClosed: "المسابقة اتقفلت.", compClosedShort: "مقفولة", compOffAdmin: "مخفية عن الطلبة (مقفولة)", compCloses: "بتقفل {d}", compBlurb: "حل الكويزات عشان نعرف مستواك", compQuizzes: "كويزات المسابقة", compNone: "لسه مفيش كويزات. ارجع قريب.", compStart: "ابدأ", compSent: "اتبعتت ✓", compPrivate: "إجاباتك بتروح للأدمن بس. الدرجات والإجابات الصح مش بتظهر.", compSignIn: "سجّل دخول عشان تشارك.", compBack: "ارجع للمسابقة", compDoneTitle: "إجاباتك اتبعتت", compDoneBody: "شكراً! الأدمن هيراجعها ويعلن النتايج.", compOnLbl: "المسابقة شغالة", compOnYes: "الطلبة شايفينها في صفحة الترحيب", compOnNo: "مخفية عن الطلبة", compNameLbl: "اسم المسابقة", compClosesLbl: "يوم القفل (اختياري)", compClosesHint: "بعد اليوم ده الطلبة مش هيقدروا يبدأوا كويز. سيبه فاضي عشان تفضل مفتوحة.", compAddQuiz: "+ كويز للمسابقة", compRanking: "الترتيب", compAdminNote: "الأدمن الرئيسي بس اللي بيشوف التبويب ده والدرجات والترتيب.", compFormNote: "الكويز ده لمسابقة المدرسة (مش لنادي). الطلبة مش هيشوفوا درجتهم ولا الإجابات الصح.", compRankNote: "ترتيب الفرق حسب مجموع الدرجات: كل فريق بيبعت كل كويز مرة واحدة (أول عضو يبعته)، والدرجات دي بتتجمع. الإجابات المكتوبة بتتحسب لما تصححها.", compDoneN: "{n} كويز", grade10: "الصف العاشر", grade11: "الصف الحادي عشر", allGrades: "الكل", saved: "اتحفظ ✓", err_comp_closed: "المسابقة اتقفلت.", qdTitle: "تمسح الكويز ده؟", qdBody: "تقدر كمان تمسح كل إجابات ودرجات الطلبة في الكويز ده. ده مش هيتلغي بعد كده.", qdAll: "امسح الكويز والإجابات", qdQuiz: "امسح الكويز بس، وسيب الإجابات", qdDone: "اتمسح الكويز مع {n} إجابة", qPicUploading: "جاري حفظ الصورة على الدرايف…", qTotal: "المجموع: {n} درجة", qPt1: "درجة واحدة", qPtN: "{n} درجات", qaPicked: "إجابته", qaRight: "الإجابة الصح", qaNone: "مجاوبش", qaLate: "الوقت خلص", qaByStudent: "حسب الطالب", qaByQuestion: "حسب السؤال", qaTap: "دوس على أي طالب عشان تشوف إجاباته.", qaRightCount: "{n} من {t} جاوبوا صح", qSection: "الكويزات",
  uploadFile: `اختار ملف من جهازك (حد أقصى ${MAX_MB} ميجا)`, uploading: "جاري الرفع…", bigBox: `ملف أكبر من ${MAX_MB} ميجا`, pasteLink: "ضع اللينك هنا", bigTitle: "ضيفه من جوجل درايف:", bigS1: "ارفع الملف على جوجل درايف بتاعك.", bigS2: "دوس مشاركة (Share) واختار “أي شخص معه الرابط” (Viewer).", bigS3: "انسخ اللينك والصقه تحت وبعدين احفظ.", deleteAcct: "حذف الحساب", confirmDelete: "تحذف الحساب ده نهائي؟ صاحبه هيتسجل خروجه ونتايج الكويزات بتاعته هتفضل في الشيت.", userDeleted: "الحساب اتحذف", err_is_super: "شيل منه صلاحية المشرف العام الأول، وبعدين احذف الحساب.", langTitle: "اللغة", welcomeHi: "أهلاً", welcomePick: "اختار النادي عشان تشوف محتوى الصف العاشر والحادي عشر والثاني عشر", allClubs: "كل النوادي", welcomeNote: "الصف 10 · 11 · 12", err_no_file: "اختار ملف من جهازك الأول.", upPrep: "بجهّز الملف…", upSaving: "بيتحفظ على درايف…", uploaded: "اترفع ✓", err_too_big: `الملف كبير (الحد الأقصى ${MAX_MB} ميجا).`, err_invalid_file: "نوع الملف ده مش مسموح.",
  reqTitle: "الجلسات المشتركة", reqEvent: "اطلب موعد مشترك", reqMat: "اطلب مادة مشتركة", reqNote: "ملاحظة للمشرف العام (اختياري)", reqSend: "ابعت الطلب",
  reqSent: "الطلب اتبعت ✓", reqHint: "الجلسة المشتركة بين النوادي لازم المشرف العام يوافق عليها. اختار ناديك مع النوادي التانية.",
  myRequests: "طلباتي", adm_requests: "الطلبات", approve: "موافقة", reject: "رفض", pending: "في الانتظار", approved: "تمت الموافقة", rejected: "مرفوض",
  approvedOk: "تمت الموافقة ✓", rejectedOk: "تم الرفض", by: "من", noRequests: "مفيش طلبات.",
});

Object.assign(T.en, {
  resetPw: "Reset password", confirmReset: "Reset the password of this account? The old password will stop working.",
  tempPwTitle: "Temporary password for", tempPwNote: "Give it to the student. It is shown only once, and they must choose a new one when they sign in.",
  copy: "Copy", copied: "Copied ✓", close: "Close", changePw: "Change password", oldPw: "Current password", newPw: "New password (6 or more characters)", pwChanged: "Password changed ✓",
  mustChangeNote: "Your password was reset. Choose a new password to continue.", forgotHint: "Forgot your password? Ask the main admin to reset it for you. Your account and results stay as they are.",
  err_bad_old: "The current password is wrong.",
});
Object.assign(T.ar, {
  resetPw: "إعادة ضبط الباسورد", confirmReset: "تعيد ضبط باسورد الحساب ده؟ الباسورد القديم هيبطل يشتغل.",
  tempPwTitle: "باسورد مؤقت لـ", tempPwNote: "اديه للطالب. بيظهر مرة واحدة بس، وهيطلب منه يختار باسورد جديد أول ما يدخل.",
  copy: "نسخ", copied: "تم النسخ ✓", close: "إغلاق", changePw: "غيّر الباسورد", oldPw: "الباسورد الحالي", newPw: "الباسورد الجديد (6 حروف أو أكتر)", pwChanged: "تم تغيير الباسورد ✓",
  mustChangeNote: "الباسورد بتاعك اتعاد ضبطه. اختار باسورد جديد عشان تكمل.", forgotHint: "نسيت الباسورد؟ اطلب من المشرف العام يعيد ضبطه ليك. حسابك ونتايجك زي ما هي.",
  err_bad_old: "الباسورد الحالي غلط.",
});

Object.assign(T.en, {
  preview: "Student view", previewBanner: "Student view: this is exactly what students see. Nothing you do here is saved.",
  previewQuizNote: "Preview only: submitting is turned off, so no result is recorded.",
});
Object.assign(T.ar, {
  preview: "شكل الطالب", previewBanner: "شكل الطالب: ده بالظبط اللي الطالب بيشوفه. أي حاجة تعملها هنا مش بتتسجل.",
  previewQuizNote: "معاينة بس: التسليم متوقف، فمفيش نتيجة بتتسجل.",
});

Object.assign(T.en, {
  gradeWord: "Grade", fGrades: "Grade(s)", fAllGrades: "All grades (shown in every grade tab)",
  chooseFile: "Choose a file from this device", fileTypesHint: "PDF, Word, PowerPoint, Excel, image, text or MP4",
  err_drive_error: "The file could not be saved on the server.",
  qzCancelled: "Quiz cancelled", qzCancelledNote: "You left the quiz screen, so this attempt was cancelled and your score is 0.",
  qzLeaveConfirm: "Leave the quiz? This attempt will be cancelled and your score will be 0.",
  qzWarnNote: "Stay on this screen. If you switch apps, lock your phone or close the app, the quiz is cancelled and your score is 0.",
  qzCancelledToast: "Your last quiz was cancelled because you left it. Score: 0.",
  err_no_attempt: "This attempt was already cancelled. Open the quiz again to start a new one.",
});
Object.assign(T.ar, {
  gradeWord: "جريد", fGrades: "الجريد", fAllGrades: "كل الجرايد (بيظهر في تاب كل جريد)",
  chooseFile: "اختار ملف من الجهاز", fileTypesHint: "PDF أو Word أو PowerPoint أو Excel أو صورة أو نص أو MP4",
  err_drive_error: "الملف ماتحفظش على السيرفر.",
  qzCancelled: "الكويز اتلغى", qzCancelledNote: "خرجت من شاشة الكويز، فالمحاولة دي اتلغت ودرجتك صفر.",
  qzLeaveConfirm: "تخرج من الكويز؟ المحاولة هتتلغي ودرجتك هتبقى صفر.",
  qzWarnNote: "خليك في الشاشة دي. لو غيّرت التطبيق أو قفلت الموبايل أو قفلت التطبيق، الكويز بيتلغي ودرجتك صفر.",
  qzCancelledToast: "آخر كويز اتلغى لأنك خرجت منه. الدرجة: صفر.",
  err_no_attempt: "المحاولة دي اتلغت قبل كده. افتح الكويز تاني عشان تبدأ محاولة جديدة.",
});

Object.assign(T.en, { themeTitle: "Appearance", themeLight: "Light", themeDark: "Dark", exploreT: "Explore" });
Object.assign(T.ar, { themeTitle: "المظهر", themeLight: "فاتح", themeDark: "داكن", exploreT: "استكشف" });

Object.assign(T.en, {
  qzModeQ: "Write questions", qzModeLink: "Google Forms link", fQuizLink: "Quiz link (Google Forms or any website)", quizLinkHint: "Paste the link of your Google Form. Students open it from the Quizzes page, no need to write the questions here.",
  fMinutes: "Time limit", minNone: "No time limit", minWord: "min", minutesHint: "When the time is up, the answers are sent automatically.",
  qzTimeLeft: "Time left", qzTimeNote: "Time limit: {n} min. When time is up your answers are submitted automatically.", qzTimeUp: "Time is up. Your answers were submitted.", err_no_link: "Add a valid link that starts with https://",
});
Object.assign(T.ar, {
  qzModeQ: "اكتب الأسئلة", qzModeLink: "لينك Google Forms", fQuizLink: "لينك الكويز (Google Forms أو أي موقع)", quizLinkHint: "الصق لينك الفورم. الطلاب بيفتحوه من صفحة الكويزات من غير ما تكتب الأسئلة هنا.",
  fMinutes: "وقت الكويز", minNone: "من غير وقت", minWord: "دقيقة", minutesHint: "لما الوقت يخلص، الإجابات بتتبعت لوحدها.",
  qzTimeLeft: "الوقت المتبقي", qzTimeNote: "وقت الكويز: {n} دقيقة. لما الوقت يخلص، إجاباتك بتتبعت لوحدها.", qzTimeUp: "الوقت خلص. إجاباتك اتبعتت.", err_no_link: "اكتب لينك صحيح يبدأ بـ https://",
});

Object.assign(T.en, { viewerHint: "If the page stays blank, that website does not allow opening inside other apps. Tap \u201cOpen in browser\u201d." });
Object.assign(T.en, { regGrade: "Your grade", tAdmins: "Admins", tNoGrade: "No grade", setGrade: "Grade", err_invalid_grade: "Please choose your grade." });
Object.assign(T.ar, { regGrade: "إنت في أنهي صف؟", tAdmins: "الأدمن", tNoGrade: "من غير صف", setGrade: "الصف", err_invalid_grade: "اختار الصف بتاعك." });
Object.assign(T.en, { privacy: "Privacy policy", delTitle: "Delete my account", delNote: "This permanently deletes your account, quiz results and messages. It can't be undone.", delBtn: "Delete my account", delConfirm: "Delete your account and all your data for good?", delPw: "Your password" });
Object.assign(T.ar, { privacy: "سياسة الخصوصية", delTitle: "حذف حسابي", delNote: "ده بيمسح حسابك ونتايج الكويزات والرسايل نهائيًا، ومينفعش يتراجع.", delBtn: "احذف حسابي", delConfirm: "تحذف حسابك وكل بياناتك نهائيًا؟", delPw: "كلمة السر" });
Object.assign(T.en, { instTitle: "Install the app on your phone", instSub: "Opens faster, with an icon on your screen and no browser bar", instBtn: "Install", instRowTitle: "Get the app", instRowSub: "Add it to your phone's screen", instSheetTitle: "Install STEM Assiut Clubs", instPick: "Pick your phone", instAndroid: "Android", instIphone: "iPhone",
  instA1: "Open the site in <b>Chrome</b>", instA2: "Tap the three dots <b>⋮</b> at the top right", instA3: "Choose <b>“Install app”</b> or “Add to Home screen”", instA4: "Find the icon on your screen and open it like any app ✨",
  instI1: "Open the site in <b>Safari</b> (not Chrome)", instI2: "Tap the <b>Share</b> button <b>⎙</b> at the bottom", instI3: "Scroll down and tap <b>“Add to Home Screen”</b>", instI4: "Tap <b>Add</b>, then open the icon from your screen ✨", instOk: "Got it", instClose: "Close" });
Object.assign(T.ar, { instTitle: "ثبّت التطبيق على موبايلك", instSub: "يفتح أسرع، وبأيقونة على الشاشة، ومن غير متصفح", instBtn: "تثبيت", instRowTitle: "حمّل التطبيق", instRowSub: "ضيفه على شاشة موبايلك", instSheetTitle: "ثبّت نوادي STEM أسيوط", instPick: "اختار نوع موبايلك", instAndroid: "أندرويد", instIphone: "آيفون",
  instA1: "افتح الموقع في <b>Chrome</b>", instA2: "اضغط على النقط التلاتة <b>⋮</b> فوق على اليمين", instA3: "اختار <b>«تثبيت التطبيق»</b> أو «إضافة إلى الشاشة الرئيسية»", instA4: "هتلاقي الأيقونة على شاشتك وتفتحه زي أي تطبيق ✨",
  instI1: "افتح الموقع في <b>Safari</b> (مش Chrome)", instI2: "اضغط على زرار المشاركة <b>⎙</b> تحت", instI3: "انزل واضغط <b>«إضافة إلى الشاشة الرئيسية»</b>", instI4: "اضغط <b>إضافة</b> وبعدين افتح الأيقونة من شاشتك ✨", instOk: "تمام، فهمت", instClose: "إغلاق" });
Object.assign(T.en, { email: "Personal email", emailConfirm: "Confirm email", emailNote: "We email you a code here if you forget your password. Type it carefully.", err_invalid_email: "That email doesn't look right.", err_email_mismatch: "The two emails don't match.",
  forgotLink: "Forgot your password?", fpAdmin: "Can't get the code? Ask the main admin for a temporary password.", fpTitle: "Reset your password", fpIntro: "Type the recovery email you saved on your account. We'll send a 6-digit code to it.", fpSend: "Email me the code", fpSent: "We emailed a 6-digit code to", fpSpam: "Can't find it? Check Spam.", fpCode: "6-digit code", fpNewPw: "New password (6 or more characters)", fpReset: "Change my password", fpResend: "Send again", fpWait: "Wait a moment before asking again.", fpBack: "Back to sign in", fpDone: "Password changed ✓ Sign in with your new password.",
  err_no_email: "No recovery email on that account. Ask the main admin to reset your password.", err_too_fast: "Too many requests. Try again in a while.", err_mail_quota: "Emails are paused for today. Ask the main admin.", err_mail_failed: "Couldn't send the email. Check the address or ask the main admin.", err_bad_code: "That code is wrong.", err_email_unknown: "No account has saved this email. Check it for typos, or ask the main admin to reset your password.", err_email_shared: "More than one account uses this email. Ask the main admin to reset your password.", err_email_taken: "Another account already uses this email. Use your own email.", fpLeft: "{n} tries left.", fpResendIn: "Send again in {n}s", fpYourUser: "Your username is", emHint: "Forgot your password one day? Tap \"Forgot your password?\" on the sign-in page and type this email.", fpEmailLbl: "Recovery email", fpNoEmail: "Never saved a recovery email? Ask the main admin for a temporary password.", err_code_expired: "That code expired. Ask for a new one.",
  emAddTitle: "Add your recovery email", emAddSub: "So you can reset your password by yourself if you forget it.", emHave: "Recovery email", emChange: "Change", emSave: "Save email", emSaved: "Email saved ✓", emPw: "Your current password" });
Object.assign(T.ar, { email: "الإيميل الشخصي", emailConfirm: "تأكيد الإيميل", emailNote: "هنبعتلك عليه كود لو نسيت كلمة السر. اكتبه صح.", err_invalid_email: "الإيميل مش مظبوط.", err_email_mismatch: "الإيميلين مش زي بعض.",
  forgotLink: "نسيت كلمة السر؟", fpAdmin: "الكود مش بيوصل؟ اطلب من الأدمن كلمة سر مؤقتة.", fpTitle: "استرجاع كلمة السر", fpIntro: "اكتب إيميل الاسترجاع اللي حفظته على حسابك، وهنبعتلك عليه كود من ٦ أرقام.", fpSend: "ابعتلي الكود", fpSent: "بعتنا كود من ٦ أرقام على", fpSpam: "مش لاقيه؟ شوف الـ Spam.", fpCode: "الكود (٦ أرقام)", fpNewPw: "كلمة السر الجديدة (٦ حروف أو أكتر)", fpReset: "غيّر كلمة السر", fpResend: "ابعت تاني", fpWait: "استنى شوية قبل ما تطلب تاني.", fpBack: "رجوع لتسجيل الدخول", fpDone: "اتغيّرت كلمة السر ✓ سجّل دخولك بالجديدة.",
  err_no_email: "مفيش إيميل استرجاع على الحساب ده. اطلب من الأدمن يعيد ضبط كلمة السر.", err_too_fast: "طلبات كتير. جرّب بعد شوية.", err_mail_quota: "الإيميلات واقفة النهارده. كلّم الأدمن.", err_mail_failed: "معرفناش نبعت الإيميل. راجع العنوان أو كلّم الأدمن.", err_bad_code: "الكود غلط.", err_email_unknown: "مفيش حساب حافظ الإيميل ده. راجع الكتابة، أو اطلب من الأدمن يعيد ضبط كلمة السر.", err_email_shared: "أكتر من حساب مستخدم الإيميل ده. اطلب من الأدمن يعيد ضبط كلمة السر.", err_email_taken: "فيه حساب تاني مستخدم الإيميل ده. استخدم إيميلك انت.", fpLeft: "فاضل {n} محاولات.", fpResendIn: "ابعت تاني بعد {n} ث", fpYourUser: "اسم المستخدم بتاعك", emHint: "لو نسيت كلمة السر في يوم، دوس \"نسيت كلمة السر؟\" في صفحة الدخول واكتب الإيميل ده.", fpEmailLbl: "إيميل الاسترجاع", fpNoEmail: "محفظتش إيميل استرجاع قبل كده؟ اطلب من الأدمن كلمة سر مؤقتة.", err_code_expired: "الكود انتهى. اطلب كود جديد.",
  emAddTitle: "ضيف إيميل الاسترجاع", emAddSub: "عشان تقدر تسترجع كلمة السر لوحدك لو نسيتها.", emHave: "إيميل الاسترجاع", emChange: "تغيير", emSave: "احفظ الإيميل", emSaved: "اتحفظ الإيميل ✓", emPw: "كلمة السر الحالية" });
Object.assign(T.en, { fpVerifyTitle: "Enter the code", fpVerify: "Check the code", fpOkCode: "Code is correct ✓", fpNewTitle: "Choose a new password" });
Object.assign(T.ar, { fpVerifyTitle: "اكتب الكود", fpVerify: "تأكد من الكود", fpOkCode: "الكود صح ✓", fpNewTitle: "اختار كلمة سر جديدة" });
Object.assign(T.ar, { viewerHint: "لو الصفحة فضلت فاضية، الموقع ده مش بيسمح يتفتح جوه تطبيقات تانية. اضغط «فتح في المتصفح»." });

const VERSION = "version 88";
Object.assign(T.en, { permsTitle: "What can they do?", pm_content: "Files and events", pm_quizzes: "Make quizzes", pm_results: "Results and marking", pm_messages: "Messages", pm_comp: "See the competition", permsNone: "No permissions", err_need_perm: "Pick at least one permission, or remove the role.", err_need_club: "Pick at least one club for these permissions.", err_too_fast: "Too many waiting requests. Wait for the main admin to answer them.", err_bad_request: "This request can't be saved. Check the details.", noPerms: "The main admin hasn't given you any permission yet.",
  omTitle: "Messages from the old app", omNote: "Only you see these. Choose the Support sheet of the old app, downloaded as CSV.", omPick: "Choose the old messages file (CSV)", omReplace: "Choose a newer file", omShow: "Show them", omHide: "Hide them", omDone: "{n} messages added ✓", omAsk: "Replace the {n} messages that are here now?", omEmpty: "This file has no messages.", omNoTable: "Run file 11 in Supabase first, then refresh.", omBad: "I couldn't find the message column. The columns in this file: {h}",
  caShow: "Show the competition to students", caShowYes: "Shown. Each student sees their own team's results only.", caShowNo: "Hidden. Only admins with permission can see it.", caRank: "Teams and results", caQuizzes: "Quizzes", caView: "View", caCopy: "Copy to a club", caCopied: "Pick the club, then save. The competition copy stays as it is.", caNoTeams: "No results yet. In the old app open Admin > Competition, press the download button, then choose that file here.", caImport: "Choose the results file (CSV)", caReplace: "Replace the results file", caImported: "{n} teams added ✓", caBad: "This isn't the results file from the old app.", caAsk: "Replace the {n} teams that are here now?", caNoteAdmin: "Phone numbers in the file are not saved.", caNoTeam: "We couldn't find a team for your account. Ask the main admin if you were in one.", caLink: "Move your old account first (Account page), so we can find your team.", caOver: "The competition is over. Thanks to every team 👏", caPlace: "Place {n} of {m}",
  gateLogin: "Sign in with your email to continue. STEM Assiut students: use your school email.", email: "Email", err_busy: "Many people are signing up right now. Wait a few minutes and try again.", err_school_typo: "The school address looks wrong. It is @stemassiut.moe.edu.eg, or type only the part before the @.", newTitle: "The app is new. Make one account and use it from now on.", newNote: "The old username and password don't work here. You make the account once, then sign in with your email.", regEmailNote: "STEM Assiut students: your school email, or just the part before the @. Everyone else: your full email. We'll send a code to it once.",
  newPassword8: "New password (8 characters or more)", accountNote: "Only you and your club's admins can see your results.", cfTitle: "Confirm your email", cfResent: "A new code is on its way.", studentAt: "Student at {s}", visitor: "Visitor", visitors: "Visitors", lkAdmin: "Link old account", oldTab: "Old admins", oldNote: "Who was an admin in the old app, and of which club. When they make their new account, find them under their grade and press Change role.", err_upload_setup: "Uploading is not set up yet. Paste a Drive link for now.", lkAdminAsk: "Make sure the old account is really theirs, because its admin role moves too.\nOld username for:", lkAdminDone: "Linked ✓", err_link_not_found: "No old account with that username.", err_link_no_confirmed_student: "Only for students with a confirmed school email.", err_is_super: "Take away the main admin role first.", delNote: "Your account, quiz results and messages are deleted for good.", confirmDelete: "Delete this account with its results and messages?", searchUsers: "Search by name or email",
  fpIntro: "Type your account's email. We'll send a code to it.", fpEmailLbl: "Email", fpSent: "We emailed a code to", fpAdmin: "No code? Check Junk or Spam first, then ask the main admin.",
  fpNoEmail: "", lkTitle: "Had an account in the old app?", lkNote: "Type its username and password once. Your name, grade and admin role move here.", lkUser: "Old username", lkPass: "Old password", lkBtn: "Move my account", lkDone: "Your old account is here now ✓",
  err_bad_login: "Wrong email or password.", err_not_confirmed: "Confirm your email first: type the code, or ask for a new one.", err_email_exists: "This email already has an account. Sign in with it.", err_weak_password: "That password is too weak. Choose a longer one.", err_same_password: "Choose a password different from the old one.",
  err_bad_code: "That code is wrong or has expired.", err_bad_old_password: "The current password is wrong.", err_beta: "This part isn't available.", err_server_error: "Something went wrong. Try again.",
  err_link_bad_credentials: "Wrong old username or password.", err_link_locked: "Too many wrong tries. Wait 10 minutes.", err_link_already_used: "That old account was already moved.", err_link_already_linked: "Your account is already linked to an old one.", err_link_school_email_only: "Sign in with your school email first." });
Object.assign(T.ar, { permsTitle: "يقدر يعمل إيه؟", pm_content: "الملفات والمواعيد", pm_quizzes: "عمل الكويزات", pm_results: "النتايج والتصحيح", pm_messages: "الرسايل", pm_comp: "يشوف المسابقة", permsNone: "من غير صلاحيات", err_need_perm: "اختار صلاحية واحدة على الأقل، أو شيل الدور خالص.", err_need_club: "اختار نادي واحد على الأقل للصلاحيات دي.", err_too_fast: "فيه طلبات كتير مستنية. استنى الأدمن الرئيسي يرد عليها.", err_bad_request: "الطلب ده مينفعش يتحفظ. راجع البيانات.", noPerms: "الأدمن الرئيسي لسه ماداكش أي صلاحية.",
  omTitle: "رسايل التطبيق القديم", omNote: "محدش بيشوفها غيرك. اختار شيت الرسايل من التطبيق القديم بعد ما تنزله CSV.", omPick: "اختار ملف الرسايل القديمة (CSV)", omReplace: "اختار ملف أحدث", omShow: "اعرضهم", omHide: "اخفيهم", omDone: "اتضافت {n} رسالة ✓", omAsk: "تبدّل الـ {n} رسالة الموجودين دلوقتي؟", omEmpty: "الملف ده مفيهوش رسايل.", omNoTable: "شغّل ملف 11 في Supabase الأول، وبعدين اعمل تحديث.", omBad: "مش لاقي عمود الرسالة. الأعمدة اللي في الملف: {h}",
  caShow: "إظهار المسابقة للطلاب", caShowYes: "ظاهرة. كل طالب بيشوف نتايج فريقه بس.", caShowNo: "مخفية. بيشوفها الأدمن اللي معاه صلاحية بس.", caRank: "الفرق والنتايج", caQuizzes: "الكويزات", caView: "عرض", caCopy: "انسخه لنادي", caCopied: "اختار النادي وبعدها احفظ. نسخة المسابقة هتفضل زي ما هي.", caNoTeams: "لسه مفيش نتايج. افتح التطبيق القديم، ومن الإدارة ← المسابقة دوس على زرار التنزيل، وبعدها اختار الملف هنا.", caImport: "اختار ملف النتايج (CSV)", caReplace: "غيّر ملف النتايج", caImported: "اتضاف {n} فريق ✓", caBad: "ده مش ملف النتايج بتاع التطبيق القديم.", caAsk: "تبدّل الـ {n} فريق الموجودين دلوقتي؟", caNoteAdmin: "أرقام التليفونات اللي في الملف مش بتتحفظ.", caNoTeam: "مالقيناش فريق لحسابك. لو كنت في فريق، كلّم الأدمن الرئيسي.", caLink: "انقل حسابك القديم الأول (من صفحة حسابي) عشان نعرف فريقك.", caOver: "المسابقة خلصت. شكرًا لكل الفرق 👏", caPlace: "المركز {n} من {m}",
  gateLogin: "سجّل دخولك بالإيميل عشان تكمل. طلاب ستيم أسيوط: بإيميل المدرسة.", email: "الإيميل", err_busy: "فيه ناس كتير بتسجل دلوقتي. استنى كام دقيقة وجرّب تاني.", err_school_typo: "إيميل المدرسة فيه غلطة. الصح @stemassiut.moe.edu.eg، أو اكتب الجزء اللي قبل الـ @ بس.", newTitle: "التطبيق اتجدّد. اعمل حساب واحد، وهو ده اللي هتستخدمه على طول.", newNote: "اسم المستخدم وكلمة السر القدام مش شغالين هنا. بتعمل الحساب مرة واحدة، وبعدها بتدخل بإيميلك.", regEmailNote: "طلاب ستيم أسيوط: إيميل المدرسة، أو الجزء اللي قبل الـ @ بس. غير كده: إيميلك كامل. هنبعتلك عليه كود مرة واحدة.",
  newPassword8: "كلمة سر جديدة (8 حروف أو أكتر)", accountNote: "نتايجك محدش يشوفها غيرك وأدمن النادي.", cfTitle: "أكّد إيميلك", cfResent: "بعتنا كود جديد.", studentAt: "طالب في {s}", visitor: "زائر", visitors: "الزوار", lkAdmin: "ربط حساب قديم", oldTab: "الأدمن القدامى", oldNote: "اللي كانوا أدمن في التطبيق القديم، وأنهي نادي. لما يعملوا حسابهم الجديد، هتلاقيهم في صفهم، ودوس تغيير الصلاحية.", err_upload_setup: "رفع الملفات لسه ماتجهّزش. حط لينك Drive دلوقتي.", lkAdminAsk: "اتأكد إن الحساب القديم بتاعه فعلًا، لأن صلاحيات الأدمن بتتنقل معاه.\nاسم المستخدم القديم لـ:", lkAdminDone: "اتربط ✓", err_link_not_found: "مفيش حساب قديم بالاسم ده.", err_link_no_confirmed_student: "لطلاب المدرسة اللي أكدوا إيميلهم بس.", err_is_super: "شيل صلاحية الأدمن الرئيسي الأول.", delNote: "حسابك ونتايجك ورسايلك هيتمسحوا نهائي.", confirmDelete: "تمسح الحساب ده بنتايجه ورسايله؟", searchUsers: "ابحث بالاسم أو الإيميل",
  fpIntro: "اكتب إيميل حسابك، وهنبعتلك عليه كود.", fpEmailLbl: "الإيميل", fpSent: "بعتنا كود على", fpAdmin: "الكود ماوصلش؟ بص في الـ Junk أو الـ Spam الأول، وبعدها كلّم الأدمن.",
  fpNoEmail: "", lkTitle: "عندك حساب في التطبيق القديم؟", lkNote: "اكتب بياناته مرة واحدة، واسمك وصفك وصلاحياتك هتتنقل هنا.", lkUser: "اسم المستخدم القديم", lkPass: "كلمة السر القديمة", lkBtn: "انقل حسابي", lkDone: "حسابك القديم اتنقل ✓",
  err_bad_login: "الإيميل أو كلمة السر غلط.", err_not_confirmed: "أكّد إيميلك الأول: اكتب الكود، أو اطلب كود جديد.", err_email_exists: "الإيميل ده عليه حساب. سجّل دخولك بيه.", err_weak_password: "كلمة السر ضعيفة. اختار واحدة أطول.", err_same_password: "اختار كلمة سر مختلفة عن القديمة.",
  err_bad_code: "الكود غلط أو وقته خلص.", err_bad_old_password: "كلمة السر الحالية غلط.", err_beta: "الجزء ده مش متاح.", err_server_error: "حصلت مشكلة. جرّب تاني.",
  err_link_bad_credentials: "اسم المستخدم أو كلمة السر القديمة غلط.", err_link_locked: "محاولات غلط كتير. استنى 10 دقايق.", err_link_already_used: "الحساب القديم ده اتنقل قبل كده.", err_link_already_linked: "حسابك مربوط بحساب قديم خلاص.", err_link_school_email_only: "ادخل بإيميل المدرسة الأول." });

const ALL_CLUBS = CFG.CLUBS || [{ id: "chemistry", color: "#5B2A9E", tint: "#F0E9FA" }, { id: "physics", color: "#0E4A8A", tint: "#E4EDF7" }];
const CLUB_LIST = ALL_CLUBS.filter((c) => !c.external); // clubs that have their own pages inside the app
const LINK_CLUBS = ALL_CLUBS.filter((c) => c.external && /^https:\/\/[^\s]+$/i.test(c.url || "")); // clubs that open their own website (hidden until a valid https link is set)
const clubInfo = (id) => CLUB_LIST.find((c) => c.id === id);
const GRADES = (CFG.GRADES || ["10", "11", "12"]).map(String);
const RETIRED_GRADES = (CFG.RETIRED_GRADES || []).map(String); // still understood in the sheets, but they have no tab
// ---- the school competition (outside every club; only the main admin manages it; students never see scores) ----
// ---- main admin: who joined the app (new accounts) and when, with an in-app notification ----
const JOINS = { count: 0, list: [], seen: store.get("joinsSeen", "") };
async function pollJoins() {
  if (!CFG.API_URL || !S.user || !isSuper()) return;
  if (!JOINS.seen) { JOINS.seen = new Date().toISOString(); store.set("joinsSeen", JOINS.seen); } // first time: start counting from now
  try {
    const r = await api("adminJoins", { token: S.user.token, since: JOINS.seen });
    if (!r.ok) return;
    const known = new Set(JOINS.list.map((x) => x.username)), fresh = (r.joins || []).filter((x) => !known.has(x.username));
    JOINS.count = r.count || 0; JOINS.list = r.joins || [];
    if (fresh.length && JOINS.notified !== undefined) notifyJoins(fresh); // not on the very first check after opening
    JOINS.notified = true;
    if (S.tab === "admin") render(true);
  } catch {}
}
function notifyJoins(fresh) {
  const names = fresh.slice(0, 3).map((x) => x.name).join(S.lang === "ar" ? "، " : ", ");
  const body = fresh.length === 1 ? t("joinOne").replace("{n}", fresh[0].name) : t("joinMany").replace("{c}", fresh.length).replace("{n}", names);
  toast("🔔 " + body, 4000);
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const opts = { body, icon: "icons/app-icon-192.png", badge: "icons/favicon-64.png", tag: "joins" };
  navigator.serviceWorker?.getRegistration?.().then((g) => (g ? g.showNotification(t("joinTitle"), opts) : new Notification(t("joinTitle"), opts))).catch(() => { try { new Notification(t("joinTitle"), opts); } catch {} });
}
function joinsSeen() { JOINS.seen = new Date().toISOString(); store.set("joinsSeen", JOINS.seen); JOINS.count = 0; JOINS.list = []; }
const joinedAt = (iso) => { const d = new Date(iso); return iso && !isNaN(d) ? new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short", year: d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined, hour: "numeric", minute: "2-digit" }).format(d) : ""; };
const COMP = "competition";
const isCompQ = (q) => !!q?.clubs?.includes(COMP);
const compQuizzes = () => S.quizzes.filter(isCompQ);
const COMP_GRADE = "10"; // the competition is for Grade 10 only, in teams; only each team's leader takes the quizzes
const compForMe = () => isAdmin() || !S.user || String(S.user.grade) === COMP_GRADE;
let compMe = { state: "idle", team: null, leader: false, done: [], err: "" };
async function loadCompMe() {
  if (!S.user || isAdmin() || !S.comp?.on) return;
  try {
    const r = await api("compMine");
    if (r.error === "auth") { signOut(); return; }
    compMe = r.ok ? { state: "ok", team: r.team } : { state: "error" };
  } catch { compMe = { ...compMe, state: compMe.state === "ok" ? "ok" : "error" }; }
  if (S.tab === "comp") render(true);
}
// create a team / ask to join one / cancel the request / (leader) accept or decline a request
async function compAct(action, data, okMsg) {
  compMe = { ...compMe, busy: true, err: "" }; render(true);
  try {
    const r = await api(action, { token: S.user.token, ...data });
    if (r.ok) { if (r.comp) { S.comp = r.comp; S.compAt = Date.now(); } compMe = { ...compFrom(r), mode: compMe.mode, q: compMe.q }; if (okMsg) toast(t(okMsg), 2200); }
    else if (r.error === "auth") { signOut(); return; }
    else compMe = { ...compMe, busy: false, err: T[S.lang]["err_" + r.error] || t("err_generic") };
  } catch { compMe = { ...compMe, busy: false, err: t("err_generic") }; }
  render(true);
}
const compFrom = (r) => ({ state: "ok", team: r.team, leader: !!r.leader, requests: r.requests || [], pending: r.pending, teams: r.teams || [], done: r.done || [], doneBy: r.doneBy || {}, grants: r.grants || {}, grantsAt: Date.now(), mine: r.mine || null, err: "", allowed: r.allowed });
const compOpen = () => { const c = S.comp; if (!c?.on) return false; if (!c.closes) return true; const end = new Date(c.closes + "T23:59:59"); return isNaN(end) || new Date() <= end; };
const S = {
  club: clubInfo(store.get("club", "")) ? store.get("club", "") : CLUB_LIST[0].id,
  // one of the grade tabs (no "all grades" tab): the one picked last time, else the student's own grade
  grade: GRADES.includes(store.get("grade", "")) ? store.get("grade", "") : (() => { try { const g = String(JSON.parse(store.get("acct", "")).grade || ""); return GRADES.includes(g) ? g : GRADES[0]; } catch { return GRADES[0]; } })(),
  tab: "welcome", filter: "all", q: "", open: {},
  lang: store.get("lang", (navigator.language || "en").startsWith("ar") ? "ar" : "en"),
  resources: [], events: [], quizzes: [], qz: null, live: true,
  user: (() => { try { return JSON.parse(store.get("acct", "")) || null; } catch { return null; } })(),
  results: { state: "idle", list: [] }, support: { state: "idle", list: [] }, draft: "", supErr: "", supOk: false, sending: false, acct: { mode: store.get("seen", "") ? "login" : "register", err: "" }, form: {},
};
if (S.user) store.set("seen", "1");
else if (!store.get("seen", "")) try { const o = JSON.parse(localStorage.getItem("acct") || "null"); if (o?.name) S.form = { name: String(o.name).slice(0, 80), grade: GRADES.includes(String(o.grade)) ? String(o.grade) : "" }; } catch {}
// STEM Assiut students can type only the part before the @
const SCHOOL = "stemassiut.moe.edu.eg";
const fullEmail = (v) => { v = String(v || "").trim().toLowerCase().replace(/\s/g, ""); return v && !v.includes("@") ? v + "@" + SCHOOL : v; };
const emailHint = (v) => { const f = fullEmail(v); return f && !String(v).includes("@") ? f : ""; };
document.addEventListener("input", (e) => { if (e.target.id === "f-email" || e.target.id === "fp-email") { const h = document.getElementById("em-hint"); if (h) h.textContent = emailHint(e.target.value); } });
// Who sees what: the main admin sees every club, a club leader sees only their own club(s),
// and everyone else (a normal student) gets the student view with all clubs.
const roleClubs = () => (S.user?.role?.clubs || []).filter((c) => clubInfo(c));
const visibleIds = () => {
  const all = CLUB_LIST.map((c) => c.id);
  if (!CFG.API_URL) return all;
  const u = S.user; if (!u) return [];
  if (u.role?.super) return all;
  return all; // students and club admins alike see every club in the student view
};
const visClubs = () => CLUB_LIST.filter((c) => visibleIds().includes(c.id));
const gate = () => (!CFG.API_URL ? "" : !S.user ? "login" : S.user.temp ? "password" : "");
const seesItem = (x) => !CFG.API_URL || S.user?.role?.super || x.clubs.includes("*") || x.clubs.includes(COMP) || x.clubs.some((c) => visibleIds().includes(c));
const newAdm = () => ({ pwShown: null, sec: "content", form: null, req: false, uploading: "", prog: null, big: false, reqs: [], qres: null, opens: null, ocnt: {}, kind: "", editId: "", busy: false, err: "", inbox: { state: "idle", list: [] }, users: { state: "idle", list: [] }, tsec: "admins", drafts: {}, roleEdit: null });
S.adm = newAdm();
S.pw = { old: "", new: "", err: "", busy: false };
S.preview = false;
S.theme = store.get("theme", "light") === "dark" ? "dark" : "light"; // the student's choice, kept on the device
const t = (k) => T[S.lang][k];
// small message pinned to the top of the screen; lives outside #app so re-renders don't remove it
function toast(msg, ms) {
  let d = document.getElementById("toast");
  if (!d) {
    d = document.createElement("div");
    d.id = "toast";
    d.setAttribute("role", "status");
    d.style.cssText = "position:fixed;top:calc(8px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:60;background:#1E1B2E;color:#fff;padding:10px 18px;border-radius:999px;font-size:14px;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:90%";
    document.body.appendChild(d);
  }
  d.textContent = msg;
  clearTimeout(d._t);
  if (ms) d._t = setTimeout(() => d.remove(), ms);
}

const P = {
  moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  book: '<path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4z"/><path d="M20 4h-6"/><path d="M20 4v14h-6"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  joint: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
  file: '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
  revision: '<path d="M21 12a9 9 0 11-3-6.7"/><path d="M21 4v5h-5"/>',
  exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17v.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9z"/>',
  support: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 10h6M9 13.5h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  reference: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
};
const icon = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = (u) => (/^https?:\/\//i.test(u) ? u : "#");

// ---- CSV ----
function csvRows(text) {
  const rows = []; let row = [], f = "", q = false;
  text = text.replace(/^﻿/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f !== "" || row.length) { row.push(f); rows.push(row); }
  return rows;
}
function parseCsv(text) {
  const rows = csvRows(text);
  if (!rows.length) return [];
  const head = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).filter((r) => r.some((x) => x.trim())).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").trim()])));
}
const CLUBS = { chemistry: "chemistry", "كيمياء": "chemistry", "الكيمياء": "chemistry", physics: "physics", "فيزياء": "physics", "الفيزياء": "physics",
  deutsch: "deutsch", german: "deutsch", "ألماني": "deutsch", "الماني": "deutsch", "الألماني": "deutsch", "ألمانى": "deutsch", "دويتش": "deutsch",
  mechanics: "mechanics", mechanic: "mechanics", "ميكانيكا": "mechanics", "الميكانيكا": "mechanics",
  capstone: "capstone", "كابستون": "capstone", "الكابستون": "capstone",
  math: "math", maths: "math", mathematics: "math", "رياضيات": "math", "الرياضيات": "math",
  geology: "geology", "جيولوجيا": "geology", "الجيولوجيا": "geology", "جيولوجى": "geology",
  english: "english", "إنجليزي": "english", "انجليزي": "english", "الإنجليزي": "english", "الانجليزي": "english", "انجليزى": "english", "اللغة الإنجليزية": "english",
  arabic: "arabic", "عربي": "arabic", "العربي": "arabic", "عربى": "arabic", "اللغة العربية": "arabic",
  joint: "joint", "مشترك": "joint" };
// عمود club ممكن يحتوي أكتر من نادي مفصولين بـ + أو , أو / (مثلاً chemistry+physics). "all" = كل النوادي.
// "joint" القديمة = الكيمياء + الفيزياء بس (CFG.JOINT_CLUBS).
const ALL_WORDS = ["all", "everyone", "الكل", "كل النوادي"];
function parseClubs(str) {
  const out = new Set();
  for (const raw of String(str || "").split(/[+,&\/|;؛]/)) {
    const p = raw.trim().toLowerCase();
    if (!p) continue;
    if (ALL_WORDS.includes(p)) return ["*"];
    if (p === "joint" || p === "مشترك") (CFG.JOINT_CLUBS || ["chemistry", "physics"]).forEach((c) => out.add(c));
    else if (p === COMP) out.add(COMP); // the school competition: a general section, not a club
    else if (CLUBS[p] && clubInfo(CLUBS[p])) out.add(CLUBS[p]);
  }
  return [...out];
}
const inClub = (x, c) => x.clubs.includes("*") || x.clubs.includes(c);      // relevant to this club (own or shared)
const isShared = (x) => x.clubs.length > 1 || x.clubs[0] === "*";             // belongs to 2+ clubs
const ownOnly = (x, c) => !isShared(x) && x.clubs[0] === c;                   // belongs to this club only
const clubsLabel = (x) => (x.clubs[0] === "*" ? t("jointBadge") : x.clubs.map((c) => t(c)).join(" + "));
// عمود grade ممكن يبقى 10 أو 11+12 أو all أو فاضي (فاضي = كل الجرايد). ["*"] = كل الجرايد.
// The grade column can be 10, 11+12, all, or empty (empty = every grade). ["*"] means every grade.
function parseGrades(str) {
  const out = new Set();
  for (const raw of String(str ?? "").split(/[+,&\/|;؛\s]+/)) {
    const p = raw.trim().toLowerCase().replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/^(grade|جريد|g)/, "");
    if (!p) continue;
    if (p === "all" || p === "everyone" || p === "الكل") return ["*"];
    if (GRADES.includes(p) || RETIRED_GRADES.includes(p)) out.add(p);
  }
  return out.size ? [...out] : ["*"];
}
const allGrades = (g) => !!GRADES.length && GRADES.every((x) => g.includes(x));
const gradesToForm = (g) => (!g || g.includes("*") || allGrades(g) ? ["all"] : [...g]);
const gradeStr = (f) => (!f.grades?.length || f.grades.includes("all") || allGrades(f.grades) ? "all" : f.grades.join("+"));
const gradeName = (g) => `${t("gradeWord")} ${new Intl.NumberFormat(locale()).format(+g)}`;
const gradesLabel = (x) => (!x.grades || x.grades.includes("*") || allGrades(x.grades) ? "" : x.grades.map(gradeName).join(" + "));
// الطالب شايف اللي ليه: المحتوى من غير جريد بيظهر لكل الجرايد / content with no grade shows for every grade
// An item shared by several grades (or with no grade) is simply listed again inside each grade tab, never in a tab of its own.
const inGrade = (x) => !GRADES.length || !x.grades || x.grades.includes("*") || x.grades.includes(S.grade);
const gres = () => S.resources.filter(inGrade);
const TYPES = { file: "file", "ملف": "file", video: "video", "فيديو": "video", reference: "reference", link: "reference", revision: "revision", "مراجعة": "revision", exam: "exam", "امتحان": "exam", quiz: "quiz", "كويز": "quiz", "اختبار": "quiz", "مرجع": "reference", "لينك": "reference" };
function parseDate(s) { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }

async function loadCsv(url, key, force) {
  // The old published Google Sheets are slow (1-3 s each). Use the saved copy if it is less than 15 minutes old;
  // the ↻ button (force) always fetches them again.
  const age = Date.now() - Number(store.get(key + "_at", "0"));
  if (!force && age < 15 * 60000 && store.get(key, "")) return { text: store.get(key, ""), live: true };
  try {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const text = await r.text();
    store.set(key, text); store.set(key + "_at", String(Date.now()));
    return { text, live: true };
  } catch { return { text: store.get(key, ""), live: false }; }
}
const toRes = (rows, base, forceType) => rows.map((x, i) => ({ clubs: parseClubs(x.club), type: forceType ? forceType(x) : (TYPES[x.type?.toLowerCase()] || "reference"),
  id: x.id || "", ds: x.date || "", title: x.title, desc: x.description, url: x.url, lo: (x.lo || "").trim(), credit: (x.credit || "").trim(), date: parseDate(x.date), grades: parseGrades(x.grade), i: base + i })).filter((x) => x.clubs.length && x.title);
const cacheKey = () => "api_content_" + (S.user?.username || "guest");
async function loadApiContent() {
  if (!CFG.API_URL) return { live: true, data: null };
  try {
    const r = await api("content", { token: S.user?.token });
    if (r.ok) { store.set(cacheKey(), JSON.stringify(r)); return { live: true, data: r }; }
    if (r.error === "bad_request") return { live: true, data: null }; // backend not updated yet
    throw new Error("content");
  } catch { try { return { live: false, data: JSON.parse(store.get(cacheKey(), "")) }; } catch { return { live: false, data: null }; } }
}
const mapQuiz = (x, i) => ({ id: "", qid: x.id, round: +x.round || 1, elective: !!x.elective, native: true, clubs: parseClubs(x.club), type: "quiz", title: x.title, desc: "", lo: x.lo || "", url: "", date: parseDate(x.date), ds: x.date || "", grades: parseGrades(x.grade), attempts: +x.attempts || 0, minutes: +x.minutes || 0, count: x.count || 0, locked: !!x.locked, i: 40000 + i });
const mapEv = (x) => ({ id: x.id || "", clubs: parseClubs(x.club), title: x.title, date: parseDate(x.date), ds: x.date || "", time: x.time, place: x.place, note: x.note, grades: parseGrades(x.grade) });
// Content paints at once from what was saved last time, then each source updates the screen as soon as it arrives
// (no more waiting for the slowest sheet or a cold backend before anything shows).
let SRC = null;
function buildContent() {
  const { r, e, rf, rv, ap } = SRC;
  S.live = r.live && e.live && rf.live && rv.live && ap.live;
  const A = ap.data || {};
  const resKey = (x) => (x.title || "").trim().toLowerCase() + "|" + (x.url || "").trim();
  const evKey = (x) => (x.title || "").trim().toLowerCase() + "|" + (x.ds || "");
  const apiRes = toRes(A.resources || [], 30000);
  const apiEv = (A.events || []).map(mapEv).filter((x) => x.clubs.length && x.title && x.date);
  const seenR = new Set(apiRes.map(resKey)), seenE = new Set(apiEv.map(evKey));
  S.resources = [
    ...toRes(parseCsv(r.text), 0),
    ...toRes(parseCsv(rf.text), 10000, () => "reference"),
    ...toRes(parseCsv(rv.text), 20000, (x) => (TYPES[x.type?.toLowerCase()] === "exam" ? "exam" : "revision")),
  ].filter((x) => !seenR.has(resKey(x))).concat(apiRes);
  S.events = parseCsv(e.text).map(mapEv).filter((x) => x.clubs.length && x.title && x.date && !seenE.has(evKey(x))).concat(apiEv);
  S.quizzes = (A.quizzes || []).map(mapQuiz).filter((x) => x.clubs.length);
  if (A.comp) { S.comp = A.comp; S.compAt = Date.now(); }
  S.resources = S.resources.concat(S.quizzes);
  S.resources = S.resources.filter(seesItem); S.events = S.events.filter(seesItem);
}
async function loadAll(force) {
  // Content comes from the app's own sheets (via the API). The old published CSV sheets still load too
  // unless LEGACY_CSV is false in config.js. Items that exist in both places show once.
  const legacy = CFG.LEGACY_CSV !== false;
  const saved = (k) => ({ text: legacy ? store.get(k, "") : "", live: true });
  let savedApi = { live: true, data: null };
  try { savedApi = { live: true, data: JSON.parse(store.get(cacheKey(), "")) }; } catch {}
  SRC = { r: saved("csv_res"), e: saved("csv_evt"), rf: saved("csv_ref"), rv: saved("csv_rev"), ap: savedApi };
  const mine = SRC;
  buildContent(); render(true);
  const csv = (u, k) => (legacy && u ? loadCsv(u, k, force) : Promise.resolve({ text: "", live: true }));
  const feed = (name, p) => p.then((v) => { if (SRC !== mine) return; mine[name] = v; buildContent(); render(true); });
  await Promise.all([feed("r", csv(CFG.RESOURCES_CSV, "csv_res")), feed("e", csv(CFG.EVENTS_CSV, "csv_evt")), feed("rf", csv(CFG.REFERENCES_CSV, "csv_ref")), feed("rv", csv(CFG.REVISION_CSV, "csv_rev")), feed("ap", loadApiContent())]);
}

// ---- helpers ----
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const locale = () => (S.lang === "ar" ? "ar-EG" : "en-GB");
const upcoming = (list) => list.filter((e) => e.date >= today()).sort((a, b) => a.date - b.date);
const recentFirst = (list) => [...list].sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0) || b.i - a.i);
const clubColor = (c) => clubInfo(c)?.color || "#4B4FC9";

// ---- accounts and private quiz results (needs API_URL in config.js) ----
const NEEDS_USER = /\{user\}|%7Buser%7D/i;
const FILL_USER = /\{user\}|%7Buser%7D/gi;
const api = (action, data) => window.BACKEND.call(action, data);
function setUser(u) { S.user = u; store.set("acct", u ? JSON.stringify(u) : ""); }
function signOut() { window.BACKEND.signOut(); compMe = { state: "idle", team: null, leader: false, done: [], err: "" }; setUser(null); S.results = { state: "idle", list: [] }; S.support = { state: "idle", list: [] }; S.draft = ""; S.acct = { mode: "login", err: "" }; S.form = {}; S.adm = newAdm(); S.qz = null; S.pw = { old: "", new: "", err: "", busy: false }; S.preview = false; S.tab = "account"; render(); loadAll(); }
async function loadResults() {
  if (!CFG.API_URL || !S.user) return;
  S.results = { state: "loading", list: S.results.list }; render(true);
  try {
    const r = await api("results", { token: S.user.token });
    if (r.ok) S.results = { state: "ok", list: r.results || [] };
    else if (r.error === "auth") { signOut(); return; }
    else S.results = { state: "error", list: [] };
  } catch { S.results = { state: "error", list: [] }; }
  render(true);
}
const userFrom = (r) => ({ username: r.username, name: r.name, token: r.token, role: r.role || null, temp: false, email: r.email || "", grade: r.grade || "", kind: r.kind, school: r.school || "" });
function enterApp(r) {
  setUser(userFrom(r)); S.acct = { mode: "login", err: "" }; S.form = {};
  if (GRADES.includes(r.grade)) { S.grade = r.grade; store.set("grade", r.grade); }
  S.tab = isAdmin() ? "admin" : "welcome"; store.set("seen", "1");
  render(); loadAll(); loadResults(); loadSupport(); loadAdminInbox();
}
async function submitAccount(form) {
  const v = Object.fromEntries(new FormData(form)), mode = S.acct.mode;
  const email = mode === "confirm" ? S.acct.email : fullEmail(v.email);
  if (mode !== "confirm") S.form = { ...S.form, email, name: v.name ?? S.form.name, grade: v.grade || S.form.grade };
  S.acct.ok = "";
  // a slip in the school's address would turn a student into a visitor, or send the code nowhere
  const dom = email.split("@")[1] || "";
  if (mode !== "confirm" && dom !== SCHOOL && /ste?m.?as/.test(dom)) { S.acct.err = t("err_school_typo"); render(); return; }
  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true; btn.textContent = t("pleaseWait");
  try {
    const r = await api(mode === "confirm" ? "confirm" : mode === "register" ? "register" : "login", { email, password: v.password, name: v.name, grade: v.grade, code: String(v.code || "").replace(/\D/g, "") });
    if (r.ok && r.needCode) { S.acct = { mode: "confirm", email, err: "" }; render(); return; }
    if (r.ok) { enterApp(r); return; }
    if (r.error === "not_confirmed") S.acct = { mode: "confirm", email, err: "" };
    if (r.error === "email_exists") S.acct = { mode: "login", err: "" };
    S.acct.err = T[S.lang]["err_" + r.error] || t("err_generic");
  } catch { S.acct.err = t("err_generic"); }
  render();
}
async function resendCode(btn) {
  btn.disabled = true;
  try { const r = await api("resend", { email: S.acct.email }); toast(r.ok ? t("cfResent") : admErr(r), 3000); } catch { toast(t("err_generic"), 3000); }
  setTimeout(() => { btn.disabled = false; }, 30000);
}
function resultTile(x) {
  const m = /([\d.]+)\s*\/\s*([\d.]+)/.exec(String(x.score));
  const pct = m && +m[2] ? Math.round((+m[1] / +m[2]) * 100) : null;
  const d = new Date(x.when);
  const when = x.when && !isNaN(d) ? new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short" }).format(d) : "";
  return `<div class="card"><div class="ico">${pct === null ? icon("quiz") : `<b class="pct">${pct}%</b>`}</div><div class="grow"><b dir="auto">${esc(x.quiz)}</b><span dir="auto">${esc(x.score)}${x.pending ? " · " + t("qzPendingShort") : ""}${when ? " · " + when : ""}</span></div></div>`;
}
function resultsBlock() {
  if (!CFG.API_URL) return "";
  if (!S.user) return `<button class="card" data-go="account"><div class="ico">${icon("user")}</div><div class="grow"><b>${t("signInToSee")}</b></div></button>`;
  const R = { ...S.results, list: S.results.list.filter((x) => !x.club || inClub({ clubs: parseClubs(x.club) }, S.club)) };
  const body = R.state === "loading" || R.state === "idle" ? `${skel()}`
    : R.state === "error" ? `<div class="warn">${t("resultsErr")}</div>`
    : !R.list.length ? `<p class="note">${t("noResults")}</p>` : R.list.map(resultTile).join("");
  return `<h2>${t("myResults")}</h2>${body}<h2>${t("quizzes")}</h2>`;
}
async function loadSupport() {
  if (!CFG.API_URL || !S.user) return;
  S.support = { state: "loading", list: S.support.list };
  if (S.tab === "support") render(true);
  try {
    const r = await api("inbox", { token: S.user.token });
    if (r.ok) S.support = { state: "ok", list: r.messages || [] };
    else if (r.error === "auth") { signOut(); return; }
    else S.support = { state: "error", list: [] };
  } catch { S.support = { state: "error", list: [] }; }
  render(true);
}
const answeredCount = () => S.support.list.filter((m) => m.reply).length;
async function submitSupport(form) {
  const msg = String(new FormData(form).get("message") || "").trim();
  S.draft = msg; S.supOk = false;
  if (!msg) { S.supErr = t("err_empty"); render(true); return; }
  if (msg.length > 500) { S.supErr = t("err_too_long"); render(true); return; }
  S.sending = true; S.supErr = ""; render(true);
  try {
    const to = String(new FormData(form).get("to") ?? "");
    S.supTo = to;
    const r = await api("ask", { token: S.user.token, message: msg, club: to });
    if (r.ok) { S.draft = ""; const fm = document.getElementById("f-msg"); if (fm) fm.value = ""; S.supOk = true; S.sending = false; await loadSupport(); return; }
    if (r.error === "auth") { signOut(); return; }
    S.supErr = T[S.lang]["err_" + r.error] || t("err_generic");
  } catch { S.supErr = t("err_generic"); }
  S.sending = false; render(true);
}
function supportTile(m) {
  const d = new Date(m.when);
  const when = m.when && !isNaN(d) ? new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short" }).format(d) : "";
  return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:8px">
    <div dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px">${esc(m.message)}</div>
    <span style="font-size:12px;color:var(--muted)">${esc(when)} · ${esc(m.club && clubInfo(m.club) ? t("supToClub").replace("{c}", t(m.club)) : t("supToGeneral"))}</span>
    ${m.reply ? `<div style="background:var(--tint);border-radius:10px;padding:10px 12px"><b style="font-size:12px;color:var(--accent)">${m.club && clubInfo(m.club) ? t("clubReply").replace("{c}", t(m.club)) : t("teamReply")}</b><div dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;margin-top:4px">${esc(m.reply)}</div></div>`
      : `<span class="badge" style="align-self:flex-start">${t("waiting")}</span>`}</div>`;
}
function supportScreen() {
  if (!CFG.API_URL) return "";
  if (!S.user) return `<button class="card" data-go="account"><div class="ico">${icon("user")}</div><div class="grow"><b>${t("signInToAsk")}</b></div></button>`;
  const R = S.support;
  const list = R.state === "loading" && !R.list.length ? `${skel()}`
    : R.state === "error" ? `<div class="warn">${t("supportErr")}</div>`
    : !R.list.length ? `<p class="note">${t("noQuestions")}</p>` : R.list.map(supportTile).join("");
  const to = S.supTo ?? (clubInfo(S.club) && S.club !== COMP ? S.club : "");
  const picker = `<label for="f-to">${t("supTo")}</label><select id="f-to" name="to" data-supto>${[["", t("supToGeneral")], ...CLUB_LIST.map((c) => [c.id, t("supToClub").replace("{c}", t(c.id))])].map(([v, l]) => `<option value="${v}"${to === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
  return `<form id="sup-form" class="form">${picker}<label for="f-msg">${t("askTitle")}</label>
    <textarea id="f-msg" name="message" rows="4" maxlength="500" placeholder="${esc(t("askPh"))}" dir="auto" style="border:1px solid var(--line);border-radius:12px;padding:12px 14px;font:inherit;background:var(--surface);color:var(--ink);resize:vertical">${esc(S.draft)}</textarea>
    ${S.supErr ? `<div class="warn" role="alert">${esc(S.supErr)}</div>` : ""}${S.supOk && !S.supErr ? `<p class="note" role="status">${t("sentOk")}</p>` : ""}
    <button class="btn" type="submit"${S.sending ? " disabled" : ""}>${S.sending ? t("sending") : t("send")}</button></form>
  <h2>${t("myQuestions")}</h2>${list}`;
}
// ---- forgot password (email code) ----
const fpNew = () => ({ step: 1, email: "", masked: "", username: "", err: "", busy: false, nextAt: 0 });
S.fp = fpNew();
function forgotScreen() {
  const F = S.fp;
  const back = `<button class="linkbtn" data-fp="back">← ${t("fpBack")}</button>`;
  const err = F.err ? `<div class="warn" role="alert">${esc(F.err)}</div>` : "";
  if (F.step === 1) return `<p class="note" style="text-align:start">${back}</p><h2>${t("fpTitle")}</h2><form id="fp1-form" class="form"><p class="note" style="text-align:start;padding:0">${t("fpIntro")}</p>
    <label for="fp-email">${t("fpEmailLbl")}</label><input id="fp-email" name="email" type="text" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" dir="ltr" required value="${esc(F.email)}"><small id="em-hint" dir="ltr" style="color:var(--muted);min-height:18px;display:block">${esc(emailHint(F.email))}</small>
    ${err}<button class="btn" type="submit"${F.busy ? " disabled" : ""}>${F.busy ? t("pleaseWait") : t("fpSend")}</button></form><p class="note">${t("fpNoEmail")}</p>`;
  if (F.step === 2) return `<p class="note" style="text-align:start">${back}</p><h2>${t("fpVerifyTitle")}</h2><form id="fp2-form" class="form">
    <div class="warn" role="status" style="background:#E8F6EC;border-color:#9AD3AB;color:#14532D">✓ ${t("fpSent")} <b dir="ltr">${esc(F.masked)}</b><br><small>${t("fpSpam")}</small></div>
    <label for="fp-code">${t("fpCode")}</label><input id="fp-code" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" pattern="[0-9]{6,10}" dir="ltr" required autofocus data-fpcode style="letter-spacing:.3em;font-size:22px;font-weight:700;text-align:center">
    ${err}<button class="btn" type="submit"${F.busy ? " disabled" : ""}>${F.busy ? t("pleaseWait") : t("fpVerify")}</button></form>
    <p class="note"><button class="linkbtn" data-fp="resend" id="fp-resend"${Date.now() < F.nextAt ? " disabled" : ""}>${Date.now() < F.nextAt ? t("fpResendIn").replace("{n}", Math.ceil((F.nextAt - Date.now()) / 1000)) : t("fpResend")}</button></p><p class="note">${t("fpAdmin")}</p>`;
  return `<p class="note" style="text-align:start">${back}</p><h2>${t("fpNewTitle")}</h2><form id="fp3-form" class="form">
    <div class="warn" role="status" style="background:#E8F6EC;border-color:#9AD3AB;color:#14532D">${t("fpOkCode")}${F.username ? `<br>${t("fpYourUser")}: <b dir="ltr">@${esc(F.username)}</b>` : ""}</div>
    <label for="fp-new">${t("fpNewPw")}</label><input id="fp-new" name="newPassword" type="password" autocomplete="new-password" minlength="8" maxlength="64" required autofocus>
    ${err}<button class="btn" type="submit"${F.busy ? " disabled" : ""}>${F.busy ? t("pleaseWait") : t("fpReset")}</button></form>`;
}
let fpTimer = 0;
function fpTick() { // counts down "Send again in 30s" without redrawing the page
  clearInterval(fpTimer);
  fpTimer = setInterval(() => {
    const b = document.getElementById("fp-resend"), left = Math.ceil((S.fp.nextAt - Date.now()) / 1000);
    if (!b) { clearInterval(fpTimer); return; }
    if (left > 0) { b.disabled = true; b.textContent = t("fpResendIn").replace("{n}", left); }
    else { b.disabled = false; b.textContent = t("fpResend"); clearInterval(fpTimer); }
  }, 1000);
}
async function fpRequest(email) {
  const F = S.fp;
  F.busy = true; F.err = ""; F.email = email; render();
  try {
    const r = await api("forgotRequest", { email });
    if (r.ok) { F.step = 2; F.masked = email; /* they just typed it, so show it in full */ F.nextAt = Date.now() + 30000; F.busy = false; render(); fpTick(); return; }
    else F.err = T[S.lang]["err_" + r.error] || t("err_generic");
  } catch { F.err = t("err_generic"); }
  F.busy = false; render();
}
async function fpVerify(form) {
  const F = S.fp, v = Object.fromEntries(new FormData(form));
  F.busy = true; F.err = ""; render();
  try {
    const r = await api("forgotVerify", { email: F.email, code: v.code });
    if (r.ok) { F.step = 3; F.ticket = r.ticket; F.username = r.username || ""; }
    else { F.err = (T[S.lang]["err_" + r.error] || t("err_generic")) + (r.error === "bad_code" && r.left ? " " + t("fpLeft").replace("{n}", r.left) : ""); if (r.error === "code_expired") F.step = 2; }
  } catch { F.err = t("err_generic"); }
  F.busy = false; render();
}
async function fpReset(form) {
  const F = S.fp, v = Object.fromEntries(new FormData(form));
  F.busy = true; F.err = ""; render();
  try {
    const r = await api("forgotReset", { ticket: F.ticket, newPassword: v.newPassword });
    if (r.ok) { S.form = { ...S.form, email: F.email }; S.acct = { mode: "login", err: "", ok: t("fpDone") }; S.fp = fpNew(); render(); return; }
    F.err = T[S.lang]["err_" + r.error] || t("err_generic");
    if (r.error === "code_expired") F.step = 1;
  } catch { F.err = t("err_generic"); }
  F.busy = false; render();
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-resend]"); if (b) resendCode(b); });
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-fp]");
  if (!el) return;
  const v = el.dataset.fp;
  if (v === "start") { S.fp = fpNew(); S.acct.mode = "forgot"; S.acct.err = ""; render(); }
  else if (v === "back") { S.acct.mode = "login"; render(); }
  else if (v === "resend") { if (Date.now() < S.fp.nextAt) { toast(t("fpWait"), 2000); return; } fpRequest(S.fp.email); }
});
// ---- recovery email (Profile) ----
// students pick their own grade on the Profile page
function gradeCard() {
  if (!S.user || isAdmin() || !CFG.API_URL || !GRADES.length) return "";
  const g = String(S.user.grade || "");
  return `<div class="lo grade-card"><b>${t("myGrade")}</b><div class="seg" role="radiogroup" aria-label="${esc(t("myGrade"))}">${GRADES.map((x) => `<button role="radio" aria-checked="${g === x}" data-mygrade="${x}" class="${g === x ? "on" : ""}"${S.gradeBusy ? " disabled" : ""}>${gradeName(x)}</button>`).join("")}</div>${g ? "" : `<p class="note" style="text-align:start;padding:0;margin:0">${t("myGradeNone")}</p>`}</div>`;
}
async function setMyGrade(g) {
  if (!S.user || g === String(S.user.grade)) return;
  S.gradeBusy = true; render(true);
  try {
    const r = await api("setMyGrade", { token: S.user.token, grade: g });
    if (r.ok) { setUser({ ...S.user, grade: r.grade }); S.grade = r.grade; store.set("grade", r.grade); compMe = { state: "idle", team: null, leader: false, done: [], err: "" }; toast(t("myGradeSaved").replace("{g}", gradeName(r.grade)), 2500); }
    else if (r.error === "auth") { signOut(); return; }
    else toast(T[S.lang]["err_" + r.error] || t("err_generic"), 3000);
  } catch { toast(t("err_generic"), 3000); }
  S.gradeBusy = false; render(true);
}
function emailCard() {
  if (!S.user) return "";
  const have = !!S.user.email, E = S.em || (S.em = { err: "", busy: false });
  const form = `<form id="em-form" class="form">
    <label for="em-1">${t("email")}</label><input id="em-1" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" dir="ltr" required>
    <label for="em-2">${t("emailConfirm")}</label><input id="em-2" name="email2" type="email" inputmode="email" autocomplete="off" autocapitalize="none" dir="ltr" required>
    <label for="em-pw">${t("emPw")}</label><input id="em-pw" name="password" type="password" autocomplete="current-password" required>
    ${E.err ? `<div class="warn" role="alert">${esc(E.err)}</div>` : ""}<button class="btn" type="submit"${E.busy ? " disabled" : ""}>${t("emSave")}</button></form>`;
  if (!have) return `<div class="emcard"><b>🔑 ${t("emAddTitle")}</b><span>${t("emAddSub")}</span>${form}</div>`;
  return `<details class="del"><summary style="color:inherit">${t("emHave")}: <span dir="ltr">${esc(S.user.email)}</span> ✓ · ${t("emChange")}</summary>${form}</details><p class="note" style="text-align:start;padding:0;margin-top:-4px">${t("emHint")}</p>`;
}
async function saveEmail(form) {
  const E = S.em || (S.em = { err: "", busy: false }), v = Object.fromEntries(new FormData(form));
  if (String(v.email).trim().toLowerCase() !== String(v.email2).trim().toLowerCase()) { E.err = t("err_email_mismatch"); render(); return; }
  E.busy = true; E.err = ""; render();
  try {
    const r = await api("setEmail", { token: S.user.token, email: v.email, email2: v.email2, password: v.password });
    if (r.ok) { setUser({ ...S.user, email: r.email }); E.busy = false; E.err = ""; toast(t("emSaved"), 2000); render(); return; }
    if (r.error === "auth") { signOut(); return; }
    E.err = T[S.lang]["err_" + r.error] || t("err_generic");
  } catch { E.err = t("err_generic"); }
  E.busy = false; render();
}
const privacyLink = () => `<p class="note"><button class="linkbtn" data-view="${esc(new URL("privacy.html", location.href).href)}" data-title="${esc(t("privacy"))}">${t("privacy")}</button></p>`;
function delForm() {
  return `<details class="del"><summary>${t("delTitle")}</summary><form id="del-form" class="form"><p class="note" style="text-align:start;padding:0">${t("delNote")}</p>
    <label for="del-pw">${t("delPw")}</label><input id="del-pw" name="pw" type="password" autocomplete="current-password" required>
    ${S.delErr ? `<div class="warn" role="alert">${esc(S.delErr)}</div>` : ""}
    <button class="btn danger" type="submit">${t("delBtn")}</button></form></details>`;
}
async function deleteAccount(form) {
  const pw = new FormData(form).get("pw");
  if (!confirm(t("delConfirm"))) return;
  try {
    const r = await api("deleteMyAccount", { token: S.user.token, password: pw });
    if (r.ok) { S.delErr = ""; signOut(); render(); return; }
    S.delErr = T[S.lang]["err_" + r.error] || t("err_generic");
  } catch { S.delErr = t("err_generic"); }
  render();
}
function pwForm(forced) {
  const P = S.pw;
  return `<h2>${t("changePw")}</h2><form id="pw-form" class="form">
    ${forced ? "" : `<label for="pw-old">${t("oldPw")}</label><input id="pw-old" data-pw="old" type="password" autocomplete="current-password" required value="${esc(P.old)}">`}
    <label for="pw-new">${t("newPw")}</label><input id="pw-new" data-pw="new" type="password" autocomplete="new-password" minlength="8" maxlength="64" required value="${esc(P.new)}">
    ${P.err ? `<div class="warn" role="alert">${esc(P.err)}</div>` : ""}
    <button class="btn" type="submit"${P.busy ? " disabled" : ""}>${P.busy ? t("saving") : t("changePw")}</button></form>`;
}
async function changePassword() {
  const P = S.pw;
  if (P.busy) return;
  const forced = !!S.user.temp;
  P.err = ""; P.busy = true; render(true);
  try {
    const r = await api("changePassword", { token: S.user.token, oldPassword: P.old, newPassword: P.new });
    if (r.ok) {
      S.pw = { old: "", new: "", err: "", busy: false };
      setUser({ ...S.user, temp: false }); toast(t("pwChanged"), 2500);
      if (forced) { S.tab = isAdmin() ? "admin" : "welcome"; render(); loadAll(); loadResults(); loadSupport(); refreshMe().then(loadAdminInbox); } else render(true);
      return;
    }
    if (r.error === "auth") { signOut(); return; }
    P.err = T[S.lang]["err_" + r.error] || t("err_generic");
  } catch { P.err = t("err_generic"); }
  P.busy = false; render(true);
}
function langPicker() {
  const b = (code, label) => `<button data-act="setlang" data-v="${code}" class="${S.lang === code ? "on" : ""}" aria-pressed="${S.lang === code}">${label}</button>`;
  return `<div class="card" style="display:block;cursor:default"><b>${icon("globe", 18)} ${t("langTitle")}</b><div class="seg" dir="ltr" role="group" aria-label="${t("langTitle")}" style="margin-top:10px">${b("en", "English")}${b("ar", "العربية")}</div></div>`;
}
function themePicker() {
  const b = (v, label) => `<button data-act="settheme" data-v="${v}" class="${S.theme === v ? "on" : ""}" aria-pressed="${S.theme === v}">${label}</button>`;
  return `<div class="card" style="display:block;cursor:default"><b>${icon("moon", 18)} ${t("themeTitle")}</b><div class="seg" role="group" aria-label="${t("themeTitle")}" style="margin-top:10px">${b("light", t("themeLight"))}${b("dark", t("themeDark"))}</div></div>`;
}
function accountScreen() {
  if (S.user && gate() === "password") return `<div class="warn" role="alert">${t("mustChangeNote")}</div>${pwForm(true)}<button class="btn ghost" data-act="signout">${t("signOut")}</button>`;
  if (S.user) return `<div class="hero"><small>${t("hello")}</small><b dir="auto">${esc(S.user.name)}</b><span>${esc(S.user.kind === "visitor" && !S.user.school ? t("visitor") : t("studentAt").replace("{s}", S.user.school))}</span><span dir="ltr" style="display:block">${esc(S.user.email)}</span>${isAdmin() ? `<span style="display:block;margin-top:8px"><span class="badge">${t("adminBadge")} · ${esc(roleLabel(S.user.role))}</span></span>` : ""}</div>${gradeCard()}${installRow()}${langPicker()}${themePicker()}${pwForm(false)}${isSuper() ? "" : delForm()}<p class="note">${t("accountNote")}</p>${privacyLink()}<button class="btn ghost" data-act="signout">${t("signOut")}</button><p class="note" dir="ltr" style="opacity:.6">${/^\d/.test(VERSION) ? "v" : ""}${VERSION}</p>`;
  if (S.acct.mode === "forgot") return forgotScreen();
  if (S.acct.mode === "confirm") return `<p class="note" style="text-align:start"><button class="linkbtn" data-acct-mode="login">← ${t("fpBack")}</button></p><h2>${t("cfTitle")}</h2><form id="acct-form" class="form">
    <div class="warn" role="status" style="background:#E8F6EC;border-color:#9AD3AB;color:#14532D">✓ ${t("fpSent")} <b dir="ltr">${esc(S.acct.email)}</b><br><small>${t("fpSpam")}</small></div>
    <label for="f-code">${t("fpCode")}</label><input id="f-code" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" pattern="[0-9]{6,10}" dir="ltr" required autofocus data-fpcode style="letter-spacing:.3em;font-size:22px;font-weight:700;text-align:center">
    ${S.acct.err ? `<div class="warn" role="alert">${esc(S.acct.err)}</div>` : ""}<button class="btn" type="submit">${t("fpVerify")}</button></form><p class="note"><button class="linkbtn" data-resend>${t("fpResend")}</button></p>`;
  const reg = S.acct.mode === "register";
  return `${S.acct.ok ? `<div class="warn" role="status" style="background:#E8F6EC;border-color:#9AD3AB;color:#14532D">${esc(S.acct.ok)}</div>` : ""}${!store.get("seen", "") ? `<div class="warn" role="note"><b>${t("newTitle")}</b><br>${t("newNote")}</div>` : gate() === "login" ? `<p class="note">${t("gateLogin")}</p>` : ""}<div class="seg" role="group"><button data-acct-mode="login" class="${reg ? "" : "on"}">${t("signIn")}</button><button data-acct-mode="register" class="${reg ? "on" : ""}">${t("createAccount")}</button></div>
  <form id="acct-form" class="form">
    ${reg ? `<label for="f-name">${t("fullName")}</label><input id="f-name" name="name" autocomplete="name" maxlength="80" required value="${esc(S.form.name || "")}">` : ""}
    <label for="f-email">${t("email")}</label><input id="f-email" name="email" type="text" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" dir="ltr" required value="${esc(S.form.email || "")}"><small id="em-hint" dir="ltr" style="color:var(--muted);min-height:18px;display:block">${esc(emailHint(S.form.email))}</small>
    ${reg ? `<p class="note" style="text-align:start;padding:0;margin:-2px 0 0">${t("regEmailNote")}</p>` : ""}
    ${reg ? `<label>${t("regGrade")}</label><div class="checks" role="radiogroup">${GRADES.map((g) => `<label class="chk"><input type="radio" name="grade" value="${esc(g)}" required${S.form.grade === g ? " checked" : ""}>${esc(gradeName(g))}</label>`).join("")}</div>` : ""}
    <label for="f-pass">${t(reg ? "newPassword8" : "password")}</label><input id="f-pass" name="password" type="password" autocomplete="${reg ? "new-password" : "current-password"}" minlength="${reg ? 8 : 6}" required>
    ${S.acct.err ? `<div class="warn" role="alert">${esc(S.acct.err)}</div>` : ""}
    <button class="btn" type="submit">${reg ? t("createAccount") : t("signIn")}</button>
  </form>${reg ? "" : `<p class="note"><button class="linkbtn" data-fp="start">${t("forgotLink")}</button></p><p class="note">${t("fpAdmin")}</p>`}<p class="note">${t("accountNote")}</p>${privacyLink()}<p class="note" dir="ltr" style="opacity:.6">${/^\d/.test(VERSION) ? "v" : ""}${VERSION}</p>`;
}

// Opens Google Drive / Docs / YouTube links inside the app instead of leaving it
function viewInfo(u) {
  let m;
  if ((m = u.match(/^https?:\/\/drive\.google\.com\/file\/d\/([\w-]+)/) || u.match(/^https?:\/\/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([\w-]+)/)))
    return { embed: `https://drive.google.com/file/d/${m[1]}/preview`, dl: `https://drive.usercontent.google.com/download?id=${m[1]}&export=download&confirm=t` };
  if ((m = u.match(/^https?:\/\/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([\w-]+)/)))
    return { embed: `https://docs.google.com/${m[1]}/d/${m[2]}/preview`, dl: m[1] === "presentation" ? `https://docs.google.com/presentation/d/${m[2]}/export/pdf` : `https://docs.google.com/${m[1]}/d/${m[2]}/export?format=pdf` };
  if ((m = u.match(/^https?:\/\/(?:www\.|m\.)?youtube\.com\/watch\?(?:[^#]*&)?v=([\w-]{11})/) || u.match(/^https?:\/\/youtu\.be\/([\w-]{11})/)))
    return { embed: `https://www.youtube.com/embed/${m[1]}`, dl: "" };
  if ((m = u.match(/^https?:\/\/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([\w-]+)/)))
    return { embed: `https://drive.google.com/embeddedfolderview?id=${m[1]}#list`, dl: "" };
  if ((m = u.match(/^https?:\/\/docs\.google\.com\/forms\/d\/(e\/[\w-]+)\/viewform/)))
    return { embed: `https://docs.google.com/forms/d/${m[1]}/viewform?embedded=true`, dl: "" };
  if ((m = u.match(/^https?:\/\/forms\.gle\/[\w-]+/)))
    return { embed: u + (u.includes("?") ? "&" : "?") + "embedded=true", dl: "" };
  if ((m = u.match(/^https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/)))
    return { embed: `https://player.vimeo.com/video/${m[1]}`, dl: "" };
  // any other web link opens inside the app too (the viewer has an "open in browser" button for sites that refuse to be shown inside another page)
  if (/^https?:\/\//i.test(u)) return { embed: u, dl: "", generic: true };
  return null;
}

function openViewer(url, title) {
  const v = viewInfo(url);
  if (!v) { window.open(url, "_blank", "noopener"); return; }
  closeViewer(true);
  const d = document.createElement("div");
  d.id = "viewer";
  d.style.cssText = "position:fixed;inset:0;z-index:50;max-width:var(--vw,480px);margin:0 auto;background:#fff;display:flex;flex-direction:column";
  const bs = "min-width:44px;height:44px;border:1px solid #E6E4EE;background:#fff;border-radius:12px;font-weight:600;font-size:14px;color:#1E1B2E;display:flex;align-items:center;justify-content:center;padding:0 12px;text-decoration:none;flex-shrink:0";
  d.innerHTML = `<div style="display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px;border-bottom:1px solid #E6E4EE">
    <button data-vclose style="${bs}" aria-label="${t("back")}">${S.lang === "ar" ? "→" : "←"}</button>
    <b dir="auto" style="flex:1;min-width:0;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(title)}</b>
    ${v.dl ? `<button data-vdl="${esc(v.dl)}" style="${bs};background:var(--accent);border-color:var(--accent);color:#fff">${t("download")}</button>` : `<a href="${esc(url)}" target="_blank" rel="noopener" style="${bs}">${t("openExt")}</a>`}</div>
    ${v.generic ? `<div style="padding:8px 14px;font-size:12px;background:var(--surface,#fff);color:var(--muted,#5A576D);border-bottom:1px solid var(--line,#E6E4EE)">${t("viewerHint")}</div>` : ""}
    <iframe src="${esc(v.embed)}" allow="autoplay; fullscreen; clipboard-write" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" style="flex:1;width:100%;border:0"></iframe>`;
  document.body.appendChild(d);
  history.pushState({ viewer: 1 }, "");
}
function closeViewer(silent) {
  const d = document.getElementById("viewer");
  if (!d) return;
  d.remove();
  if (!silent && history.state && history.state.viewer) history.back();
}
window.addEventListener("popstate", () => closeViewer(true));
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-vclose]")) { closeViewer(); return; }
  const dl = e.target.closest("[data-vdl]");
  if (dl) {
    // Direct download: the file is an attachment, so the browser keeps the app open and just saves it
    const a = document.createElement("a");
    a.href = dl.dataset.vdl;
    a.rel = "noopener";
    a.setAttribute("download", "");
    document.body.appendChild(a);
    a.click();
    a.remove();
    const v = document.getElementById("viewer");
    if (v) {
      let n = document.getElementById("dlnote");
      if (!n) {
        n = document.createElement("div");
        n.id = "dlnote";
        n.setAttribute("role", "status");
        n.style.cssText = "background:#FFF6E0;border-bottom:1px solid #F0D48A;padding:10px 14px;font-size:13px;line-height:1.5";
        v.children[0].after(n);
      }
      n.textContent = t("dlNote");
      clearTimeout(n._t);
      n._t = setTimeout(() => n.remove(), 20000);
    }
    const old = dl.textContent;
    dl.textContent = t("downloading");
    setTimeout(() => { dl.textContent = old; }, 4000);
    return;
  }
  const tr = e.target.closest("[data-rid]");
  if (tr && tr.dataset.rid && S.user && CFG.API_URL && !isAdmin()) api("trackOpen", { token: S.user.token, id: tr.dataset.rid, title: tr.dataset.title || "", club: tr.dataset.rclub || "" }).catch(() => {});
  const b = e.target.closest("[data-view]");
  if (b) openViewer(b.dataset.view, b.dataset.title);
});

function resTile(r) {
  if (r.native) { const lk = r.locked && !isAdmin(); return `<button class="card${lk ? " qz-locked" : ""}" ${lk ? `data-qzlock="1" aria-disabled="true"` : `data-qz="${esc(r.qid)}"`}><div class="ico">${lk ? "🔒" : icon("quiz")}</div><div class="grow"><b dir="auto">${esc(r.title)}</b><span dir="auto">${esc([r.lo, `${r.count} ${t("questionsWord")}`, r.minutes ? `${r.minutes} ${t("minWord")}` : "", r.attempts ? `${t("attemptsLbl")}: ${r.attempts}` : ""].filter(Boolean).join(" · "))}</span></div>${r.locked ? `<span class="badge lock">🔒 ${t("qLocked")}</span>` : ""}</button>`; }
  let url = r.url || "";
  if (r.type === "quiz" && NEEDS_USER.test(url)) {
    if (!CFG.API_URL) url = url.replace(FILL_USER, "");
    else if (!S.user) return `<button class="card" data-go="account"><div class="ico">${icon("quiz")}</div><div class="grow"><b dir="auto">${esc(r.title)}</b><span>${t("signInFirst")}</span></div></button>`;
    else url = url.replace(FILL_USER, encodeURIComponent(S.user.username));
  }
  r = { ...r, url };
  if (viewInfo(url)) return `<button class="card" data-view="${esc(url)}" data-title="${esc(r.title)}" data-rid="${esc(r.id || "")}" data-rclub="${esc(r.clubs?.[0] || "")}"><div class="ico">${icon(r.type)}</div><div class="grow"><b dir="auto">${esc(r.title)}</b><span dir="auto">${esc([r.desc, r.credit ? `${t("sharedBy")} ${r.credit}` : ""].filter(Boolean).join(" · "))}</span></div></button>`;
  return `<a class="card" href="${esc(safeUrl(r.url))}" target="_blank" rel="noopener" data-rid="${esc(r.id || "")}" data-rclub="${esc(r.clubs?.[0] || "")}" data-title="${esc(r.title)}"><div class="ico">${icon(r.type)}</div><div class="grow"><b dir="auto">${esc(r.title)}</b><span dir="auto">${esc([r.desc, r.credit ? `${t("sharedBy")} ${r.credit}` : ""].filter(Boolean).join(" · "))}</span></div></a>`;
}
function evTile(e) {
  const mon = new Intl.DateTimeFormat(locale(), { month: "short" }).format(e.date);
  const where = [e.time, e.place].filter(Boolean).join(" · ");
  return `<div class="card"><div class="date" style="background:${clubColor(e.clubs[0] === "*" ? "" : (e.clubs.includes(S.club) ? S.club : e.clubs[0]))}"><small>${esc(mon)}</small><b>${new Intl.NumberFormat(locale()).format(e.date.getDate())}</b></div>
  <div class="grow"><b dir="auto">${esc(e.title)}</b><span dir="auto">${esc(where)}${e.note ? " — " + esc(e.note) : ""}</span></div>
  ${isShared(e) ? `<span class="badge">${esc(clubsLabel(e))}</span>` : ""}</div>`;
}
const empty = () => `<p class="note">${t("empty")}</p>`;

// ---- learning objectives (LO) ----
const TYPE_ORDER = { file: 0, video: 1, reference: 2, revision: 3, exam: 3, quiz: 4 };
function groupByLo(items) {
  const m = new Map();
  [...items].sort((a, b) => a.i - b.i).forEach((r) => { if (!m.has(r.lo)) m.set(r.lo, []); m.get(r.lo).push(r); });
  const secs = [...m.entries()].map(([key, list]) => ({ key, list: list.sort((a, b) => TYPE_ORDER[a.type] - TYPE_ORDER[b.type] || (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0) || a.i - b.i) }));
  return secs.sort((a, b) => (a.key === "") - (b.key === ""));
}
function secHtml(id, title, list, open) {
  return `<section class="lo"><button class="lo-head" data-lo="${esc(id)}" data-open="${open ? 1 : 0}" aria-expanded="${open}"><span class="grow"><b dir="auto">${esc(title)}</b><span>${list.length} ${t("items")}</span></span><span class="chev" aria-hidden="true">${open ? "−" : "+"}</span></button>${open ? `<div class="lo-body">${list.map(resTile).join("")}</div>` : ""}</section>`;
}
function loSections(scope, items, forceOpen) {
  return groupByLo(items).map((sec, n) => {
    const id = scope + "|" + sec.key;
    return secHtml(id, sec.key || t("general"), sec.list, S.open[id] ?? (forceOpen || n === 0));
  }).join("");
}
// Some clubs name their pages differently and hide pages they don't use.
// Capstone: "LOs" is called "Connection files", "References" is called "Resources", and it has no Quizzes or Revision pages.
const CLUB_LAYOUT = {
  capstone: { names: { los: "capConn", library: "capConn", losSub: "capConnSub", refs: "capRes", refsTitle: "capRes", refsPageSub: "capResSub" }, hide: ["quizzes", "revision"] },
};
const ct = (k) => t(CLUB_LAYOUT[S.club]?.names?.[k] || k);
const clubHides = (tab) => !!CLUB_LAYOUT[S.club]?.hide?.includes(tab);
const CHILD = ["references", "quizzes", "revision", "joint", "quiz"]; // pages opened from Home tiles
const OWN_PAGE = ["reference", "revision", "exam", "quiz"]; // these never appear in the Library (LOs) page

// ---- screens ----
function home(notices) {
  const ci = clubInfo(S.club);
  const next = upcoming(S.events.filter((e) => inClub(e, S.club) && inGrade(e)))[0];
  const when = next ? [next.time, next.place].filter(Boolean).join(" · ") : "";
  const mon = next ? new Intl.DateTimeFormat(locale(), { month: "short" }).format(next.date) : "";
  const dayN = next ? new Intl.NumberFormat(locale()).format(next.date.getDate()) : "";
  const recent = recentFirst(gres().filter((r) => ownOnly(r, S.club) && !OWN_PAGE.includes(r.type))).slice(0, 6);
  const logoSrc = ci.logo || CFG.LOGOS?.[S.club];
  const logo = logoSrc ? `<img src="${esc(logoSrc)}" alt="">` : `<span class="hh-gl" aria-hidden="true">${esc(ci.glyph || t(S.club).slice(0, 2))}</span>`;
  const arrow = S.lang === "ar" ? "→" : "←";
  const sc = (ic, label, tab, first) => clubHides(tab) ? "" : `<button class="sc${first ? " first" : ""}" data-go="${tab}" data-filter="all"><span class="sc-c">${icon(ic, 26)}</span><span class="sc-l">${ct(label)}</span></button>`;
  return `<section class="hh">
    <div class="hh-top"><button class="hh-btn" data-go="welcome" aria-label="${t("allClubs")}" title="${t("allClubs")}">${arrow}</button>
      <span class="hh-act"><button class="hh-btn" data-act="theme" aria-label="${t("themeTitle")}">${icon(S.theme === "dark" ? "sun" : "moon", 20)}</button><button class="hh-btn" data-act="refresh" aria-label="${t("refresh")}">↻</button></span></div>
    <div class="hh-id">${logo}<div><h1 class="hh-title">${t(S.club)}</h1><div class="hh-sub">${t("app")}</div></div></div>
    ${gradeBar()}
  </section>
  <button class="nextc" data-go="events" data-filter="all"><span class="nc-date">${next ? `<small>${esc(mon)}</small><b>${dayN}</b>` : icon("cal", 26)}</span>
    <span class="nc-t"><span class="nc-l">${t("next")}</span><b dir="auto">${next ? esc(next.title) : t("noNext")}</b>${when ? `<span class="nc-w" dir="auto">${esc(when)}</span>` : ""}</span><span class="nc-chev" aria-hidden="true">${S.lang === "ar" ? "‹" : "›"}</span></button>
  ${notices || ""}
  <h2>${t("exploreT")}</h2>
  <div class="scs">${sc("book", "los", "library", true)}${sc("reference", "refs", "references")}${sc("revision", "revision", "revision")}${sc("quiz", "quizzes", "quizzes")}${sc("joint", "joint", "joint")}</div>
  <h2>${t("recent")}</h2>
  ${recent.length ? `<div class="rail">${recent.map(resTile).join("")}</div>` : empty()}
  <button class="jb" data-go="joint" data-filter="all">${icon("joint", 34)}<span class="grow"><b>${t("jointSpace")}</b><span>${t("jointSub")}</span></span></button>`;
}
function library() {
  const q = S.q.trim().toLowerCase();
  const items = recentFirst(gres().filter((r) => ownOnly(r, S.club) && !OWN_PAGE.includes(r.type) && (!q || (r.title + " " + r.desc).toLowerCase().includes(q))));
  return `<input type="search" id="q" placeholder="${t("search")}" aria-label="${t("search")}" value="${esc(S.q)}">
  ${loSections(S.club, items, !!q) || empty()}`;
}
function eventsScreen() {
  const list = upcoming(S.events.filter((e) => inClub(e, S.club) && inGrade(e)));
  return `<h2>${t("upcoming")}</h2>${list.map(evTile).join("") || empty()}`;
}
function referencesScreen() {
  const list = recentFirst(gres().filter((r) => r.type === "reference" && inClub(r, S.club)));
  const body = list.some((r) => r.lo) ? loSections(S.club + "-ref", list, true) : list.map(resTile).join("");
  return `<div class="hero"><small>${ct("refs")}</small><b>${ct("refsTitle")}</b><span>${ct("refsPageSub")}</span></div>${body || empty()}`;
}
function quizzesScreen() {
  const list = recentFirst(gres().filter((r) => r.type === "quiz" && inClub(r, S.club)));
  return `<div class="hero"><small>${t("quizzes")}</small><b>${t("quizTitle")}</b><span>${t("quizAll")}</span></div>${resultsBlock()}${list.map((r) => resTile({ ...r, desc: [r.lo, r.desc].filter(Boolean).join(" · ") })).join("") || empty()}`;
}
function revisionScreen() {
  const list = gres().filter((r) => ["revision", "exam"].includes(r.type) && inClub(r, S.club));
  const groups = [["revision", "revisionMaterial"], ["exam", "exams"]].map(([ty, label]) => {
    const items = recentFirst(list.filter((r) => r.type === ty));
    if (!items.length) return "";
    const id = S.club + "-rev|" + ty;
    return secHtml(id, t(label), items, S.open[id] ?? true);
  }).join("");
  return `<div class="hero"><small>${t("revision")}</small><b>${t("revisionTitle")}</b><span>${t("revisionAll")}</span></div>${groups || empty()}`;
}
function jointScreen() {
  const res = recentFirst(gres().filter((r) => isShared(r) && inClub(r, S.club) && !OWN_PAGE.includes(r.type))).map((r) => ({ ...r, desc: [clubsLabel(r), r.desc].filter(Boolean).join(" · ") }));
  const evs = upcoming(S.events.filter((e) => isShared(e) && inClub(e, S.club) && inGrade(e)));
  return `<div class="hero joint"><small>${t("shared")} · ${t(S.club)}</small><b>${t("jointTitle")}</b><span>${t("jointBlurb")}</span></div>
  <h2>${t("sharedMaterials")}</h2>${loSections("joint", res, false) || empty()}<h2>${t("jointEvents")}</h2>${evs.map(evTile).join("") || empty()}`;
}

// ---- admin (club admins manage their own club, the main admin manages everything) ----
const isAdmin = () => !!(S.user && S.user.role && (S.user.role.super || roleClubs().length));
const isSuper = () => !!(S.user && S.user.role && S.user.role.super);
// What an admin may do, chosen by the main admin on the Team screen (the main admin can do everything)
const PERMS = ["content", "quizzes", "results", "messages", "comp"];
const can = (p) => isAdmin() && (isSuper() || (S.user.role.perms || PERMS.filter((x) => x !== "comp")).includes(p));
const myClubs = () => (isSuper() ? CLUB_LIST.map((c) => c.id) : roleClubs());
// A club admin manages an item only if EVERY club on it is theirs. Shared items are the main admin's (club admins send a request).
const canManage = (x) => isAdmin() && (isSuper() || (x.clubs.length > 0 && !x.clubs.includes("*") && x.clubs.every((c) => (S.user.role.clubs || []).includes(c))));
const clubName = (c) => (clubInfo(c) ? t(c) : c);
// the admin area is coloured by who is signed in: a club's admin gets that club's colour, the main admin gets a colour no club uses
const SUPER_THEME = { color: "#1D3F6E", tint: "#E6EDF6" }; // main admin page: the navy of the app logo
const mixHex = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return "#" + x.map((v, i) => Math.round(v * k + y[i] * (1 - k)).toString(16).padStart(2, "0")).join(""); };
// in dark mode every club colour is calmed toward the indigo background so big coloured blocks do not glare
// Dark mode for each club: the page, cards and lines take a soft dark shade of the club's own colour
// (orange clubs get a warm brown, green clubs a deep green…) instead of the same indigo for everyone.
// Chemistry and Physics already sit well on indigo, so they keep it.
const hexHsl = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l * 100];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s * 100, l * 100];
};
const hsl = (h, s, l) => {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))).toString(16).padStart(2, "0");
  return "#" + f(0) + f(8) + f(4);
};
const INDIGO_DARK = []; // every club now gets dark shades of its own logo colour
// Clubs whose colours are close get pushed apart in dark mode: Deutsch is copper-orange and Arabic olive-gold;
// Capstone is magenta-plum and English a wine red.
const DARK_HUE = { deutsch: 16, geology: 30, english: 44, arabic: 236, capstone: 322 };
// Geology is an earthy brown: calmer (less saturated) dark shades so it doesn't look like Deutsch's orange.
const DARK_SAT = { geology: 16 };
// main admin page in dark mode: soft navy page with blue buttons
const SUPER_DARK = { color: "#3F6FB0", tint: hsl(214, 30, 32), vars: { "--bg": hsl(214, 30, 19), "--surface": hsl(214, 30, 25), "--card": hsl(214, 30, 25), "--soft": hsl(214, 34, 14), "--line": hsl(214, 26, 36), "--muted": hsl(214, 26, 80), "--ink": hsl(214, 30, 96) } };
function clubDark(club, color) { // also used with just a colour (Grade 10 / Grade 11 Profile pages)
  const ci = color ? { color } : clubInfo(club);
  if (!ci?.color || INDIGO_DARK.includes(club)) return null;
  const [h0, s0] = hexHsl(ci.color), h = DARK_HUE[club] ?? h0, s = s0, grey = s0 < 30; // geology is a grey-blue: keep its surfaces calm
  const neutral = s0 < 12, ss = DARK_SAT[club] ?? (neutral ? 5 : grey ? 14 : 30); // Math's logo is charcoal: plain graphite greys
  const surface = hsl(h, ss, 25);
  const accent = hsl(h, neutral ? 8 : grey ? 26 : Math.min(55, Math.max(42, s)), grey ? 48 : h > 35 && h < 200 ? 37 : 42); // deep enough for white text; greens/teals/yellows look brighter, so a bit darker
  return {
    color: accent, tint: mixHex(accent, surface, 0.32),
    vars: { "--bg": hsl(h, ss, 19), "--surface": surface, "--card": surface, "--soft": hsl(h, ss + 4, 14), "--line": hsl(h, ss - 4, 36), "--muted": hsl(h, neutral ? 6 : grey ? 12 : 26, 80), "--ink": hsl(h, neutral ? 6 : grey ? 10 : 30, 96) },
  };
}
const DARK_VARS = ["--bg", "--surface", "--card", "--soft", "--line", "--muted", "--ink"];
const darkTheme = (th) => (th === APP_THEME ? SUPER_THEME_DARK : { color: mixHex(th.color, "#8A82D0", 0.58), tint: mixHex(th.color, "#383269", 0.3) });
const SUPER_THEME_DARK = { color: "#6A60D0", tint: "#433D7E" }; // the near-black admin colour is too heavy on the soft dark background
const adminTheme = () => (isSuper() ? SUPER_THEME : clubInfo(roleClubs()[0]) || SUPER_THEME);
const APP_THEME = { color: "#2B1B6B", tint: "#ECE9F8" };
// The Profile page keeps one colour for each kind of account, whatever club is open:
// main admin = navy, club admins = their own club's colour, Grade 10 students = blue, Grade 11 students = teal, Grade 12 students = plum.
const PROFILE_THEMES = {
  super: { color: "#1D3F6E", tint: "#E6EDF6", navy: true }, // same navy as the main admin page
  g10: { color: "#1E4FB8", tint: "#E6EEFB", dark: { color: "#4A78DA", tint: "#33427A" } },
  g11: { color: "#0F5E63", tint: "#E1F2F2", dark: { color: "#2A8C8F", tint: "#244F55" } },
  g12: { color: "#7A2C8C", tint: "#F4E8F7", dark: { color: "#A256B5", tint: "#4E3268" } }, // Grade 12 = plum
  student: { color: "#2B1B6B", tint: "#ECE9F8", dark: null },
};
const profileKind = () => (isSuper() ? "super" : isAdmin() ? "club" : String(S.user?.grade) === "10" ? "g10" : String(S.user?.grade) === "11" ? "g11" : String(S.user?.grade) === "12" ? "g12" : "student");
const roleLabel = (r) => (!r ? t("student") : r.super ? t("roleSuper") : (r.clubs || []).map(clubName).join(" + ") || t("student"));
const parseRoleStr = (str) => { const o = { super: false, clubs: [] }; String(str || "").split(/[+,&\/|;؛\s]+/).forEach((p) => { p = p.trim().toLowerCase(); if (p === "super") o.super = true; else if (p && !o.clubs.includes(p)) o.clubs.push(p); }); return o; };
const TYPE_KEY = { file: "files", video: "videos", reference: "refs", quiz: "quizzes", revision: "revisionMaterial", exam: "exams" };
const admErr = (r) => T[S.lang]["err_" + r.error] || t("err_generic");
const pendingReqs = () => S.adm.reqs.filter((r) => r.status === "pending").length;
const unansweredAdm = () => S.adm.inbox.list.filter((m) => !m.reply).length + (isSuper() ? pendingReqs() : 0);
const shortDate = (d) => (d && !isNaN(d) ? new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short", year: "numeric" }).format(d) : "");
const newQ = (type) => ({ type: type || "mcq", points: 1, q: "", img: "", model: "", options: ["", "", "", ""], correct: 0, explain: "" });
// pictures in questions are Google Drive files; this address shows them as an image
const qImg = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w || 1200}`;
const qPts = (q) => { const n = parseInt(q?.points, 10); return n >= 1 && n <= 100 ? n : 1; };
const qType = (q) => (q.type === "short" || q.type === "long" ? q.type : "mcq");
const qImgHtml = (q) => q.img ? `<img class="q-img" src="${esc(qImg(q.img))}" alt="${esc(t("qPicAlt"))}" loading="lazy">` : "";
const toggle = (arr, v, on) => (on ? [...new Set([...arr, v])] : arr.filter((x) => x !== v));

async function refreshMe() {
  if (!CFG.API_URL || !S.user) return;
  try {
    const r = await api("me", { token: S.user.token });
    if (r.ok) {
      const before = JSON.stringify(S.user.role);
      setUser(userFrom(r));
      if (before !== JSON.stringify(S.user.role)) await loadAll(); else render(true);
    } else if (r.error === "auth") signOut();
  } catch {}
}

function admOpen(kind, it, req, comp) {
  const A = S.adm, mine = myClubs();
  if (kind === "quiz" && !it && quizDraft.offer("")) return;
  A.err = ""; A.kind = kind; A.req = !!req; A.uploading = ""; A.prog = null; A.big = false; A.editId = it ? it.id : "";
  const def = mine.includes(S.club) ? [S.club] : mine.slice(0, 1);
  A.form = it
    ? { clubs: it.clubs[0] === "*" ? ["all"] : [...it.clubs], title: it.title || "", date: it.ds || "", time: it.time || "", place: it.place || "", note: it.note || "", type: it.type || "file", description: it.desc || "", url: it.url || "", lo: it.lo || "", credit: it.credit || "", grades: gradesToForm(it.grades), reqnote: "" }
    : { clubs: def, title: "", date: "", time: "", place: "", note: "", type: "file", description: "", url: "", lo: "", credit: "", grades: ["all"], reqnote: "" };
  if (kind === "quiz") A.form = comp
    ? { clubs: [COMP], round: String(comp === true ? 1 : comp), title: "", lo: "", grades: ["all"], attempts: "1", minutes: "0", mode: "questions", url: "", questions: [newQ()] } // competition: one try by default
    : { clubs: def, title: "", lo: "", grades: ["all"], attempts: "0", minutes: "0", mode: "questions", url: "", questions: [newQ()] };
  render();
}
// Lock / open a quiz: students see it with a lock and can't start it until it's opened again.
async function admLockQuiz(id, el) {
  const q = S.quizzes.find((x) => x.qid === id);
  if (!q || el.disabled) return;
  const want = !q.locked;
  el.disabled = true;
  try {
    const r = await api("adminQuizLock", { token: S.user.token, id, locked: want });
    if (r.ok) { S.resources.concat(S.quizzes).forEach((x) => { if (x.native && x.qid === id) x.locked = want; }); toast(t(want ? "qLockedMsg" : "qOpenedMsg"), 2200); render(true); return; }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
  el.disabled = false;
}
async function admEditQuiz(id) {
  const A = S.adm;
  if (quizDraft.offer(id)) return;
  try {
    const r = await api("adminQuizGet", { token: S.user.token, id });
    if (r.ok) {
      const q = r.quiz, cl = parseClubs(q.club);
      A.kind = "quiz"; A.editId = q.id; A.req = false; A.err = "";
      A.form = { round: String(q.round || 1), clubs: cl[0] === "*" ? ["all"] : cl, title: q.title, lo: q.lo || "", grades: gradesToForm(parseGrades(q.grade)), attempts: String(q.attempts || 0), minutes: String(q.minutes || 0), mode: "questions", url: "", shuffle: q.shuffle || "", optional: !!q.optional, elective: !!q.elective, questions: q.questions.map((x) => ({ ...newQ(qType(x)), ...x, options: x.options?.length ? [...x.options] : ["", "", "", ""], explain: x.explain || "", model: x.model || "", section: x.section || "" })) };
      render(); return;
    }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
async function admSave() {
  const A = S.adm, f = A.form;
  if (!f || A.busy) return;
  A.err = "";
  if (!f.clubs.length) { A.err = t("err_invalid_club"); render(true); return; }
  if (A.kind !== "event" && !f.url) { A.err = t("err_no_file"); render(true); return; }
  const club = f.clubs.join("+");
  const item = A.kind === "event"
    ? { club, title: f.title, date: f.date, time: f.time, place: f.place, note: f.note, grade: gradeStr(f) }
    : { club, type: f.type, title: f.title, description: f.description, url: f.url, lo: f.lo, credit: f.credit, date: f.date, grade: gradeStr(f) };
  if (A.req && (f.clubs.length < 2 || !f.clubs.some((c) => myClubs().includes(c)))) { A.err = t("err_need_two"); render(true); return; }
  A.busy = true; render(true);
  try {
    const r = A.req
      ? await api("adminRequest", { token: S.user.token, kind: A.kind, item, note: f.reqnote })
      : await api("adminSave", { token: S.user.token, kind: A.kind, id: A.editId || undefined, item });
    if (r.ok) {
      const wasReq = A.req;
      A.form = null; A.busy = false; A.req = false; toast(t(wasReq ? "reqSent" : "saved"), 2000);
      render(); if (wasReq) loadAdminInbox(); else loadAll();
      return;
    }
    if (r.error === "auth") { signOut(); return; }
    if (r.error === "forbidden") refreshMe();
    A.err = admErr(r);
  } catch { A.err = t("err_generic"); }
  A.busy = false; render(true);
}
async function admSaveQuiz() {
  const A = S.adm, f = A.form;
  if (!f || A.busy) return;
  A.err = "";
  if (!f.clubs.length) { A.err = t("err_invalid_club"); render(true); return; }
  if (f.mode === "link") {
    if (!f.title.trim()) { A.err = t("err_invalid_title"); render(true); return; }
    if (!/^https:\/\/\S+$/i.test((f.url || "").trim())) { A.err = t("err_no_link"); render(true); return; }
    A.busy = true; render(true);
    try {
      const r = await api("adminSave", { token: S.user.token, kind: "resource", item: { club: f.clubs.join("+"), type: "quiz", title: f.title, description: "", url: f.url.trim(), lo: f.lo, date: "", grade: gradeStr(f) } });
      if (r.ok) { A.form = null; A.busy = false; quizDraft.clear(); toast(t("saved"), 2000); render(); loadAll(); return; }
      if (r.error === "auth") { signOut(); return; }
      if (r.error === "forbidden") refreshMe();
      A.err = admErr(r);
    } catch { A.err = t("err_generic"); }
    A.busy = false; render(true); return;
  }
  const okQ = f.questions.length && !f.questions.some((q) => q._up) && f.questions.every((q) => (q.q.trim() || q.img) && (qType(q) !== "mcq" || (q.options.filter((o) => o.trim()).length >= 2 && q.options[q.correct]?.trim())));
  if (!f.title.trim()) { A.err = t("err_invalid_title"); render(true); return; }
  if (!okQ) { A.err = t("err_invalid_questions"); render(true); return; }
  A.busy = true; render(true);
  try {
    const r = await api("adminQuizSave", { token: S.user.token, id: A.editId || undefined, item: { club: f.clubs.join("+"), title: f.title, lo: f.lo, grade: gradeStr(f), attempts: +f.attempts || 0, minutes: +f.minutes || 0, round: +f.round || 1, shuffle: f.shuffle || "", optional: !!f.optional, elective: !!f.elective, questions: f.questions.map(({ _up, ...q }) => ({ ...q, points: qPts(q) })) } });
    if (r.ok) { A.form = null; A.busy = false; quizDraft.clear(); toast(t("saved"), 2000); render(); loadAll(); return; }
    if (r.error === "auth") { signOut(); return; }
    if (r.error === "forbidden") refreshMe();
    A.err = admErr(r);
  } catch { A.err = t("err_generic"); }
  A.busy = false; render(true);
}
// Deleting a quiz asks in a small sheet whether the students' responses go too.
function quizDelChoice(title) {
  return new Promise((done) => {
    const d = document.createElement("div");
    d.id = "inst-sheet";
    d.innerHTML = `<div class="inst-back" data-qd="cancel"></div><div class="inst-sheet" role="dialog" aria-modal="true" aria-labelledby="qd-t"><div class="inst-grip"></div>
      <b id="qd-t" style="display:block;font-size:17px" dir="auto">${t("qdTitle")}</b><span dir="auto" style="display:block;font-size:14px;color:var(--muted);margin-top:4px">${esc(title)}</span>
      <p style="font-size:14px;line-height:1.5;margin:12px 0 0">${t("qdBody")}</p>
      <button class="btn danger" data-qd="all" style="display:block;width:100%;margin-top:16px">${t("qdAll")}</button>
      <button class="btn ghost" data-qd="quiz" style="display:block;width:100%;margin-top:10px">${t("qdQuiz")}</button>
      <button class="btn ghost" data-qd="cancel" style="display:block;width:100%;margin-top:10px">${t("cancel")}</button></div>`;
    const end = (v) => { d.remove(); document.removeEventListener("keydown", esc_); done(v); };
    const esc_ = (e) => { if (e.key === "Escape") end(null); };
    d.addEventListener("click", (e) => { const b = e.target.closest("[data-qd]"); if (b) end(b.dataset.qd === "cancel" ? null : b.dataset.qd); });
    document.addEventListener("keydown", esc_);
    document.body.appendChild(d);
    d.querySelector('[data-qd="quiz"]').focus();
  });
}
async function admDelete(kind, id) {
  let purge = false;
  if (kind === "quiz") {
    const choice = await quizDelChoice(S.quizzes.find((x) => x.qid === id)?.title || "");
    if (!choice) return;
    purge = choice === "all";
  } else if (!confirm(t("confirmDel"))) return;
  try {
    const r = await api("adminDelete", { token: S.user.token, kind, id, purge });
    if (r.ok) { toast(purge ? t("qdDone").replace("{n}", r.removed || 0) : t("deleted"), 2500); loadAll(); return; }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
// The file picker has no "accept" filter on purpose: a filter that lists images makes many Android phones open the
// photo picker (photos only) instead of the Files picker. The file type is checked here after the file is chosen.
const UPLOAD_EXTS = ["pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx", "png", "jpg", "jpeg", "txt", "mp4"];
const upClub = () => { const A = S.adm; const cs = A.form?.clubs || []; return cs.find((c) => myClubs().includes(c)) || cs.find((c) => c !== "all") || ""; };
const fmtMb = (n) => (n / 1048576).toFixed(n < 10485760 ? 1 : 0) + " MB";
function progressHtml() {
  const p = S.adm.prog; if (!p) return "";
  const col = clubColor(upClub());
  return `<div class="up ${p.phase}" id="up-card" style="--up:${col}" role="status" aria-live="polite"><div class="up-top"><span class="up-name">${p.phase === "done" ? "✓ " : "📎 "}${esc(p.name)}</span><b class="up-pct" id="up-pct"></b></div><div class="up-track"><i class="up-fill" id="up-fill"></i></div><small class="up-sub" id="up-sub"></small></div>`;
}
// updates the bar in place (no full re-render, so typing in the form is never interrupted)
function paintProg() {
  const p = S.adm?.prog, card = document.getElementById("up-card"); if (!p || !card) return;
  card.style.setProperty("--up", clubColor(upClub()));
  card.className = "up " + p.phase;
  const pct = Math.max(0, Math.min(100, Math.round(p.pct)));
  document.getElementById("up-fill").style.width = pct + "%";
  document.getElementById("up-pct").textContent = p.phase === "done" ? "100%" : p.phase === "save" ? "" : pct + "%";
  document.getElementById("up-sub").textContent = p.phase === "read" ? t("upPrep") : p.phase === "save" ? t("upSaving") : p.phase === "done" ? t("uploaded") : fmtMb(p.size);
}
function setProg(patch) { const A = S.adm; if (!A.prog) return; Object.assign(A.prog, patch); paintProg(); }
// A browser can only report real upload bytes with XHR upload listeners, but those force a CORS preflight that Apps Script
// rejects. So the request is a plain fetch and the percentage is an estimate that eases toward 95% until the server answers.
async function apiUpload(payload, onPct) {
  const t0 = Date.now(), tau = Math.max(3, (String(payload.data || "").length / 1048576) * 1.3) * 1000;
  const timer = setInterval(() => onPct(0.95 * (1 - Math.exp(-(Date.now() - t0) / tau))), 200);
  try { return await api(payload.action, payload); } finally { clearInterval(timer); }
}
async function admUpload(file) {
  const A = S.adm;
  if (!file || !A.form) return;
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!UPLOAD_EXTS.includes(ext)) { A.err = t("err_invalid_file") + " (" + UPLOAD_EXTS.join(", ") + ")"; A.prog = null; render(true); return; }
  if (file.size > MAX_MB * 1024 * 1024) { A.big = true; A.err = ""; A.prog = null; render(true); return; }
  A.err = ""; A.big = false; A.uploading = file.name; A.prog = { name: file.name, size: file.size, pct: 0, phase: "read" }; render(true); paintProg();
  try {
    const pct = (f) => setProg({ phase: "send", pct: f * 100 }), big = file.size > 10 * 1024 * 1024;
    const data = big ? "" : await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(",")[1] || ""); fr.onerror = () => rej(new Error("read")); fr.readAsDataURL(file); });
    setProg({ phase: "send", pct: 0 });
    const r = big ? await api("adminUpload", { name: file.name, file, club: upClub(), onPct: pct }) : await apiUpload({ action: "adminUpload", token: S.user.token, name: file.name, data, club: upClub() },
      pct);
    if (r.ok) { A.form.url = r.url; A.prog = { name: file.name, size: file.size, pct: 100, phase: "done" }; if (!A.form.title) A.form.title = r.name.replace(/\.[^.]+$/, ""); toast(t("uploaded"), 2000); }
    else if (r.error === "auth") { signOut(); return; }
    else { A.prog = null; A.err = admErr(r) + (r.detail ? " (" + r.detail + ")" : ""); }
  } catch { A.prog = null; A.err = t("err_generic"); }
  A.uploading = ""; render(true); paintProg();
}
// a picture for one question: uploaded to Drive like other files, then shown from there
async function qImgUpload(i, file) {
  const A = S.adm, q = A.form?.questions?.[i];
  if (!q || !file) return;
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!["png", "jpg", "jpeg"].includes(ext)) { A.err = t("qPicType"); render(true); return; }
  if (file.size > 8 * 1024 * 1024) { A.err = t("qPicBig"); render(true); return; }
  A.err = ""; q._up = true; q._pct = 0; render(true);
  const paint = (pct) => {
    q._pct = Math.max(q._pct || 0, Math.min(100, pct));
    const v = Math.round(q._pct), box = document.getElementById("qup-" + i);
    const f = document.getElementById("qup-fill-" + i), n = document.getElementById("qup-pct-" + i);
    if (f) f.style.width = q._pct + "%"; if (n) n.textContent = v + "%"; if (box) box.setAttribute("aria-valuenow", v);
  };
  try {
    const data = await new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onprogress = (e) => { if (e.lengthComputable) paint((e.loaded / e.total) * 10); }; // reading the picture: first 10%
      fr.onload = () => res(String(fr.result).split(",")[1] || ""); fr.onerror = () => rej(new Error("read")); fr.readAsDataURL(file);
    });
    const r = await apiUpload({ action: "adminUpload", token: S.user.token, name: file.name, data, club: upClub() }, (f) => paint(10 + f * 90));
    if (r.ok) { paint(100); await new Promise((ok) => setTimeout(ok, 350)); }
    const id = r.ok && /\/d\/([\w-]+)/.exec(r.url || "")?.[1];
    if (id) q.img = id;
    else if (r.error === "auth") { signOut(); return; }
    else A.err = admErr(r) + (r.detail ? " (" + r.detail + ")" : "");
  } catch { A.err = t("err_generic"); }
  q._up = false; render(true);
}
async function admDecide(id, ok) {
  try {
    const r = await api("adminDecide", { token: S.user.token, id, approve: ok });
    if (r.ok) { toast(t(ok ? "approvedOk" : "rejectedOk"), 2000); await loadAdminInbox(); if (ok) await loadAll(); return; }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
// an admin marks one written answer right (1) or wrong (0); pressing the same choice again clears it
async function qMark(i, k, v) {
  const R = S.adm.qres, x = R?.list[i];
  if (!x || !x.rid) { toast(t("err_generic"), 2500); return; }
  const before = { ...(x.marks || {}) }, val = x.marks?.[k] === v ? null : v;
  x.marks = { ...(x.marks || {}) }; if (val === null) delete x.marks[k]; else x.marks[k] = val;
  render(true);
  try {
    const r = await api("adminQuizMark", { token: S.user.token, id: R.qid, rid: x.rid, marks: { [k]: val } });
    if (r.ok) { x.score = r.score; x.marks = r.marks || x.marks; x.pending = r.pending; render(true); return; }
    if (r.error === "auth") { signOut(); return; }
    x.marks = before; toast(admErr(r), 3000);
  } catch { x.marks = before; toast(t("err_generic"), 3000); }
  render(true);
}
async function admQuizResults(it) {
  const A = S.adm;
  A.qres = { state: "loading", title: it.title, list: [] }; render();
  try {
    const r = await api("adminQuizResults", { token: S.user.token, id: it.qid });
    const all = r.results || [];
    A.qres = r.ok ? { state: "ok", qid: it.qid, title: it.title, all, group: "student", list: all.filter((x) => x.kind === "student"), questions: r.questions || [], open: -1, view: "people" } : { state: "error", title: it.title, list: [] };
    if (r.error === "auth") { signOut(); return; }
  } catch { A.qres = { state: "error", title: it.title, list: [] }; }
  render(true);
}

async function admOpens(id, title) {
  const A = S.adm;
  A.opens = { state: "loading", title, list: [], total: 0, people: 0 }; render();
  try {
    const r = await api("adminOpens", { token: S.user.token, id });
    if (r.error === "auth") { signOut(); return; }
    A.opens = r.ok ? { state: "ok", title: r.title || title, list: r.opens || [], total: r.total || 0, people: r.people || 0 } : { state: "error", title, list: [], total: 0, people: 0 };
  } catch { A.opens = { state: "error", title, list: [], total: 0, people: 0 }; }
  render(true);
}
async function loadOpenCounts() {
  if (!CFG.API_URL || !isAdmin()) return;
  try {
    const r = await api("adminOpenCounts", { token: S.user.token });
    if (r.ok) { S.adm.ocnt = r.counts || {}; if (S.tab === "admin" && !document.activeElement?.closest?.("input,textarea,select")) render(true); }
  } catch {}
}
async function loadAdminInbox() {
  if (!CFG.API_URL || !isAdmin()) return;
  const A = S.adm;
  if (!A.inbox.list.length) { A.inbox.state = "loading"; if (S.tab === "admin") render(true); }
  try {
    loadOpenCounts();
    const r = await api("adminInbox", { token: S.user.token });
    if (r.ok) { A.inbox = { state: "ok", list: r.messages || [] }; A.reqs = r.requests || []; }
    else if (r.error === "auth") { signOut(); return; }
    else { A.inbox = { state: "error", list: [] }; if (r.error === "forbidden") refreshMe(); }
  } catch { A.inbox = { state: "error", list: A.inbox.list }; }
  // do not redraw while the admin is typing, it would drop the keyboard
  if (!document.activeElement?.closest?.("[data-ar],[data-af],[data-aq]")) render(true);
}
async function admReply(id) {
  const A = S.adm, m = A.inbox.list.find((x) => x.id === id);
  const txt = String(A.drafts[id] ?? m?.reply ?? "").trim();
  if (!txt) { toast(t("err_empty"), 2000); return; }
  try {
    const r = await api("adminReply", { token: S.user.token, id, reply: txt });
    if (r.ok) { delete A.drafts[id]; toast(t("saved"), 2000); await loadAdminInbox(); return; }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
async function loadUsers() {
  if (!CFG.API_URL || !isSuper()) return;
  const A = S.adm;
  if (!A.users.list.length) { A.users.state = "loading"; render(true); }
  try {
    const r = await api("adminUsers", { token: S.user.token });
    if (r.ok) { A.users = { state: "ok", list: r.users || [] }; A.old = (r.old || []).filter((u) => { const x = parseRoleStr(u.role); return x.super || x.clubs.length; }); }
    else if (r.error === "auth") { signOut(); return; }
    else A.users = { state: "error", list: [] };
  } catch { A.users = { state: "error", list: A.users.list }; }
  render(true);
}
async function admResetPw(username) {
  if (!confirm(t("confirmReset") + "\n" + username)) return;
  try {
    const r = await api("adminResetPassword", { token: S.user.token, username });
    if (r.ok) { S.adm.pwShown = { username: r.username, password: r.password }; render(true); document.querySelector("main")?.scrollTo?.(0, 0); return; }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
async function admDeleteUser(username) {
  if (!confirm(t("confirmDelete") + "\n" + username)) return;
  try {
    const r = await api("adminDeleteUser", { token: S.user.token, username });
    if (r.ok) { S.adm.users.list = S.adm.users.list.filter((x) => x.username !== username); toast(t("userDeleted"), 2200); render(true); return; }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
async function admSaveRole() {
  const A = S.adm, e = A.roleEdit;
  if (!e) return;
  const role = e.super ? "super" : e.clubs.join("+");
  if (role && !e.super && !e.perms.length) { toast(t("err_need_perm"), 3500); return; }
  try {
    const r = await api("adminSetRole", { token: S.user.token, username: e.username, role, perms: e.perms });
    if (r.ok) { const u = A.users.list.find((x) => x.username === e.username); if (u) { u.role = role; u.perms = e.super ? PERMS : role ? [...e.perms] : []; } A.roleEdit = null; toast(t("roleSaved"), 2000); render(true); return; }
    if (r.error === "auth") { signOut(); return; }
    toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}

const clubBoxes = (f, pool, withAll) => [...(withAll ? [{ id: "all", label: t("fAll") }] : []), ...pool.map((c) => ({ id: c.id, label: t(c.id) }))]
  .map((c) => `<label class="chk"><input type="checkbox" data-afc="${esc(c.id)}"${f.clubs.includes(c.id) ? " checked" : ""}>${esc(c.label)}</label>`).join("");
const gradeBoxes = (f) => [{ id: "all", label: t("fAllGrades") }, ...GRADES.map((g) => ({ id: g, label: gradeName(g) }))]
  .map((c) => `<label class="chk"><input type="checkbox" data-afg="${esc(c.id)}"${(f.grades || []).includes(c.id) ? " checked" : ""}>${esc(c.label)}</label>`).join("");
const clubPool = () => (S.adm.req || isSuper() ? CLUB_LIST : CLUB_LIST.filter((c) => myClubs().includes(c.id)));

function adminForm() {
  const A = S.adm, f = A.form;
  if (A.kind === "quiz") return quizForm();
  const ev = A.kind === "event";
  const boxes = clubBoxes(f, clubPool(), isSuper() && !A.req);
  const inp = (name, label, type, extra) => `<label for="af-${name}">${label}</label><input id="af-${name}" data-af="${name}" type="${type || "text"}" value="${esc(f[name])}" ${type === "date" || type === "time" ? "" : 'dir="auto"'} ${extra || ""}>`;
  const types = Object.keys(TYPE_KEY).filter((k) => k !== "quiz" || f.type === "quiz").map((k) => `<option value="${k}"${f.type === k ? " selected" : ""}>${esc(t(TYPE_KEY[k]))}</option>`).join("");
  const fields = ev
    ? inp("title", t("fTitle"), "text", 'required maxlength="120"') + inp("date", t("fDate"), "date", "required") + inp("time", t("fTime"), "time") + inp("place", t("fPlace"), "text", 'maxlength="80"') + inp("note", t("fNote"), "text", 'maxlength="200"')
    : `<label for="af-type">${t("fType")}</label><select id="af-type" data-af="type">${types}</select>`
      + inp("title", t("fTitle"), "text", 'required maxlength="120"')
      + `<label>${t("uploadFile")}</label><input id="af-file" class="vh" type="file" data-af-file><label class="btn ghost filebtn" for="af-file">📎 ${t("chooseFile")}</label>`
      + `<p class="note" style="text-align:start;padding:0">${t("fileTypesHint")}</p>`
      + progressHtml()
      + `<div class="chips" style="margin-top:8px"><label class="chk"><input type="checkbox" data-abig="1"${A.big ? " checked" : ""}>${t("bigBox")}</label></div>`
      + (A.big ? `<div class="warn" style="text-align:start"><b>${t("bigTitle")}</b><ol style="margin:8px 0 0;padding-inline-start:20px"><li>${t("bigS1")}</li><li>${t("bigS2")}</li><li>${t("bigS3")}</li></ol></div>` + inp("url", t("pasteLink"), "url", 'dir="ltr" placeholder="https://drive.google.com/…"') : "")
      + inp("description", t("fDesc"), "text", 'maxlength="300"') + inp("credit", t("fCredit"), "text", `maxlength="60" placeholder="${esc(t("fCreditPh"))}"`) + inp("lo", t("fLo"), "text", 'maxlength="80"') + inp("date", t("fDateOpt"), "date");
  const reqExtra = A.req ? `<p class="note" style="text-align:start">${t("reqHint")}</p>` : "";
  const reqNote = A.req ? inp("reqnote", t("reqNote"), "text", 'maxlength="300"') : "";
  const head = A.req ? t(ev ? "reqEvent" : "reqMat") : t(ev ? "fhEvent" : "fhRes");
  return `<h2>${head}</h2>
  <form id="adm-form" class="form">${reqExtra}<label>${t("fClubs")}</label><div class="checks">${boxes}</div><label>${t("fGrades")}</label><div class="checks">${gradeBoxes(f)}</div>${fields}${reqNote}
    ${A.err ? `<div class="warn" role="alert">${esc(A.err)}</div>` : ""}
    <button class="btn" type="submit"${A.busy || A.uploading ? " disabled" : ""}>${A.busy ? t("saving") : t(A.req ? "reqSend" : "save")}</button>
    <button class="btn ghost" type="button" data-adm="cancel">${t("cancel")}</button></form>`;
}
function quizForm() {
  const A = S.adm, f = A.form;
  const boxes = clubBoxes(f, clubPool(), isSuper());
  const secHead = (q, i) => { // a named part of the quiz: shown before its first question
    const prev = f.questions[i - 1];
    if (!q.section || (prev && prev.section === q.section)) return "";
    return `<div class="sec-head"><span aria-hidden="true">📂</span><input data-asec="${i}" value="${esc(q.section)}" maxlength="60" dir="auto" placeholder="${esc(t("secNamePh"))}" aria-label="${esc(t("secNameLbl"))}"><button type="button" class="mini" data-adm="sec-q" data-qi="${i}">${t("secAddQ")}</button><button type="button" class="mini danger" data-adm="sec-del" data-qi="${i}" aria-label="${esc(t("secDel"))}">×</button></div>`;
  };
  const qs = f.questions.map((q, i) => secHead(q, i) + (() => {
    const ty = qType(q);
    const types = [["mcq", t("qtMcq")], ["short", t("qtShort")], ["long", t("qtLong")]].map(([v, l]) => `<option value="${v}"${ty === v ? " selected" : ""}>${l}</option>`).join("");
    const pic = q.img
      ? `<div class="q-pic">${qImgHtml(q)}<button type="button" class="mini danger" data-adm="q-img-del" data-qi="${i}">${t("qPicRemove")}</button></div>`
      : q._up
        ? `<div class="q-up" role="progressbar" aria-label="${esc(t("qPicUploading"))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(q._pct || 0)}" id="qup-${i}"><div class="q-up-top"><span>🖼️ ${t(q._pct >= 100 ? "uploaded" : "qPicUploading")}</span><b id="qup-pct-${i}" dir="ltr">${Math.round(q._pct || 0)}%</b></div><div class="q-up-bar"><div class="q-up-fill" id="qup-fill-${i}" style="width:${q._pct || 0}%"></div></div></div>`
        : `<label class="btn ghost q-pick" style="margin:0">🖼️ ${t("qPicAdd")}<input type="file" accept="image/png,image/jpeg" data-aq-img="${i}" hidden></label>`;
    const body = ty === "mcq"
      ? `${q.options.map((o, j) => `<div class="qrow"><input type="radio" name="qc-${i}" data-aq="correct" data-qi="${i}" value="${j}"${q.correct === j ? " checked" : ""} aria-label="${esc(t("correctMark"))}"><input class="qo" data-aq="opt" data-qi="${i}" data-oj="${j}" value="${esc(o)}" maxlength="300" dir="auto" placeholder="${esc(t("option"))} ${j + 1}">${q.options.length > 2 ? `<button type="button" class="mini" data-adm="opt-del" data-qi="${i}" data-oj="${j}" aria-label="${esc(t("del"))}">×</button>` : ""}</div>`).join("")}
    ${q.options.length < 6 ? `<button type="button" class="mini" data-adm="opt-add" data-qi="${i}">${t("addOption")}</button>` : ""}
    <input data-aq="explain" data-qi="${i}" value="${esc(q.explain || "")}" maxlength="1000" dir="auto" placeholder="${esc(t("explainLbl"))}">`
      : `<div class="q-prev">${ty === "long" ? `<div class="q-prev-box tall">${t("qtLongPrev")}</div>` : `<div class="q-prev-box">${t("qtShortPrev")}</div>`}</div>
    <input data-aq="model" data-qi="${i}" value="${esc(q.model || "")}" maxlength="1000" dir="auto" placeholder="${esc(t("qModel"))}">
    <p class="note" style="text-align:start;padding:0;margin:0">${t("qWrittenNote")}</p>`;
    return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>${t("question")} ${i + 1}</b>${f.questions.length > 1 ? `<button type="button" class="mini danger" data-adm="q-del" data-qi="${i}">${t("del")}</button>` : ""}</div>
    <div class="q-meta"><div><label class="q-lbl" for="qt-${i}">${t("qTypeLbl")}</label><select id="qt-${i}" data-aq-type="${i}">${types}</select></div>
    <div class="q-pts"><label class="q-lbl" for="qp-${i}">${t("qPoints")}</label><input id="qp-${i}" type="number" inputmode="numeric" min="1" max="100" step="1" data-aq="points" data-qi="${i}" value="${qPts(q)}"></div></div>
    <textarea class="ta" data-aq="q" data-qi="${i}" rows="${Math.min(8, Math.max(2, Math.ceil((q.q || "").length / 45)))}" maxlength="2000" dir="auto" placeholder="${esc(t(q.img ? "qTextOpt" : "question"))}">${esc(q.q)}</textarea><small class="q-cnt" id="qc-${i}">${(q.q || "").length} / 2000</small>
    ${pic}
    ${body}</div>`;
  })()).join("");
  const comp = f.clubs.includes(COMP);
  const link = f.mode === "link" && !comp;
  const modeSeg = A.editId || comp ? "" : `<div class="seg" role="group" aria-label="${esc(t("fhQuiz"))}">${[["questions", "qzModeQ"], ["link", "qzModeLink"]].map(([m, k]) => `<button type="button" data-adm="qmode" data-v="${m}" class="${f.mode === m ? "on" : ""}" aria-pressed="${f.mode === m}">${t(k)}</button>`).join("")}</div>`;
  const mins = [0, 5, 10, 15, 20, 30, 45, 60, 90, 120]; if (!mins.includes(+f.minutes)) mins.push(+f.minutes);
  const minSel = `<label for="af-minutes">${t("fMinutes")}</label><select id="af-minutes" data-af="minutes">${mins.sort((a, b) => a - b).map((m) => `<option value="${m}"${+f.minutes === m ? " selected" : ""}>${m ? `${m} ${t("minWord")}` : t("minNone")}</option>`).join("")}</select><p class="note" style="text-align:start;padding:0">${t("minutesHint")}</p>`;
  if (link) return `<h2>${t("fhQuiz")}</h2>
  <form id="adm-form" class="form">${modeSeg}<label>${t("fClubs")}</label><div class="checks">${boxes}</div><label>${t("fGrades")}</label><div class="checks">${gradeBoxes(f)}</div>
    <label for="af-title">${t("fTitle")}</label><input id="af-title" data-af="title" value="${esc(f.title)}" required maxlength="120" dir="auto">
    <label for="af-url">${t("fQuizLink")}</label><input id="af-url" data-af="url" type="url" value="${esc(f.url)}" dir="ltr" placeholder="https://forms.gle/…" required>
    <p class="note" style="text-align:start;padding:0">${t("quizLinkHint")}</p>
    <label for="af-lo">${t("fLo")}</label><input id="af-lo" data-af="lo" value="${esc(f.lo)}" maxlength="80" dir="auto">
    ${A.err ? `<div class="warn" role="alert">${esc(A.err)}</div>` : ""}
    <button class="btn" type="submit"${A.busy ? " disabled" : ""}>${A.busy ? t("saving") : t("save")}</button>
    <button class="btn ghost" type="button" data-adm="cancel">${t("cancel")}</button></form>`;
  return `<h2>${comp ? "🏆 " + t("compAddQuiz") : t("fhQuiz")}</h2>
  <form id="adm-form" class="form">${modeSeg}${comp ? `<div class="warn" role="note" style="margin:0">${t("compFormNote")}</div><label for="af-round">${t("roundLbl")}</label><select id="af-round" data-af="round">${[1, 2, 3].map((n) => `<option value="${n}"${+f.round === n ? " selected" : ""}>${t("roundN").replace("{n}", n)}</option>`).join("")}</select>
    <label class="chk elec"><input type="checkbox" data-elec${f.elective ? " checked" : ""}> 🌐 ${t("elecLbl")}</label>` : `<label>${t("fClubs")}</label><div class="checks">${boxes}</div><label>${t("fGrades")}</label><div class="checks">${gradeBoxes(f)}</div>`}
    <label for="af-title">${t("fTitle")}</label><input id="af-title" data-af="title" value="${esc(f.title)}" required maxlength="120" dir="auto">
    ${comp ? "" : `<label for="af-lo">${t("fLo")}</label><input id="af-lo" data-af="lo" value="${esc(f.lo)}" maxlength="80" dir="auto">`}
    ${minSel}
    <label for="af-attempts">${t("attemptsLbl")}</label><select id="af-attempts" data-af="attempts">${[["0", t("attemptsUnl")], ["1", "1"], ["2", "2"], ["3", "3"]].map(([v, l]) => `<option value="${v}"${String(f.attempts) === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>
    <div class="shuf"><b>🔀 ${t("shufTitle")}</b>
      <label class="chk"><input type="checkbox" data-shuf="q"${f.shuffle ? " checked" : ""}> ${t("shufQ")}</label>
      <label class="chk"><input type="checkbox" data-shuf="a"${f.shuffle === "qa" ? " checked" : ""}${f.shuffle ? "" : " disabled"}> ${t("shufA")}</label>
      <small>${t("shufHint")}</small></div>
    <div class="shuf"><b>✅ ${t("optTitle")}</b>
      <label class="chk"><input type="radio" name="qopt" data-qopt="0"${f.optional ? "" : " checked"}> ${t("optReq")}</label>
      <label class="chk"><input type="radio" name="qopt" data-qopt="1"${f.optional ? " checked" : ""}> ${t("optOpt")}</label></div>
    ${qs}
    <p class="note" style="text-align:start;padding:0" id="q-total">${t("qTotal").replace("{n}", f.questions.reduce((a, q) => a + qPts(q), 0))}</p>
    ${f.questions.length < 100 ? `<div class="grid"><button type="button" class="btn ghost" data-adm="q-add" style="margin:0">${t("addQuestion")}</button><button type="button" class="btn ghost" data-adm="sec-add" style="margin:0">📂 ${t("secAdd")}</button></div>` : ""}
    ${A.err ? `<div class="warn" role="alert">${esc(A.err)}</div>` : ""}
    <button class="btn" type="submit"${A.busy ? " disabled" : ""}>${A.busy ? t("saving") : t("save")}</button>
    <button class="btn ghost" type="button" data-adm="cancel">${t("cancel")}</button></form>`;
}

const reqStatus = (s) => t(s === "pending" ? "pending" : s === "approved" ? "approved" : "rejected");
function reqTile(rq, canDecide) {
  const it = rq.item || {};
  const meta = [t(rq.kind === "event" ? "fhEvent" : "fhRes"), clubsLabel({ clubs: parseClubs(rq.clubs) }), it.date, it.time].filter(Boolean).join(" · ");
  return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap"><b dir="auto">${esc(it.title || "")}</b><span class="badge ${rq.status === "approved" ? "ok" : rq.status === "rejected" ? "no" : ""}">${reqStatus(rq.status)}</span></div>
    <span dir="auto" style="font-size:13px;color:var(--muted)">${esc(meta)}</span>
    ${canDecide ? `<span style="font-size:13px;color:var(--muted)">${t("by")}: ${esc(rq.byName)}${rq.by ? ` (@${esc(rq.by)})` : ""}</span>${rq.item?.url ? `<button class="mini" style="align-self:flex-start" data-view="${esc(rq.item.url)}" data-title="${esc(it.title || "")}">${t("caView")}</button>` : ""}` : ""}
    ${rq.note ? `<div dir="auto" style="font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere">${esc(rq.note)}</div>` : ""}
    ${canDecide && rq.status === "pending" ? `<div class="row-actions"><button class="mini primary" data-adm="decide" data-id="${esc(rq.id)}" data-ok="1">${t("approve")}</button><button class="mini danger" data-adm="decide" data-id="${esc(rq.id)}" data-ok="0">${t("reject")}</button></div>` : ""}</div>`;
}
function admRequests() {
  const list = S.adm.reqs;
  return list.map((r) => reqTile(r, true)).join("") || `<p class="note">${t("noRequests")}</p>`;
}

// The results file the old app downloads: 10 fixed columns, then one column per quiz. Read by position, so both languages work.
function archiveRows(text) {
  const rows = csvRows(text), un = (v) => String(v ?? "").replace(/^="?|"(?=\s*\*?\s*$)/g, "").trim(), num = (v) => Number(un(v)) || 0;
  const head = (rows[0] || []).map((h) => h.trim()), netMax = Number(/\/\s*(\d+(?:\.\d+)?)\s*$/.exec(head[6] || "")?.[1]) || 0;
  if (head.length < 11) return null;
  const teams = rows.slice(1).filter((x) => (x[1] || "").trim()).map((x) => ({ team: x[1].trim().slice(0, 80), lang: x[2]?.trim() || "", leader: x[3]?.trim() || "", members: (x[4] || "").split(" / ").map((m) => m.trim()).filter(Boolean),
    net: num(x[6]), netMax: netMax || num(x[8]), points: num(x[7]), max: num(x[8]), // column 5 holds phone numbers: left out on purpose
    results: head.slice(10).map((quiz, i) => { const m = /(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/.exec(un(x[10 + i])); return m ? { quiz, score: +m[1], total: +m[2] } : null; }).filter(Boolean) }));
  return teams.length && teams.some((x) => x.results.length) ? teams : null;
}
async function archiveLoad() {
  const A = S.adm; A.arch = { state: "loading", teams: [], quizzes: [], by: A.arch?.by || "net" };
  try {
    const r = await api("compAdmin");
    if (r.error === "auth") { signOut(); return; }
    A.arch = { ...A.arch, ...(r.ok ? { state: "ok", teams: r.teams, quizzes: r.quizzes } : { state: "error" }) };
    if (r.error === "forbidden") refreshMe();
  } catch { A.arch.state = "error"; }
  render(true);
}
async function archiveSet(data) {
  try {
    const r = await api("compSet", data);
    if (r.ok) { S.comp = r.comp; toast(t("saved"), 1800); }
    else if (r.error === "auth") { signOut(); return; }
    else toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
  render(true);
}
async function archiveImport(file) {
  if (!file) return;
  try {
    const teams = archiveRows(await file.text()), had = S.adm.arch?.teams.length || 0;
    if (!teams) { toast(t("caBad"), 3500); return; }
    if (had && !confirm(t("caAsk").replace("{n}", had))) return;
    const r = await api("compImport", { teams });
    if (r.ok) { toast(t("caImported").replace("{n}", r.count), 3000); archiveLoad(); }
    else if (r.error === "auth") signOut();
    else toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
// Shows one competition quiz with its answers, or opens a copy of it in the quiz editor for a club
async function archiveQuiz(id, copy) {
  const A = S.adm;
  try {
    const r = await api("adminQuizGet", { id });
    if (r.error === "auth") { signOut(); return; }
    if (!r.ok) { toast(admErr(r), 3000); return; }
    if (!copy) { A.archQ = r.quiz; render(); return; }
    if (quizDraft.offer("")) return;
    const q = r.quiz; A.kind = "quiz"; A.editId = ""; A.req = false; A.err = "";
    A.form = { round: "1", clubs: isSuper() ? [] : myClubs().slice(0, 1), title: q.title, lo: "", grades: ["all"], attempts: "0", minutes: "0", mode: "questions", url: "", shuffle: q.shuffle || "", optional: false, elective: false, questions: q.questions.map((x) => ({ ...newQ(qType(x)), ...x, options: [...(x.options || [])] })) };
    render(); toast(t("caCopied"), 4500);
  } catch { toast(t("err_generic"), 3000); }
}
const archiveScores = (x) => x.results.map((q) => `<div class="tres-row"><div class="grow"><b dir="auto">${esc(q.quiz)}</b></div><span class="badge ok"><bdi dir="ltr">${q.score}/${q.total}</bdi></span></div>`).join("");
function admArchive() {
  const A = S.adm, R = A.arch, nf = new Intl.NumberFormat(locale());
  if (!R) { setTimeout(archiveLoad, 0); return skel(); }
  if (R.state === "loading") return skel();
  if (R.state === "error") return `<div class="warn">${t("supportErr")}</div><button class="btn ghost" data-adm="arch-load">↻ ${t("refresh")}</button>`;
  if (A.archQ) return `<button class="btn ghost" data-adm="arch-close" style="margin:0">${t("back")}</button><h2 dir="auto">${esc(A.archQ.title)}</h2>${A.archQ.questions.map((q, i) => `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:6px"><b dir="auto" style="white-space:pre-wrap">${nf.format(i + 1)}. ${esc(q.q)}</b>${q.img ? `<img src="${esc(qImg(q.img, 800))}" alt="" loading="lazy" style="max-width:100%;border-radius:10px">` : ""}${(q.options || []).map((o, j) => `<span dir="auto" style="font-size:14px${j === q.correct ? ";font-weight:700" : ";color:var(--muted)"}">${j === q.correct ? "✓ " : ""}${esc(o)}</span>`).join("")}</div>`).join("")}`;
  const net = R.by !== "total", val = (x) => +(net ? x.net : x.points), list = [...R.teams].sort((a, b) => val(b) - val(a) || a.team.localeCompare(b.team));
  const row = (x) => { const place = 1 + list.filter((y) => val(y) > val(x)).length, key = "ar-" + x.team, open = !!S.open[key];
    return `<button class="card rank${place <= 3 ? " top" : ""}" data-lo="${esc(key)}" data-open="${open ? "1" : "0"}" aria-expanded="${open}"><span class="rk">${["🥇", "🥈", "🥉"][place - 1] || nf.format(place)}</span><div class="grow"><b dir="auto">${esc(x.team)}</b><span dir="auto">${x.leader ? "⭐ " + esc(x.leader) : ""}${x.lang ? " · " + esc(x.lang) : ""}</span></div><div class="pts-box"><b class="pts" dir="ltr">${nf.format(val(x))}<small>/${nf.format(net ? x.net_max : x.max)}</small></b></div></button>
      ${open ? `<div class="my-res"><span dir="auto" style="font-size:13px;color:var(--muted)">${x.members.map(esc).join(" · ")}</span>${archiveScores(x)}</div>` : ""}`; };
  const pick = isSuper() ? `<label class="btn ghost filebtn" for="arch-file" style="margin:8px 0">📄 ${t(R.teams.length ? "caReplace" : "caImport")}</label><input id="arch-file" class="vh" type="file" accept=".csv,text/csv" data-arch-file><p class="note" style="text-align:start;padding:0">${t("caNoteAdmin")}</p>` : "";
  return `${isSuper() ? `<div class="card comp-set"><div class="grow"><b>${t("caShow")}</b><span>${t(S.comp?.on ? "caShowYes" : "caShowNo")}</span></div><button class="switch-btn${S.comp?.on ? " on" : ""}" data-adm="arch-show" role="switch" aria-checked="${!!S.comp?.on}" aria-label="${t("caShow")}"></button></div>` : ""}
  <h2>🏆 ${t("caRank")}${R.teams.length ? ` (${nf.format(R.teams.length)})` : ""}</h2>
  ${R.teams.length ? `<div class="seg" role="group"><button data-adm="arch-by" data-v="net" class="${net ? "on" : ""}">${t("rankNet")}</button><button data-adm="arch-by" data-v="total" class="${net ? "" : "on"}">${t("rankTotal")}</button></div>${list.map(row).join("")}` : `<p class="note" style="text-align:start;padding:0">${isSuper() ? t("caNoTeams") : t("nothingYet")}</p>`}${pick}
  <h2>📝 ${t("caQuizzes")} (${nf.format(R.quizzes.length)})</h2>
  ${R.quizzes.map((q) => `<div class="card" style="flex-wrap:wrap"><div class="grow" style="flex:1 1 150px"><b dir="auto">${esc(q.title)}</b><span>${q.count} ${t("questionsWord")}${q.elective ? " · 🌐 " + t("elecShort") : ""}</span></div><div class="row-actions"><button class="mini" data-adm="arch-q" data-id="${esc(q.id)}">${t("caView")}</button>${can("quizzes") ? `<button class="mini" data-adm="arch-copy" data-id="${esc(q.id)}">${t("caCopy")}</button>` : ""}</div></div>`).join("") || `<p class="note">${t("nothingYet")}</p>`}`;
}
async function compSet(data) {
  const A = S.adm; A.compBusy = true; render(true);
  try {
    const r = await api("adminCompSet", { token: S.user.token, ...data });
    if (r.ok) { S.comp = r.comp; S.compAt = Date.now(); toast(t("saved"), 1800); }
    else if (r.error === "auth") { signOut(); return; }
    else toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
  A.compBusy = false; render(true);
}
async function compRank() {
  const A = S.adm;
  A.crank = { state: "loading", list: [], round: A.crank?.round || "0", by: A.crank?.by || "net", max: 0 }; render();
  try {
    const r = await api("adminCompRanking", { token: S.user.token, round: +(A.crank?.round || 0), by: A.crank?.by || "net" });
    if (r.error === "auth") { signOut(); return; }
    A.crank = r.ok ? { state: "ok", list: r.list || [], max: r.max || 0, maxNet: r.maxNet || 0, electives: r.electives || 0, round: A.crank.round, by: A.crank.by } : { ...A.crank, state: "error" };
  } catch { A.crank = { ...A.crank, state: "error" }; }
  render(true);
}
// Download all results as a spreadsheet file (CSV opens in Excel and Google Sheets; Arabic kept with a BOM)
async function compDownload() {
  const A = S.adm;
  if (A.dlBusy) return;
  A.dlBusy = true; render(true);
  try {
    const [tr, rk] = await Promise.all([api("adminCompTeams", { token: S.user.token }), api("adminCompRanking", { token: S.user.token, round: 0, by: "net" })]);
    if (tr.error === "auth" || rk.error === "auth") { signOut(); return; }
    if (!tr.ok || !rk.ok) throw new Error("load");
    const teams = tr.teams || [], qs = compQuizzes().slice().sort((a, b) => (a.round || 1) - (b.round || 1) || a.title.localeCompare(b.title));
    const byKey = {}; teams.forEach((tm) => { byKey[normName(tm.name)] = tm; });
    const txt = (v) => (v ? `="${String(v).replace(/"/g, "")}"` : ""); // keeps 0100… and 7/10 as typed (Excel would turn them into a number or a date)
    const cell = (v) => { const x = String(v ?? ""); return /[",\n\r]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
    const head = [t("dlPlace"), t("dlTeam"), t("dlLang"), t("dlLeader"), t("dlMembers"), t("dlPhones"), t("rankNet") + (rk.maxNet ? ` /${rk.maxNet}` : ""), t("rankTotal"), t("dlOutOf"), t("dlToMark"),
      ...qs.map((q) => `${t("roundN").replace("{n}", q.round || 1)} - ${q.title}${q.elective ? " (" + t("elecShort") + ")" : ""}`)];
    const rows = (rk.list || []).map((x, i) => {
      const tm = byKey[normName(x.team)] || { members: [], results: [] };
      return [i + 1, x.team, x.lang || tm.lang || "", x.leader || "", tm.members.map((m) => m.name).join(" / "), txt(tm.members.map((m) => m.phone).filter(Boolean).join(" / ")), x.net ?? x.points, x.points, x.max || rk.max || "", x.pending || 0,
        ...qs.map((q) => { const r = (tm.results || []).find((z) => z.qid === q.qid); return r ? txt(`${r.correct}/${r.total}`) + (r.kept ? " *" : "") : "-"; })];
    });
    const csv = "\ufeff" + [head, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = `${(S.comp?.name || "competition").replace(/[\\/:*?"<>|]+/g, "")} - ${t("dlFile")} ${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(t("dlDone"), 2500);
  } catch { toast(t("err_generic"), 3000); }
  A.dlBusy = false; render(true);
}
// Net = without the optional subjects (French, Deutsch...), so teams that chose different languages compare fairly
function rankPts(R, x, nf) {
  const net = R.by !== "total", big = net ? x.net ?? x.points : x.points, max = net ? R.maxNet : x.max || R.max;
  const sub = R.electives ? `<small class="pts-sub">${net ? `${t("rankTotal")} ${nf.format(x.points)}/${nf.format(x.max || R.max)}` : `${t("rankNet")} ${nf.format(x.net ?? x.points)}/${nf.format(R.maxNet)}`}${x.elective ? ` · 🌐 ${nf.format(x.elective)}` : ""}${x.lang ? ` · ${esc(x.lang)}` : ""}</small>` : "";
  return `<div class="pts-box"><b class="pts" dir="ltr">${nf.format(big)}${max ? `<small>/${nf.format(max)}</small>` : ""}</b>${sub}</div>`;
}
function compRankScreen() {
  const R = S.adm.crank, nf = new Intl.NumberFormat(locale());
  const medal = (i) => ["🥇", "🥈", "🥉"][i] || nf.format(i + 1);
  const body = R.state === "loading" ? skel() : R.state === "error" ? `<div class="warn">${t("supportErr")}</div>`
    : R.list.map((x, i) => `<div class="card rank${i < 3 ? " top" : ""}"><span class="rk">${medal(i)}</span><div class="grow"><b dir="auto">${esc(x.team)}</b><span dir="auto">${x.leader ? "⭐ " + esc(x.leader) + " · " : ""}${t("teamMembersN").replace("{n}", nf.format(x.members))} · ${t("compDoneN").replace("{n}", nf.format(x.done))}${x.pending ? " · " + t("qaToMark").replace("{n}", x.pending) : ""}</span></div>${rankPts(R, x, nf)}</div>`).join("") || `<p class="note">${t("noAttempts")}</p>`;
  const seg = `<div class="seg" role="group">${[["0", t("allRounds")], ["1", t("roundN").replace("{n}", 1)], ["2", t("roundN").replace("{n}", 2)], ["3", t("roundN").replace("{n}", 3)]].map(([v, l]) => `<button data-adm="crank-r" data-v="${v}" class="${String(R.round) === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const seg2 = `<div class="seg" role="group" aria-label="${esc(t("rankBy"))}">${[["net", "🎯 " + t("rankNetLong")], ["total", "Σ " + t("rankTotalLong")]].map(([v, l]) => `<button data-adm="crank-by" data-v="${v}" class="${(R.by || "net") === v ? "on" : ""}" aria-pressed="${(R.by || "net") === v}">${l}</button>`).join("")}</div>`;
  const elecNote = R.state === "ok" && !R.electives ? `<p class="note" style="text-align:start;padding:0">🌐 ${t("rankNoElec")}</p>` : "";
  return `<button class="btn ghost" data-adm="crank-close" style="margin:0">${t("back")}</button><h2>🏆 ${t("compRanking")}</h2>${seg}${seg2}<button class="btn ghost" data-adm="comp-dl" style="margin:0"${S.adm.dlBusy ? " disabled" : ""}>⬇️ ${S.adm.dlBusy ? t("dlBusy") : t("dlBtn")}</button><p class="note" style="text-align:start;padding:0">${t((R.by || "net") === "net" ? "rankNetNote" : "compRankNote")}</p>${elecNote}${body}`;
}
// How many teams there are (shown on the Competition tab and on the Teams page)
const isFormU = (u) => String(u || "").startsWith("form:"); // from the form, no app account yet
const teamStats = (list) => { const st = { teams: list.length, students: 0, waiting: 0 }; list.forEach((tm) => { st.students += tm.members.length; st.waiting += tm.members.filter((m) => isFormU(m.username)).length; }); return st; };
function teamStatsBox(list) {
  const st = teamStats(list), nf = new Intl.NumberFormat(locale());
  const cell = (n, l) => `<div class="tstat"><b>${nf.format(n)}</b><span>${l}</span></div>`;
  return `<div class="tstats">${cell(st.teams, t("tsTeams"))}${cell(st.students, t("tsStudents"))}${cell(st.waiting, t("tsWaiting"))}</div>`;
}
let teamCountBusy = false;
async function teamCountLoad() { // quietly, for the number on the Competition tab
  if (teamCountBusy || S.adm.tlist) return; teamCountBusy = true;
  try { const r = await api("adminCompTeams", { token: S.user.token }); S.adm.tlist = r.ok ? r.teams || [] : []; render(true); } catch {}
  teamCountBusy = false;
}
// Search teams by team name, member name, username or phone
const teamFindText = (tm) => normName([tm.name, tm.lang, ...tm.members.flatMap((m) => [m.name, isFormU(m.username) ? "" : m.username, m.phone])].join(" "));
const teamMatch = (tm, q) => { const w = normName(q || "").split(" ").filter(Boolean); if (!w.length) return true; const h = teamFindText(tm); return w.every((x) => h.includes(x)); };
document.addEventListener("input", (e) => { const x = e.target.closest?.("[data-xt]"); if (x && S.adm?.xt && x.type !== "checkbox") S.adm.xt[x.dataset.xt] = x.value; });
document.addEventListener("input", (e) => {
  const el = e.target.closest?.("[data-tsearch]");
  if (!el || !S.adm) return;
  S.adm.tq = el.value;
  const w = normName(el.value).split(" ").filter(Boolean);
  let n = 0;
  document.querySelectorAll(".team-item").forEach((c) => { const ok = w.every((x) => c.dataset.find.includes(x)); c.hidden = !ok; if (ok) n++; });
  const cnt = document.getElementById("tsearch-n"), none = document.getElementById("tsearch-none");
  if (cnt) { cnt.hidden = !w.length; cnt.textContent = t("tSearchN").replace("{n}", new Intl.NumberFormat(locale()).format(n)); }
  if (none) none.hidden = !(w.length && !n);
});
// What the team sent in the competition (one answer per quiz, from whichever member sent it)
function teamResultsBox(tm) {
  const rs = tm.results || [], nf = new Intl.NumberFormat(locale()), gr = tm.grants || {}, qs = compQuizzes();
  const sc = (a, b) => `<bdi dir="ltr">${a}/${b}</bdi>`; // like the other scores in the app: 7/10
  const pts = rs.reduce((a, x) => a + x.correct, 0), tot = rs.reduce((a, x) => a + x.total, 0);
  const netPts = rs.filter((x) => !x.elective).reduce((a, x) => a + x.correct, 0), netTot = rs.filter((x) => !x.elective).reduce((a, x) => a + x.total, 0), hasElec = rs.some((x) => x.elective);
  const row = (q) => {
    const x = rs.find((r) => r.qid === q.qid), g = gr[q.qid];
    const info = x ? `${t("tresBy").replace("{n}", `<bdi>${esc(x.by)}</bdi>`)} — ${esc(joinedAt(x.time))}${x.status === "timed_out" ? " — ⏱ " + t("tresLate") : ""}${x.kept ? " — 🕘 " + t("keptNote") : ""}` : t("tqNotSent");
    const right = g ? `<span class="badge grant">🔓 ${t("tqOpenLeft").replace("{m}", nf.format(Math.ceil(g / 60)))}</span><button class="mini danger" data-adm="tq-close" data-name="${esc(tm.name)}" data-id="${esc(q.qid)}" data-v="${esc(q.title)}">${t("xtStop")}</button>`
      : `${x ? `<span class="badge ok">${sc(x.correct, x.total)}</span>${x.pending ? `<span class="badge">${t("tresPending").replace("{n}", nf.format(x.pending))}</span>` : ""}` : ""}<button class="mini" data-adm="tq-open" data-name="${esc(tm.name)}" data-id="${esc(q.qid)}" data-v="${esc(q.title)}" data-sent="${x ? 1 : ""}">🔓 ${t("tqOpen")}</button>`;
    const old = (tm.old || []).filter((o) => o.qid === q.qid && !o.used).map((o) => `<div class="tres-old"><span>🕘 ${t("oldLbl")}: ${t("tresBy").replace("{n}", `<bdi>${esc(o.by)}</bdi>`)} — ${esc(joinedAt(o.time))}</span><span class="tres-sc" style="flex-direction:row"><span class="badge"><bdi dir="ltr">${o.correct}/${o.total}</bdi></span>${o.pending ? `<span class="badge">${t("tresPending").replace("{n}", nf.format(o.pending))}</span>` : ""}</span></div>`).join("");
    return `<div class="tres-row"><div class="grow"><b dir="auto">${esc(q.title)}${q.elective ? ` <small>🌐 ${t("elecShort")}</small>` : ""}</b><small>${info}</small></div><div class="tres-sc">${right}</div></div>${old}`;
  };
  const rounds = [...new Set(qs.map((q) => q.round || 1))].sort();
  return `<div class="tres"><div class="tres-head"><b>📊 ${t("tresTitle")}</b><span>${hasElec ? `<span class="badge ok">🎯 ${t("rankNet")} ${sc(netPts, netTot)}</span> ` : ""}<span class="badge${hasElec ? "" : " ok"}">${hasElec ? "Σ " : ""}${sc(pts, tot)}</span></span></div>${qs.length ? rounds.map((n) => `<small class="tres-round">${t("roundN").replace("{n}", n)}</small>${qs.filter((q) => (q.round || 1) === n).map(row).join("")}`).join("") : `<small>${t("compNone")}</small>`}</div>`;
}
async function compQuizOpen(name, qid, title, minutes, el) {
  const A = S.adm; if (el) el.disabled = true;
  try {
    const r = await api("adminCompQuizOpen", { token: S.user.token, name, qid, minutes });
    if (r.error === "auth") { signOut(); return; }
    if (!r.ok) { if (el) el.disabled = false; toast(admErr(r), 3000); return; }
    A.cteams = { state: "ok", list: r.teams || [] }; A.tlist = r.teams || [];
    toast(minutes ? t("tqOpened").replace("{q}", title).replace("{n}", name).replace("{m}", minutes) : t("tqClosed"), 4000); render(true);
  } catch { if (el) el.disabled = false; toast(t("err_generic"), 3000); }
}
// Extra time for one team: reopen a round just for them (their own clock), optionally letting them re-send its quizzes
function teamExtraBox(tm) {
  const A = S.adm, ex = tm.extra || {}, nf = new Intl.NumberFormat(locale());
  const on = Object.keys(ex).map((n) => `<div class="xt-on"><span class="grow">⏱ ${t("xtOn").replace("{r}", n).replace("{m}", nf.format(Math.ceil(ex[n] / 60)))}</span><button class="mini danger" data-adm="xt-stop" data-name="${esc(tm.name)}" data-v="${n}">${t("xtStop")}</button></div>`).join("");
  if (A.xt?.name !== tm.name) return `${on}<button class="mini" data-adm="xt-open" data-name="${esc(tm.name)}" style="align-self:flex-start">⏱ ${t("xtBtn")}</button>`;
  const x = A.xt;
  return `${on}<div class="xt-form"><b>⏱ ${t("xtTitle").replace("{n}", esc(tm.name))}</b>
    <div class="xt-row"><label>${t("xtRound")}<select data-xt="round">${[1, 2, 3].map((n) => `<option value="${n}"${+x.round === n ? " selected" : ""}>${t("roundN").replace("{n}", n)}</option>`).join("")}</select></label>
    <label>${t("xtMin")}<input data-xt="minutes" type="number" inputmode="numeric" min="1" max="300" value="${esc(x.minutes)}"></label></div>
    <label class="chk"><input type="checkbox" data-xt="redo"${x.redo ? " checked" : ""}> ${t("xtRedo")}</label>
    <small>${t("xtHint")}</small>
    <div class="row-actions" style="justify-content:flex-start"><button class="mini primary" data-adm="xt-go" data-name="${esc(tm.name)}"${x.busy ? " disabled" : ""}>▶ ${t("xtGo")}</button><button class="mini" data-adm="xt-cancel">${t("cancel")}</button></div></div>`;
}
async function compTeamTime(name, round, minutes, redo) {
  const A = S.adm;
  try {
    const r = await api("adminCompTeamTime", { token: S.user.token, name, round, minutes, redo });
    if (r.error === "auth") { signOut(); return; }
    if (!r.ok) { if (A.xt) A.xt.busy = false; toast(admErr(r), 3000); render(true); return; }
    A.xt = null; A.cteams = { state: "ok", list: r.teams || [] }; A.tlist = r.teams || [];
    toast(minutes ? t("xtDone").replace("{n}", name) + (r.undone ? " " + t("xtUndone").replace("{n}", r.undone) : "") : t("xtStopped"), 3500); render(true);
  } catch { if (A.xt) A.xt.busy = false; toast(t("err_generic"), 3000); render(true); }
}
async function compReopen(name, qid, title, el) {
  const A = S.adm; el.disabled = true;
  try {
    const r = await api("adminCompReopen", { token: S.user.token, name, qid });
    if (r.error === "auth") { signOut(); return; }
    if (!r.ok) { el.disabled = false; toast(admErr(r), 3000); return; }
    A.cteams = { state: "ok", list: r.teams || [] }; A.tlist = r.teams || []; toast(t("reopenDone").replace("{q}", title).replace("{n}", name), 4000); render(true);
  } catch { el.disabled = false; toast(t("err_generic"), 3000); }
}
async function compDeleteTeam(name) {
  if (!confirm(t("teamDeleteQ").replace("{n}", name))) return;
  const A = S.adm;
  try {
    const r = await api("adminCompDeleteTeam", { token: S.user.token, name });
    if (r.error === "auth") { signOut(); return; }
    if (!r.ok) { toast(admErr(r), 3000); return; }
    A.cteams = { state: "ok", list: r.teams || [] }; A.tlist = r.teams || []; toast(t("teamDeleted"), 2000); render(true);
  } catch { toast(t("err_generic"), 3000); }
}
async function compRename(old) {
  const name = (prompt(t("teamRenameQ").replace("{n}", old), old) || "").trim();
  if (!name || name === old) return;
  const A = S.adm;
  try {
    const r = await api("adminCompRename", { token: S.user.token, old, name });
    if (r.error === "auth") { signOut(); return; }
    if (!r.ok) { toast(r.error === "team_exists" ? t("teamRenExists") : admErr(r), 3500); return; }
    A.cteams = { state: "ok", list: r.teams || [] }; A.tlist = r.teams || []; toast(t("saved"), 1800); render(true);
  } catch { toast(t("err_generic"), 3000); }
}
async function compTeams(removeUser) {
  const A = S.adm;
  A.cteams = { state: A.cteams?.state === "ok" ? "ok" : "loading", list: A.cteams?.list || [] }; render(true);
  try {
    const r = await api(removeUser ? "adminCompRemove" : "adminCompTeams", { token: S.user.token, username: removeUser });
    if (r.error === "auth") { signOut(); return; }
    A.cteams = r.ok ? { state: "ok", list: r.teams || [] } : { ...A.cteams, state: "error" };
    if (r.ok) A.tlist = r.teams || [];
  } catch { A.cteams = { ...A.cteams, state: "error" }; }
  render(true);
}
// ---- import teams from the application form (Microsoft Forms → Excel → copy → paste here) ----
function parseTable(text) { // tab-separated (copied from Excel) or comma-separated; handles "quoted, cells"
  const sep = text.includes("\t") ? "\t" : ",", rows = [[]];
  let cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"' && cell === "") q = true;
    else if (ch === sep) { rows[rows.length - 1].push(cell.trim()); cell = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; rows[rows.length - 1].push(cell.trim()); cell = ""; rows.push([]); }
    else cell += ch;
  }
  rows[rows.length - 1].push(cell.trim());
  return rows.filter((r) => r.some((c) => c));
}
const normName = (v) => String(v || "").toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\p{L}\p{N}@._-]+/gu, " ").trim();
function matchAccount(raw) { // the form has the person's name (or app username): find their account
  const users = S.adm.users.list.filter((u) => !parseRoleStr(u.role).super && !parseRoleStr(u.role).clubs.length);
  const v = normName(raw).replace(/^@/, "");
  if (!v) return { username: "", how: "empty", options: [] };
  const byUser = users.find((u) => u.username.toLowerCase() === v);
  if (byUser) return { username: byUser.username, how: "username", options: [] };
  const exact = users.filter((u) => normName(u.name) === v);
  if (exact.length === 1) return { username: exact[0].username, how: "name", options: [] };
  return { username: "", how: exact.length ? "many" : "none", options: [] }; // linked later, when they sign up with this name
}
function impRead() {
  const A = S.adm, rows = parseTable(A.cimp.text || "");
  if (rows.length < 2) { A.cimp.err = t("impNoRows"); render(true); return; }
  const head = rows[0].map((h) => h.toLowerCase());
  const col = (re) => head.findIndex((h) => re.test(h));
  const teamC = col(/team name|اسم الفريق/), langC = col(/language|لغة/);
  const ord = ["first", "second", "third", "fourth", "fifth"], arOrd = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس"];
  const mem = ord.map((o, i) => ({ name: col(new RegExp(`${o} member name|العضو ${arOrd[i]}.*اسم|اسم العضو ${arOrd[i]}`)), phone: col(new RegExp(`${o} member (number|phone|whatsapp)|رقم العضو ${arOrd[i]}`)) })).filter((m) => m.name >= 0);
  if (teamC < 0 || !mem.length) { A.cimp.err = t("impNoHeader"); render(true); return; }
  A.cimp.teams = rows.slice(1).map((r) => ({
    team: r[teamC] || "", lang: langC >= 0 ? r[langC] || "" : "", on: true,
    members: mem.map((m) => ({ form: r[m.name] || "", phone: m.phone >= 0 ? r[m.phone] || "" : "", ...matchAccount(r[m.name]) })).filter((m) => m.form),
  })).filter((x) => x.team);
  A.cimp.err = ""; A.cimp.step = "check"; render();
}
async function impSave() {
  const A = S.adm, I = A.cimp;
  const teams = I.teams.filter((x) => x.on).map((x) => ({ team: x.team, lang: x.lang, members: x.members.map((m) => ({ name: m.form, username: m.username, phone: m.phone })) }));
  I.busy = true; render(true);
  try {
    const r = await api("adminCompImport", { token: S.user.token, teams });
    if (r.error === "auth") { signOut(); return; }
    if (!r.ok) { I.busy = false; I.err = admErr(r); render(true); return; }
    I.result = r; I.step = "done"; I.busy = false; A.cteams = { state: "ok", list: r.teams || [] }; A.tlist = r.teams || [];
  } catch { I.busy = false; I.err = t("err_generic"); }
  render();
}
function compImportScreen() {
  const I = S.adm.cimp, back = `<button class="btn ghost" data-adm="cimp-close" style="margin:0">${t("back")}</button>`;
  const err = I.err ? `<div class="warn" role="alert">${esc(I.err)}</div>` : "";
  if (I.step === "paste") return `${back}<h2>📥 ${t("impBtn")}</h2>
    <ol class="imp-steps"><li>${t("impS1")}</li><li>${t("impS2")}</li><li>${t("impS3")}</li></ol>
    <textarea id="imp-text" class="ta" rows="8" dir="auto" placeholder="${esc(t("impPh"))}" style="width:100%;box-sizing:border-box">${esc(I.text)}</textarea>${err}
    <button class="btn" data-adm="cimp-read"${S.adm.users.state === "loading" ? " disabled" : ""}>${t("impRead")}</button>`;
  if (I.step === "done") {
    const R = I.result, why = (x) => t("impWhy_" + x.why).replace("{u}", x.who || "");
    return `${back}<div class="big-done"><div aria-hidden="true">✅</div><b>${t("impDone").replace("{n}", R.created)}</b>${R.waiting ? `<span>${t("impDoneWait").replace("{n}", R.waiting)}</span>` : ""}${R.skipped.length ? `<span>${t("impSkipped").replace("{n}", R.skipped.length)}</span>` : ""}</div>
    ${R.skipped.map((x) => `<div class="card"><span class="ico" aria-hidden="true">⚠️</span><div class="grow"><b dir="auto">${esc(x.team)}</b><span>${esc(why(x))}</span></div></div>`).join("")}
    <button class="btn ghost" data-adm="cimp-back">${t("impAgain")}</button>`;
  }
  const okAll = I.teams.filter((x) => x.on).length;
  const tag = (m) => m.username ? `<span class="imp-ok">✓ ${t("impHas")}</span>` : `<span class="imp-wait">⏳ ${t("impWait")}</span>`;
  const cards = I.teams.map((x, ti) => `<div class="lo imp-team${x.on ? "" : " off"}"><label class="imp-head"><input type="checkbox" data-impon="${ti}"${x.on ? " checked" : ""}> <b dir="auto">👥 ${esc(x.team)}</b>${x.lang ? ` <small class="badge">${esc(x.lang)}</small>` : ""}</label>
    ${x.members.map((m, mi) => `<div class="imp-m"><span class="imp-name" dir="auto">${mi === 0 ? "⭐ " : ""}${esc(m.form)}${m.phone ? ` <small dir="ltr">📱 ${esc(m.phone)}</small>` : ""}</span>
      <span class="imp-acc">${tag(m)}</span></div>`).join("")}</div>`).join("");
  return `${back}<h2>📥 ${t("impCheck")}</h2><p class="note" style="text-align:start;padding:0">${t("impCheckHint")}</p>${teamStatsBox(I.teams.filter((x) => x.on).map((x) => ({ members: x.members.map((m) => ({ username: m.username || "form:" })) })))}${cards}${err}
    <div class="grid"><button class="btn ghost" data-adm="cimp-back" style="margin:0">${t("impEdit")}</button><button class="btn gold" data-adm="cimp-save" style="margin:0"${I.busy || !okAll ? " disabled" : ""}>${I.busy ? t("saving") : t("impCreate").replace("{n}", okAll)}</button></div>`;
}
function compTeamsScreen() {
  const R = S.adm.cteams, nf = new Intl.NumberFormat(locale());
  const body = R.state === "loading" ? skel() : R.state === "error" ? `<div class="warn">${t("supportErr")}</div>`
    : R.list.map((tm) => `<div class="lo team-item" data-find="${esc(teamFindText(tm))}"${teamMatch(tm, S.adm.tq) ? "" : " hidden"} style="padding:14px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b dir="auto">👥 ${esc(tm.name)}${tm.lang ? ` <small class="badge">${esc(tm.lang)}</small>` : ""}</b><span class="badge${tm.leader ? "" : " no"}">${tm.leader ? t("teamMembersN").replace("{n}", nf.format(tm.members.length)) : t("teamNoLeader")}</span></div>
      <div class="row-actions" style="justify-content:flex-start"><button class="mini" data-adm="cteam-ren" data-name="${esc(tm.name)}">✏️ ${t("teamRename")}</button><button class="mini danger" data-adm="cteam-del" data-name="${esc(tm.name)}">🗑 ${t("teamDelete")}</button></div>
      ${tm.members.map((m) => `<div class="tm-row"><span dir="auto">${m.leader ? "⭐ " : ""}${esc(m.name)} <small dir="${isFormU(m.username) ? "auto" : "ltr"}">${isFormU(m.username) ? "⏳ " + t("impWait") : "@" + esc(m.username)}${m.phone ? ` · <span dir="ltr">📱 ${esc(m.phone)}</span>` : ""}</small></span><button class="mini danger" data-adm="cteam-rm" data-u="${esc(m.username)}" data-name="${esc(m.name)}">${t("teamRemove")}</button></div>`).join("")}${teamExtraBox(tm)}${teamResultsBox(tm)}</div>`).join("") || `<p class="note">${t("teamsNone")}</p>`;
  return `<button class="btn ghost" data-adm="cteams-close" style="margin:0">${t("back")}</button><h2>👥 ${t("teamsBtn")}</h2>
  ${R.state === "ok" ? teamStatsBox(R.list) : ""}
  ${R.state === "ok" && R.list.length ? `<div class="tsearch"><span aria-hidden="true">🔍</span><input id="tsearch" data-tsearch type="search" dir="auto" value="${esc(S.adm.tq || "")}" placeholder="${esc(t("tSearchPh"))}" aria-label="${esc(t("tSearchPh"))}" autocomplete="off"></div><p class="note" id="tsearch-n" style="text-align:start;padding:0;margin:0"${S.adm.tq ? "" : " hidden"}>${t("tSearchN").replace("{n}", nf.format(R.list.filter((tm) => teamMatch(tm, S.adm.tq)).length))}</p><p class="note" id="tsearch-none"${S.adm.tq && !R.list.some((tm) => teamMatch(tm, S.adm.tq)) ? "" : " hidden"}>${t("tSearchNone")}</p>` : ""}
  <button class="btn gold" data-adm="cimp">📥 ${t("impBtn")}</button>
  <p class="note" style="text-align:start;padding:0">${t("teamsAdminHint")}</p>${body}`;
}
function admContent() {
  const A = S.adm;
  const evs = S.events.filter((e) => e.id && canManage(e)).sort((a, b) => b.date - a.date).slice(0, 40);
  const res = recentFirst(S.resources.filter((r) => r.id && canManage(r))).slice(0, 40);
  const qzs = S.quizzes.filter((q) => canManage(q) && !isCompQ(q)).slice(0, 40); // competition quizzes live in their own tab
  const legacy = isSuper() && (S.events.some((e) => !e.id) || S.resources.some((r) => !r.id && !r.native));
  const btn = (act, kind, id, label, cls) => `<button class="mini${cls ? " " + cls : ""}" data-adm="${act}" data-kind="${kind}" data-id="${esc(id)}">${label}</button>`;
  const evRow = (e) => `<div class="card" style="flex-wrap:wrap"><div class="grow"><b dir="auto">${esc(e.title)}</b><span dir="auto">${esc([shortDate(e.date), e.time, clubsLabel(e), gradesLabel(e)].filter(Boolean).join(" · "))}</span></div><div class="row-actions">${btn("edit", "event", e.id, t("edit"))}${btn("del", "event", e.id, t("del"), "danger")}</div></div>`;
  const resRow = (r) => `<div class="card" style="flex-wrap:wrap"><div class="grow" style="flex:1 1 150px"><b dir="auto">${esc(r.title)}</b><span dir="auto">${esc([t(TYPE_KEY[r.type] || "refs"), clubsLabel(r), gradesLabel(r), shortDate(r.date)].filter(Boolean).join(" · "))}</span></div><div class="row-actions">${btn("opens", "resource", r.id, `${t("opens")}${A.ocnt[r.id] ? " · " + A.ocnt[r.id].n : ""}`)}${btn("edit", "resource", r.id, t("edit"))}${btn("del", "resource", r.id, t("del"), "danger")}</div></div>`;
  const qzRow = (q) => `<div class="card" style="flex-wrap:wrap"><div class="grow" style="flex:1 1 200px"><b dir="auto">${esc(q.title)}</b><span dir="auto">${esc([`${q.count} ${t("questionsWord")}`, clubsLabel(q), gradesLabel(q), q.locked ? "🔒 " + t("qLocked") : ""].filter(Boolean).join(" · "))}</span></div><div class="row-actions">${!can("quizzes") ? "" : `<button class="mini${q.locked ? " lock-on" : ""}" data-adm="qlock" data-id="${esc(q.qid)}" aria-pressed="${q.locked}">${q.locked ? "🔓 " + t("qUnlock") : "🔒 " + t("qLock")}</button>`}${can("quizzes") ? btn("qedit", "quiz", q.qid, t("edit")) : ""}${can("results") ? btn("qres", "quiz", q.qid, t("results")) : ""}${can("quizzes") ? btn("del", "quiz", q.qid, t("del"), "danger") : ""}</div></div>`;
  const shared = isSuper() ? "" : `<h2>${t("reqTitle")}</h2><p class="note" style="text-align:start;padding:0">${t("reqHint")}</p>
    <div class="grid"><button class="btn ghost" data-adm="add" data-kind="event" data-req="1" style="margin:0">${t("reqEvent")}</button><button class="btn ghost" data-adm="add" data-kind="resource" data-req="1" style="margin:0">${t("reqMat")}</button></div>
    ${A.reqs.length ? `<h2>${t("myRequests")}</h2>${A.reqs.map((r) => reqTile(r, false)).join("")}` : ""}`;
  return `${legacy ? `<div class="warn">${t("legacyNote")}</div>` : ""}
  <div class="adm-add">${can("content") ? `<button class="btn" data-adm="add" data-kind="event">${t("addEvent")}</button><button class="btn" data-adm="add" data-kind="resource">${t("addResource")}</button>` : ""}${can("quizzes") ? `<button class="btn" data-adm="add" data-kind="quiz">${t("addQuiz")}</button>` : ""}</div>
  ${can("content") ? `<h2>${t("evSection")}</h2>${evs.map(evRow).join("") || `<p class="note">${t("nothingYet")}</p>`}
  <h2>${t("resSection")}</h2>${res.map(resRow).join("") || `<p class="note">${t("nothingYet")}</p>`}` : ""}
  ${can("quizzes") || can("results") ? `<h2>${t("qSection")}</h2>${qzs.map(qzRow).join("") || `<p class="note">${t("nothingYet")}</p>`}` : ""}
  ${can("content") ? shared : ""}`;
}
function opensScreen() {
  const R = S.adm.opens;
  const rows = R.list.map((x) => { const d = new Date(x.when); return `<div class="card"><div class="grow"><b dir="auto">${esc(x.name)}</b><span dir="auto">${esc(x.kind === "visitor" ? x.school || t("visitor") : x.username ? "@" + x.username : x.school)}${x.grade ? " · G" + esc(x.grade) : ""}${!isNaN(d) ? " · " + esc(new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(d)) : ""}</span></div>${x.times > 1 ? `<span class="badge" dir="ltr">×${x.times}</span>` : ""}</div>`; }).join("");
  const sum = R.state === "ok" ? `<p class="note" style="text-align:start;padding:0">${t("opensSum").replace("{n}", R.total).replace("{p}", R.people)}</p>` : "";
  return `<button class="btn ghost" data-adm="opens-close" style="margin:0">${t("back")}</button><h2 dir="auto">${esc(R.title)}</h2>${sum}${R.state === "loading" ? `${skel()}` : R.state === "error" ? `<div class="warn">${t("supportErr")}</div>` : rows || `<p class="note">${t("noOpens")}</p>`}`;
}
function qresScreen() {
  const R = S.adm.qres, Q = R.questions || [];
  const when = (w) => { const d = new Date(w); return isNaN(d) ? "" : new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(d); };
  const letter = (k) => String.fromCharCode(65 + k);
  const answersOf = (x, i) => Q.map((q, k) => {
    if (qType(q) !== "mcq") {
      const txt = Array.isArray(x.answers) ? String(x.answers[k] ?? "") : "", m = x.marks?.[k];
      const cls = m === 1 ? "ok" : m === 0 ? "no" : "wait";
      return `<div class="qa ${cls}"><b dir="auto">${k + 1}. ${esc(q.q)} <small class="q-ptag">${t(qPts(q) === 1 ? "qPt1" : "qPtN").replace("{n}", qPts(q))}</small></b>${q.img ? `<img class="q-img sm" src="${esc(qImg(q.img, 600))}" alt="">` : ""}
      <span dir="auto" class="qa-text">${txt.trim() ? esc(txt) : `<i>${t("qaNone")}</i>`}</span>
      ${q.model ? `<span dir="auto" class="qa-model">${t("qModelShort")}: ${esc(q.model)}</span>` : ""}
      ${txt.trim() ? `<div class="qa-mark"><button class="mini${m === 1 ? " on-ok" : ""}" data-adm="qmark" data-i="${i}" data-k="${k}" data-v="1">✓ ${t("qaMarkRight")}</button><button class="mini${m === 0 ? " on-no" : ""}" data-adm="qmark" data-i="${i}" data-k="${k}" data-v="0">✗ ${t("qaMarkWrong")}</button></div>` : ""}</div>`;
    }
    const p = Array.isArray(x.answers) ? Number(x.answers[k]) : NaN;
    const none = isNaN(p) || p < 0, ok = !none && p === q.correct;
    return `<div class="qa ${ok ? "ok" : "no"}"><b dir="auto">${k + 1}. ${esc(q.q)}</b>
      <span dir="auto">${t("qaPicked")}: ${none ? `<i>${t("qaNone")}</i>` : `${letter(p)}) ${esc(q.options[p] ?? "")}`} ${ok ? "✓" : "✗"}</span>
      ${ok ? "" : `<span dir="auto" class="qa-right">${t("qaRight")}: ${letter(q.correct)}) ${esc(q.options[q.correct] ?? "")}</span>`}</div>`;
  }).join("");
  const people = R.list.map((x, i) => {
    const open = R.open === i, has = Array.isArray(x.answers) && Q.length;
    const head = `<div class="grow"><b dir="auto">${esc(x.name)}</b><span dir="auto">${esc(x.kind === "visitor" ? x.school || t("visitor") : x.username ? "@" + x.username : x.school)}${when(x.when) ? " · " + esc(when(x.when)) : ""}</span></div>${x.reopened ? `<span class="badge">🕘 ${t("oldReopened")}</span>` : x.cancelled ? `<span class="badge no">${t("qzCancelled")}</span>` : x.timedOut ? `<span class="badge no">${t("qaLate")}</span>` : ""}${x.pending ? `<span class="badge wait">${t("qaToMark").replace("{n}", x.pending)}</span>` : ""}<span class="badge" dir="ltr">${esc(x.score)}</span>`;
    if (!has) return `<div class="card">${head}</div>`;
    return `<div class="qres-item"><button class="card" data-adm="qres-pick" data-i="${i}" aria-expanded="${open}">${head}<span class="chev" aria-hidden="true">${open ? "▴" : "▾"}</span></button>${open ? `<div class="qa-list">${answersOf(x, i)}</div>` : ""}</div>`;
  }).join("");
  // per question: how many students picked each option
  const done = R.list.filter((x) => Array.isArray(x.answers));
  const perQ = Q.map((q, k) => {
    if (qType(q) !== "mcq") {
      const right = done.filter((x) => x.marks?.[k] === 1).length, wrong = done.filter((x) => x.marks?.[k] === 0).length;
      const wait = done.filter((x) => x.marks?.[k] === undefined && String(x.answers[k] ?? "").trim()).length;
      return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:6px"><b dir="auto">${k + 1}. ${esc(q.q)}</b><span style="font-size:12px;color:var(--muted)">${t(qType(q) === "long" ? "qtLong" : "qtShort")}</span>
        <div class="qa-bar ok"><span>✓ ${t("qaMarkRight")}</span><b>${right}</b></div><div class="qa-bar"><span>✗ ${t("qaMarkWrong")}</span><b>${wrong}</b></div>${wait ? `<div class="qa-bar"><span>${t("qzPendingOne")}</span><b>${wait}</b></div>` : ""}</div>`;
    }
    const cnt = q.options.map(() => 0); let none = 0;
    done.forEach((x) => { const p = Number(x.answers[k]); if (isNaN(p) || p < 0 || p >= cnt.length) none++; else cnt[p]++; });
    const right = cnt[q.correct] || 0;
    return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:6px"><b dir="auto">${k + 1}. ${esc(q.q)}</b><span style="font-size:12px;color:var(--muted)">${t("qaRightCount").replace("{n}", right).replace("{t}", done.length)}</span>
      ${q.options.map((o, m) => o ? `<div class="qa-bar${m === q.correct ? " ok" : ""}"><span dir="auto">${letter(m)}) ${esc(o)}${m === q.correct ? " ✓" : ""}</span><b>${cnt[m]}</b></div>` : "").join("")}${none ? `<div class="qa-bar"><span><i>${t("qaNone")}</i></span><b>${none}</b></div>` : ""}</div>`;
  }).join("");
  const seg = Q.length && done.length ? `<div class="seg" style="margin:10px 0"><button class="${R.view !== "questions" ? "on" : ""}" data-adm="qres-view" data-v="people">${t("qaByStudent")}</button><button class="${R.view === "questions" ? "on" : ""}" data-adm="qres-view" data-v="questions">${t("qaByQuestion")}</button></div>` : "";
  const hint = seg && R.view !== "questions" ? `<p class="note" style="text-align:start;padding:0">${t("qaTap")}</p>` : "";
  const body = R.view === "questions" && seg ? perQ : (people || `<p class="note">${t("noAttempts")}</p>`) ;
  const nOf = (g) => (R.all || []).filter((x) => x.kind === g).length;
  const groups = R.state === "ok" ? `<div class="seg" role="group" style="margin:10px 0">${["student", "visitor"].map((g) => `<button class="${R.group === g ? "on" : ""}" aria-pressed="${R.group === g}" data-adm="qres-group" data-v="${g}">${g === "student" ? "STEM Assiut" : t("visitors")} (${nOf(g)})</button>`).join("")}</div>` : "";
  return `<button class="btn ghost" data-adm="qres-close" style="margin:0">${t("back")}</button><h2 dir="auto">${esc(R.title)}</h2>${groups}${R.state === "loading" ? `${skel()}` : R.state === "error" ? `<div class="warn">${t("supportErr")}</div>` : seg + hint + body}`;
}
function admMsgTile(m) {
  const d = new Date(m.when);
  const when = m.when && !isNaN(d) ? new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short" }).format(d) : "";
  const val = S.adm.drafts[m.id] ?? m.reply;
  return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b dir="auto" style="font-size:14px">${esc(m.name)}</b><span dir="ltr" style="font-size:12px;color:var(--muted)">@${esc(m.username)}</span>${m.club ? `<span class="badge">${esc(clubName(m.club))}</span>` : ""}<span style="font-size:12px;color:var(--muted)">${esc(when)}</span></div>
    <div dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px">${esc(m.message)}</div>
    <textarea class="ta" data-ar="${esc(m.id)}" rows="3" maxlength="1000" placeholder="${esc(t("replyPh"))}" dir="auto">${esc(val)}</textarea>
    <div style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span class="badge">${m.reply ? t("answered") : t("waiting")}</span><button class="mini primary" data-adm="reply" data-id="${esc(m.id)}">${m.reply ? t("updateReply") : t("sendReply")}</button></div></div>`;
}
function admInbox() {
  const I = S.adm.inbox;
  if ((I.state === "loading" || I.state === "idle") && !I.list.length) return `${skel()}`;
  if (I.state === "error") return `<div class="warn">${t("supportErr")}</div>`;
  const f = S.adm.inboxF || "all";
  const keys = ["all", ...new Set(I.list.map((m) => m.club || ""))];
  const open = (k) => I.list.filter((m) => !m.reply && (k === "all" || (m.club || "") === k)).length;
  const label = (k) => (k === "all" ? t("allMsgs") : k === "" ? t("supGeneralShort") : clubInfo(k) ? t(k) : k);
  const chips = keys.length > 2 ? `<div class="chips" role="group">${keys.map((k) => `<button class="chip${f === k ? " on" : ""}" data-adm="inbox-f" data-v="${esc(k)}">${esc(label(k))}${open(k) ? ` <b>${open(k)}</b>` : ""}</button>`).join("")}</div>` : "";
  const note = isSuper() ? `<p class="note" style="text-align:start;padding:0">${t("msgsSuperNote")}</p>` : `<p class="note" style="text-align:start;padding:0">${t("msgsClubNote")}</p>`;
  const list = I.list.filter((m) => f === "all" || (m.club || "") === f).sort((a, b) => (!!a.reply - !!b.reply) || (a.when < b.when ? 1 : -1));
  return note + chips + (list.map(admMsgTile).join("") || `<p class="note">${t("noMsgs")}</p>`) + oldMsgsHtml();
}
// The Support sheet of the old app, kept for the main admin to read. Columns are found by their names.
const OLD_COLS = {
  message: ["message", "msg", "text", "question", "الرسالة", "الرساله", "رسالة"], reply: ["reply", "answer", "response", "adminreply", "الرد", "رد"],
  name: ["name", "fullname", "studentname", "student", "الاسم", "اسم"], username: ["username", "user", "account", "اسمالمستخدم"],
  club: ["club", "clubs", "clubid", "النادي"], sent: ["timestamp", "date", "time", "when", "createdat", "created", "sentat", "sent", "التاريخ"],
};
function oldMsgRows(text) {
  const rows = csvRows(text), head = (rows[0] || []).map((h) => h.toLowerCase().replace(/[^a-z\u0600-\u06FF]/g, "")), at = {};
  for (const k in OLD_COLS) at[k] = OLD_COLS[k].map((n) => head.indexOf(n)).find((i) => i >= 0) ?? -1;
  if (at.message < 0) return { head: (rows[0] || []).join(" , ").slice(0, 200) };
  return { list: rows.slice(1).map((x) => Object.fromEntries(Object.keys(at).map((k) => [k, at[k] < 0 ? "" : String(x[at[k]] ?? "").trim()]))).filter((m) => m.message) };
}
async function oldMsgsLoad() {
  const A = S.adm; A.oldM = { state: "loading", list: [] };
  try { const r = await api("oldMessages"); A.oldM = r.ok ? { state: "ok", list: r.list } : { state: "error", list: [] }; } catch { A.oldM.state = "error"; }
  render(true);
}
async function oldMsgsImport(file) {
  if (!file) return;
  const A = S.adm; A.oldErr = "";
  try {
    const f = oldMsgRows(await file.text()), had = A.oldM?.list.length || 0;
    if (!f.list) { A.oldErr = t("omBad").replace("{h}", f.head); render(true); return; }
    if (!f.list.length) { A.oldErr = t("omEmpty"); render(true); return; }
    if (had && !confirm(t("omAsk").replace("{n}", had))) return;
    const r = await api("oldMessagesImport", { list: f.list });
    if (r.ok) { toast(t("omDone").replace("{n}", r.count), 3000); S.open.oldmsgs = true; oldMsgsLoad(); }
    else if (r.error === "auth") signOut();
    else toast(admErr(r), 3000);
  } catch { toast(t("err_generic"), 3000); }
}
function oldMsgsHtml() {
  if (!isSuper()) return "";
  const M = S.adm.oldM; if (!M) { setTimeout(oldMsgsLoad, 0); return ""; }
  if (M.state === "loading") return "";
  const tile = (m) => { const d = /^\d{4}-\d\d-\d\dT/.test(m.sent) ? shortDate(new Date(m.sent)) : m.sent;
    return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b dir="auto" style="font-size:14px">${esc(m.name || m.username || "—")}</b>${m.username && m.name ? `<span dir="ltr" style="font-size:12px;color:var(--muted)">@${esc(m.username)}</span>` : ""}${m.club ? `<span class="badge">${esc(clubInfo(m.club) ? clubName(m.club) : m.club)}</span>` : ""}<bdi style="font-size:12px;color:var(--muted)">${esc(d)}</bdi></div><div dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px">${esc(m.message)}</div>${m.reply ? `<div dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;border-inline-start:3px solid var(--muted);padding-inline-start:10px">${esc(m.reply)}</div>` : ""}</div>`; };
  const open = !!S.open.oldmsgs, n = M.list.length;
  return `<h2>🗂️ ${t("omTitle")}${n ? ` (${n})` : ""}</h2>${M.state === "error" ? `<div class="warn">${t("omNoTable")}</div>` : `${n ? `<button class="btn ghost" data-lo="oldmsgs" data-open="${open ? "1" : "0"}" aria-expanded="${open}" style="margin:0 0 8px">${t(open ? "omHide" : "omShow")}</button>${open ? M.list.map(tile).join("") : ""}` : `<p class="note" style="text-align:start;padding:0">${t("omNote")}</p>`}
  ${S.adm.oldErr ? `<div class="warn" role="alert" dir="auto">${esc(S.adm.oldErr)}</div>` : ""}<label class="btn ghost filebtn" for="oldm-file" style="margin:8px 0">📄 ${t(n ? "omReplace" : "omPick")}</label><input id="oldm-file" class="vh" type="file" accept=".csv,text/csv" data-oldm-file>`}`;
}
async function openUser(username) {
  const A = S.adm;
  A.uview = { state: "loading", username }; render();
  try {
    const r = await api("adminUserInfo", { token: S.user.token, username });
    if (r.error === "auth") { signOut(); return; }
    A.uview = r.ok ? { state: "ok", ...r } : { state: "error", username };
  } catch { A.uview = { state: "error", username }; }
  render(true);
}
function userScreen() {
  const V = S.adm.uview, back = `<button class="btn ghost" data-adm="uview-close" style="margin:0">${t("back")}</button>`;
  if (V.state === "loading") return back + skel();
  if (V.state === "error") return back + `<div class="warn">${t("supportErr")}</div>`;
  const u = V.user, r = parseRoleStr(u.role), when = (iso) => joinedAt(iso);
  const row = (k, v) => v ? `<div class="uv-row"><span>${k}</span><b dir="auto">${v}</b></div>` : "";
  const res = V.results.map((x) => { const c = x.club.split(/[+,]/)[0], comp = c === COMP; return `<div class="card"><span class="ico" aria-hidden="true">${comp ? "🏆" : "📝"}</span><div class="grow"><b dir="auto">${esc(x.quiz)}</b><span>${esc(comp ? t("compWord") : clubInfo(c) ? t(c) : c)} · ${esc(when(x.when))}${x.status === "timed_out" ? " · " + t("qaLate") : ""}${x.pending ? " · " + t("qaToMark").replace("{n}", x.pending) : ""}</span></div><span class="badge${x.status === "cancelled" ? " no" : ""}" dir="ltr">${x.status === "cancelled" ? t("qzCancelled") : esc(x.score)}</span></div>`; }).join("");
  return `${back}<div class="hero"><small>${t("viewAccount")}</small><b dir="auto">${esc(u.name)}</b><span>${esc(u.kind === "visitor" && !u.school ? t("visitor") : t("studentAt").replace("{s}", u.school))}</span></div>
  <div class="lo uv">${row(t("roleLbl"), esc(r.super || r.clubs.length ? roleLabel(r) : u.kind === "visitor" ? t("visitor") : t("student")))}${row(t("lkUser"), esc(u.oldUser || ""))}${row(t("gradeWord"), u.grade ? esc(gradeName(u.grade)) : "—")}${row(t("fpEmailLbl"), u.email ? `<span dir="ltr">${esc(u.email)}</span>` : "—")}${row(t("joinedOn"), esc(when(u.created)) || "—")}${V.team ? row(t("teamName"), esc(V.team.name) + (V.team.leader ? " ⭐" : V.team.pending ? " (" + t("reqWaitTitle") + ")" : "")) : ""}</div>
  <h2>${t("uvResults")} (${V.results.length})</h2>${res || `<p class="note">${t("noAttempts")}</p>`}`;
}
function admTeam() {
  const A = S.adm, U = A.users;
  if ((U.state === "loading" || U.state === "idle") && !U.list.length) return `${skel()}`;
  if (U.state === "error") return `<div class="warn">${t("supportErr")}</div>`;
  const q = S.q.trim().toLowerCase();
  const isAdm = (u) => !!parseRoleStr(u.role).super || parseRoleStr(u.role).clubs.length > 0;
  const groups = { admins: (u) => isAdm(u), ...Object.fromEntries(GRADES.map((g) => [g, (u) => !isAdm(u) && u.kind === "student" && u.grade === g])), none: (u) => !isAdm(u) && u.kind === "student" && !GRADES.includes(u.grade), visitors: (u) => !isAdm(u) && u.kind === "visitor" };
  const countOf = (k) => k === "old" ? A.old.length : U.list.filter(groups[k]).length;
  const keys = ["admins", ...GRADES, ...(countOf("none") ? ["none"] : []), "visitors", ...(A.old?.length ? ["old"] : [])];
  if (!keys.includes(A.tsec)) A.tsec = "admins";
  const tabs = `<div class="seg" role="group" style="display:grid;grid-template-columns:repeat(3,1fr);border-radius:22px">${keys.map((k) => `<button data-adm="tsec" data-v="${k}" class="${A.tsec === k ? "on" : ""}">${k === "admins" ? t("tAdmins") : k === "none" ? t("tNoGrade") : k === "visitors" ? t("visitors") : k === "old" ? t("oldTab") : gradeName(k)} (${countOf(k)})</button>`).join("")}</div>`;
  const list = A.tsec === "old" ? [] : U.list.filter(groups[A.tsec]).filter((u) => !q || u.username.includes(q) || u.name.toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name)).slice(0, 200);
  const tile = (u) => {
    const e = A.roleEdit;
    if (e && e.username === u.username) {
      return `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:10px"><b dir="auto">${esc(u.name)} <span dir="ltr" style="font-weight:400;color:var(--muted)">${esc(u.username)}</span></b>
        <label class="chk"><input type="checkbox" data-arc="super"${e.super ? " checked" : ""}>${t("roleSuper")}</label>
        <div class="checks">${CLUB_LIST.map((c) => `<label class="chk"><input type="checkbox" data-arc="${esc(c.id)}"${e.clubs.includes(c.id) ? " checked" : ""}>${esc(t(c.id))}</label>`).join("")}</div>
        <p class="note" style="text-align:start;padding:0">${t("roleNote")}</p>
        ${e.super ? "" : `<b style="font-size:14px">${t("permsTitle")}</b><div class="checks">${PERMS.map((p) => `<label class="chk"><input type="checkbox" data-aperm="${p}"${e.perms.includes(p) ? " checked" : ""}>${t("pm_" + p)}</label>`).join("")}</div>`}
        <div class="row-actions"><button class="mini primary" data-adm="role-save">${t("save")}</button><button class="mini" data-adm="role-cancel">${t("cancel")}</button></div></div>`;
    }
    const r = parseRoleStr(u.role), isMe = u.username === S.user.email;
    return `<div class="card" style="flex-wrap:wrap"><div class="grow" style="flex:1 1 100%;overflow-wrap:anywhere"><b dir="auto">${esc(u.name)}</b><span dir="ltr">${esc(u.username)}</span>${u.created ? `<span class="joined">${t("joinedOn")} ${esc(joinedAt(u.created))}</span>` : ""}</div>
      <span class="badge">${esc(r.super || r.clubs.length ? roleLabel(r) : u.kind === "visitor" ? u.school || t("visitor") : t("student"))}</span>${r.clubs.length && !r.super ? `<small style="color:var(--muted);flex:1 1 60%">✓ ${(u.perms || []).map((p) => esc(t("pm_" + p))).join(" · ") || t("permsNone")}</small>` : ""}
      ${r.super || r.clubs.length ? "" : `<select data-ugrade="${esc(u.username)}" aria-label="${esc(t("setGrade"))}" style="min-height:36px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);padding:0 8px"><option value=""${GRADES.includes(u.grade) ? "" : " selected"}>${esc(t("tNoGrade"))}</option>${GRADES.map((g) => `<option value="${esc(g)}"${u.grade === g ? " selected" : ""}>${esc(gradeName(g))}</option>`).join("")}</select>`}
      <button class="mini primary" data-adm="uview" data-u="${esc(u.username)}">👤 ${t("viewAccount")}</button>${isMe ? "" : `<button class="mini" data-adm="role-edit" data-u="${esc(u.username)}">${t("changeRole")}</button>${/(^|\+)super$/.test(u.role || "") ? "" : `<button class="mini danger" data-adm="user-del" data-u="${esc(u.username)}">${t("deleteAcct")}</button>`}`}</div>`;
  };
  const shown = A.pwShown ? `<div class="hero"><small>${t("tempPwTitle")} @${esc(A.pwShown.username)}</small><b dir="ltr" style="font-size:28px;letter-spacing:.14em;user-select:all">${esc(A.pwShown.password)}</b><span>${t("tempPwNote")}</span></div><div class="row-actions"><button class="mini primary" data-adm="pw-copy">${t("copy")}</button><button class="mini" data-adm="pw-close">${t("close")}</button></div>` : "";
  // Admins tab: one section for the main admins, then one per club (an admin of two clubs shows in both)
  let body = list.map(tile).join("");
  if (A.tsec === "old") body = `<p class="note" style="text-align:start;padding:0">${t("oldNote")}</p>` + A.old.filter((u) => !q || u.username.includes(q) || u.name.toLowerCase().includes(q)).slice(0, 300).map((u) => {
    const r = parseRoleStr(u.role), adm = r.super || r.clubs.length;
    return `<div class="card"><div class="grow"><b dir="auto">${esc(u.name || u.username)}</b><span dir="ltr">@${esc(u.username)}</span></div><span class="badge">${esc(adm ? roleLabel(r) : GRADES.includes(u.grade) ? gradeName(u.grade) : t("student"))}</span></div>`;
  }).join("");
  if (A.tsec === "admins" && list.length) {
    // each group opens and closes (closed at first; searching opens them so matches show)
    const isOpen = (k) => !!q || !!S.open["ag-" + k];
    const sect = (k, label, us, c) => head(k, label, us.length, c) + (isOpen(k) ? `<div class="ag-body">${us.map(tile).join("")}</div>` : "");
    const head = (k, label, n, c) => `<button class="adm-group" data-lo="ag-${k}" data-open="${isOpen(k) ? "1" : "0"}" aria-expanded="${isOpen(k)}"${c ? ` style="--c:${c.color}"` : ""}>${c ? ((c.logo || CFG.LOGOS?.[c.id]) ? `<img src="${esc(c.logo || CFG.LOGOS[c.id])}" alt="">` : `<span class="ag-gl" style="background:${c.color}">${esc(c.glyph || t(c.id).slice(0, 2))}</span>`) : `<span class="ag-gl" style="background:#1D3F6E">★</span>`}<b>${label}</b><span>${n}</span><i class="ag-chev" aria-hidden="true">${isOpen(k) ? "▴" : "▾"}</i></button>`;
    const supers = list.filter((u) => parseRoleStr(u.role).super);
    body = (supers.length ? sect("super", t("roleSuper"), supers) : "")
      + CLUB_LIST.map((c) => { const us = list.filter((u) => !parseRoleStr(u.role).super && parseRoleStr(u.role).clubs.includes(c.id)); return us.length ? sect(c.id, esc(t(c.id)), us, c) : ""; }).join("");
  }
  const perm = "Notification" in window ? Notification.permission : "unsupported";
  const bell = perm === "default" ? `<button class="btn ghost" data-adm="notif-on" style="margin:0 0 10px">🔔 ${t("notifOn")}</button>`
    : perm === "denied" ? `<p class="note" style="text-align:start;padding:0">${t("notifDenied")}</p>` : "";
  const fresh = JOINS.list.length ? `<div class="joins"><div class="joins-head"><b>🆕 ${t("joinsNew").replace("{n}", JOINS.count)}</b><button class="mini" data-adm="joins-seen">${t("joinsSeenBtn")}</button></div>
    ${JOINS.list.map((x) => `<div class="joins-row"><span dir="auto"><b>${esc(x.name)}</b> <small dir="ltr">${esc(x.username)}${x.grade ? " · G" + esc(x.grade) : ""}</small></span><span class="joins-t">${esc(joinedAt(x.created))}</span></div>`).join("")}</div>` : "";
  return `${shown}${bell}${fresh}${tabs}<input id="q" type="search" placeholder="${esc(t("searchUsers"))}" value="${esc(S.q)}" dir="auto">${body || `<p class="note">${t("empty")}</p>`}`;
}
// Auto-save for the quiz editor: what's typed is kept on this device every few seconds, so a quiz isn't lost if the
// app is closed by accident, the phone restarts or the page reloads. Saving or cancelling the quiz removes the copy.
const quizDraft = {
  key: "quizDraft", last: "",
  get() { try { const d = JSON.parse(store.get(this.key, "") || "null"); return d && d.form && Array.isArray(d.form.questions) && (!d.user || d.user === S.user?.username) ? d : null; } catch { return null; } },
  clear() { store.set(this.key, ""); this.last = ""; },
  restore() {
    const d = this.get(), A = S.adm;
    if (!d) return false;
    A.kind = "quiz"; A.editId = d.editId || ""; A.req = false; A.err = ""; A.uploading = ""; A.prog = null; A.big = false;
    A.form = d.form; this.last = JSON.stringify(d.form); render(); return true;
  },
  // Before starting another quiz, offer the unsaved one (for a new quiz, or when editing the same quiz again)
  offer(editId) { const d = this.get(); return !!d && (d.editId || "") === (editId || "") && confirm(t("draftAsk").replace("{t}", d.form.title || t("untitled"))) && this.restore(); },
  save() {
    const A = S.adm;
    if (!A?.form || A.kind !== "quiz" || A.form.mode === "link" || !S.user) return;
    const form = { ...A.form, questions: A.form.questions.map(({ _up, _pct, ...q }) => q) };
    const busy = form.title || form.questions.some((q) => (q.q || "").trim() || q.img);
    if (!busy) return; // nothing typed yet
    const json = JSON.stringify(form);
    if (json === this.last) return;
    this.last = json;
    try { store.set(this.key, JSON.stringify({ at: new Date().toISOString(), editId: A.editId || null, user: S.user.username, form })); } catch {}
  },
};
setInterval(() => quizDraft.save(), 3000);
addEventListener("pagehide", () => quizDraft.save());
document.addEventListener("visibilitychange", () => { if (document.hidden) quizDraft.save(); });
function adminScreen() {
  if (!isAdmin()) return `<p class="note">${t("noAccess")}</p>`;
  const A = S.adm;
  if (A.qres) return qresScreen();
  if (A.opens) return opensScreen();
  if (A.form) return adminForm();
  const secs = [...(can("content") || can("quizzes") || can("results") ? [["content", "adm_content"]] : []), ...(isSuper() ? [["requests", "adm_requests"]] : []), ...(can("messages") ? [["inbox", "adm_inbox"]] : []),
    ...(isSuper() ? [["team", "adm_team"]] : []), ...(can("comp") ? [["comp", "adm_comp"]] : [])];
  if (secs.length && !secs.some(([k]) => k === A.sec)) A.sec = secs[0][0];
  const nm = S.adm.inbox.list.filter((m) => !m.reply).length;
  const count = (k) => (k === "inbox" ? nm : k === "requests" ? pendingReqs() : k === "team" ? JOINS.count : 0);
  const seg = `<div class="seg${secs.length > 4 ? " many" : ""}" role="group">${secs.map(([k, l]) => `<button data-adm="sec" data-v="${k}" class="${A.sec === k ? "on" : ""}">${t(l)}${count(k) ? ` (${count(k)})` : ""}</button>`).join("")}</div>`;
  const dr = quizDraft.get();
  const hero = `<div class="hero"><small>${t("admin")}</small><b dir="auto">${esc(roleLabel(S.user.role))}</b></div>` + (dr ? `<div class="draft-bar" role="status"><span aria-hidden="true">📝</span><div class="grow"><b dir="auto">${t("draftTitle").replace("{t}", esc(dr.form.title || t("untitled")))}</b><span>${t("draftSub").replace("{n}", dr.form.questions.length).replace("{w}", esc(joinedAt(dr.at)))}</span></div><button class="mini primary" data-adm="draft-go">${t("draftGo")}</button><button class="mini danger" data-adm="draft-del" aria-label="${esc(t("draftDel"))}">×</button></div>` : "");
  if (A.crank) return compRankScreen();
  if (A.cimp) return compImportScreen();
  if (A.cteams) return compTeamsScreen();
  if (A.uview) return userScreen();
  if (!secs.length) return hero + `<p class="note">${t("noPerms")}</p>`;
  const body = A.sec === "comp" ? admArchive() : A.sec === "inbox" ? admInbox() : A.sec === "requests" && isSuper() ? admRequests() : A.sec === "team" && isSuper() ? admTeam() : admContent();
  return hero + seg + body;
}

// ---- quizzes taken inside the app ----
async function openQuiz(id) {
  S.qz = { id, title: "", state: "loading", questions: [], answers: [], attempts: 0, used: 0, err: "", result: null, comp: isCompQ(S.quizzes.find((x) => x.qid === id)) };
  S.tab = "quiz"; render();
  const Q = S.qz;
  try {
    const r = await api("quizGet", { token: S.user.token, id });
    if (S.qz !== Q) return;
    if (r.ok) {
      Object.assign(Q, { title: r.quiz.title, questions: r.quiz.questions, attempts: r.quiz.attempts, used: r.quiz.used, minutes: +r.quiz.minutes || 0, optional: !!r.quiz.optional, answers: r.quiz.questions.map((q) => (qType(q) === "mcq" ? -1 : "")) }, qzOrder(r.quiz.questions, r.quiz.shuffle));
      if (Q.attempts && Q.used >= Q.attempts) { Q.state = "error"; Q.err = t("err_attempts_done"); } else { Q.state = "ready"; Q.endAt = Q.minutes ? Date.now() + Q.minutes * 60000 : 0;
        if (r.quiz.round) { Q.minutes = r.quiz.round.minutes; Q.roundTime = true; Q.endAt = r.quiz.round.left === null ? 0 : Date.now() + r.quiz.round.left * 1000; if (!Q.endAt) Q.minutes = 0; } // the round's clock, the same for everyone
        if (Q.comp) { const dr = qzDraftGet(Q); if (dr) Q.answers = dr; } // came back to it: answers they had picked on this device
        qzMark(Q); }
    } else if (r.error === "auth") { signOut(); return; }
    else { Q.state = "error"; Q.err = r.error === "comp_closed" ? t("compClosed") : r.error === "round_over" ? t("roundEndedNote") : r.error === "round_wait" ? t("roundWaitNote") : r.error === "team_done" ? t("teamDoneMsg").replace("{n}", r.by || "") : r.error === "quiz_locked" ? t("err_quiz_locked") : r.error === "attempts_done" ? t("err_attempts_done") : t("qzLoadErr"); if (r.error === "quiz_locked") S.quizzes.forEach((x) => { if (x.qid === id) x.locked = true; }); }
  } catch { Q.state = "error"; Q.err = t("err_generic"); }
  render();
}
const fmtClock = (ms) => { const sec = Math.ceil(ms / 1000), m = Math.floor(sec / 60), r = sec % 60; return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0"); };
// The order a student sees: each section stays together (in its place); with shuffle on, the questions are mixed
// inside each section, and with "answers too" the choices of each multiple-choice question are mixed as well.
// Answers are still stored by the original question and choice numbers, so marking is unchanged.
function qzOrder(qs, shuffle) {
  const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const runs = [];
  qs.forEach((q, i) => { const last = runs[runs.length - 1]; if (last && last.sec === (q.section || "")) last.ids.push(i); else runs.push({ sec: q.section || "", ids: [i] }); });
  const order = runs.flatMap((r) => (shuffle ? mix(r.ids) : r.ids));
  const perm = qs.map((q) => { const n = (q.options || []).length, ids = [...Array(n).keys()]; return shuffle === "qa" && qType(q) === "mcq" ? mix(ids) : ids; });
  return { order, perm };
}
const qzSecHead = (Q, pos) => { const q = Q.questions[Q.order[pos]], prev = pos ? Q.questions[Q.order[pos - 1]] : null; return q.section && (!prev || prev.section !== q.section) ? `<h3 class="qz-sec">📂 <span dir="auto">${esc(q.section)}</span></h3>` : ""; };
const qzAllAnswered = (Q) => Q.optional || Q.answers.every((a) => (typeof a === "string" ? a.trim() !== "" : a >= 0));
async function submitQuiz(timedOut) {
  const Q = S.qz;
  if (!Q || Q.state !== "ready" || isAdmin() || (!timedOut && !qzAllAnswered(Q))) return;
  Q.state = "submitting"; render(true);
  try {
    const r = await api("quizSubmit", { token: S.user.token, id: Q.id, answers: Q.answers, timedOut: !!timedOut });
    if (r.ok) { Q.result = r; Q.used += 1; Q.state = "result"; qzUnmark(); if (Q.comp) store.set(qzDraftKey(Q), ""); loadResults(); if (Q.comp) loadCompMe(); if (timedOut) toast(t("qzTimeUp"), 4000); }
    else if (r.error === "auth") { signOut(); return; }
    else if (r.error === "team_done") { Q.state = "error"; Q.err = t("teamDoneMsg").replace("{n}", r.by || ""); qzUnmark(); store.set(qzDraftKey(Q), ""); loadCompMe(); }
    else { Q.state = "error"; Q.err = admErr(r); qzUnmark(); }
  } catch { Q.state = "ready"; toast(t("err_generic"), 3000); } // network hiccup: let the student press submit again
  render();
  document.querySelector("main")?.scrollTo?.(0, 0);
}
function quizResult() {
  if (S.qz.result?.hidden) return `<div class="big-done"><div aria-hidden="true">✅</div><b>${t("compDoneTitle")}</b><span>${t("compDoneBody")}</span></div>
    <button class="btn" data-go="comp">${t("compBack")}</button>`;
  const Q = S.qz, R = Q.result, pct = R.total ? Math.round((R.correct / R.total) * 100) : 0;
  const canRetry = !Q.attempts || Q.used < Q.attempts;
  const nf = new Intl.NumberFormat(locale());
  const order = Q.order || Q.questions.map((_, i) => i);
  const items = order.map((i, pos) => {
    const q = Q.questions[i], d = R.details[i] || {}, mine = Q.answers[i], n = pos, head = qzSecHead(Q, pos);
    if (d.written) return head + `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:6px">
      <div style="display:flex;gap:8px;justify-content:space-between;align-items:flex-start"><b dir="auto" style="font-size:14px">${nf.format(n + 1)}. ${esc(q.q)}</b><span class="badge">${d.pending ? t("qzPendingOne") : t("qzNoAnswer")}</span></div>${qImgHtml(q)}
      <span dir="auto" style="font-size:13px;color:var(--muted);white-space:pre-wrap">${t("qzYour")}: ${esc(mine || t("qzNoAnswer"))}</span></div>`;
    return head + `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:6px">
      <div style="display:flex;gap:8px;justify-content:space-between;align-items:flex-start"><b dir="auto" style="font-size:14px">${nf.format(n + 1)}. ${esc(q.q)}</b><span class="badge ${d.ok ? "ok" : "no"}">${d.ok ? t("qzRight") : t("qzWrong")}</span></div>${qImgHtml(q)}
      <span dir="auto" style="font-size:13px;color:var(--muted)">${t("qzYour")}: ${esc(q.options[mine] ?? t("qzNoAnswer"))}</span>
      ${d.ok ? "" : `<span dir="auto" style="font-size:13px"><b>${t("qzCorrectAns")}:</b> ${esc(q.options[d.right] ?? "")}</span>`}
      ${d.explain ? `<span dir="auto" style="font-size:13px;color:var(--muted)">${esc(d.explain)}</span>` : ""}</div>`;
  }).join("");
  return `<div class="hero"><small>${t("qzScore")}</small><b dir="ltr">${nf.format(R.correct)} / ${nf.format(R.total)} (${nf.format(pct)}%)</b><span dir="auto">${esc(Q.title)}</span></div>
    ${R.pending ? `<div class="warn" role="note">${t("qzPendingNote").replace("{n}", nf.format(R.pending))}</div>` : ""}
    ${items}
    ${canRetry ? `<button class="btn" data-qz="${esc(Q.id)}">${t("qzRetake")}</button>` : ""}
    <button class="btn ghost" data-go="${S.qz?.comp ? "comp" : "quizzes"}" style="margin-top:0">${t(S.qz?.comp ? "compBack" : "qzBack")}</button>`;
}
function quizScreen() {
  const Q = S.qz;
  const back = `<button class="btn ghost" data-go="${S.qz?.comp ? "comp" : "quizzes"}" style="margin-top:0">${t(S.qz?.comp ? "compBack" : "qzBack")}</button>`;
  if (!Q) return back;
  if (Q.state === "loading") return `${skel()}`;
  if (Q.state === "error") return `<div class="warn" role="alert">${esc(Q.err)}</div>${back}`;
  if (Q.state === "result") return quizResult();
  if (Q.state === "cancelled") return quizCancelled();
  const nf = new Intl.NumberFormat(locale());
  const left = Q.attempts ? `${t("attemptsLeft")}: ${nf.format(Q.attempts - Q.used)}` : "";
  const order = Q.order || Q.questions.map((_, i) => i);
  const items = order.map((i, pos) => {
    const q = Q.questions[i], n = pos;
    const ty = qType(q);
    const ans = ty === "mcq"
      ? (Q.perm?.[i] || q.options.map((_, j) => j)).map((j) => [q.options[j], j]).map(([o, j]) => `<label class="opt"><input type="radio" name="qz${i}" data-qza="${i}" value="${j}"${Q.answers[i] === j ? " checked" : ""}><span dir="auto">${esc(o)}</span></label>`).join("")
      : ty === "long"
        ? `<textarea class="ta qz-text" data-qzt="${i}" rows="6" maxlength="2000" dir="auto" placeholder="${esc(t("qzLongPh"))}">${esc(Q.answers[i])}</textarea>`
        : `<input class="qz-text" data-qzt="${i}" maxlength="300" dir="auto" placeholder="${esc(t("qzShortPh"))}" value="${esc(Q.answers[i])}">`;
    return qzSecHead(Q, pos) + `<div class="lo" style="padding:14px;display:flex;flex-direction:column;gap:8px"><div class="q-head">${q.q ? `<b dir="auto" style="font-size:15px">${nf.format(n + 1)}. ${esc(q.q)}</b>` : `<b style="font-size:15px">${nf.format(n + 1)}.</b>`}<span class="q-ptag">${t(qPts(q) === 1 ? "qPt1" : "qPtN").replace("{n}", nf.format(qPts(q)))}</span></div>${qImgHtml(q)}
    ${ans}</div>`;
  }).join("");
  const ready = qzAllAnswered(Q);
  const timed = Q.minutes > 0;
  return `<div class="hero"><small>${t("quizzes")}</small><b dir="auto">${esc(Q.title)}</b><span>${nf.format(Q.questions.length)} ${t("questionsWord")} · ${t("qPtN").replace("{n}", nf.format(Q.questions.reduce((a, q) => a + qPts(q), 0)))}${timed ? " · " + nf.format(Q.minutes) + " " + t("minWord") : ""}${left ? " · " + esc(left) : ""}</span></div>
    ${timed && Q.state === "ready" ? `<div class="qz-timer" id="qz-timer" role="timer" aria-label="${esc(t("qzTimeLeft"))}"><span>${t("qzTimeLeft")}</span><b dir="ltr" id="qz-time">${fmtClock(Math.max(0, (Q.endAt || Date.now()) - Date.now()))}</b></div>` : ""}
    ${isAdmin() ? "" : `<div class="warn" role="note">${t(Q.comp ? "qzCompNote" : "qzWarnNote")}${timed ? " " + t(Q.roundTime ? "qzRoundNote" : "qzTimeNote").replace("{n}", nf.format(Q.minutes)) : ""}</div>`}
    ${items}
    ${isAdmin() ? `<div class="warn" role="note">${t("previewQuizNote")}</div>` : ""}
    <p class="note" id="qz-hint"${ready ? " hidden" : ""}>${t("qzAnswerAll")}</p>${Q.optional ? `<p class="note">${t("qzOptNote")}</p>` : ""}
    <button class="btn" id="qz-submit" data-qzs${ready && Q.state === "ready" && !isAdmin() ? "" : " disabled"}>${Q.state === "submitting" ? t("saving") : t("qzSubmit")}</button>${back}`;
}

// timed quizzes: the clock runs on the phone; at zero the answers given so far are sent
setInterval(() => {
  const Q = S.qz;
  if (!Q || Q.state !== "ready" || !Q.endAt) return;
  const left = Q.endAt - Date.now();
  const el = document.getElementById("qz-time");
  if (el) el.textContent = fmtClock(Math.max(0, left));
  const box = document.getElementById("qz-timer");
  if (box) box.classList.toggle("low", left <= 60000);
  if (left <= 0 && !isAdmin()) submitQuiz(true);
}, 1000);

// ---- quiz lock: leaving a quiz in progress cancels the attempt and the score is 0 ----
// The server also treats any quiz that was opened but never submitted as 0 (quizGet starts the attempt),
// so this works even when the phone kills the app before the "cancel" request gets out.
const QZ_KEY = "qzActive";
const qzMark = (Q) => { if (!isAdmin() && !Q.comp) store.set(QZ_KEY, JSON.stringify({ id: Q.id, u: S.user?.username || "" })); };
const qzUnmark = () => store.set(QZ_KEY, "");
function qzSend(id) { api("quizAbandon", { id }).catch(() => {}); }
function lockQuiz() {
  const Q = S.qz;
  if (!CFG.API_URL || !S.user || !Q || Q.state !== "ready" || Q.leaving || isAdmin()) return;
  if (Q.comp) { qzDraftSave(Q); return; } // competition: switching apps or closing doesn't cancel it
  Q.state = "cancelled"; Q.used += 1;
  qzSend(Q.id, S.user.token); // the stored marker stays until the server confirms it (qzRecover)
  render();
}
// runs when the app opens or comes back: confirms any cancelled quiz with the server, then clears the marker
async function qzRecover() {
  let m; try { m = JSON.parse(store.get(QZ_KEY, "")); } catch { m = null; }
  if (!m || !CFG.API_URL || !S.user || m.u !== S.user.username) return;
  if (S.qz && S.qz.id === m.id && ["ready", "submitting"].includes(S.qz.state)) return; // still taking it
  try {
    const r = await api("quizAbandon", { token: S.user.token, id: m.id });
    if (r.error === "auth") { signOut(); return; }
    qzUnmark();
    loadResults();
    if (!S.qz || S.qz.id !== m.id) toast(t("qzCancelledToast"), 4000);
  } catch {}
}
// in-app navigation away from a quiz in progress: ask first, then cancel it
// Competition: leaving a quiz keeps it (no try used); the answers picked so far stay on this device until it's sent.
const qzDraftKey = (Q) => "qzd_" + (S.user?.username || "") + "_" + Q.id;
function qzDraftGet(Q) { try { const a = JSON.parse(store.get(qzDraftKey(Q), "") || "null"); return Array.isArray(a) && a.length === Q.questions.length ? a : null; } catch { return null; } }
const qzDraftSave = (Q) => { if (Q?.comp && Q.state === "ready" && !isAdmin()) store.set(qzDraftKey(Q), JSON.stringify(Q.answers)); };
function guardLeave() {
  const Q = S.qz;
  if (S.tab !== "quiz" || !Q || Q.state !== "ready" || isAdmin()) return true;
  if (Q.comp) { qzDraftSave(Q); Q.state = "left"; return true; } // competition: leave freely and come back later
  Q.leaving = true; // the confirm box itself takes focus away, ignore that
  const ok = confirm(t("qzLeaveConfirm"));
  Q.leaving = false;
  if (!ok) return false;
  lockQuiz();
  return true;
}
function quizCancelled() {
  const Q = S.qz, nf = new Intl.NumberFormat(locale());
  const canRetry = !Q.attempts || Q.used < Q.attempts;
  return `<div class="hero" style="background:#B42318"><small>${t("qzCancelled")}</small><b dir="ltr">${nf.format(0)} / ${nf.format(Q.questions.length)} (${nf.format(0)}%)</b><span dir="auto">${esc(Q.title)}</span></div>
    <div class="warn" role="alert">${t("qzCancelledNote")}</div>
    ${canRetry ? `<button class="btn" data-qz="${esc(Q.id)}">${t("qzRetake")}</button>` : `<div class="warn" role="note">${t("err_attempts_done")}</div>`}
    <button class="btn ghost" data-go="${S.qz?.comp ? "comp" : "quizzes"}" style="margin-top:0">${t(S.qz?.comp ? "compBack" : "qzBack")}</button>`;
}

// ---- events for admin and quiz screens ----
document.addEventListener("click", (e) => {
  const ip = e.target.closest("[data-impset]");
  if (ip && S.adm?.cimp) { const [ti, mi] = ip.dataset.impset.split("-").map(Number); const inp = document.querySelector(`[data-impu="${ti}-${mi}"]`); if (inp) inp.value = ip.dataset.v; S.adm.cimp.teams[ti].members[mi].username = ip.dataset.v; return; }
  const io = e.target.closest("[data-impon]");
  if (io && S.adm?.cimp) { S.adm.cimp.teams[+io.dataset.impon].on = io.checked; render(true); return; }
  const mg = e.target.closest("[data-mygrade]");
  if (mg) { setMyGrade(mg.dataset.mygrade); return; }
  const cb = e.target.closest("[data-comp]:not([data-adm])");
  if (cb && document.getElementById("app").contains(cb)) {
    const d = cb.dataset;
    if (d.comp === "mode") { compMe = { ...compMe, mode: d.v, err: "" }; render(true); }
    else if (d.comp === "request") compAct("compRequest", { team: d.team }, "reqSent");
    else if (d.comp === "cancel") compAct("compCancel", {}, "");
    else if (d.comp === "accept") compAct("compDecide", { username: d.u, accept: true }, "reqAccepted");
    else if (d.comp === "decline") compAct("compDecide", { username: d.u, accept: false }, "");
    return;
  }
  const el = e.target.closest("[data-adm],[data-qz],[data-qzs],[data-qzlock]");
  if (!el || !document.getElementById("app").contains(el)) return;
  const A = S.adm, d = el.dataset;
  if (d.qz) { openQuiz(d.qz); return; }
  if (d.qzlock) { toast(t("err_quiz_locked"), 3000); return; }
  if (el.hasAttribute("data-qzs")) { submitQuiz(); return; }
  const qi = +d.qi, oj = +d.oj;
  if (d.adm === "tsec") { A.tsec = d.v; S.q = ""; A.roleEdit = null; render(); return; }
  if (d.adm === "uview") { openUser(d.u); return; }
  if (d.adm === "inbox-f") { S.adm.inboxF = d.v; render(true); return; }
  if (d.adm === "uview-close") { A.uview = null; render(); return; }
  if (d.adm === "notif-on") { Notification.requestPermission().then((p) => { if (p === "granted") toast("🔔 " + t("notifReady"), 2500); render(true); }); return; }
  if (d.adm === "joins-seen") { joinsSeen(); render(true); return; }
  if (d.adm === "sec") { A.sec = d.v; S.q = ""; A.roleEdit = null; render(); if (d.v === "inbox" || d.v === "requests") loadAdminInbox(); if (d.v === "team") loadUsers(); }
  else if (d.adm === "add") admOpen(d.kind, null, d.req === "1", d.cround ? +d.cround || 1 : false);
  else if (d.adm === "comp-on") compSet({ on: !S.comp?.on });
  else if (d.adm === "comp-pub") { const on = !S.comp?.publish; if (confirm(t(on ? "pubQ" : "pubOffQ"))) compSet({ publish: on }); }
  else if (d.adm === "comp-dl") compDownload();
  else if (d.adm === "round-run") { const n = +d.v, act = d.act, m = +(S.comp?.roundMin || {})[n] || 0;
    const q = act === "end" ? t("runEndQ").replace("{n}", n) : (m ? t("runStartQ").replace("{m}", m) : t("runStartQNoTime")).replace("{n}", n);
    if (confirm(q)) compSet({ roundRun: { round: n, action: act } }); }
  else if (d.adm === "round-min") { const n = +d.v, inp = document.getElementById("rmin-" + n), m = Math.max(0, Math.min(300, parseInt(inp?.value, 10) || 0)); compSet({ roundMin: { round: n, minutes: m } }).then(() => loadAll()); }
  else if (d.adm === "round-show") { const n = +d.v, cur = S.comp?.rounds || [1]; compSet({ rounds: cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n].sort() }); }
  else if (d.adm === "crank") compRank();
  else if (d.adm === "crank-by") { A.crank = { ...(A.crank || {}), by: d.v }; compRank(); }
  else if (d.adm === "crank-r") { A.crank.round = d.v; compRank(); }
  else if (d.adm === "crank-close") { A.crank = null; render(); }
  else if (d.adm === "cteams") compTeams();
  else if (d.adm === "cimp") { A.cimp = { step: "paste", text: "", teams: [] }; if (!A.users.list.length) loadUsers(); render(); }
  else if (d.adm === "cimp-close") { A.cimp = null; render(); }
  else if (d.adm === "cimp-read") { const ta = document.getElementById("imp-text"); A.cimp.text = ta ? ta.value : A.cimp.text; impRead(); }
  else if (d.adm === "cimp-back") { A.cimp.step = "paste"; render(); }
  else if (d.adm === "cimp-save") impSave();
  else if (d.adm === "cteams-close") { A.cteams = null; A.tq = ""; render(); }
  else if (d.adm === "cteam-ren") compRename(d.name);
  else if (d.adm === "cteam-del") compDeleteTeam(d.name);
  else if (d.adm === "xt-open") { A.xt = { name: d.name, round: (S.comp?.rounds || [1]).slice(-1)[0] || 1, minutes: "30", redo: false }; render(true); }
  else if (d.adm === "xt-cancel") { A.xt = null; render(true); }
  else if (d.adm === "tq-open") {
    const m = parseInt(prompt(t("tqMinQ").replace("{q}", d.v).replace("{n}", d.name), "30") || "", 10);
    if (!m) return;
    if (m < 1 || m > 300) { toast(t("err_invalid_minutes"), 3000); return; }
    if (d.sent && !confirm(t("tqSentQ"))) return;
    compQuizOpen(d.name, d.id, d.v, m, el);
  }
  else if (d.adm === "tq-close") { if (confirm(t("tqCloseQ").replace("{q}", d.v).replace("{n}", d.name))) compQuizOpen(d.name, d.id, d.v, 0, el); }
  else if (d.adm === "reopen-q") { if (confirm(t("reopenQQ").replace("{q}", d.v).replace("{n}", d.name))) compReopen(d.name, d.id, d.v, el); }
  else if (d.adm === "xt-go" && A.xt && !A.xt.busy) {
    const x = A.xt, m = parseInt(x.minutes, 10) || 0;
    if (m < 1 || m > 300) { toast(t("err_invalid_minutes"), 3000); return; }
    if (!confirm(t("xtQ").replace("{n}", x.name).replace("{r}", x.round).replace("{m}", m) + (x.redo ? "\n\n" + t("xtQRedo") : ""))) return;
    x.busy = true; render(true); compTeamTime(x.name, +x.round, m, !!x.redo);
  }
  else if (d.adm === "xt-stop") { if (confirm(t("xtStopQ").replace("{n}", d.name))) compTeamTime(d.name, +d.v, 0, false); }
  else if (d.adm === "cteam-rm") { if (confirm(t("teamRemoveQ").replace("{n}", d.name || ""))) compTeams(d.u); }
  else if (d.adm === "edit") { const it = (d.kind === "event" ? S.events : S.resources).find((x) => x.id === d.id); if (it) admOpen(d.kind, it, false); }
  else if (d.adm === "qedit") admEditQuiz(d.id);
  else if (d.adm === "qlock") admLockQuiz(d.id, el);
  else if (d.adm === "qres") { const it = S.quizzes.find((x) => x.qid === d.id); if (it) admQuizResults(it); }
  else if (d.adm === "qres-close") { A.qres = null; render(); }
  else if (d.adm === "qres-pick") { const i = +d.i; A.qres.open = A.qres.open === i ? -1 : i; render(true); }
  else if (d.adm === "qmark") qMark(+d.i, +d.k, +d.v);
  else if (d.adm === "qres-group") { Object.assign(A.qres, { group: d.v, open: -1, list: A.qres.all.filter((x) => x.kind === d.v) }); render(true); }
  else if (d.adm === "qres-view") { A.qres.view = d.v; A.qres.open = -1; render(true); }
  else if (d.adm === "opens") { const it = S.resources.find((x) => x.id === d.id); admOpens(d.id, it?.title || ""); }
  else if (d.adm === "opens-close") { A.opens = null; render(); loadOpenCounts(); }
  else if (d.adm === "del") admDelete(d.kind, d.id);
  else if (d.adm === "cancel") { if (A.kind === "quiz") quizDraft.clear(); A.form = null; A.err = ""; A.req = false; render(); }
  else if (d.adm === "draft-go") { quizDraft.restore(); }
  else if (d.adm === "draft-del") { if (confirm(t("draftDelQ"))) { quizDraft.clear(); render(true); } }
  else if (d.adm === "reply") admReply(d.id);
  else if (d.adm === "decide") admDecide(d.id, d.ok === "1");
  else if (d.adm === "qmode") { A.form.mode = d.v === "link" ? "link" : "questions"; A.err = ""; render(true); }
  else if (d.adm === "q-add") { const last = A.form.questions[A.form.questions.length - 1]; A.form.questions.push({ ...newQ(), section: last?.section || "" }); render(true); }
  else if (d.adm === "sec-add") { const n = new Set(A.form.questions.map((q) => q.section).filter(Boolean)).size + 1; A.form.questions.push({ ...newQ(), section: t("secN").replace("{n}", n) }); render(true); }
  else if (d.adm === "sec-q") { const Q = A.form.questions, name = Q[qi].section; let k = qi; while (k + 1 < Q.length && Q[k + 1].section === name) k++; Q.splice(k + 1, 0, { ...newQ(), section: name }); render(true); }
  else if (d.adm === "sec-del") { const Q = A.form.questions, name = Q[qi].section; for (let k = qi; k < Q.length && Q[k].section === name; k++) Q[k].section = ""; render(true); }
  else if (d.adm === "q-del") { A.form.questions.splice(qi, 1); render(true); }
  else if (d.adm === "q-img-del") { A.form.questions[qi].img = ""; render(true); }
  else if (d.adm === "opt-add") { A.form.questions[qi].options.push(""); render(true); }
  else if (d.adm === "opt-del") { const q = A.form.questions[qi]; q.options.splice(oj, 1); if (q.correct === oj) q.correct = 0; else if (q.correct > oj) q.correct -= 1; render(true); }
  else if (d.adm === "role-edit") { const u = A.users.list.find((x) => x.username === d.u); if (u) { const r = parseRoleStr(u.role); A.roleEdit = { username: u.username, super: r.super, clubs: r.clubs.filter((c) => clubInfo(c)), perms: r.super || !r.clubs.length ? PERMS.filter((p) => p !== "comp") : [...(u.perms || [])] }; render(true); } }
  else if (d.adm === "arch-load") { A.arch = null; render(true); }
  else if (d.adm === "arch-by") { A.arch.by = d.v; render(true); }
  else if (d.adm === "arch-show") archiveSet({ on: !S.comp?.on });
  else if (d.adm === "arch-q") archiveQuiz(d.id);
  else if (d.adm === "arch-copy") archiveQuiz(d.id, true);
  else if (d.adm === "arch-close") { A.archQ = null; render(); }
  else if (d.adm === "role-save") admSaveRole();
  else if (d.adm === "pw-reset") admResetPw(d.u);
  else if (d.adm === "user-del") admDeleteUser(d.u);
  else if (d.adm === "pw-copy") { navigator.clipboard?.writeText(A.pwShown?.password || "").then(() => toast(t("copied"), 1500)).catch(() => {}); }
  else if (d.adm === "pw-close") { A.pwShown = null; render(true); }
  else if (d.adm === "role-cancel") { A.roleEdit = null; render(true); }
});
document.addEventListener("input", (e) => {
  const el = e.target, A = S.adm, d = el.dataset || {};
  if (d.pw) S.pw[d.pw] = el.value;
  else if (d.af && A.form) A.form[d.af] = el.value;
  else if (d.ar) A.drafts[d.ar] = el.value;
  else if (d.asec !== undefined && A.form?.questions) { const Q = A.form.questions, i0 = +d.asec, old = Q[i0].section; for (let k = i0; k < Q.length && Q[k].section === old; k++) Q[k].section = el.value; }
  else if (d.qzt !== undefined && S.qz) {
    S.qz.answers[+d.qzt] = el.value; qzDraftSave(S.qz);
    const ready = qzAllAnswered(S.qz);
    const b = document.getElementById("qz-submit"); if (b) b.disabled = !ready || isAdmin();
    const h = document.getElementById("qz-hint"); if (h) h.hidden = ready;
  }
  else if (d.aq && A.form?.questions) {
    const q = A.form.questions[+d.qi];
    if (!q) return;
    if (d.aq === "q") { q.q = el.value; const c = document.getElementById("qc-" + d.qi); if (c) c.textContent = el.value.length + " / 2000"; el.rows = Math.min(8, Math.max(2, Math.ceil(el.value.length / 45) + (el.value.match(/\n/g) || []).length)); } else if (d.aq === "explain") q.explain = el.value; else if (d.aq === "model") q.model = el.value; else if (d.aq === "points") { q.points = el.value; const tt = document.getElementById("q-total"); if (tt) tt.textContent = t("qTotal").replace("{n}", A.form.questions.reduce((a, x) => a + qPts(x), 0)); }
    else if (d.aq === "opt") q.options[+d.oj] = el.value;
    else if (d.aq === "correct" && el.checked) q.correct = +el.value;
  }
});
document.addEventListener("change", async (e) => {
  const el = e.target, A = S.adm, d = el.dataset || {};
  if (d.ugrade !== undefined && isSuper()) {
    const prev = (A.users.list.find((u) => u.username === d.ugrade) || {}).grade || "";
    try {
      const r = await api("adminSetGrade", { token: S.user.token, username: d.ugrade, grade: el.value });
      if (r.ok) { A.users.list = A.users.list.map((u) => (u.username === d.ugrade ? { ...u, grade: r.grade || "" } : u)); render(true); toast(t("updated"), 1500); return; }
      el.value = prev; toast(admErr(r), 3000);
    } catch { el.value = prev; toast(t("err_generic"), 3000); }
    return;
  }
  if (d.afc && A.form) {
    const c = d.afc, cur = A.form.clubs;
    if (el.checked) {
      A.form.clubs = c === "all" ? ["all"] : [...cur.filter((x) => x !== "all"), c];
      // every club ticked (by the main admin) = "All clubs", the same way every grade ticked = "All grades"
      const everyClub = isSuper() && !A.req && CLUB_LIST.every((x) => A.form.clubs.includes(x.id));
      if (everyClub) A.form.clubs = ["all"];
      if (c === "all" || cur.includes("all") || everyClub) render(true);
    }
    else A.form.clubs = cur.filter((x) => x !== c);
    paintProg();
  } else if (d.abig && A.form) {
    A.big = el.checked; render(true);
  } else if (d.afg && A.form) {
    const g = d.afg, cur = A.form.grades || [];
    if (el.checked) {
      const next = g === "all" ? ["all"] : [...cur.filter((x) => x !== "all"), g];
      A.form.grades = allGrades(next) ? ["all"] : next; // every grade ticked = "All grades"
      if (g === "all" || cur.includes("all") || A.form.grades[0] === "all") render(true);
    } else A.form.grades = cur.filter((x) => x !== g);
  } else if (d.af === "type" && A.form) { A.form.type = el.value; render(true); }
  else if (el.hasAttribute?.("data-oldm-file")) { const f = el.files && el.files[0]; el.value = ""; oldMsgsImport(f); }
  else if (el.hasAttribute?.("data-arch-file")) { const f = el.files && el.files[0]; el.value = ""; archiveImport(f); }
  else if (el.hasAttribute?.("data-af-file")) admUpload(el.files && el.files[0]);
  else if (d.aperm && A.roleEdit) A.roleEdit.perms = PERMS.filter((p) => (p === d.aperm ? el.checked : A.roleEdit.perms.includes(p)));
  else if (d.arc && A.roleEdit) {
    if (d.arc === "super") A.roleEdit.super = el.checked; else A.roleEdit.clubs = toggle(A.roleEdit.clubs, d.arc, el.checked);
    if (d.arc === "super") { render(true); return; }
  } else if (d.xt !== undefined && A.xt) { A.xt[d.xt] = el.type === "checkbox" ? el.checked : el.value;
  } else if (d.elec !== undefined && A.form) { A.form.elective = el.checked;
  } else if (d.qopt !== undefined && A.form) { A.form.optional = d.qopt === "1";
  } else if (d.shuf !== undefined && A.form) {
    const q = document.querySelector('[data-shuf="q"]')?.checked, a = document.querySelector('[data-shuf="a"]')?.checked;
    A.form.shuffle = q ? (a ? "qa" : "q") : ""; document.activeElement?.blur?.(); render(true);
  } else if (d.supto !== undefined) { S.supTo = el.value; // keep the choice if the page redraws
  } else if (d.aqType !== undefined && A.form?.questions) {
    const q = A.form.questions[+d.aqType]; if (q) { q.type = el.value; if (!q.options?.length) q.options = ["", "", "", ""]; document.activeElement?.blur?.(); render(true); }
  } else if (d.aqImg !== undefined && A.form?.questions) {
    qImgUpload(+d.aqImg, el.files && el.files[0]);
  } else if (d.qza !== undefined && S.qz) {
    S.qz.answers[+d.qza] = +el.value; qzDraftSave(S.qz);
    const ready = qzAllAnswered(S.qz);
    const b = document.getElementById("qz-submit"); if (b) b.disabled = !ready || isAdmin();
    const h = document.getElementById("qz-hint"); if (h) h.hidden = ready;
  }
});
document.addEventListener("submit", (e) => { if (e.target.id === "pw-form") { e.preventDefault(); changePassword(); return; }
  if (e.target.id === "team-form") { e.preventDefault(); const team = String(new FormData(e.target).get("team") || "").trim(); compMe.draft = team; compAct("compCreate", { team }, "teamCreated"); return; }
  if (e.target.id === "comp-form") { e.preventDefault(); const fd = new FormData(e.target); compSet({ name: String(fd.get("name") || ""), closes: String(fd.get("closes") || ""), form: String(fd.get("form") || "").trim() }); return; }
  if (e.target.id === "adm-form") { e.preventDefault(); if (S.adm.kind === "quiz") admSaveQuiz(); else admSave(); } });

// What an admin sees at the top of the student screens when previewing: a reminder and the three student sections.
function previewBar() {
  if (!(isAdmin() && S.preview) || ["admin", "account"].includes(S.tab)) return "";
  const cur = CHILD.includes(S.tab) ? "home" : S.tab;
  return `<div class="warn" role="note">${t("previewBanner")}</div><div class="seg" role="group">${["home", "library", "events"].map((k) => `<button data-go="${k}" class="${cur === k ? "on" : ""}">${t(k)}</button>`).join("")}</div>`;
}
// The grade picker sits at the top of every club page; the choice is saved on the phone.
const GRADE_TABS = ["home", "library", "references", "quizzes", "revision", "joint", "events"];
function gradeBar() {
  if (!GRADES.length || !GRADE_TABS.includes(S.tab)) return "";
  const opts = GRADES.map((g) => [g, gradeName(g)]); // one tab per grade, no "all grades" tab
  return `<div class="seg grades" role="group" aria-label="${esc(t("gradeWord"))}">${opts.map(([k, l]) => `<button data-grade="${esc(k)}" class="${S.grade === k ? "on" : ""}" aria-pressed="${S.grade === k}">${esc(l)}</button>`).join("")}</div>`;
}
// ---- install as an app (Add to Home screen) ----
let deferredInstall = null;
const isInstalled = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true || store.get("installed", "") === "1";
const isPhoneish = () => matchMedia("(max-width: 899px)").matches;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; });
window.addEventListener("appinstalled", () => { store.set("installed", "1"); deferredInstall = null; closeInstall(); render(true); });
const instIcon = '<img src="icons/app-icon-192.png" alt="">';
const installBanner = () => (isInstalled() || !isPhoneish() || store.get("instDismissed", "") === "1" ? "" :
  `<div class="inst">${instIcon}<div class="inst-t"><b>${t("instTitle")}</b><span>${t("instSub")}</span></div><button class="inst-go" data-inst="go">${t("instBtn")}</button><button class="inst-x" data-inst="x" aria-label="${t("instClose")}">✕</button></div>`);
const installRow = () => (isInstalled() ? "" : `<div class="inst row">${instIcon}<div class="inst-t"><b>${t("instRowTitle")}</b><span>${t("instRowSub")}</span></div><button class="inst-go" data-inst="go">${t("instBtn")}</button></div>`);
async function startInstall() {
  if (deferredInstall) {
    const p = deferredInstall; deferredInstall = null;
    try { p.prompt(); const c = await p.userChoice; if (c.outcome === "accepted") { store.set("installed", "1"); render(true); } } catch {}
    return;
  }
  openInstall();
}
function openInstall(os) {
  closeInstall();
  os = os || (isIos() ? "ios" : "android");
  const k = os === "ios" ? "instI" : "instA";
  const d = document.createElement("div");
  d.id = "inst-sheet";
  d.innerHTML = `<div class="inst-back" data-inst="close"></div><div class="inst-sheet" role="dialog" aria-modal="true"><div class="inst-grip"></div>
    <div class="inst-head">${instIcon}<div><b>${t("instSheetTitle")}</b><span>${t("instPick")}</span></div></div>
    <div class="seg" role="group"><button data-inst="os" data-os="android" class="${os === "android" ? "on" : ""}">${t("instAndroid")}</button><button data-inst="os" data-os="ios" class="${os === "ios" ? "on" : ""}">${t("instIphone")}</button></div>
    <ol class="inst-steps">${[1, 2, 3, 4].map((n) => `<li><span class="n">${new Intl.NumberFormat(locale()).format(n)}</span><span>${t(k + n)}</span></li>`).join("")}</ol>
    <button class="btn" data-inst="close">${t("instOk")}</button></div>`;
  document.body.appendChild(d);
}
function closeInstall() { document.getElementById("inst-sheet")?.remove(); }
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-inst]");
  if (!el) return;
  const v = el.dataset.inst;
  if (v === "go") startInstall();
  else if (v === "x") { store.set("instDismissed", "1"); render(true); }
  else if (v === "close") closeInstall();
  else if (v === "os") openInstall(el.dataset.os);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeInstall(); });
// Rounds are run by the main admin: Start opens a round for everyone, the clock (the round's minutes) is the same on every
// phone and laptop because the seconds left come from the server; End (or the time running out) closes it.
function roundRun(n) {
  const r = S.comp?.run?.[n] || { state: "wait", left: null };
  if (r.state !== "live" || r.left === null || r.left === undefined) return { ...r };
  const left = r.left - Math.floor((Date.now() - (S.compAt || Date.now())) / 1000);
  return { ...r, left: Math.max(0, left), state: left > 0 ? "live" : "ended" };
}
function roundClockNote(n) {
  const r = roundRun(n), nf = new Intl.NumberFormat(locale()), rm = +(S.comp?.roundMin || {})[n] || 0;
  const txt = r.state === "wait" ? "⏳ " + t("roundWaitNote") + (rm ? " · " + t("roundTimeAll").replace("{m}", nf.format(rm)) : "")
    : r.state === "ended" ? "🏁 " + t("roundEndedNote")
    : r.extra ? "⏱ " + t("xtStudent").replace("{m}", nf.format(Math.ceil((r.left || 0) / 60)))
    : "⏱ " + (r.left !== null && r.left !== undefined ? t("roundLeftAll").replace("{m}", nf.format(Math.ceil(r.left / 60))) : t("roundLiveNote"));
  return `<div class="round-clock ${r.state}" role="note">${txt}</div>`;
}
setInterval(() => { // keep the competition page up to date: Start / End by the admin, and minutes left
  if (S.tab === "comp" && S.user && !isAdmin() && !document.hidden) loadCompMe();
}, 15000);
// The team's results, shown to its members once the main admin publishes them
function myResultsBox(m) {
  const nf = new Intl.NumberFormat(locale()), sc = (a, b) => `<bdi dir="ltr">${a}/${b}</bdi>`;
  const elec = m.results.some((x) => x.elective);
  return `<div class="my-res"><h2 style="margin:0">📊 ${t("myResTitle")}</h2>
    <div class="tstats">${m.place ? `<div class="tstat"><b>${m.place <= 3 ? ["🥇", "🥈", "🥉"][m.place - 1] : nf.format(m.place)}</b><span>${t("myPlace").replace("{n}", nf.format(m.teams))}</span></div>` : ""}<div class="tstat"><b dir="ltr">${nf.format(m.net)}<small>/${nf.format(m.maxNet)}</small></b><span>${t(elec ? "rankNet" : "rankTotal")}</span></div>${elec ? `<div class="tstat"><b dir="ltr">${nf.format(m.points)}<small>/${nf.format(m.max)}</small></b><span>${t("rankTotal")}</span></div>` : ""}</div>
    ${m.results.sort((a, b) => a.round - b.round).map((x) => `<div class="tres-row"><div class="grow"><b dir="auto">${esc(x.quiz)}</b><small>${t("roundN").replace("{n}", x.round)}${x.elective ? " · 🌐 " + t("elecShort") : ""}${x.pending ? " · " + t("myPending") : ""}</small></div><span class="badge ok">${sc(x.correct, x.total)}</span></div>`).join("") || `<p class="note">${t("tresNone")}</p>`}</div>`;
}
function compCard() { // only while the main admin shows the competition
  if (!S.comp?.on || S.user?.kind === "visitor") return "";
  return `<button class="comp-card" data-go="comp"><span class="comp-trophy" aria-hidden="true">🏆</span><span class="grow"><b dir="auto">${esc(S.comp.name)}</b><small>${t("myResTitle")}</small></span><span class="comp-go">${t("compView")}</span></button>`;
}
function compTeamList(list) {
  return list.map((x) => `<div class="card"><span class="ico comp-ico" aria-hidden="true">👥</span><div class="grow"><b dir="auto">${esc(x.name)}</b><span dir="auto">${x.leader ? "⭐ " + esc(x.leader) + " · " : ""}${t("teamMembersN").replace("{n}", x.size)}</span></div><button class="mini" data-comp="request" data-team="${esc(x.name)}"${compMe.busy ? " disabled" : ""}>${t("teamAsk")}</button></div>`).join("") || `<p class="note">${t(compMe.q ? "teamNoMatch" : "teamsNoneYet")}</p>`;
}
function compScreen() {
  const nf = new Intl.NumberFormat(locale()), me = compMe, x = me.team, back = `<button class="btn ghost" data-go="welcome">${t("back")}</button>`;
  if (!S.comp?.on) return `<p class="note">${t("empty")}</p>${back}`;
  const hero = `<div class="hero comp-hero"><small>${t("compWord")}</small><b dir="auto">${esc(S.comp.name)}</b><span>${t("caOver")}</span><i aria-hidden="true">🏆</i></div>`;
  if (isAdmin()) return hero + `<p class="note">${t("caShowYes")}</p>${back}`; // an admin looking at the student view
  if (me.state === "idle") setTimeout(loadCompMe, 0);
  if (me.state === "error") return hero + `<div class="warn">${t("supportErr")}</div>`;
  if (me.state !== "ok") return hero + skel();
  if (!x) return hero + `<p class="note">${t("caNoTeam")}</p>`;
  return `${hero}<div class="card team-card"><span class="ico comp-ico" aria-hidden="true">👥</span><div class="grow"><b dir="auto">${esc(x.team)}</b><span dir="auto" class="tm-members">${x.members.map((m) => esc(m) + (m === x.leader ? " ⭐" : "")).join(" · ")}</span></div></div>
    <div class="my-res"><h2 style="margin:0">📊 ${t("myResTitle")}</h2><div class="tstats"><div class="tstat"><b>${["🥇", "🥈", "🥉"][x.place - 1] || nf.format(x.place)}</b><span>${t("caPlace").replace("{n}", nf.format(x.place)).replace("{m}", nf.format(x.teams))}</span></div><div class="tstat"><b dir="ltr">${nf.format(x.net)}<small>/${nf.format(x.net_max)}</small></b><span>${t("rankNet")}</span></div><div class="tstat"><b dir="ltr">${nf.format(x.points)}<small>/${nf.format(x.max)}</small></b><span>${t("rankTotal")}</span></div></div>${archiveScores(x)}</div>`;
}
function welcomeHtml(vis) {
  const glyph = (c) => (c.logo || CFG.LOGOS?.[c.id]) ? `<img src="${esc(c.logo || CFG.LOGOS[c.id])}" alt="">` : `<span class="wg" style="background:${c.color}">${esc(c.glyph || t(c.id).slice(0, 2))}</span>`;
  const card = (c) => `<button class="wc" data-club="${c.id}" data-go="home" style="--c:${c.color};--ct:${c.tint || "#F1EBFC"}">${glyph(c)}<b>${t(c.id)}</b><small>${t("welcomeNote")}</small></button>`;
  // a club with its own website: the tile opens that site in the browser
  const ext = (c) => `<a class="wc" href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener" style="--c:${c.color};--ct:${c.tint || "#F1EBFC"}">${glyph(c)}<b>${t(c.id)} <span aria-hidden="true">↗</span></b><small>${t("extSite")}</small></a>`;
  const nm = S.user?.name ? " " + esc(String(S.user.name).split(" ")[0]) : "";
  return `<div class="wel"><div class="wel-top"><span class="wel-brandrow"><img class="wel-logo" src="icons/app_logo.png" alt=""><span class="wel-brand">${t("app")}</span></span><span><button class="wbtn" data-act="refresh" aria-label="${t("refresh")}">↻</button></span></div>
    <div class="wel-hero"><h1>${t("welcomeHi")}${nm} 👋</h1><p>${t("tagline")}</p></div>
    ${installBanner()}
    ${compCard()}
    <p class="wel-pick">${t("welcomePick")}</p>
    <div class="wgrid">${vis.map(card).join("")}${LINK_CLUBS.map(ext).join("")}</div>
    ${isAdmin() || !CFG.API_URL ? "" : `<div class="wnav" role="navigation">${CFG.API_URL ? `<button data-go="support" aria-label="${t("support")}">${icon("support")}<span>${t("support")}</span>${S.user && answeredCount() > Number(store.get("supSeen", "0")) ? `<i class="wdot" aria-label="new"></i>` : ""}</button>` : ""}${CFG.API_URL ? `<button data-go="account" aria-label="${t("account")}">${icon("user")}<span>${t("account")}</span></button>` : ""}</div>`}</div>`;
}
function navHtml() {
  if (gate() || !isAdmin()) return ""; // students move around with the cards on the pages themselves; only admins keep a bottom bar
  // while a quiz is being taken there is no way out except the confirmed "leave" button
  if (S.tab === "quiz" && S.qz && ["ready", "submitting"].includes(S.qz.state) && !isAdmin()) return "";
  const inPreview = isAdmin() && S.preview && !["admin", "account"].includes(S.tab);
  const on = (k) => (isAdmin() ? (k === "preview" ? inPreview : S.tab === k) : S.tab === k || (k === "home" && CHILD.includes(S.tab)));
  const items = isAdmin() ? [["admin", "settings"], ["preview", "eye"], ["account", "user"]] : [["home", "home"], ["library", "book"], ["events", "cal"]];
  const dot = (on) => (on ? `<i aria-label="new" style="position:absolute;top:10px;inset-inline-start:calc(50% + 6px);width:10px;height:10px;border-radius:50%;background:#E5484D;border:2px solid #fff"></i>` : "");
  return `<nav>${items.map(([k, ic]) => `<button data-go="${k}" class="${on(k) ? "on" : ""}"${on(k) ? ' aria-current="page"' : ""}${k === "support" || k === "admin" ? ' style="position:relative"' : ""}>${icon(ic)}<span>${t(k)}</span>${dot(k === "support" && S.user && answeredCount() > Number(store.get("supSeen", "0")) && S.tab !== "support")}${dot(k === "admin" && unansweredAdm() > 0 && S.tab !== "admin")}</button>`).join("")}</nav>`;
}

// ---- shell ----
// ---- motion: a screen animates in only when the person navigates, never on a background refresh ----
let lastScreen = "", lastTheme = "";
const skel = (n = 3) => `<div class="skels" aria-busy="true" aria-label="${esc(t("loadingRes"))}">${Array.from({ length: n }, () => '<div class="skel"></div>').join("")}</div>`;
function render(keep) {
  const A = S.adm || {};
  const key = [S.tab, S.club, S.grade, A.sec, A.tsec, A.form ? "f" : "", A.qres ? "q" : "", A.opens ? "o" : "", S.qz ? "z" : "", S.user ? "u" : "n"].join("|");
  const root = document.documentElement;
  const themeChanged = lastTheme && lastTheme !== S.theme;
  lastTheme = S.theme;
  if (themeChanged) { root.classList.add("tt"); setTimeout(() => root.classList.remove("tt"), 500); }
  renderCore(keep);
  try { sessionStorage.setItem("beta_page", JSON.stringify({ tab: S.tab, club: S.club, filter: S.filter, preview: !!S.preview, sec: A.sec, tsec: A.tsec })); } catch {}
  if (key !== lastScreen) {
    const first = !lastScreen;
    lastScreen = key;
    if (!first && !keep) {
      const m = document.querySelector("#app > main, #app > .wel");
      if (m) { m.classList.remove("enter"); void m.offsetWidth; m.classList.add("enter"); }
    }
  }
}
// Smoothness: a background refresh (new data arriving) waits while a finger is on the screen or the page is
// still scrolling, so it never interrupts a swipe or a tap; and the page is only rebuilt when something changed.
let touchAt = 0, touching = false, deferT = 0, skippedRender = false;
addEventListener("focusout", () => { // a redraw that waited for the typing to finish
  const at = Date.now();
  // wait a moment: leaving a field is often the first half of a tap on a button (Save, Choose file). Redrawing
  // right away swapped that button under the finger, so the tap was lost and it had to be pressed twice.
  setTimeout(() => {
    if (!skippedRender || document.activeElement?.matches?.("input,textarea,select")) return;
    if (inputAt >= at) return; // the tap went through and its own action redraws the page
    skippedRender = false; render(true);
  }, 400);
});
addEventListener("touchstart", () => { touching = true; touchAt = Date.now(); }, { passive: true, capture: true });
addEventListener("touchend", () => { touching = false; touchAt = Date.now(); }, { passive: true, capture: true });
addEventListener("touchcancel", () => { touching = false; touchAt = Date.now(); }, { passive: true, capture: true });
addEventListener("scroll", () => { touchAt = Date.now(); }, { passive: true, capture: true });
let inputAt = 0; // taps, typing and choices: a redraw right after one of these is the answer to it, so it never waits
["click", "change", "input", "submit", "keydown"].forEach((ev) => addEventListener(ev, () => { inputAt = Date.now(); }, { capture: true, passive: true }));
const busyHands = () => Date.now() - inputAt > 400 && (touching || Date.now() - touchAt < 450);
function setHTML(el, html) { // skip the rebuild when the page would come out exactly the same
  if (el._html === html) return false;
  el.innerHTML = html; el._html = html; return true;
}
function renderCore(keep) {
  // a background refresh must never drop the keyboard or wipe what someone is typing
  if (keep && document.activeElement?.closest?.("[data-pw],[data-ar],[data-af],[data-aq],[data-asec],[data-rmin],[data-tsearch],[data-xt],[data-qzt],[data-tmq],[data-impu],#imp-text,#tm-name,#f-email,#f-code,#f-name,#f-pass,#f-msg,#lk-user,#lk-pass,#fp-email,#fp-code,#fp-new")) {
    // someone is typing: don't redraw (the keyboard would close), but keep the Save button right — it used to stay
    // greyed out when a file finished uploading while the admin was typing the title — and redraw once they leave the field
    const sb = document.querySelector("#adm-form button[type=submit]");
    if (sb && S.adm) sb.disabled = !!(S.adm.busy || S.adm.uploading || S.adm.form?.questions?.some?.((q) => q._up));
    skippedRender = true; return;
  }
  if (keep && busyHands()) { clearTimeout(deferT); deferT = setTimeout(() => render(true), 500); return; }
  clearTimeout(deferT);
  const vis = visClubs();
  if (vis.length && !vis.some((c) => c.id === S.club)) { S.club = vis[0].id; store.set("club", S.club); }
  if (GRADES.length && !GRADES.includes(S.grade)) S.grade = GRADES[0];
  if (gate()) S.tab = "account";
  else if (isAdmin()) {
    if (S.tab === "preview") { S.preview = true; S.tab = "welcome"; }
    else if (S.tab === "admin") S.preview = false;
    if (!S.preview && !["admin", "account"].includes(S.tab)) S.tab = "admin";
  }
  const prev = keep ? document.querySelector("main")?.scrollTop : 0;
  const root = document.documentElement;
  const ci = clubInfo(S.club);
  const pk = S.tab === "account" && S.user ? profileKind() : "";
  const prof = pk === "club" ? adminTheme() : pk ? PROFILE_THEMES[pk] : null; // a club admin's Profile wears their club's colour
  const inComp = S.tab === "comp" || (S.tab === "quiz" && S.qz?.comp);
  let th = prof || (inComp ? SUPER_THEME : null) || (isAdmin() && !S.preview && S.tab === "admin" ? adminTheme() : !isAdmin() && ["account", "support"].includes(S.tab) ? APP_THEME : ci);
  // dark mode: any club colour (the open club, or a club admin's own club on Admin/Profile) gets that club's dark shades
  const cd = S.theme !== "dark" ? null : th?.id && clubInfo(th.id) === th ? clubDark(th.id) : th === SUPER_THEME || th?.navy ? SUPER_DARK : pk === "g10" || pk === "g11" || pk === "g12" ? clubDark("", th.color) : null;
  if (S.theme === "dark") th = cd || (prof?.dark) || darkTheme(th);
  root.style.setProperty("--accent", th.color);
  if (cd) { root.style.setProperty("--tint", th.tint, "important"); DARK_VARS.forEach((k) => root.style.setProperty(k, cd.vars[k])); }
  else { root.style.setProperty("--tint", th.tint || "#F1EBFC"); DARK_VARS.forEach((k) => root.style.removeProperty(k)); }
  root.dataset.theme = S.theme; root.dataset.club = S.club; root.lang = S.lang; root.dir = S.lang === "ar" ? "rtl" : "ltr";
  document.querySelector('meta[name="theme-color"]').content = S.theme === "dark" ? (cd ? cd.vars["--bg"] : "#2B2657") : th.color;
  if (S.tab === "welcome") {
    document.querySelector('meta[name="theme-color"]').content = "#0B1026";
    setHTML(document.getElementById("app"), welcomeHtml(vis) + (isAdmin() ? navHtml() : ""));
    syncHistory();
    return;
  }
  if (clubHides(S.tab)) S.tab = "home"; // a page this club doesn't have
  const screens = { home, library, events: eventsScreen, quizzes: quizzesScreen, revision: revisionScreen, references: referencesScreen, joint: jointScreen, comp: compScreen, support: supportScreen, admin: adminScreen, quiz: quizScreen, account: accountScreen };
  const titles = { home: t(S.club), library: ct("library"), references: ct("refsTitle"), events: t("events"), quizzes: t("quizzes"), revision: t("revisionTitle"), joint: t("jointSpace"), comp: S.comp?.name || "STEM Challenge", support: t("support"), admin: t("admin"), quiz: S.qz?.comp ? S.comp?.name || "STEM Challenge" : t("quizzes"), account: t("account") };
  const subs = { home: t("app"), library: ct("losSub"), references: ct("refsPageSub"), events: t("upcoming"), quizzes: t("quizzesSub"), revision: t("revisionSub"), joint: t("jointSub"), comp: t("compSub"), support: t("supportSub"), admin: t("adminSub"), quiz: "", account: t("accountSub") };
  const logo = ["joint", "account", "support", "admin", "quiz", "comp"].includes(S.tab) ? "" : (ci.logo || CFG.LOGOS?.[S.club]) ? `<img src="${esc(ci.logo || CFG.LOGOS[S.club])}" alt="">` : `<div class="glyph" aria-hidden="true" style="background:${ci.color}">${esc(ci.glyph || t(S.club).slice(0, 2))}</div>`;
  const back = [...CHILD, "library", "events"].includes(S.tab) ? `<button class="icon-btn" data-go="home" aria-label="${t("back")}">${S.lang === "ar" ? "→" : "←"}</button>`
    : S.tab === "comp" ? `<button class="icon-btn" data-go="welcome" aria-label="${t("back")}">${S.lang === "ar" ? "→" : "←"}</button>`
    : !isAdmin() && !gate() && ["support", "account"].includes(S.tab) ? `<button class="icon-btn" data-go="welcome" aria-label="${t("back")}">${S.lang === "ar" ? "→" : "←"}</button>`
    : S.tab === "home" ? `<button class="icon-btn" data-go="welcome" aria-label="${t("allClubs")}" title="${t("allClubs")}">${S.lang === "ar" ? "→" : "←"}</button>` : "";
  const app = document.getElementById("app");
  const fu = document.getElementById("f-user"), fn = document.getElementById("f-name");
  if (fu) S.form.username = fu.value;
  if (fn) S.form.name = fn.value;
  if (S.tab === "support" && S.support.state === "ok") store.set("supSeen", String(answeredCount()));
  const fm = document.getElementById("f-msg");
  if (fm) S.draft = fm.value;
  const keepFocusQ = document.activeElement?.id === "q";
  const notices = (S.live ? "" : `<div class="warn">${t("offline")}</div>`) + previewBar();
  const changed = setHTML(app, `${S.tab === "home" ? "" : `<header><div class="top">${back}${logo}<div class="t"><div class="title">${titles[S.tab]}</div><div class="sub">${subs[S.tab]}</div></div>
    ${S.tab === "account" || gate() ? "" : `<button class="icon-btn" data-act="theme" aria-label="${t("themeTitle")}">${icon(S.theme === "dark" ? "sun" : "moon", 20)}</button>`}${S.tab === "account" ? "" : `<button class="icon-btn" data-act="refresh" aria-label="${t("refresh")}">↻</button>`}${S.tab === "admin" || gate() ? `<button class="icon-btn" data-act="lang">${t("lang")}</button>` : ""}</div>
  </header>`}
  <main data-tab="${S.tab}">${S.tab === "home" ? home(notices) : notices + gradeBar() + screens[S.tab]()}</main>
  ${navHtml()}`);
  if (changed) {
    if (prev) document.querySelector("main").scrollTop = prev;
    document.querySelector(".switch button.on")?.scrollIntoView({ inline: "center", block: "nearest" });
  }
  if (keepFocusQ) { const q = document.getElementById("q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  paintProg();
  syncHistory();
}

// ---- back button / back gesture: step back through the screens the person opened instead of leaving the app ----
const histKey = () => S.tab + "|" + S.club;
function syncHistory() {
  const k = histKey(), g = gate() ? 1 : 0, cur = history.state;
  if (cur && (cur.k === k || cur.viewer)) return;
  const st = { k, tab: S.tab, club: S.club, g };
  try { if (!cur || cur.g || g) history.replaceState(st, ""); else history.pushState(st, ""); } catch {}
}
window.addEventListener("popstate", (e) => {
  const st = e.state; if (!st || !st.tab) return;
  if (S.tab === "quiz" && S.qz && S.qz.state === "ready" && !isAdmin() && st.tab !== "quiz") {
    if (!guardLeave()) { try { history.pushState({ k: histKey(), tab: S.tab, club: S.club, g: 0 }, ""); } catch {} return; } // stay on the quiz
  }
  S.tab = st.tab; if (clubInfo(st.club)) { S.club = st.club; store.set("club", S.club); }
  S.supOk = false; S.supErr = ""; S.q = ""; render();
  if (S.tab === "quizzes") loadResults();
  if (S.tab === "support") loadSupport();
  if (S.tab === "admin") loadAdminInbox();
});

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-go],[data-club],[data-grade],[data-act],[data-filter-set],[data-lo],[data-acct-mode]");
  // the <html> element carries data-club too, so ignore anything outside the app
  if (!el || !document.getElementById("app").contains(el)) return;
  // leaving a quiz that is in progress needs a confirmation and cancels it (score 0)
  if ((el.dataset.go !== undefined || el.dataset.club || el.dataset.act === "signout") && !guardLeave()) return;
  if (el.dataset.lo) { S.open[el.dataset.lo] = el.dataset.open !== "1"; render(true); return; }
  if (el.dataset.acctMode) { S.acct.mode = el.dataset.acctMode; S.acct.err = ""; render(); return; }
  if (el.dataset.act === "signout") { signOut(); return; }
  if (el.dataset.club) { S.club = el.dataset.club; store.set("club", S.club); if (el.dataset.go) { S.tab = el.dataset.go; S.filter = "all"; S.q = ""; } } // a club card on the welcome page also opens that club
  else if (el.dataset.grade) { S.grade = el.dataset.grade; store.set("grade", S.grade); }
  else if (el.dataset.filterSet) S.filter = el.dataset.filterSet;
  else if (el.dataset.go) { S.supOk = false; S.supErr = ""; S.tab = el.dataset.go; S.filter = el.dataset.filter || "all"; S.q = ""; if (S.tab === "comp") loadCompMe(); }
  else if (el.dataset.act === "setlang") { S.lang = el.dataset.v === "en" ? "en" : "ar"; store.set("lang", S.lang); }
  else if (el.dataset.act === "lang") { S.lang = S.lang === "ar" ? "en" : "ar"; store.set("lang", S.lang); }
  else if (el.dataset.act === "settheme") { S.theme = el.dataset.v === "dark" ? "dark" : "light"; store.set("theme", S.theme); }
  else if (el.dataset.act === "theme") { S.theme = S.theme === "dark" ? "light" : "dark"; store.set("theme", S.theme); }
  else if (el.dataset.act === "refresh") {
    toast(t("refreshing"), 0);
    Promise.allSettled([loadAll(true), loadResults(), loadSupport(), refreshMe().then(loadAdminInbox)]).then(() => { render(true); toast(t("updated"), 2000); });
    return;
  }
  render();
  if (el.dataset.go === "quizzes") loadResults();
  if (el.dataset.go === "support") loadSupport();
  if (el.dataset.go === "admin") loadAdminInbox();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "q") { S.q = e.target.value; render(true); }
  if (e.target.dataset?.tmq !== undefined) { // team search: update the list only, so the keyboard stays open
    compMe.q = e.target.value; const q = compMe.q.trim().toLowerCase();
    const el = document.getElementById("tm-list"); if (el) el.innerHTML = compTeamList((compMe.teams || []).filter((x) => !q || x.name.toLowerCase().includes(q) || (x.leader || "").toLowerCase().includes(q)));
  }
  // the reset code box keeps digits only; the student taps "Check the code" themselves
  if (e.target.dataset?.fpcode !== undefined) { const v = e.target.value.replace(/\D/g, "").slice(0, 10); if (e.target.value !== v) e.target.value = v; }
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "acct-form") { e.preventDefault(); submitAccount(e.target); }
  if (e.target.id === "fp1-form") { e.preventDefault(); fpRequest(fullEmail(new FormData(e.target).get("email"))); }
  if (e.target.id === "fp2-form") { e.preventDefault(); fpVerify(e.target); }
  if (e.target.id === "fp3-form") { e.preventDefault(); fpReset(e.target); }
  if (e.target.id === "em-form") { e.preventDefault(); saveEmail(e.target); }
  if (e.target.id === "del-form") { e.preventDefault(); deleteAccount(e.target); }
  if (e.target.id === "sup-form") { e.preventDefault(); submitSupport(e.target); }
});
document.addEventListener("visibilitychange", () => { if (!document.hidden) { loadAll(); if (S.tab === "quizzes") loadResults(); if (S.user) { loadSupport(); loadAdminInbox(); } } });

// leaving a quiz in progress (switching apps, locking the screen, closing the app) cancels it
document.addEventListener("visibilitychange", () => { if (document.hidden) lockQuiz(); else qzRecover(); });
window.addEventListener("pagehide", lockQuiz);
window.addEventListener("blur", lockQuiz);

// a reload (the browser button, pull-to-refresh or an app update) comes back to the same page, not the home screen
try {
  const pg = JSON.parse(sessionStorage.getItem("beta_page") || "null");
  if (pg && pg.tab) {
    S.tab = pg.tab === "quiz" ? "quizzes" : pg.tab; // a quiz in progress can't be resumed, go to the quiz list
    if (clubInfo(pg.club)) S.club = pg.club;
    S.filter = pg.filter || "all"; S.preview = !!pg.preview;
    if (pg.sec) S.adm.sec = pg.sec;
    if (pg.tsec) S.adm.tsec = pg.tsec;
  }
} catch {}
render();
if (S.tab === "admin" && S.adm.sec === "team" && S.user) loadUsers();
try { history.replaceState({ k: histKey(), tab: S.tab, club: S.club, g: gate() ? 1 : 0 }, ""); } catch {}
loadAll();
if (S.user) { loadResults(); loadSupport(); refreshMe().then(loadAdminInbox); qzRecover(); }
// check for team replies every minute while the app is open
setInterval(() => { if (!document.hidden && S.user && CFG.API_URL) { loadSupport(); loadAdminInbox(); } }, 60000);
// ---- self-update: when a new version is published the app refreshes itself, nobody has to clear site data ----
// version.json is uploaded next to app.js on every release. If it differs from VERSION, the app refetches its own files
// (bypassing every cache), removes the old service worker and caches, and reloads once.
async function checkUpdate() {
  try {
    if (!navigator.onLine) return;
    const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return;
    const v = (await r.json()).version;
    if (!v || v === VERSION) { sessionStorage.removeItem("beta_updTry"); return; }
    // never interrupt someone who is typing, taking a quiz or editing
    if (S.adm?.form || S.adm?.qres || S.adm?.opens || S.qz?.state === "ready" || document.activeElement?.closest?.("input,textarea,select")) return;
    // GitHub's servers can keep handing out the old app.js for a few minutes after a release, so a reload too early
    // brought back the old version and the app then stopped trying for the whole session. Now each file is fetched with
    // a unique address (which skips those caches), app.js is checked to really be the new version, the fresh copies are
    // put straight into the app's offline cache, and if GitHub isn't ready yet it simply tries again later.
    const tries = JSON.parse(sessionStorage.getItem("beta_updTry") || "{}");
    if (tries.v === v && (tries.n >= 6 || Date.now() - tries.at < 60000)) return; // wait a minute between tries, max 6
    sessionStorage.setItem("beta_updTry", JSON.stringify({ v, n: tries.v === v ? tries.n + 1 : 1, at: Date.now() }));
    const stamp = Date.now(), files = ["index.html", "style.css", "app.js", "config.js", "manifest.webmanifest", "backend.js", "supabase.js"];
    const got = await Promise.all(files.map((u) => fetch(u + "?u=" + stamp, { cache: "no-store" }).then((x) => (x.ok ? x : null)).catch(() => null)));
    if (got.some((x) => !x)) return;
    const appText = await got[2].clone().text();
    if (!appText.includes(JSON.stringify(v))) return; // GitHub still serves the old app.js: try again in a minute
    for (const k of await caches.keys()) {
      const c = await caches.open(k);
      await Promise.all(files.map((u, n) => c.put(u, got[n].clone())));
      await c.put("./", got[0].clone());
    }
    await Promise.all(files.map((u) => fetch(u, { cache: "reload" }).catch(() => {}))); // the browser's own cache too
    navigator.serviceWorker?.getRegistration?.().then((g) => g?.update()).catch(() => {});
    location.reload();
  } catch {}
}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((g) => g.update()).catch(() => {});
setTimeout(checkUpdate, 1500);
setInterval(() => { if (!document.hidden) checkUpdate(); }, 120000); // keep checking while the app stays open
setTimeout(pollJoins, 3000);
setInterval(() => { if (!document.hidden) pollJoins(); }, 60000); // main admin: new accounts, checked every minute while the app is open
document.addEventListener("visibilitychange", () => { if (!document.hidden) pollJoins(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkUpdate(); });
})();
