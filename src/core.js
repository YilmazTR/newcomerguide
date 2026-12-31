'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const today = () => iso(new Date());
const nice = s => { if (!/^\d{4}-\d\d-\d\d$/.test(s || '')) return ''; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' }); };
const dayDiff = (a, b) => { const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((p(b) - p(a)) / 864e5); };
const safeUrl = u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const words = s => (String(s || '').trim().match(/\S+/g) || []).length;

/* ---------- storage: this browser only ---------- */
const K = 'njt:', COLORS = ['#174f7c', '#286146', '#8a3a20', '#5d4a7a', '#7a5a10', '#2f5d66'];
let storageOK = true;
try { localStorage.setItem(K + 'test', '1'); localStorage.removeItem(K + 'test'); } catch { storageOK = false; }
const mem = {};
const store = {
  get(k) { try { return JSON.parse(storageOK ? localStorage.getItem(K + k) : mem[k] ?? null); } catch { return null; } },
  set(k, v) { const s = JSON.stringify(v); if (!storageOK) { mem[k] = s; return true; } try { localStorage.setItem(K + k, s); return true; } catch { return false; } },
  del(k) { if (storageOK) localStorage.removeItem(K + k); else delete mem[k]; }
};
const plain = v => v && typeof v === 'object' && !Array.isArray(v);
/* Keep only known shapes when loading or importing. */
function merge(base, src) {
  const o = { ...base };
  if (plain(src)) for (const k of Object.keys(src)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    if (!(k in base)) o[k] = src[k];
    else if (plain(base[k])) o[k] = merge(base[k], src[k]);
    else if (Array.isArray(base[k])) o[k] = Array.isArray(src[k]) ? src[k] : base[k];
    else if (src[k] !== null && (base[k] === null || typeof src[k] === typeof base[k])) o[k] = src[k];
  }
  return o;
}
const blank = () => ({ v: 1, id: uid(), name: '', kind: 'adult', color: COLORS[0], mode: 'manual', created: today(),
  settings: { theme: 'auto', size: 'normal' },
  ai: { provider: 'openai', base: '', model: '', key: '', remember: false, consent: false, adult: false, tested: false, lang: '' },
  intake: {}, plan: { length: 12, hours: 2, start: '', done: {}, extra: [], active: false }, last: today(), backup: '',
  sheets: {}, resume: { src: 'form' }, resumes: [], match: { job: '', text: '', title: '' }, matches: [], apps: [], contacts: [], stories: [], practice: [], fixes: '', vocab: {}, vnotes: {}, checkins: {}, chat: [], pitch: {}, letter: {}, services: [], progs: [], offers: [], pay: {}, first: {}, talks: {}, visit: {} });
let index = merge({ seen: false, users: [] }, store.get('index')), U = null;
index.users = index.users.filter(u => plain(u) && typeof u.id === 'string');
const keys = {}; /* API keys kept in memory only unless the user chooses to save them */

let saveT;
function save(now) {
  clearTimeout(saveT);
  const go = () => {
    if (!U) return;
    const ok = store.set('user:' + U.id, U), i = index.users.findIndex(u => u.id === U.id), c = { id: U.id, name: U.name, kind: U.kind, color: U.color, mode: U.mode };
    if (i < 0) index.users.push(c); else index.users[i] = c;
    const ok2 = store.set('index', index), el = $('#saved');
    if (el) el.textContent = !storageOK ? 'Not saving' : ok && ok2 ? 'Saved here' : 'Could not save';
    if (!(ok && ok2)) ask('This browser is out of space', 'Your latest change was not saved. Download a backup now, then delete old resume versions or chats.', 'OK', null);
  };
  if (now) go(); else saveT = setTimeout(go, 250);
}
const loadUser = id => { const d = store.get('user:' + id); if (!d) return null; const u = merge(blank(), d); u.id = id; return cleanUser(u); };
function cleanUser(u) {
  if (!COLORS.includes(u.color)) u.color = COLORS[0];
  if (!['adult', 'youth'].includes(u.kind)) u.kind = 'adult';
  if (!['manual', 'ai'].includes(u.mode)) u.mode = 'manual';
  if (![4, 8, 12].includes(u.plan.length)) u.plan.length = 12;
  if (![1, 2, 3].includes(u.plan.hours)) u.plan.hours = 2;
  if (u.plan.active && !nice(u.plan.start)) u.plan.start = today();
  for (const k of ['resumes', 'matches', 'apps', 'contacts', 'stories', 'practice', 'chat', 'services', 'progs', 'offers']) u[k] = u[k].filter(plain);
  u.plan.extra = u.plan.extra.filter(plain);
  return u;
}
const touch = () => { U.last = today(); };
const getPath = p => p.split('.').reduce((o, k) => o?.[k], U);
function setPath(p, v) { const k = p.split('.'), l = k.pop(); let o = U; for (const x of k) o = plain(o[x]) || Array.isArray(o[x]) ? o[x] : (o[x] = {}); o[l] = v; }

/* ---------- plan ---------- */
const clbLow = () => ['1-3', '4-5'].includes(U.intake.clb);
const youth = () => U.kind === 'youth';
const has = (f, v) => (U.intake[f] || []).includes(v);
function weekModule(w) {
  const y = youth(), out = [];
  for (const t of w.tasks) {
    if (t.lvl > U.plan.hours) continue;
    if (w.n === 3 && t.id === '3b' && !y && U.intake.regulated === 'no') { out.push({ ...t, t: 'List short certificates that would help your application' }); continue; }
    if (t.id === '4a' && U.intake.hasResume === 'yes') { out.push({ ...t, t: 'Paste your current resume and check it against the Canadian style', go: 'resume/build' }); continue; }
    out.push({ ...t, t: (y && YOUTH[t.id]) || t.t, go: y && t.id === '3b' ? 'worksheets/skills' : t.go });
  }
  const add = (id, t, go) => out.push({ id, t, go, why: 1 });
  if (w.n === 1) {
    if (U.intake.where === 'abroad') add('b-abroad', 'Ask which services you can use before you arrive, and check the rules for working in Canada', 'local');
    if (clbLow()) add('b-clb', 'Contact a language program about English classes', 'local/language');
    if ((U.intake.barriers || []).length) add('b-bar', 'Contact a support service about the barriers you chose', 'local/barriers');
    if (y) add('b-young', 'Read the young workers guide with a parent or guardian', 'guides/young');
  }
  if (U.intake.regulated && U.intake.regulated !== 'no' && !y) {
    if (w.n === 2) add('b-reg2', 'Find your regulator and read its page for international applicants', 'guides/credentials');
    if (w.n === 3) add('b-reg3', 'Ask the regulator about cost, time and accepted assessments', 'worksheets/credentials');
    if (w.n === 4) add('b-reg4', 'Choose one related job you can apply for while you wait', 'worksheets/credentials');
  }
  const goal = clbLow() ? 30 : 15;
  out.push({ id: 'v' + w.n, t: `Practise "${VOCAB[w.vocab].title}" for ${goal} minutes a day`, go: 'words/' + w.vocab });
  return out;
}
function plan() {
  const groups = { 12: WEEKS.map(w => [w.n]), 8: [[1], [2, 3], [4], [5, 6], [7, 8], [9], [10, 11], [12]], 4: [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]] }[U.plan.length];
  return groups.map((g, i) => {
    const ms = g.map(n => WEEKS[n - 1]), n = i + 1, y = youth();
    const tasks = ms.flatMap(weekModule).concat(U.plan.extra.filter(e => e.week === n).map(e => ({ id: 'x' + e.id, t: e.t, mine: e.id })));
    const d = tasks.filter(t => U.plan.done[t.id]).length;
    return { n, mods: ms, phase: ms[0].phase, theme: ms.map(m => (y && YOUTH_THEME[m.n]) || m.theme).join(', '), tasks, d, full: d === tasks.length, make: ms.map(m => m.make), human: ms.map(m => (y && YOUTH_HUMAN[m.n]) || m.human) };
  });
}
const curWeek = () => { const dd = dayDiff(U.plan.start, today()); return Math.min(U.plan.length, Math.max(1, Math.floor(dd / 7) + 1)); };
const stalled = () => U.plan.active && dayDiff(U.plan.start, today()) >= 14 && dayDiff(U.last, today()) >= 14;
const sheetFilled = (id, ks) => ks.every(k => (U.sheets[id]?.[k] || '').trim());
function milestones() {
  const sent = U.apps.filter(a => a.status !== 'saved').length;
  return [
    [3, 'Foundations', [['Three goals written', sheetFilled('goals', ['g1', 'g2', 'g3'])], ['Skills inventory done', sheetFilled('skills', ['tech', 'people'])], [youth() ? 'Certificates considered' : 'Credential check started', youth() ? !!U.plan.done['3b'] : U.intake.regulated === 'no' || !!U.sheets.credentials?.c0]]],
    [6, 'Applications', [['Resume version saved', U.resumes.length > 0], [`Three applications sent (${sent})`, sent >= 3]]],
    [9, 'Network', [['Pitch written', words(U.pitch.text) > 20], ['Three people contacted', U.contacts.filter(c => c.status !== 'to do').length >= 3], ['Event attended', !!U.sheets.event?.after?.trim()]]],
    [12, 'Interview and start', [['Three practice answers scored', U.practice.length >= 3], ['90-day plan written', sheetFilled('ninety', ['d30', 'd60', 'd90'])]]]
  ];
}

/* ---------- keyword matcher ---------- */
const norm = s => ' ' + String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}+#'\-/ ]+/gu, ' ').replace(/\//g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const stem = w => w.length <= 3 ? w : w.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/(.)\1$/, '$1').replace(/e$/, '');
function hasPhrase(text, p) { const a = norm(p).trim(); if (text.includes(' ' + a + ' ')) return true; const st = a.split(' ').map(stem), T = text.trim().split(' ').map(stem); for (let i = 0; i <= T.length - st.length; i++) if (st.every((x, j) => T[i + j] === x)) return true; return false; }
function matchKeywords(job, resume) {
  const J = norm(job), R = norm(resume), items = [], used = new Set();
  for (const g of SKILLS) { const hit = g.find(p => hasPhrase(J, p)); if (hit) { items.push({ k: hit, skill: true, ok: g.some(p => hasPhrase(R, p)) }); g.forEach(p => norm(p).trim().split(/[ -]/).forEach(w => used.add(stem(w)))); } }
  const cnt = {}; for (const w of J.trim().split(' ')) { const c = w.replace(/^['\-]+|['\-]+$/g, ''); if (c.length < 4 || STOP.has(c) || /^\d/.test(c) || used.has(stem(c))) continue; const s = stem(c); if (STOP.has(s)) continue; (cnt[s] ||= { w: c, n: 0 }).n++; }
  const extra = Object.values(cnt).filter(x => x.n > 1).sort((a, b) => b.n - a.n).slice(0, 14);
  for (const x of extra) items.push({ k: x.w, skill: false, n: x.n, ok: hasPhrase(R, x.w) });
  const sk = items.filter(i => i.skill), base = sk.length ? sk : items;
  return { items, ok: base.filter(i => i.ok).length, of: base.length };
}
function resumeChecks(t) {
  const n = words(t), lines = t.split('\n').map(s => s.trim()).filter(Boolean), out = [];
  const c = (ok, good, bad) => out.push([ok, ok ? good : bad]);
  c(n >= 150 && n <= 900, `Length looks right (${n} words).`, n < 150 ? `Short: ${n} words. Add results and details.` : `Long: ${n} words. Aim for one or two pages.`);
  c(/[\w.+-]+@[\w-]+\.\w+/.test(t), 'Email address found.', 'No email address found.');
  c(/\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/.test(t), 'Phone number found.', 'No Canadian-style phone number found.');
  c(!/\b(date of birth|birth date|born on|marital status|married|single|religion|nationality|social insurance|sin number|photo)\b/i.test(t), 'No personal details that should be left out.', 'Remove personal details such as birth date, marital status, religion, nationality or SIN.');
  c(/\d+\s?(%|percent|people|clients|customers|students|staff|years|patients|orders|projects|hours)|\$\s?\d/i.test(t), 'You use numbers to show results.', 'Add at least one number that shows a result.');
  c(!/\b(responsible for|duties included)\b/i.test(t), 'Bullets avoid "responsible for".', 'Replace "responsible for" or "duties included" with an action verb.');
  c(!lines.some(l => /^(I|My)\b/.test(l.replace(/^[-•*]\s*/, ''))), 'Lines do not start with "I" or "My".', 'Start lines with a verb, not "I" or "My".');
  return out;
}

/* ---------- vocabulary: spaced repetition ---------- */
const GAP = [0, 1, 2, 4, 8, 16];
const allWords = set => Object.entries(VOCAB).filter(([k]) => !set || k === set).flatMap(([k, s]) => s.items.map((w, i) => ({ id: k + '-' + i, set: k, w })));
const isDue = w => { const v = U.vocab[w.id]; return !v || v.due <= today(); };
function grade(id, ok) { const b = ok ? Math.min(5, (U.vocab[id]?.box || 0) + 1) : 1, d = new Date(); d.setDate(d.getDate() + (ok ? GAP[b] : 0)); U.vocab[id] = { box: b, due: iso(d) }; touch(); save(); }

/* ---------- AI: calls go straight from this browser to the provider the user picked ---------- */
const PROVIDERS = {
  openai: { name: 'OpenAI', base: 'https://api.openai.com/v1', key: true, help: 'https://platform.openai.com/api-keys' },
  anthropic: { name: 'Anthropic Claude', base: 'https://api.anthropic.com/v1', key: true, help: 'https://console.anthropic.com/settings/keys' },
  gemini: { name: 'Google Gemini', base: 'https://generativelanguage.googleapis.com/v1beta', key: true, help: 'https://aistudio.google.com/apikey' },
  openrouter: { name: 'OpenRouter', base: 'https://openrouter.ai/api/v1', key: true, help: 'https://openrouter.ai/keys' },
  ollama: { name: 'Ollama (runs on this computer)', base: 'http://localhost:11434/v1', key: false, local: true, help: 'https://docs.ollama.com/faq' },
  lmstudio: { name: 'LM Studio (runs on this computer)', base: 'http://localhost:1234/v1', key: false, local: true, help: 'https://lmstudio.ai/docs' },
  custom: { name: 'My own agent (OpenAI-compatible address)', base: '', key: false, help: '' }
};
const prov = () => PROVIDERS[U.ai.provider] || PROVIDERS.openai;
const aiKey = () => keys[U.id] || U.ai.key || '';
const aiBase = () => (U.ai.provider === 'custom' ? U.ai.base : prov().base).trim().replace(/\/+$/, '');
const isLocalHost = u => { try { return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(new URL(u).hostname); } catch { return false; } };
const baseOK = () => { try { const x = new URL(aiBase()); return x.protocol === 'https:' || (x.protocol === 'http:' && isLocalHost(x.href)); } catch { return false; } };
const aiReady = () => U.mode === 'ai' && U.ai.tested && U.ai.consent && (!youth() || U.ai.adult) && (!prov().key || !!aiKey());
const aiWhere = () => isLocalHost(aiBase()) ? 'the AI on this computer' : U.ai.provider === 'custom' ? new URL(aiBase()).hostname : prov().name;
function aiHeaders() {
  const k = aiKey(), h = {};
  if (U.ai.provider === 'anthropic') { h['x-api-key'] = k; h['anthropic-version'] = '2023-06-01'; h['anthropic-dangerous-direct-browser-access'] = 'true'; }
  else if (U.ai.provider === 'gemini') h['x-goog-api-key'] = k;
  else if (k) h.Authorization = 'Bearer ' + k;
  return h;
}
async function aiFetch(path, body, signal) {
  if (!baseOK()) throw Error('Use an https:// address, or http://localhost for an AI on this computer.');
  let r;
  try { r = await fetch(aiBase() + path, { method: body ? 'POST' : 'GET', headers: { ...aiHeaders(), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined, signal, referrerPolicy: 'no-referrer', credentials: 'omit' }); }
  catch (e) { if (e.name === 'AbortError' || e.name === 'TimeoutError') throw Error('The AI took too long to answer. Try again.'); throw Error(isLocalHost(aiBase()) ? 'Could not reach the AI on this computer. Check that it is running and that it allows browser requests (see the setup note).' : 'Could not reach the provider. Check your internet connection. Some providers also block requests that come from a browser.'); }
  const raw = await r.text(); let j = {}; try { j = JSON.parse(raw); } catch { }
  if (!r.ok) { const m = j.error?.message || (typeof j.error === 'string' ? j.error : '') || ''; throw Error(({ 400: 'The provider did not accept the request.', 401: 'The key was not accepted. Check that you copied all of it.', 403: isLocalHost(aiBase()) ? 'The AI on this computer refused the request. Allow browser requests in its settings.' : 'This key does not have access.', 404: 'That model or address was not found.', 429: 'The provider says you have reached a limit or have no credit.' }[r.status] || `The provider returned an error (${r.status}).`) + (m ? ' Details: ' + m.slice(0, 220) : '')); }
  return j;
}
async function aiModels() {
  const j = await aiFetch(U.ai.provider === 'gemini' ? '/models?pageSize=200' : '/models', null, AbortSignal.timeout(20000));
  return U.ai.provider === 'gemini' ? (j.models || []).filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => m.name.replace('models/', '')) : (j.data || []).map(m => m.id).filter(Boolean).sort();
}
async function aiChat(system, msgs) {
  const sig = AbortSignal.timeout(120000), model = U.ai.model.trim(); let t;
  if (U.ai.provider === 'anthropic') { const j = await aiFetch('/messages', { model, max_tokens: 2000, system, messages: msgs }, sig); t = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n'); }
  else if (U.ai.provider === 'gemini') { const j = await aiFetch(`/models/${encodeURIComponent(model)}:generateContent`, { systemInstruction: { parts: [{ text: system }] }, contents: msgs.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] })) }, sig); t = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join(''); }
  else { const j = await aiFetch('/chat/completions', { model, messages: [{ role: 'system', content: system }, ...msgs] }, sig); t = j.choices?.[0]?.message?.content; if (Array.isArray(t)) t = t.map(p => p.text || '').join(''); }
  if (!t) throw Error('The AI sent back an empty answer. Try again or choose another model.');
  return t.trim();
}
function aiSystem() {
  const i = U.intake;
  return `You are a job-search coach for a newcomer in Nova Scotia, Canada. Write in plain, short English (CEFR B1 or simpler${clbLow() ? '; this learner is a beginner, so use very simple sentences' : ''}). ${youth() ? 'The user is a young person looking for a first job. Keep everything suitable for a minor and suggest involving a parent, guardian or counsellor. ' : ''}${U.ai.lang ? `After the English, add a short summary in ${U.ai.lang}. ` : ''}Never invent experience, numbers, employers, programs, phone numbers or legal rules. If a fact is missing, write [add detail]. Do not give legal or immigration advice; suggest an official source or settlement worker. Do not promise a job. Use plain text without markdown symbols except "- " for lists. Target job: ${i.target || 'not chosen yet'}. Sector: ${CATS[i.sector] || 'not given'}.`;
}
