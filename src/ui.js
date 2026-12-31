/* ---------- small building blocks ---------- */
const root = () => $('#app');
const act = (a, label, cls = '', data = {}) => `<button type="button" class="btn ${cls}" data-act="${a}" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')}>${label}</button>`;
const link = (r, label, cls = 'btn') => `<a class="${cls}" href="#/${esc(r)}">${label}</a>`;
const fid = p => 'f-' + p.replace(/[^\w-]/g, '-');
function field(p, label, o = {}) {
  const v = getPath(p) ?? '', id = fid(p), a = `id="${id}" data-bind="${esc(p)}" ${o.redraw ? 'data-redraw' : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''} ${o.max ? `maxlength="${o.max}"` : ''}`;
  const c = o.type === 'area' ? `<textarea ${a} class="${o.tall ? 'tall' : ''}">${esc(v)}</textarea>` : o.opts ? `<select ${a}>${o.opts.map(([k, l]) => `<option value="${esc(k)}" ${String(v) === String(k) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>` : `<input type="${o.type || 'text'}" ${a} value="${esc(v)}" ${o.type === 'number' ? 'min="0" max="9999" step="any" inputmode="decimal"' : ''} autocomplete="off">`;
  return `<label class="f" for="${id}"><span>${label}</span>${o.hint ? `<small>${o.hint}</small>` : ''}${c}</label>`;
}
function radios(p, label, opts, o = {}) {
  const v = getPath(p);
  return `<fieldset><legend class="lab">${label}</legend>${o.hint ? `<p class="hint">${o.hint}</p>` : ''}<div class="opts">${opts.map(([k, l]) => `<label><input type="radio" id="${fid(p + '-' + k)}" name="${fid(p)}" data-bind="${p}" ${typeof k === 'number' ? 'data-num' : ''} ${o.redraw ? 'data-redraw' : ''} value="${esc(k)}" ${v === k ? 'checked' : ''}>${l}</label>`).join('')}</div></fieldset>`;
}
const checks = (p, label, opts) => `<fieldset><legend class="lab">${label}</legend><div class="opts">${opts.map(([k, l]) => `<label><input type="checkbox" data-multi="${p}" value="${k}" ${(getPath(p) || []).includes(k) ? 'checked' : ''}>${l}</label>`).join('')}</div></fieldset>`;
const tick = (p, label, o = {}) => `<label class="check"><input type="checkbox" id="${fid(p)}" data-bind="${p}" ${o.redraw ? 'data-redraw' : ''} ${getPath(p) ? 'checked' : ''}><span>${label}</span></label>`;
const tabs = (base, list, cur) => `<nav class="tabs" aria-label="Sections">${list.map(([k, l]) => `<a href="#/${base}/${k}" ${k === cur ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>`;
const head = (t, p = '') => `<div class="tight"><h1>${t}</h1>${p ? `<p class="muted">${p}</p>` : ''}</div>`;
const avatar = (u, s) => `<span class="ava ${s || ''}" style="--c:${COLORS.includes(u.color) ? u.color : COLORS[0]}" aria-hidden="true">${esc([...(u.name || '?')][0].toLocaleUpperCase())}</span>`;

/* dialogs */
function dlg(html) { $('dialog')?.remove(); const d = document.createElement('dialog'); d.innerHTML = html; document.body.append(d); d.addEventListener('close', () => d.remove()); d.showModal(); return d; }
function ask(title, body, ok, cb, bad) {
  const d = dlg(`<form method="dialog" class="stack"><h2>${esc(title)}</h2><p>${esc(body)}</p><div class="row"><button class="btn ${bad ? 'bad' : 'main'}" value="ok">${esc(ok)}</button>${cb ? '<button class="btn" value="no">Cancel</button>' : ''}</div></form>`);
  d.addEventListener('close', () => { if (d.returnValue === 'ok' && cb) cb(); });
}
function formDlg(title, html, ok, cb) {
  const d = dlg(`<form method="dialog" class="stack"><h2>${esc(title)}</h2>${html}<div class="row"><button class="btn main" value="ok">${esc(ok)}</button><button class="btn" value="no" formnovalidate>Cancel</button></div></form>`);
  d.addEventListener('close', () => { if (d.returnValue === 'ok') cb(Object.fromEntries(new FormData($('form', d)))); });
}
const inp = (n, l, o = {}) => `<label class="f"><span>${l}</span>${o.area ? `<textarea name="${n}">${esc(o.v || '')}</textarea>` : o.opts ? `<select name="${n}">${o.opts.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select>` : `<input type="${o.type || 'text'}" name="${n}" value="${esc(o.v || '')}" ${o.req ? 'required' : ''}>`}</label>`;
function say(t) { const l = $('#live'); l.textContent = ''; setTimeout(() => l.textContent = t, 30); const s = $('#saved'); if (s && t.length < 22) s.textContent = t; }
function download(name, text, type = 'text/plain') { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
const slug = s => (s || 'file').normalize('NFKD').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'file';
async function copy(t) { try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } say('Copied'); }

/* ---------- start: local-only notice, users, setup ---------- */
const LOCAL = `<dl class="local"><dt>It runs on this device</dt><dd>There is no account and no server. In manual mode, nothing you type is sent anywhere.</dd>
<dt>It saves in this browser</dt><dd>Clearing browser data deletes your work. Keep this file in one place, use the same browser, and download a backup often.</dd>
<dt>Everyone here can see it</dt><dd>Users are separate, but there are no passwords. Anyone who uses this browser can open any user. Avoid saving on a shared or public computer.</dd></dl>`;
/* Public-domain paintings of Nova Scotia. The images are CSS backgrounds, so a redraw never reloads them. */
const ART = {
  ship: ['A sailing ship on rough water beside a wooden pier hut, under an evening sky', 'Holger Drachmann, Ships off the Coast at Halifax, 1899'],
  coast: ['Fishing sheds, red boats and a white house beside a blue inlet', 'J.E.H. MacDonald, Nova Scotia Coastal Scene, about 1922'],
  hill: ['A path climbing a green hill above the sea', 'J.E.H. MacDonald, One Nee Hill, Petite Rivière']
};
const pic = (a, cls) => `<div class="${cls} a-${a}" role="img" aria-label="${ART[a][0]}"></div>`;
const plate = a => `<figure class="plate">${pic(a, 'pic')}<figcaption>${ART[a][1]}</figcaption></figure>`;
const BRAND = '<p class="brand">Newcomer Job-Readiness Toolkit</p>';
const noStore = () => storageOK ? '' : `<p class="note warn"><strong>This browser is blocking storage.</strong> You can look around, but your work will be lost when you close the page. Leave private browsing, or open the file in another browser.</p>`;
function startView(r) {
  if (r === 'new') return `<main class="split" id="main" tabindex="-1">${pic('ship', 'pane')}<div class="start stack">${BRAND}${head('Add a user', 'Each user gets their own roadmap, settings and saved work.')}${noStore()}
    <form data-form="create" class="stack"><label class="f"><span>First name or nickname</span><input type="text" name="name" required maxlength="40" autocomplete="off"></label>
    <fieldset><legend class="lab">Who is this for?</legend><div class="opts"><label><input type="radio" name="kind" value="adult" checked>Adult</label><label><input type="radio" name="kind" value="youth">Young person (first job)</label></div></fieldset>
    <fieldset><legend class="lab">Choose how the app helps</legend><p class="hint">You can change this later in Settings.</p><div class="modes">
      <label><b><input type="radio" name="mode" value="manual" required>Manual mode</b><p class="small">Roadmap, worksheets, resume matcher, interview practice and vocabulary. Works without the internet.</p></label>
      <label><b><input type="radio" name="mode" value="ai">AI-guided mode</b><p class="small">Everything in manual mode, plus a coach, feedback and drafts. You connect your own AI account or an AI on your computer. The provider may charge you. Until it is connected, the app works in manual mode.</p></label></div></fieldset>
    <div class="row"><button class="btn main">Continue</button>${index.users.length ? link('users', 'Cancel') : ''}</div></form></div></main>`;
  if (!index.users.length) return `<main class="cover" id="main" tabindex="-1">${pic('ship', 'banner tall')}<div class="opening"><div class="stack lead">${BRAND}<h1 class="hero">A job-search roadmap for newcomers in Nova Scotia</h1>
    <p>Make a plan for your job search, then work through it: resume, applications, networking, interview practice and workplace English.</p><p>Local help lists what each organization offers newcomers and what it asks for. You can add your partner and children as separate users.</p></div>
    <div class="stack"><h2>Before you start: your work stays on this device</h2>${LOCAL}${noStore()}
    <div class="row">${act('seen', 'I understand, start', 'main')}${act('import', 'Restore a backup')}</div><p class="small muted">This is an independent guide, not a government or settlement service.</p></div></div></main>`;
  return `<main class="cover" id="main" tabindex="-1">${pic('ship', 'banner')}<div class="opening"><div class="stack lead">${BRAND}<h1>Who is using the app?</h1>${noStore()}
    <ul class="people">${index.users.map(u => `<li><button type="button" class="person" data-act="open" data-id="${esc(u.id)}">${avatar(u)}<span><b>${esc(u.name || 'No name')}</b><br><span class="small muted">${u.kind === 'youth' ? 'Young person' : 'Adult'}, ${u.mode === 'ai' ? 'AI-guided' : 'manual'}</span></span></button></li>`).join('')}</ul>
    <div class="row">${link('new', 'Add a user', 'btn main')}${act('import', 'Restore a backup')}${index.users.length > 1 ? act('exportAll', 'Back up all users') : ''}</div></div>
    <div class="stack"><h2>Your work stays on this device</h2>${LOCAL}</div></div></main>`;
}
const CLB = [['1-3', 'CLB 1 to 3: I know basic words and short phrases'], ['4-5', 'CLB 4 to 5: I can have simple everyday conversations'], ['6-7', 'CLB 6 to 7: I can discuss work and solve problems'], ['8+', 'CLB 8 or higher: I speak comfortably at work']];
const SECTORS = ['service', 'office', 'care', 'tech', 'trades', 'education'].map(k => [k, CATS[k]]);
const BARR = [['english', 'English'], ['childcare', 'Child care'], ['transport', 'Transport'], ['disability', 'Disability or health'], ['credentials', 'Credentials not recognized'], ['experience', 'No Canadian experience'], ['confidence', 'Confidence'], ['computer', 'Computer skills']];
function setupView(n) {
  const y = youth();
  const step = [
    () => radios('intake.where', 'Where are you now?', [['here', 'In Nova Scotia'], ['canada', 'Elsewhere in Canada'], ['abroad', 'Outside Canada']]) +
      radios('intake.region', 'Which area do you live in, or plan to live in?', [['hrm', 'Halifax area'], ['valley', 'Annapolis Valley'], ['rural', 'Another part of the province']]) +
      (y ? radios('intake.age', 'Age group', [['u14', 'Under 14'], ['14-15', '14 or 15'], ['16+', '16 or over']]) : field('intake.status', 'Immigration status (optional)', { hint: 'Services use this to decide who they can help. You can leave it blank.', opts: [['', 'Prefer not to say'], ['pr', 'Permanent resident'], ['refugee', 'Refugee or protected person'], ['worker', 'Temporary worker'], ['student', 'International student'], ['citizen', 'Canadian citizen'], ['other', 'Other']] })) +
      field('intake.clb', 'Your English level', { hint: 'Your best guess is fine. CLB means Canadian Language Benchmarks.', opts: [['', 'Choose one'], ...CLB] }),
    () => field('intake.target', y ? 'What kind of first job would you like?' : 'Target job title', { ph: y ? 'For example, grocery store cashier' : 'For example, administrative assistant' }) + field('intake.backup', 'Backup job title (optional)') +
      field('intake.sector', 'Type of work', { opts: [['', 'Not sure yet'], ...SECTORS] }) +
      (y ? '' : radios('intake.regulated', 'Does your job need a licence in Canada?', [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']], { hint: 'For example nurses, teachers, engineers and some trades.' }) + field('intake.education', 'Highest education', { opts: [['', 'Choose one'], ['hs', 'High school or less'], ['college', 'College or trade certificate'], ['bach', 'Bachelor\'s degree'], ['grad', 'Master\'s or doctorate']] }) + field('intake.years', 'Years of work experience', { opts: [['', 'Choose one'], ['0', 'None yet'], ['1-3', '1 to 3'], ['4-9', '4 to 9'], ['10+', '10 or more']] })) +
      radios('intake.hasResume', 'Do you have a resume in English?', [['yes', 'Yes'], ['no', 'No']]),
    () => checks('intake.barriers', 'What makes the search harder? (optional)', y ? BARR.filter(b => !['childcare', 'credentials'].includes(b[0])) : BARR) +
      radios('plan.hours', 'Hours you can give each week', [[1, 'About 3'], [2, 'About 6'], [3, '10 or more']]) +
      radios('plan.length', 'Length of your roadmap', [[12, '12 weeks'], [8, '8 weeks'], [4, '4 weeks']], { hint: 'The 4-week plan has the same content, so it works best with 10 or more hours a week.' }) +
      field('plan.start', 'Start date', { type: 'date' })
  ][n - 1]();
  return `<main class="split" id="main" tabindex="-1">${pic('ship', 'pane')}<div class="start stack">${BRAND}<p class="muted">Step ${n} of 3 for ${esc(U.name)}</p><h1>${['About you', y ? 'The job you want' : 'Your work', 'Your plan'][n - 1]}</h1>
    <form data-form="setup" data-n="${n}" class="stack">${step}<div class="row"><button class="btn main">${n < 3 ? 'Continue' : U.plan.active ? 'Update my roadmap' : 'Create my roadmap'}</button>${n > 1 ? link('setup/' + (n - 1), 'Back') : U.plan.active ? link('settings', 'Cancel') : act('switch', 'Save and leave')}</div></form></div></main>`;
}

/* ---------- shell ---------- */
const NAV = [['Plan', [['home', 'Home'], ['roadmap', 'Roadmap'], ['worksheets', 'Worksheets'], ['progress', 'Progress']]], ['Prepare', [['resume', 'Resume'], ['interview', 'Interview'], ['words', 'Workplace words'], ['guides', 'Guides']]], ['Search', [['applications', 'Applications'], ['network', 'Networking'], ['local', 'Local help']]], ['App', [['coach', 'AI coach'], ['settings', 'Settings']]]];
const PLATE = { roadmap: 'hill', worksheets: 'hill', progress: 'hill', applications: 'coast', network: 'coast', local: 'coast' };
function shell(route, body) {
  const G = NAV.find(g => g[1].some(x => x[0] === route)), on = x => x[0] !== 'coach' || U.mode === 'ai', a = ([r, n], c = 'n') => `<a class="${c}" href="#/${r}" ${r === route ? 'aria-current="page"' : ''}>${n}</a>`, art = PLATE[route];
  return `<a class="skip" href="#main" data-act="skip">Skip to content</a><div class="shell"><header class="mast"><div class="top"><a class="brand" href="#/home">Newcomer Job-Readiness Toolkit</a><div class="row util"><a class="find" href="#/search">Search</a><span class="mode">${U.mode === 'ai' ? (aiReady() ? 'AI connected' : 'AI not connected') : 'Manual mode'}</span><span id="saved" class="saved">${storageOK ? 'Saved here' : 'Not saving'}</span><button type="button" class="who" data-act="switch">${avatar(U, 's')}<span><b>${esc(U.name)}</b><br><span>Switch user</span></span></button>${act('menu', 'Menu', 'menu')}</div></div>
  <div class="side" id="side"><div class="closer">${act('menu', 'Close menu', 'text')}</div><nav aria-label="Main">${NAV.map(([t, l]) => `<div class="ng"><h2>${t}</h2>${l.filter(on).map(x => a(x)).join('')}${t === 'App' ? `<a class="n only-s" href="#/search">Search</a>` : ''}</div>`).join('')}</nav></div>${route === 'home' ? pic('ship', 'banner') : ''}</header>
  <div class="page ${route === 'home' ? 'home' : art ? 'railed' : ''}"><main id="main" tabindex="-1" class="stack">${noStore()}${body}</main>${art ? `<aside class="rail" aria-label="${G[0]}">${plate(art)}<h2>${{ Plan: 'Also in your plan', Search: 'Also in your search' }[G[0]]}</h2><ul>${G[1].filter(x => on(x) && x[0] !== route).map(x => `<li>${a(x, '')}</li>`).join('')}</ul></aside>` : ''}</div>${FOOT}</div>`;
}
const cm = (f, t) => `<a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener">${t}</a>`;
const FOOT = `<footer class="foot"><div class="foot-in"><p class="sig">© 2026 Yilmaz Ozturk</p><p>For more information about this guide, visit <a href="https://www.yozturk.com" target="_blank" rel="noopener">www.yozturk.com</a></p>
<p class="cred">Paintings, all in the public domain: ${cm('Holger_Drachmann_-_Skibe_ud_for_kysten_ved_Halifax_-_1899.png', ART.ship[1])}. ${cm('JEH_MacDonald_Nova_Scotia_Coastal_Scene.jpg', ART.coast[1])}. ${cm('JEH_MacDonald_One_Nee_Hill,_Petite_Rivi%C3%A8re,_Nova_Scotia.jpg', ART.hill[1])}.</p></div></footer>`;
const VIEWS = {}, ACT = {}, FORM = {};
let lastRoute = '';
const route = () => { try { return decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/'); } catch { return ['']; } };
const go = r => { if (location.hash === '#/' + r) render(); else location.hash = '#/' + r; };
function theme() {
  const t = U?.settings.theme || 'auto', dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'; document.documentElement.dataset.size = U?.settings.size === 'large' ? 'large' : 'normal';
}
function render() {
  theme();
  let [r, s = ''] = route();
  const key = r + '/' + s, moved = key !== lastRoute, a = document.activeElement, y = scrollY, pos = a?.selectionStart;
  const sel = !moved && a && (a.id ? '#' + CSS.escape(a.id) : a.dataset?.act ? `[data-act="${a.dataset.act}"]${a.dataset.id ? `[data-id="${CSS.escape(a.dataset.id)}"]` : ''}` : '');
  const open = moved ? [] : $$('details[id]').map(d => [d.id, d.open]);
  if (moved) leave();
  lastRoute = key;
  if (!U) root().innerHTML = startView(r) + FOOT;
  else if (!U.plan.active || r === 'setup') root().innerHTML = setupView(Math.min(3, Math.max(1, +s || 1))) + FOOT;
  else { if (!Object.hasOwn(VIEWS, r)) r = 'home'; root().innerHTML = shell(r, VIEWS[r](s)); }
  if (!moved) { open.forEach(([i, o]) => { const d = document.getElementById(i); if (d) d.open = o; }); scrollTo(0, y); const e = sel && $(sel); if (e) { e.focus({ preventScroll: true }); try { if (pos != null) e.setSelectionRange(pos, pos); } catch { } } }
  else { scrollTo(0, 0); $('#main')?.focus({ preventScroll: true }); if (r === 'roadmap' && s) $('#w' + (+s))?.scrollIntoView(); }
  document.title = ($('h1')?.textContent || 'Home') + ' | Newcomer Job-Readiness Toolkit';
}
function leave() { stopTimer(); stopRec(); try { speechSynthesis.cancel(); } catch { } }

/* ---------- AI helpers in the interface ---------- */
const OUT = {};
const redact = t => { t = String(t || '').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]').replace(/(\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/g, '[phone]'); const n = (U.resume.name || '').trim(); return n.length > 2 ? t.split(n).join('[name]') : t; };
function aiContext() {
  const i = U.intake, w = curWeek(), p = plan()[w - 1], c = U.checkins[w] || {}, nm = f => p.tasks.filter(t => !!U.plan.done[t.id] === f).map(t => t.t).join('; ');
  return [`Plan: week ${w} of ${U.plan.length}, about ${[0, 3, 6, 10][U.plan.hours]} hours a week.`, `This week: ${p.theme}.`, `Done: ${nm(true) || 'nothing yet'}.`, `Not done: ${nm(false) || 'nothing'}.`,
    `English level: CLB ${i.clb || 'unknown'}. Region: ${{ hrm: 'Halifax', valley: 'Annapolis Valley', rural: 'rural Nova Scotia' }[i.region] || 'Nova Scotia'}. Licence needed: ${i.regulated || 'unknown'}. Has a resume: ${i.hasResume || 'unknown'}.`, `Barriers: ${(i.barriers || []).join(', ') || 'none given'}.`, `Applications sent: ${U.apps.filter(a => a.status !== 'saved').length}. People contacted: ${U.contacts.filter(c => c.status !== 'to do').length}.`,
    ...(Object.values(c).some(Boolean) ? [`Weekly check-in: ${Object.entries(c).filter(x => x[1]).map(([k, v]) => k + ': ' + v).join('; ')}.`] : []), ...(U.ai.shareStatus && i.status ? [`Immigration status: ${i.status}.`] : [])].join('\n');
}
const PLANSENDS = 'your plan, progress, check-in, English level, region and barriers';
/* id -> button label, what is sent, prompt */
const JOBS = {
  tasks: { label: 'Suggest tasks for this week', sends: PLANSENDS, prompt: () => aiContext() + '\n\nSuggest exactly 3 small extra tasks for this week. Each under 15 words, doable in under one hour, and different from the tasks above. Reply with 3 lines, each starting with "- ". No other text.' },
  review: { label: 'Review my week', sends: PLANSENDS, prompt: () => aiContext() + '\n\nReview my week in under 150 words: what went well, one thing to change, and the single most useful next step.' },
  bullet: { label: 'Rewrite with AI', sends: 'this duty and result', ok: () => U.bullet?.duty, need: 'Write your duty first.', prompt: () => `Rewrite this as 3 different resume bullets in Canadian style (action verb, task, result). Use only these facts.\nDuty: ${redact(U.bullet.duty)}\nDetails: ${redact(U.bullet.how)}\nResult: ${redact(U.bullet.result)}` },
  match: { label: 'Explain what to change', sends: 'the posting and your resume, with email addresses and phone numbers removed,', ok: () => U.match.job && U.match.text, need: 'Add the posting and your resume first.', prompt: () => `Job posting:\n${redact(U.match.job).slice(0, 9000)}\n\nMy resume:\n${redact(U.match.text).slice(0, 9000)}\n\nName up to 5 specific changes to my resume for this posting. For each, quote the line to change. Separate what I can already prove from what I am missing. Never tell me to claim a skill I have not shown.` },
  letter: { label: 'Draft with AI', sends: 'your notes on this page', ok: () => U.letter.role && U.letter.proof, need: 'Add the job title and your proof first.', use: 'letter.text', prompt: () => `Write a cover letter of 180 to 250 words. Use only these facts.\nEmployer: ${U.letter.company || '[employer]'}\nJob: ${U.letter.role}\nWhy this employer: ${redact(U.letter.why) || '[add detail]'}\nProof: ${redact(U.letter.proof)}\nSign it with exactly [name].\nReply with only the letter.` },
  pitch: { label: 'Improve my pitch', sends: 'your pitch', ok: () => words(U.pitch.text) > 5, need: 'Write your pitch first.', prompt: () => `Improve this 30 to 60 second spoken introduction. Keep my facts and simple words. Give one improved version, then two short tips.\n\n${redact(U.pitch.text)}` },
  answer: { label: 'Get AI feedback', sends: 'the question and your typed answer', ok: () => words(IV.answer) > 4, need: 'Type your answer first.', prompt: () => `Interview question: ${IV.q.q}\nMy answer: ${redact(IV.answer)}\n\nGive feedback for an English learner: one strength, one fix for structure (STAR if it fits), up to three language corrections with the original and the corrected words, then a better version that uses only my facts.` }
};
function aiBox(id) {
  const j = JOBS[id], o = OUT[id];
  if (U.mode !== 'ai') return '';
  if (!aiReady()) return `<p class="note small">Connect your AI to get help here. ${link('settings/ai', 'Set up AI', '')}</p>`;
  return `<div class="stack"><div class="row"><button type="button" class="btn" data-act="ai" data-id="${id}" ${o?.busy ? 'disabled' : ''}>${o?.busy ? 'Waiting for the AI' : j.label}</button><span class="small muted">Sends ${j.sends} to ${esc(aiWhere())}. Your target job and type of work are included.</span></div>
  <div aria-live="polite">${o?.err ? `<p class="note warn">${esc(o.err)}</p>` : o?.text ? aiResult(id, o.text) : ''}</div></div>`;
}
function aiResult(id, t) {
  const lines = id === 'tasks' ? t.split('\n').filter(l => /^\s*([-•*]|\d+[.)])\s/.test(l)).map(l => l.replace(/^\s*([-•*]|\d+[.)])\s+/, '').replace(/\*\*/g, '').slice(0, 200)) : [];
  return `<div class="tight">${lines.length ? `<ul class="list">${lines.map((l, i) => `<li class="row between"><span>${esc(l)}</span>${act('addSug', 'Add to this week', '', { t: l, id: 's' + i })}</li>`).join('')}</ul>` : `<div class="out">${esc(t)}</div><div class="row">${act('copyOut', 'Copy', '', { id })}${JOBS[id].use ? act('useOut', 'Use this draft', '', { id }) : ''}</div>`}<p class="small muted">AI can be wrong. Check every fact before you use it.</p></div>`;
}
ACT.ai = async el => {
  const id = el.dataset.id, j = JOBS[id], me = U.id;
  if (OUT[id]?.busy) return;
  if (j.ok && !j.ok()) { OUT[id] = { err: j.need }; return render(); }
  const mine = OUT[id] = { busy: 1 }; render();
  let res; try { res = { text: await aiChat(aiSystem(), [{ role: 'user', content: j.prompt() }]) }; } catch (e) { res = { err: e.message }; }
  if (U?.id !== me || OUT[id] !== mine) return;
  OUT[id] = res; render();
};
ACT.copyOut = el => copy(OUT[el.dataset.id].text);
ACT.useOut = el => { const p = JOBS[el.dataset.id].use, put = () => { setPath(p, OUT[el.dataset.id].text.replace(/\[name\]/g, () => U.resume.name || U.name)); touch(); save(); render(); say('Draft added'); }; if ((getPath(p) || '').trim()) ask('Replace your letter?', 'The AI draft will replace the text you have now.', 'Replace', put); else put(); };
ACT.addSug = el => { const t = el.dataset.t; U.plan.extra.push({ id: uid(), week: curWeek(), t }); OUT.tasks.text = OUT.tasks.text.split('\n').filter(l => !l.replace(/\*\*/g, '').includes(t)).join('\n'); if (!/^\s*([-•*]|\d+[.)])\s/m.test(OUT.tasks.text)) delete OUT.tasks; touch(); save(); render(); say('Task added'); };

/* ---------- plan views ---------- */
function taskRow(t) {
  const d = !!U.plan.done[t.id];
  return `<div class="task"><label class="check"><input type="checkbox" data-task="${esc(t.id)}" id="t-${esc(t.id)}" ${d ? 'checked' : ''}><span class="${d ? 'done' : ''}">${esc(t.t)}</span></label>${t.go ? `<a class="btn text" href="#/${t.go}" aria-label="Open: ${esc(t.t)}">Open</a>` : ''}${t.mine ? act('delTask', 'Remove', 'text', { id: t.mine }) : ''}</div>`;
}
/* The roadmap drawn as a dashed course on a sea chart. */
const routeLine = p => { const n = p.length, c = curWeek(), y = i => Math.round(34 + 22 * Math.sin(i * 1.25 + .6)), pts = p.map((w, i) => [(i + .5) / n * 1200, y(i)]);
  const d = pts.map(([x, v], i) => { if (!i) return `M${x} ${v}`; const [a, b] = pts[i - 1], m = (a + x) / 2; return `C${m} ${b} ${m} ${v} ${x} ${v}`; }).join('');
  return `<div class="course"><svg viewBox="0 0 1200 68" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg><ol class="route" aria-label="Roadmap weeks">${p.map((w, i) => `<li style="--y:${y(i)}px" class="${w.n === c ? 'now' : ''} ${w.full ? 'full' : ''}"><a href="#/roadmap/${w.n}" ${w.n === c ? 'aria-current="step"' : ''} aria-label="Week ${w.n}: ${esc(w.theme)}${w.full ? ', done' : ''}${w.n === c ? ', this week' : ''}"><span>${w.n}</span></a></li>`).join('')}</ol></div>`; };
VIEWS.home = () => {
  const p = plan(), n = curWeek(), w = p[n - 1], future = dayDiff(today(), U.plan.start), over = dayDiff(U.plan.start, today()) >= U.plan.length * 7;
  const due = [...U.apps.filter(a => a.follow && a.follow <= today() && ['applied', 'interview'].includes(a.status)).map(a => [`Follow up with ${a.company || 'employer'}`, 'applications']), ...U.contacts.filter(c => c.next && c.next <= today() && c.status !== 'done').map(c => [`Contact ${c.name}`, 'network/contacts']), ...U.progs.filter(c => c.follow && c.follow <= today() && !['joined', 'no'].includes(c.status)).map(c => [`Follow up: ${c.name}`, 'local/saved'])];
  const dueW = allWords().filter(x => U.vocab[x.id] && isDue(x)).length, ms = milestones().find(m => m[2].some(x => !x[1])), old = U.backup ? dayDiff(U.backup, today()) >= 14 : dayDiff(U.created, today()) >= 7;
  return `${head(over ? 'You reached the end of your roadmap' : future > 0 ? `Your roadmap starts ${nice(U.plan.start)}` : `Week ${n}: ${esc(w.theme)}`, over ? 'Compare your results with your goals, then start a new roadmap in Settings.' : U.intake.target ? 'Working towards: ' + esc(U.intake.target) : 'Add a target job in Settings to make your plan more useful.')}
  ${routeLine(p)}
  ${stalled() ? `<div class="note warn tight"><h2>It has been a while</h2><p>Many people pause. Pick one small task below, or talk to someone. ${esc(w.human[0])}</p>${link('local', 'Find local help')}</div>` : ''}
  <div class="dash"><section class="panel stack"><div class="row between"><h2>${future > 0 ? 'Your first week' : over ? 'Your last week' : 'This week'}</h2><span class="tag ${w.full ? 'ok' : ''}">${w.d} of ${w.tasks.length} done</span></div><div>${w.tasks.map(taskRow).join('')}</div><div class="row">${link('roadmap/' + n, 'See this week in full', 'btn main')}${link('progress', 'Weekly check-in')}</div>${aiBox('tasks')}</section>
  <div class="stack aside"><section class="tight"><h2>Talk to a person</h2><p>${esc(w.human[0])}</p>${link('local/find', 'Find a program', '')}</section>
  ${firstBox()}
  ${due.length ? `<section class="tight"><h2>Due now</h2><ul>${due.slice(0, 5).map(d => `<li>${link(d[1], esc(d[0]), '')}</li>`).join('')}</ul></section>` : ''}
  <section class="tight"><h2>Words</h2><p>${dueW ? `${dueW} ${dueW === 1 ? 'word is' : 'words are'} ready to review.` : 'No reviews are due. You can learn new words.'}</p>${link('words/' + w.mods[0].vocab, 'Practise words', '')}</section>
  ${ms ? `<section class="tight"><h2>Next milestone: ${ms[1]}</h2><ul>${ms[2].map(x => `<li>${x[0]}${x[1] ? ' <span class="tag ok">Done</span>' : ''}</li>`).join('')}</ul></section>` : ''}
  ${old ? `<section class="note tight"><h2>Back up your work</h2><p class="small">${U.backup ? 'Your last backup was ' + nice(U.backup) + '.' : 'You have not made a backup yet.'} Everything is only in this browser.</p>${act('export', 'Download a backup')}</section>` : ''}</div></div>`;
};
VIEWS.roadmap = s => {
  const p = plan(), cur = curWeek(), open = +s || cur; let ph = -1;
  return `<div class="row between">${head('Your roadmap', `${U.plan.length} weeks from ${nice(U.plan.start)}, about ${['', '3', '6', '10 or more'][U.plan.hours]} hours a week.`)}<div class="row no-print">${act('planTxt', 'Download as text')}${link('setup/1', 'Change my plan')}</div></div>${routeLine(p)}
  <div>${p.map(w => `${w.phase !== ph ? (ph = w.phase, `<h2 class="phase">${PHASES[ph]}</h2>`) : ''}<details class="week ${w.full ? 'full' : ''} ${w.n === cur ? 'now' : ''}" id="w${w.n}" ${w.n === open ? 'open' : ''}><summary><span class="num">${w.n}</span><span class="ttl">${esc(w.theme)}</span>${w.n === cur ? '<span class="tag hot">This week</span>' : ''}<span class="small muted">${w.d} of ${w.tasks.length}</span></summary>
    <div class="body stack"><p>Read first: ${[...new Set(w.mods.map(m => m.lesson))].map(l => link('guides/' + l, GUIDES[l].title, '')).join(', ')}</p><div>${w.tasks.map(taskRow).join('')}</div>
    <form data-form="addTask" data-week="${w.n}" class="row no-print"><label class="f grow"><span>Add your own task</span><input type="text" name="t" maxlength="160" required></label><button class="btn end">Add</button></form>
    <dl class="x"><dt>What you will have at the end</dt><dd>${w.make.map(esc).join('. ')}.</dd><dt>Talk to a person</dt><dd>${w.human.map(esc).join(' ')}</dd></dl></div></details>`).join('')}</div>`;
};
VIEWS.worksheets = s => {
  const w = Object.hasOwn(SHEETS, s) && SHEETS[s];
  if (!w) return `${head('Worksheets', 'Write short notes. Everything saves as you type.')}<ul class="list">${Object.entries(SHEETS).filter(([k]) => !(youth() && k === 'credentials')).map(([k, x]) => { const f = x.fields.filter(q => (U.sheets[k]?.[q[0]] || '').trim()).length; return `<li class="row between"><div><b>${x.title}</b><br><span class="small muted">${f ? `${f} of ${x.fields.length} answers written` : 'Not started'}</span></div><a class="btn" href="#/worksheets/${k}" aria-label="${f ? 'Continue' : 'Start'}: ${x.title}">${f ? 'Continue' : 'Start'}</a></li>`; }).join('')}</ul>`;
  return `<p>${link('worksheets', 'All worksheets', '')}</p>${head(w.title, w.intro)}<div class="stack mid">${w.checks ? `<div>${w.checks.map((c, i) => tick(`sheets.${s}.c${i}`, esc(c))).join('')}</div>` : ''}${w.fields.map(([k, l, t]) => field(`sheets.${s}.${k}`, esc(l), { type: t })).join('')}<div class="row">${act('sheetTxt', 'Download as text', '', { id: s })}${link('roadmap', 'Back to roadmap')}</div></div>`;
};
VIEWS.progress = s => {
  if (s === 'dates' || s === 'summary') return progressExtra(s);
  const p = plan(), n = Math.min(U.plan.length, Math.max(1, +s || curWeek())), c = `checkins.${n}.`, rows = Object.entries(U.checkins).filter(([k, v]) => plain(v) && Object.values(v).some(Boolean) && +k);
  return `${progressTop('')}
  <section class="panel stack"><div class="row between"><h2>Check-in for week ${n}</h2><label class="row"><span>Week</span><select data-go="progress" id="pw" style="width:auto">${p.map(w => `<option ${w.n === n ? 'selected' : ''}>${w.n}</option>`).join('')}</select></label></div>
  <div class="grid2">${field(c + 'hours', 'Hours I worked on this', { type: 'number' })}${field(c + 'apps', 'Applications sent', { type: 'number' })}${field(c + 'replies', 'Replies or interviews', { type: 'number' })}</div>
  ${radios(c + 'confidence', 'How confident do you feel?', [[1, '1 Low'], [2, '2'], [3, '3'], [4, '4'], [5, '5 High']])}
  <div class="grid2">${field(c + 'worked', 'What worked', { type: 'area' })}${field(c + 'hard', 'What was hard', { type: 'area' })}</div>${field(c + 'next', 'My one priority for next week')}${n === curWeek() ? aiBox('review') : ''}</section>
  <section class="stack"><h2>Milestones</h2><ul class="list">${milestones().map(m => { const d = m[2].filter(x => x[1]).length; return `<li><div class="row between"><h3>${m[1]}${U.plan.length === 12 ? ` (week ${m[0]})` : ''}</h3><span class="tag ${d === m[2].length ? 'ok' : ''}">${d} of ${m[2].length}</span></div><ul class="small">${m[2].map(x => `<li>${x[0]}: ${x[1] ? 'done' : 'not yet'}</li>`).join('')}</ul></li>`; }).join('')}</ul></section>
  ${rows.length ? `<section class="stack"><h2>All check-ins</h2><div class="scroll"><table><thead><tr><th>Week</th><th>Hours</th><th>Sent</th><th>Replies</th><th>Confidence</th><th>Priority</th></tr></thead><tbody>${rows.map(([k, v]) => `<tr><td>${+k}</td>${['hours', 'apps', 'replies', 'confidence', 'next'].map(f => `<td>${esc(v[f] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}`;
};
VIEWS.guides = s => {
  if (s === 'arrival') return firstView();
  const g = Object.hasOwn(GUIDES, s) && GUIDES[s];
  if (!g) return `${head('Guides', 'Short lessons in plain English.')}<ul class="list"><li>${link('guides/arrival', 'First weeks in Nova Scotia', '')}: a checklist you can tick</li>${Object.entries(GUIDES).map(([k, x]) => `<li>${link('guides/' + k, x.title, '')}</li>`).join('')}</ul>`;
  return `<p>${link('guides', 'All guides', '')}</p><article class="guide"><h1>${g.title}</h1>${g.legal ? `<p class="note">General information checked ${CHECKED}. It is not legal advice. Rules change, so confirm with the official source.</p>` : ''}${g.body.replace(/<(\/?)h3>/g, '<$1h2>')}</article>`;
};

/* ---------- settings ---------- */
VIEWS.settings = s => {
  if (s === 'ai') return aiSettings();
  return `${head('Settings', 'These settings are only for ' + esc(U.name) + '.')}
  <section class="stack"><h2>User</h2><div class="grid2">${field('name', 'Name', { max: 40, redraw: 1 })}${field('color', 'Colour', { redraw: 1, opts: COLORS.map((c, i) => [c, ['Blue', 'Green', 'Rust', 'Purple', 'Ochre', 'Teal'][i]]) })}${field('settings.theme', 'Appearance', { redraw: 1, opts: [['auto', 'Match my device'], ['light', 'Light'], ['dark', 'Dark']] })}${field('settings.size', 'Text size', { redraw: 1, opts: [['normal', 'Normal'], ['large', 'Large']] })}</div></section>
  <section class="stack"><h2>Mode</h2>${radios('mode', 'How should the app help?', [['manual', 'Manual'], ['ai', 'AI-guided']], { redraw: 1 })}${U.mode === 'ai' ? `<div class="row">${link('settings/ai', aiReady() ? 'AI settings' : 'Set up AI', 'btn main')}<span class="small muted">${aiReady() ? 'Connected to ' + esc(aiWhere()) : 'Not connected yet. Manual tools still work.'}</span></div>` : ''}</section>
  <section class="stack"><h2>Roadmap</h2><p>Change your answers and the app updates your plan. Finished tasks and your notes stay.</p><div class="row">${link('setup/1', 'Change my answers')}${act('restart', 'Start a new roadmap')}</div></section>
  <section class="stack"><h2>Backup</h2><p>${U.backup ? 'Last backup: ' + nice(U.backup) + '.' : 'No backup yet.'} The file holds everything for this user except the AI key. It is not encrypted, so keep it somewhere private.</p><div class="row">${act('export', 'Download a backup', 'main')}${index.users.length > 1 ? act('exportAll', 'Back up all users in one file') : ''}${act('import', 'Restore a backup')}</div></section>
  <section class="stack"><h2>Privacy</h2>${LOCAL}</section>
  <section class="stack"><h2>Delete</h2><p>This removes ${esc(U.name)} and all of their work from this browser.</p>${act('delUser', 'Delete this user', 'bad')}</section>`;
};
let TEST = {}, MODELS = [];
function aiSettings() {
  const p = prov(), y = youth(), loc = p.local || (U.ai.provider === 'custom' && isLocalHost(aiBase())), ready = U.ai.consent && (!y || U.ai.adult);
  if (U.mode !== 'ai') return `${head('AI setup', 'This user is in manual mode.')}${link('settings', 'Change the mode in Settings')}`;
  return `<p>${link('settings', 'All settings', '')}</p>${head('Connect your AI', 'You bring your own AI. Until the test below works, the app stays in manual mode.')}
  <div class="stack mid"><h2>1. Choose your AI</h2>${field('ai.provider', 'Provider', { redraw: 1, opts: Object.entries(PROVIDERS).map(([k, v]) => [k, v.name]) })}
  ${U.ai.provider === 'custom' ? field('ai.base', 'Address of your agent', { type: 'url', redraw: 1, ph: 'https://example.com/v1', hint: 'It must accept OpenAI-style requests at /chat/completions and allow requests from a browser.' }) : ''}
  ${loc ? `<div class="note tight"><h3>Allow this app to connect</h3><p class="small">${U.ai.provider === 'ollama' ? 'Set <code>OLLAMA_ORIGINS=*</code>, then restart Ollama. This lets any web page you open reach Ollama, so remove it when you are not using this app.' : 'Start the local server and turn on CORS in its settings. This lets web pages you open reach it, so stop the server when you are not using this app.'} ${p.help ? `<a href="${p.help}" target="_blank" rel="noopener">Read the provider's instructions</a>` : ''}</p></div>` : p.help ? `<p>You need an API key, which is separate from a chat subscription and may cost money. <a href="${p.help}" target="_blank" rel="noopener">Get a key from ${p.name}</a> and set a spending limit there if you can.</p>` : ''}
  <h2>2. Add your details</h2>${p.local ? '' : `<label class="f" for="aikey"><span>API key${p.key ? '' : ' (if your agent needs one)'}</span><small>Treat this like a password.</small><input type="password" id="aikey" data-key value="${esc(aiKey())}" autocomplete="off" spellcheck="false"></label>${tick('ai.remember', 'Remember the key in this browser. Anyone who can use this browser could read it. If you leave this off, you enter the key again each time.')}`}
  <div class="tight">${field('ai.model', 'Model name', { hint: 'Copy it from your provider, or load the list.' })}<div class="row">${act('models', TEST.loading ? 'Loading' : 'Load the list')}${MODELS.length ? `<select data-model id="modelpick" aria-label="Choose a model" class="grow"><option value="">Choose from ${MODELS.length} models</option>${MODELS.map(m => `<option ${m === U.ai.model ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select>` : ''}</div></div>
  ${field('ai.lang', 'Also explain in this language (optional)', { ph: 'For example, Turkish, Arabic or Ukrainian' })}
  <h2>3. Agree and test</h2><p class="note">When you press an AI button, the text named beside it goes to ${baseOK() ? esc(aiWhere()) : 'your provider'}. ${loc ? '' : 'Their privacy rules apply and they may charge you. '}Nothing you write is sent until you press a button.</p>
  <div>${tick('ai.consent', 'I understand and agree.', { redraw: 1 })}${y ? tick('ai.adult', 'I am this young person\'s parent or guardian. I checked the provider\'s age rules and I agree.', { redraw: 1 }) : tick('ai.shareStatus', 'Also share my immigration status with the AI (optional).')}</div>
  <div class="row"><button type="button" class="btn main" data-act="testAI" ${TEST.busy || !ready ? 'disabled' : ''}>${TEST.busy ? 'Testing' : 'Test the connection'}</button>${aiReady() ? link('coach', 'Open the AI coach') : ''}</div>
  <div aria-live="polite">${TEST.msg ? `<p class="note ${TEST.ok ? '' : 'warn'}">${esc(TEST.msg)}</p>` : aiReady() ? '<p><span class="tag ok">Connected</span></p>' : ''}</div></div>`;
}
const aiSig = () => JSON.stringify([U.ai.provider, U.ai.base, U.ai.model, aiKey()]);
const aiChanged = () => { U.ai.tested = false; TEST = {}; };
ACT.models = async () => { const me = U.id, pr = U.ai.provider; TEST = { loading: 1 }; render(); let m = [], t = {}; try { m = await aiModels(); if (!m.length) t = { msg: 'The provider returned no models. Type the name instead.' }; } catch (e) { t = { msg: e.message }; } if (U?.id !== me || U.ai.provider !== pr) return; MODELS = m; TEST = t; render(); };
ACT.testAI = async () => {
  const me = U.id; if (!U.ai.model.trim()) { TEST = { msg: 'Add a model name first.' }; return render(); } if (prov().key && !aiKey()) { TEST = { msg: 'Add your API key first.' }; return render(); }
  const sig = aiSig(); TEST = { busy: 1 }; render(); let r;
  try { await aiChat('You are a connection test.', [{ role: 'user', content: 'Reply with the word OK.' }]); r = { ok: 1, msg: 'Connected. AI-guided mode is on.' }; } catch (e) { r = { msg: e.message }; }
  if (U?.id !== me || sig !== aiSig()) return;
  U.ai.tested = !!r.ok; TEST = r; save(); render();
};
VIEWS.coach = () => {
  if (U.mode !== 'ai') return `${head('AI coach', 'The coach is part of AI-guided mode.')}${link('settings', 'Change the mode in Settings')}`;
  if (!aiReady()) return `${head('AI coach', 'Connect your own AI to use the coach. The rest of the app works without it.')}${link('settings/ai', 'Set up AI', 'btn main')}`;
  const b = OUT.chat?.busy;
  return `<div class="row between">${head('AI coach', `Sends your message, recent chat, plan, English level, region and barriers to ${esc(aiWhere())}.`)}${U.chat.length ? act('clearChat', 'Clear chat') : ''}</div>
  ${U.chat.length ? '' : `<div class="opts">${['What should I do next?', 'Help me explain my experience from abroad', 'Practise small talk with me', 'Give me one interview question'].filter(q => !(youth() && /abroad/.test(q))).map((q, i) => act('chatQ', q, '', { t: q, id: 'q' + i })).join('')}</div>`}
  <div class="chat" aria-live="polite">${U.chat.map(m => `<div class="msg ${m.role === 'user' ? 'me' : ''}"><span class="small muted">${m.role === 'user' ? 'You' : 'AI coach'}</span>\n${esc(m.content)}</div>`).join('')}${b ? '<p class="muted">The coach is writing.</p>' : ''}${OUT.chat?.err ? `<p class="note warn">${esc(OUT.chat.err)}</p>` : ''}</div>
  <form data-form="chat" class="stack"><label class="f" for="chatbox"><span>Your message</span><textarea id="chatbox" name="t" required maxlength="4000">${esc(OUT.chat?.draft || '')}</textarea></label><div class="row"><button class="btn main" ${b ? 'disabled' : ''}>Send</button><span class="small muted">AI can be wrong. Do not share ID numbers or your SIN.</span></div></form>`;
};
async function chat(t) {
  t = (t || '').trim(); if (!t || OUT.chat?.busy || !aiReady()) return; const me = U.id;
  U.chat.push({ role: 'user', content: t }); const mine = OUT.chat = { busy: 1 }; render();
  const h = U.chat.slice(-12).map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: String(m.content) })); while (h.length && h[0].role !== 'user') h.shift();
  let r, e; try { r = await aiChat(aiSystem() + '\n\nAbout this user:\n' + aiContext(), h); } catch (x) { e = x.message; }
  if (U?.id !== me || OUT.chat !== mine) return;
  if (r) { U.chat.push({ role: 'assistant', content: r }); U.chat = U.chat.slice(-60); OUT.chat = null; touch(); } else { U.chat.pop(); OUT.chat = { err: e, draft: t }; }
  save(); render(); if (r) $$('.msg').at(-1)?.scrollIntoView({ block: 'nearest' });
}
FORM.chat = d => chat(d.t); ACT.chatQ = el => chat(el.dataset.t);
ACT.clearChat = () => ask('Clear this chat?', 'The messages will be deleted from this browser.', 'Clear', () => { U.chat = []; OUT.chat = null; save(); render(); }, 1);

/* ---------- users, plan, backup actions ---------- */
ACT.seen = () => { index.seen = true; store.set('index', index); go('new'); };
ACT.menu = () => { const s = $('#side'); s.classList.toggle('open'); (s.classList.contains('open') ? $('button', s) : $('.menu'))?.focus(); };
ACT.skip = () => $('#main').focus();
function resetTemp() { leave(); for (const k in OUT) delete OUT[k]; TEST = {}; MODELS = []; IV = newIV(); WD = newWD(); M = null; PF = newPF(); LQ = SQ = ''; TK = {}; LF = false; }
ACT.open = el => { U = loadUser(el.dataset.id); if (!U) { index.users = index.users.filter(u => u.id !== el.dataset.id); store.set('index', index); return render(); } resetTemp(); lastRoute = ''; go('home'); };
ACT.switch = () => { save(true); delete keys[U.id]; U = null; resetTemp(); lastRoute = ''; go('users'); };
FORM.create = d => { const name = d.name.trim(); if (!name) return; U = blank(); U.name = name; U.kind = d.kind; U.mode = d.mode; U.color = COLORS[index.users.length % COLORS.length]; U.plan.start = today(); if (d.kind === 'youth') U.plan.hours = 1; resetTemp(); save(true); go('setup/1'); };
FORM.setup = (d, f) => { const n = +f.dataset.n; if (n < 3) { save(true); return go('setup/' + (n + 1)); } if (!nice(U.plan.start)) U.plan.start = today(); const first = !U.plan.active; U.plan.active = true; touch(); save(true); go(first && U.mode === 'ai' && !aiReady() ? 'settings/ai' : 'home'); };
FORM.addTask = (d, f) => { if (!d.t.trim()) return; U.plan.extra.push({ id: uid(), week: +f.dataset.week, t: d.t.trim() }); touch(); save(); render(); say('Task added'); };
ACT.delTask = el => { U.plan.extra = U.plan.extra.filter(e => e.id !== el.dataset.id); save(); render(); };
ACT.restart = () => ask('Start a new roadmap?', 'This clears ticked tasks, your own tasks and check-ins. Resumes, contacts, applications and worksheets stay.', 'Start new', () => { U.plan.done = {}; U.plan.extra = []; U.checkins = {}; U.plan.start = today(); touch(); save(true); go('setup/1'); }, 1);
ACT.delUser = () => ask(`Delete ${U.name}?`, 'This cannot be undone. Download a backup first if you might need this work.', 'Delete', () => { clearTimeout(saveT); const id = U.id; U = null; delete keys[id]; store.del('user:' + id); index.users = index.users.filter(u => u.id !== id); store.set('index', index); resetTemp(); go('users'); }, 1);
const clean = u => { const c = JSON.parse(JSON.stringify(u)); c.ai.key = ''; c.ai.tested = false; c.ai.remember = false; return c; };
ACT.export = () => { U.backup = today(); save(true); download(`toolkit-backup-${slug(U.name)}-${today()}.json`, JSON.stringify({ app: 'njt', user: clean(U) }), 'application/json'); render(); };
ACT.exportAll = () => {
  if (U) save(true);
  const all = index.users.map(x => loadUser(x.id)).filter(Boolean); for (const x of all) { x.backup = today(); if (U?.id === x.id) { U.backup = x.backup; save(true); } else store.set('user:' + x.id, x); }
  download(`toolkit-backup-all-users-${today()}.json`, JSON.stringify({ app: 'njt', users: all.map(clean) }), 'application/json'); render(); say(`${all.length} users backed up`);
};
/* A backup holds one user or several. Restored users are always added, never merged into an existing one. */
ACT.import = () => {
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.hidden = true; document.body.append(i); i.addEventListener('cancel', () => i.remove());
  i.onchange = async e => {
    e.stopPropagation(); const f = i.files[0]; i.remove(); let L; try { if (!f || f.size > 2e7) throw 0; const j = JSON.parse(await f.text()), l = Array.isArray(j.users) ? j.users : [j.user]; if (j.app !== 'njt' || !l.length || !l.every(plain)) throw 0; L = l.map(x => cleanUser(merge(blank(), x))); } catch { return ask('This file could not be restored', 'Choose a backup file that was downloaded from this app.', 'OK', null); }
    if (U) { save(true); delete keys[U.id]; } U = null; const added = [];
    for (const n of L) {
      n.id = uid(); Object.assign(n.ai, { key: '', tested: false, consent: false, adult: false }); if (index.users.some(u => u.name === n.name)) n.name = (n.name + ' (restored)').slice(0, 60);
      if (!store.set('user:' + n.id, n)) { store.del('user:' + n.id); break; }
      index.users.push({ id: n.id, name: n.name, kind: n.kind, color: n.color, mode: n.mode }); added.push(n);
    }
    index.seen = true; const saved = store.set('index', index); resetTemp(); lastRoute = '';
    if (L.length === 1 && added.length) { U = loadUser(added[0].id); go('home'); } else go('users');
    if (added.length < L.length || !saved) ask('Not everything was restored', `This browser is out of space. ${added.length} of ${L.length} users were restored.`, 'OK', null);
  };
  i.click();
};
ACT.planTxt = () => download(`roadmap-${slug(U.name)}.txt`, `Roadmap for ${U.name}\n${U.plan.length} weeks from ${nice(U.plan.start)}\n\n` + plan().map(w => `WEEK ${w.n}: ${w.theme}\n${w.tasks.map(t => `[${U.plan.done[t.id] ? 'x' : ' '}] ${t.t}`).join('\n')}\nResult: ${w.make.join('. ')}\nTalk to a person: ${w.human.join(' ')}\n`).join('\n'));
ACT.sheetTxt = el => { const w = SHEETS[el.dataset.id], v = U.sheets[el.dataset.id] || {}; download(slug(w.title) + '.txt', w.title + '\n\n' + (w.checks || []).map((c, i) => `[${v['c' + i] ? 'x' : ' '}] ${c}\n`).join('') + '\n' + w.fields.map(f => `${f[1]}\n${v[f[0]] || ''}\n`).join('\n')); };
