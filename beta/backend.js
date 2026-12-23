// The beta app talks to Supabase through this file only. It answers the same "actions" the old Apps Script did,
// with the same shapes, so the screens in app.js stay the same.
(() => {
const CFG = window.APP_CONFIG;
const db = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY, { auth: { storageKey: "beta_auth" },
  // leaving a quiz is sent while the page is closing, so the browser must finish sending it
  global: { fetch: (u, o) => fetch(u, String(u).endsWith("/rpc/quiz_abandon") ? { ...o, keepalive: true } : o) } });
let pendingEmail = ""; // reset flow: the email whose code is being checked

const AUTH_ERRORS = { invalid_credentials: "bad_login", email_not_confirmed: "not_confirmed", user_already_exists: "email_exists", email_exists: "email_exists",
  weak_password: "weak_password", same_password: "same_password", email_address_invalid: "invalid_email", validation_failed: "invalid_email", otp_expired: "bad_code",
  over_email_send_rate_limit: "too_fast", over_request_rate_limit: "too_fast", session_not_found: "auth", refresh_token_not_found: "auth" };
// A dropped connection is thrown, so the app shows "check your connection" and keeps people signed in.
function fail(e) {
  if (!e.status && !e.code || e.name === "AuthRetryableFetchError") throw e;
  if (e.code === "PGRST301" || e.code === "PGRST303") return { ok: false, error: "auth" };
  if (e.code === "P0001") return { ok: false, error: e.message }; // an error raised by our own functions, e.g. quiz_locked
  if (e.code === "42501") return { ok: false, error: "forbidden" };
  return { ok: false, error: AUTH_ERRORS[e.code] || "server_error" };
}
async function user() {
  const { data, error } = await db.auth.getSession();
  if (error && error.name === "AuthRetryableFetchError") throw error;
  return data.session?.user || null;
}
const clean = (s, max) => String(s ?? "").trim().slice(0, max);
const grades = (g) => { g = String(g || "").trim(); return !g || g === "all" ? [] : g.split("+"); };

const PIECE = 8 * 1024 * 1024; // Drive wants pieces that are multiples of 256 KB
const base64 = (blob) => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1] || ""); f.onerror = () => no(new Error("read")); f.readAsDataURL(blob); });
// The attempt that is open for each quiz, kept on the device so it can still be closed after the app was shut.
const attempt = {
  get(id) { try { return localStorage.getItem("beta_att_" + id) || null; } catch { return this[id] || null; } },
  set(id, v) { try { v ? localStorage.setItem("beta_att_" + id, v) : localStorage.removeItem("beta_att_" + id); } catch { this[id] = v; } },
};
const questionsOf = (id) => db.from("quiz_questions").select("type, q, img, section, points, options, correct, explain, model").eq("quiz_id", id).order("position");
// The same rules as the old server. Empty choices are dropped, and the right answer's number moves with them. null = not valid.
function checkQuestions(list) {
  if (!Array.isArray(list) || !list.length || list.length > 100) return null;
  const out = [];
  for (const x of list) {
    const type = ["short", "long"].includes(x.type) ? x.type : "mcq", n = parseInt(x.points, 10);
    const q = { type, q: clean(x.q, 2000), img: /^[\w-]{10,100}$/.test(x.img || "") ? x.img : "", section: clean(x.section, 60), points: n >= 1 && n <= 100 ? n : 1 };
    if (!q.q && !q.img) return null;
    if (type === "mcq") {
      const opts = (x.options || []).map((o, i) => ({ o: clean(o, 300), right: i === Number(x.correct) })).filter((o) => o.o);
      q.options = opts.map((o) => o.o); q.correct = opts.findIndex((o) => o.right); q.explain = clean(x.explain, 1000);
      if (opts.length < 2 || opts.length > 6 || q.correct < 0) return null;
    } else q.model = clean(x.model, 1000);
    out.push(q);
  }
  return out;
}

const PERMS = ["content", "quizzes", "results", "messages", "comp"];
// What the form holds, as a row for the events or resources table. { error } = something is missing.
function itemRow(kind, item) {
  const title = clean(item.title, 120);
  if (!title) return { error: "invalid_title" };
  const row = { clubs: item.club.split("+"), title, grades: grades(item.grade) };
  if (kind === "event") {
    if (!item.date) return { error: "invalid_date" };
    return { row: { ...row, event_date: item.date, event_time: clean(item.time, 20), place: clean(item.place, 120), note: clean(item.note, 500) } };
  }
  const url = clean(item.url, 1000);
  if (!/^https:\/\/\S+$/i.test(url)) return { error: "invalid_url" };
  return { row: { ...row, type: item.type, url, description: clean(item.description, 500), lo: clean(item.lo, 80), credit: clean(item.credit, 80), item_date: item.date || null } };
}

async function me() {
  const u = await user();
  if (!u) return { ok: false, error: "auth" };
  const [p, r, k] = await Promise.all([
    db.from("profiles").select("name, grade, kind, school, old_username").eq("id", u.id).maybeSingle(),
    db.from("club_admins").select("club").eq("user_id", u.id),
    db.from("admin_perms").select("perms").eq("user_id", u.id).maybeSingle()]);
  if (p.error || r.error) return fail(p.error || r.error);
  if (!p.data) return { ok: false, error: "auth" }; // the account was deleted
  let grade = p.data.grade || "";
  const wanted = String(u.user_metadata?.grade || ""); // chosen at sign-up, saved once the email is confirmed
  if (!grade && /^1[012]$/.test(wanted)) {
    const s = await db.from("profiles").update({ grade: wanted }).eq("id", u.id);
    if (!s.error) grade = wanted;
  }
  const clubs = r.data.map((x) => x.club);
  // what this admin may do. The database checks it again on every action; here it only decides which buttons show
  const perms = clubs.includes("all") ? PERMS : k.data?.perms || PERMS.filter((x) => x !== "comp");
  const role = clubs.length ? { super: clubs.includes("all"), clubs: clubs.filter((c) => c !== "all"), perms } : null;
  return { ok: true, token: "session", username: p.data.old_username || u.email.split("@")[0], name: p.data.name || u.email.split("@")[0], role, mustChange: false,
    email: u.email, grade, kind: p.data.kind, school: p.data.school, canLink: p.data.kind === "student" && !p.data.old_username };
}

const A = {
  me,
  async login({ email, password }) {
    const { error } = await db.auth.signInWithPassword({ email, password });
    return error ? fail(error) : me();
  },
  async register({ email, password, name, grade }) {
    const { data, error } = await db.auth.signUp({ email, password, options: { data: { name: clean(name, 80), grade } } });
    if (error) return fail(error);
    if (data.user?.identities?.length === 0) return { ok: false, error: "email_exists" };
    return data.session ? me() : { ok: true, needCode: true };
  },
  async confirm({ email, code }) {
    const { error } = await db.auth.verifyOtp({ email, token: code, type: "email" });
    return error ? fail(error) : me();
  },
  async resend({ email }) {
    const { error } = await db.auth.resend({ type: "signup", email });
    return error ? fail(error) : { ok: true };
  },
  async forgotRequest({ email }) {
    const { error } = await db.auth.resetPasswordForEmail(email);
    return error ? fail(error) : { ok: true };
  },
  async forgotVerify({ email, code }) {
    const { error } = await db.auth.verifyOtp({ email, token: code, type: "recovery" });
    if (error) return fail(error);
    pendingEmail = email;
    return { ok: true, ticket: "session" };
  },
  async forgotReset({ newPassword }) {
    const u = await user();
    if (!u || u.email !== pendingEmail) return { ok: false, error: "code_expired" };
    const { error } = await db.auth.updateUser({ password: newPassword });
    if (error) return fail(error);
    await db.auth.signOut();
    return { ok: true };
  },
  async changePassword({ oldPassword, newPassword }) {
    const u = await user();
    if (!u) return { ok: false, error: "auth" };
    const check = await db.auth.signInWithPassword({ email: u.email, password: oldPassword });
    if (check.error) return check.error.code === "invalid_credentials" ? { ok: false, error: "bad_old_password" } : fail(check.error);
    const { error } = await db.auth.updateUser({ password: newPassword });
    return error ? fail(error) : { ok: true };
  },
  async linkOld({ username, password }) {
    const { data, error } = await db.rpc("link_old_account", { p_username: username, p_password: password });
    if (error) return fail(error);
    return data.ok ? me() : { ok: false, error: "link_" + data.error };
  },
  async setMyGrade({ grade }) {
    const u = await user();
    if (!u) return { ok: false, error: "auth" };
    const { error } = await db.from("profiles").update({ grade }).eq("id", u.id);
    return error ? fail(error) : { ok: true, grade };
  },

  async content() {
    const comp = { on: false, name: "STEM Challenge" };
    if (!(await user())) return { ok: true, events: [], resources: [], quizzes: [], comp };
    const [e, r, q, c] = await Promise.all([
      db.from("events").select("id, clubs, title, event_date, event_time, place, note, grades"),
      db.from("resources").select("id, clubs, type, title, description, url, item_date, lo, credit, grades").order("created_at"),
      db.rpc("quiz_list"), db.rpc("comp_status")]);
    if (c.data) Object.assign(comp, c.data);
    if (e.error || r.error) return fail(e.error || r.error);
    const base = (x) => ({ id: x.id, club: x.clubs.join("+"), title: x.title, grade: x.grades.join("+") });
    return { ok: true, comp, quizzes: q.error ? [] : q.data,
      events: e.data.map((x) => ({ ...base(x), date: x.event_date || "", time: x.event_time, place: x.place, note: x.note })),
      resources: r.data.map((x) => ({ ...base(x), type: x.type, description: x.description, url: x.url, date: x.item_date || "", lo: x.lo, credit: x.credit })) };
  },

  // ---- quizzes ----
  async results() {
    const { data, error } = await db.rpc("my_quiz_results");
    return error ? fail(error) : { ok: true, results: data };
  },
  async quizGet({ id }) {
    const { data, error } = await db.rpc("quiz_start", { p_quiz: id });
    if (error) return fail(error);
    attempt.set(id, data.attempt);
    return { ok: true, quiz: data };
  },
  async quizSubmit({ id, answers, timedOut }) {
    const { data, error } = await db.rpc("quiz_submit", { p_quiz: id, p_attempt: attempt.get(id), p_answers: answers, p_timed_out: !!timedOut });
    if (error) return fail(error);
    attempt.set(id, null);
    return { ok: true, correct: Number(data.score), total: Number(data.total), pending: data.pending, details: data.details };
  },
  async quizAbandon({ id }) {
    const a = attempt.get(id);
    if (!a) return { ok: true };
    const { error } = await db.rpc("quiz_abandon", { p_attempt: a });
    if (error) return fail(error);
    if (attempt.get(id) === a) attempt.set(id, null);
    return { ok: true };
  },
  async adminQuizGet({ id }) {
    const [z, q] = await Promise.all([db.from("quizzes").select("*").eq("id", id).maybeSingle(), questionsOf(id)]);
    if (z.error || q.error) return fail(z.error || q.error);
    if (!z.data || !q.data.length) return { ok: false, error: "not_found" };
    return { ok: true, quiz: { ...z.data, club: z.data.clubs.join("+"), grade: z.data.grades.join("+"), questions: q.data } };
  },
  async adminQuizSave({ id, item }) {
    const title = clean(item.title, 120), questions = checkQuestions(item.questions);
    if (!title) return { ok: false, error: "invalid_title" };
    if (!questions) return { ok: false, error: "invalid_questions" };
    const num = (v, max) => { v = parseInt(v, 10); return v > 0 && v <= max ? v : 0; };
    const { data, error } = await db.rpc("quiz_save", { p_id: id || null, p_quiz: { clubs: item.club.split("+"), grades: grades(item.grade), title, lo: clean(item.lo, 80),
      attempts: num(item.attempts, 5), minutes: num(item.minutes, 300), shuffle: ["q", "qa"].includes(item.shuffle) ? item.shuffle : "", optional: !!item.optional, questions } });
    return error ? fail(error) : { ok: true, id: data };
  },
  async adminQuizLock({ id, locked }) {
    const r = changed(await db.from("quizzes").update({ locked: !!locked }).eq("id", id).select("id"));
    return r.ok ? { ok: true, locked: !!locked } : r;
  },
  async adminQuizResults({ id }) {
    const [r, q] = await Promise.all([db.rpc("quiz_admin_results", { p_quiz: id }), questionsOf(id)]);
    if (r.error || q.error) return fail(r.error || q.error);
    return { ok: true, results: r.data, questions: q.data };
  },
  async adminQuizMark({ rid, marks }) {
    const { data, error } = await db.rpc("quiz_mark", { p_result: rid, p_marks: marks });
    return error ? fail(error) : { ok: true, score: Number(data.score) + "/" + Number(data.total), marks: data.marks, pending: data.pending };
  },

  async inbox() {
    const u = await user();
    if (!u) return { ok: false, error: "auth" };
    const { data, error } = await db.from("support_messages").select("message, reply, club, created_at").eq("user_id", u.id).order("created_at", { ascending: false });
    return error ? fail(error) : { ok: true, messages: data.map((m) => ({ message: m.message, reply: m.reply, club: m.club, when: m.created_at })) };
  },
  async ask({ message, club }) {
    const { error } = await db.from("support_messages").insert({ message: clean(message, 500), club: club || "" });
    return error ? fail(error) : { ok: true };
  },
  async adminInbox() {
    const who = await me();
    if (!who.ok) return who;
    const can = (p) => who.role?.perms.includes(p);
    const [m, q] = await Promise.all([
      can("messages") ? db.from("support_messages").select("id, message, reply, club, created_at, sender:profiles!support_messages_user_id_fkey(name, old_username, school)").order("created_at", { ascending: false }).limit(300) : { data: [] },
      can("content") ? db.rpc("share_list") : { data: [] }]);
    if (m.error) return fail(m.error);
    const mine = (x) => who.role.super || who.role.clubs.includes(x.club); // leaves out a message the admin sent themself to another club
    return { ok: true, messages: m.data.filter(mine).map((x) => ({ id: x.id, username: x.sender?.old_username || x.sender?.school || "", name: x.sender?.name || "—", club: x.club, message: x.message, reply: x.reply, repliedBy: "", when: x.created_at })),
      requests: (q.data || []).map((x) => ({ ...x, clubs: x.item.clubs.join("+"), item: { title: x.item.title, date: x.item.event_date || x.item.item_date || "", time: x.item.event_time || "", url: x.item.url || "" } })) };
  },
  // ---- sharing requests between clubs ----
  async adminRequest({ kind, item, note }) {
    const { row, error } = itemRow(kind, item);
    if (error) return { ok: false, error };
    const r = await db.rpc("share_ask", { p_kind: kind, p_item: row, p_note: clean(note, 300) });
    return r.error ? fail(r.error) : { ok: true };
  },
  async adminDecide({ id, approve }) {
    const { error } = await db.rpc("share_decide", { p_id: id, p_ok: !!approve });
    return error ? fail(error) : { ok: true };
  },
  // ---- who opened each link ----
  async trackOpen({ id }) {
    const { error } = await db.rpc("track_open", { p_id: id });
    return error ? fail(error) : { ok: true };
  },
  async adminOpenCounts() {
    const { data, error } = await db.rpc("open_counts");
    return error ? fail(error) : { ok: true, counts: data };
  },
  async adminOpens({ id }) {
    const { data, error } = await db.rpc("open_list", { p_id: id });
    return error ? fail(error) : { ok: true, ...data };
  },
  // ---- the competition archive ----
  async compAdmin() {
    const { data, error } = await db.rpc("comp_admin");
    return error ? fail(error) : { ok: true, ...data };
  },
  async compSet({ on, name }) {
    const { error } = await db.rpc("comp_set", { p_visible: on ?? null, p_name: name ?? null });
    if (error) return fail(error);
    const c = await db.rpc("comp_status");
    return c.error ? fail(c.error) : { ok: true, comp: c.data };
  },
  async compImport({ teams }) {
    const { data, error } = await db.rpc("comp_import", { p_rows: teams });
    return error ? fail(error) : { ok: true, count: data };
  },
  async compMine() {
    const { data, error } = await db.rpc("comp_mine");
    return error ? fail(error) : { ok: true, team: data };
  },
  async adminReply({ id, reply }) {
    const u = await user();
    if (!u) return { ok: false, error: "auth" };
    return changed(await db.from("support_messages").update({ reply: clean(reply, 1000), replied_by: u.id }).eq("id", id).select("id"));
  },

  async adminSave({ kind, id, item }) {
    const { row, error } = itemRow(kind, item);
    if (error) return { ok: false, error };
    const table = db.from(kind === "event" ? "events" : "resources");
    return changed(id ? await table.update(row).eq("id", id).select("id") : await table.insert(row).select("id"));
  },
  // ---- files from the device: a small Google script puts them on Drive, after asking the database who this is ----
  async adminUpload({ name, data, file, club, onPct }) {
    const { data: url, error } = await db.rpc("upload_url");
    if (error) return fail(error);
    if (!url) return { ok: false, error: "upload_setup" };
    const { data: { session } } = await db.auth.getSession();
    if (!session) return { ok: false, error: "auth" };
    const token = session.access_token;
    const post = async (body) => {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) });
      const out = await r.json();
      return out.error === "auth" ? { ok: false, error: "server_error" } : out; // the app itself is still signed in: don't throw the admin out
    };
    if (!file) return post({ token, name, data, club });
    // A big file goes in pieces. After a dropped connection the script says how much arrived, and it goes on from there.
    let r = await post({ op: "start", token, name, club, size: file.size });
    const id = r.id;
    for (let tries = 0; r.ok && !r.url;) {
      onPct?.(r.next / file.size);
      const from = r.next;
      try {
        const piece = await base64(file.slice(from, from + PIECE));
        r = await post({ op: "piece", id, from, data: piece });
        if (r.ok && (r.url || r.next > from)) { tries = 0; continue; }
      } catch { r = { ok: false, error: "server_error" }; }
      if (++tries > 5) return r.ok ? { ok: false, error: "server_error" } : r;
      await new Promise((ok) => setTimeout(ok, 2000 * tries));
      try { const s = await post({ op: "status", id }); r = s.ok ? s : { ok: true, next: from }; } catch { r = { ok: true, next: from }; }
    }
    return r;
  },

  // ---- the main admin's Team screen: people are known by their email ----
  async adminUsers() {
    const [u, o] = await Promise.all([db.rpc("admin_users"), db.rpc("admin_old_accounts")]);
    return u.error ? fail(u.error) : { ok: true, users: u.data, old: o.error ? [] : o.data };
  },
  async adminJoins({ since }) {
    const r = await A.adminUsers();
    if (!r.ok) return r;
    const joins = r.users.filter((u) => new Date(u.created) > new Date(since));
    return { ok: true, count: joins.length, joins: joins.slice(0, 30) };
  },
  async adminUserInfo({ username }) {
    const { data, error } = await db.rpc("admin_user_info", { p_email: username });
    return error ? fail(error) : { ok: true, ...data, team: null };
  },
  async adminSetRole({ username, role, perms }) {
    const { error } = await db.rpc("admin_set_access", { p_email: username, p_role: role, p_perms: perms || [] });
    return error ? fail(error) : { ok: true };
  },
  async adminSetGrade({ username, grade }) {
    const { error } = await db.rpc("admin_set_grade", { p_email: username, p_grade: grade });
    return error ? fail(error) : { ok: true, grade };
  },
  async adminLinkOld({ username, old }) {
    const { data, error } = await db.rpc("admin_link_account", { p_email: username, p_username: old });
    return error ? fail(error) : data.ok ? { ok: true } : { ok: false, error: "link_" + data.error };
  },
  async adminDeleteUser({ username }) {
    const { error } = await db.rpc("admin_delete_user", { p_email: username });
    return error ? fail(error) : { ok: true };
  },
  async deleteMyAccount({ password }) {
    const u = await user();
    if (!u) return { ok: false, error: "auth" };
    const check = await db.auth.signInWithPassword({ email: u.email, password });
    if (check.error) return check.error.code === "invalid_credentials" ? { ok: false, error: "bad_old_password" } : fail(check.error);
    const { error } = await db.rpc("delete_my_account");
    return error ? fail(error) : { ok: true };
  },

  async adminDelete({ kind, id, purge }) {
    if (kind === "quiz") {
      const { data, error } = await db.rpc("quiz_delete", { p_id: id, p_purge: !!purge });
      return error ? fail(error) : { ok: true, removed: data };
    }
    return changed(await db.from(kind === "event" ? "events" : "resources").delete().eq("id", id).select("id"));
  },
};
// The database quietly skips rows someone may not touch, so "nothing changed" means no permission (or already gone).
function changed({ data, error }) { return error ? fail(error) : data.length ? { ok: true, id: data[0].id } : { ok: false, error: "forbidden" }; }

window.BACKEND = {
  call: (action, data) => (Object.hasOwn(A, action) ? A[action](data || {}) : Promise.resolve({ ok: false, error: "beta" })), // not moved to the new database yet
  signOut: () => db.auth.signOut({ scope: "local" }).catch(() => {}),
};
})();
