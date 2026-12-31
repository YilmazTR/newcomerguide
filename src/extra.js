/* ---------- shared ---------- */
const out = (u, l) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${l}</a>`;
const numOf = v => { const n = parseFloat(v); return Number.isFinite(n) && n > 0 ? n : 0; };
const money = (n, d = 0) => '$' + n.toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
const find = (id, data, v, label, hint = '') => `<label class="f" for="${id}"><span>${label}</span>${hint ? `<small>${hint}</small>` : ''}<input type="search" id="${id}" ${data} value="${esc(v)}" autocomplete="off"></label>`;
const has1 = (q, ...t) => { const T = t.join(' ').toLowerCase(); return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => T.includes(w)); };
const localTabs = c => tabs('local', [['', 'Organizations'], ['find', 'Find a program'], ['saved', `My programs${U.progs.length ? ` (${U.progs.length})` : ''}`], ['licences', 'Licences']], c);
const appTabs = c => tabs('applications', [['', 'My applications'], ['boards', 'Job boards'], ['pay', 'Pay and offers']], c);
const wordTop = c => head('Workplace words') + tabs('words', [['cards', 'Flashcards'], ['talk', 'Conversations'], ['quiz', 'Quiz'], ['list', 'All words']], c);
const progressTop = c => head('Progress', { '': 'A five-minute check-in each week shows you what is working.', dates: 'Every date in your plan, in one place.', summary: 'One page to take to a career practitioner or settlement worker.' }[c]) + tabs('progress', [['', 'Check-in'], ['dates', 'Dates'], ['summary', 'Appointment page']], c);

/* ---------- program finder ---------- */
const newPF = () => ({ q: '', type: '', who: '', fit: true, n: 20 });
let PF = newPF(), LQ = '', SQ = '', TK = {};
let PALL;
const allProgs = () => PALL ||= SERVICES.flatMap(s => { const t = (PTAG[s.id] || '').split(','); return (PROGRAMS[s.id] || []).filter(Array.isArray).map((p, i) => ({ id: s.id + '~' + slug(p[0]), s, name: p[0], what: p[1], req: p[2], url: p[3], flag: p[4] || '', tag: t[i] || '' })); });
/* Compares the page's stated limits with this user's answers. It never says that someone is eligible. */
function fit(p) {
  const i = U.intake, no = [], ask = [], reg = i.region, clb = { '1-3': [1, 3], '4-5': [4, 5], '6-7': [6, 7], '8+': [8, 12] }[i.clb], lim = PCLB[p.name];
  if (p.flag === 'n' && ['worker', 'student'].includes(i.status)) no.push('Not for people on a work or study permit');
  if (p.s.id === 'yreach' && reg === 'hrm') no.push('For people who live outside Halifax');
  if (p.s.region === 'hrm' && reg && reg !== 'hrm') ask.push('Based in Halifax, so ask if you can join from your area');
  if (p.s.region === 'valley' && reg && reg !== 'valley') no.push('For the Annapolis Valley');
  if (p.tag.includes('y') && !youth()) no.push('For young people');
  if (!p.tag.includes('y') && youth()) ask.push('Ask about the age limit');
  if (lim && clb) { if (clb[1] < lim[0]) no.push(`Asks for CLB ${lim[0]} or higher`); if (clb[0] > lim[1]) no.push(`For CLB ${lim[1]} or below`); }
  if (/closed/.test(p.req)) ask.push('Applications were closed when we checked');
  if (!p.flag && ['worker', 'student'].includes(i.status)) ask.push('Ask if your permit is accepted');
  return { no, ask };
}
const flagTag = f => f === 'n' ? '<span class="tag hot">Not for work or study permits</span>' : f === 'y' ? '<span class="tag ok">Some permits accepted</span>' : '';
function findView() {
  const P = allProgs(), L = P.filter(p => (!PF.type || p.tag.includes(PF.type)) && (!PF.who || p.tag.includes(PF.who)) && has1(PF.q, p.name, p.what, p.req, p.s.name)), F = L.map(p => [p, fit(p)]), S = PF.fit ? F.filter(x => !x[1].no.length) : F, hid = F.length - S.length;
  const sel = (k, l, o, any) => `<label class="f"><span>${l}</span><select data-pf="${k}" id="pf-${k}"><option value="">${any}</option>${Object.entries(o).map(([v, n]) => `<option value="${v}" ${PF[k] === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
  return `${head('Find a program', `Search ${P.length} programs from ${new Set(P.map(p => p.s.id)).size} organizations. Checked ${CHECKED}.`)}${localTabs('find')}
  <div class="stack"><div class="grid2">${find('pf-q', 'data-pf="q"', PF.q, 'Search')}${sel('type', 'What you want', PTYPE, 'Anything')}${sel('who', 'Only programs for', PWHO, 'Everyone')}</div>
  <label class="check"><input type="checkbox" id="pf-fit" data-pf="fit" ${PF.fit ? 'checked' : ''}><span>Hide programs that do not match my answers about age, area, status and English</span></label>
  <p role="status"><b>${S.length} ${S.length === 1 ? 'program' : 'programs'}</b>${hid ? `, ${hid} hidden` : ''}. The organization decides who can join, so check with them before you apply. ${link('setup/1', 'Change my answers', '')}</p></div>
  ${S.length ? `<ul class="list finder">${S.slice(0, PF.n).map(([p, f]) => { const on = U.progs.some(x => x.id === p.id); return `<li><div class="tight"><h2>${out(p.url, esc(p.name))}</h2><p class="muted">${esc(p.s.name)}</p>${flagTag(p.flag)}</div><div class="tight"><p>${esc(p.what)}</p><p><b>Requirements:</b> ${p.req ? esc(p.req) : 'none listed on the program page. Ask before you apply.'}</p>${f.no.length ? `<p><span class="tag hot">May not fit</span> ${f.no.join('. ')}.</p>` : ''}${f.ask.length ? `<p><b>Before you apply:</b> ${f.ask.join('. ')}.</p>` : ''}<div>${on ? link('local/saved', 'Saved. Open my programs', '') : `<button type="button" class="btn" data-act="saveProg" data-id="${esc(p.id)}" aria-label="Save ${esc(p.name)}, ${esc(p.s.name)}">Save</button>`}</div></div></li>`; }).join('')}</ul>${S.length > PF.n ? `<div>${act('moreProg', `Show ${Math.min(20, S.length - PF.n)} more`)}</div>` : ''}` : '<p class="note">No program matches. Use fewer words, or clear a filter.</p>'}`;
}
ACT.moreProg = () => { const n = PF.n; PF.n += 20; render(); $$('.finder>li')[n]?.querySelector('a')?.focus(); };
ACT.saveProg = el => { const p = allProgs().find(x => x.id === el.dataset.id); if (!p || U.progs.some(x => x.id === p.id)) return; U.progs.unshift({ id: p.id, name: p.name, org: p.s.name, url: p.url, status: 'saved', follow: '', note: '', date: today() }); touch(); save(); render(); say('Program saved'); };
ACT.delProg = el => ask('Remove this program?', 'Your notes about it will be deleted.', 'Remove', () => { U.progs = U.progs.filter(p => p.id !== el.dataset.id); save(); render(); }, 1);
function savedView() {
  return `${head('My programs', 'Keep track of who you contacted and what they said.')}${localTabs('saved')}${U.progs.length ? `<ul class="list">${U.progs.map((p, i) => { const now = allProgs().find(x => x.id === p.id); return `<li class="stack"><div class="row between"><div><h2>${safeUrl(p.url) ? out(safeUrl(p.url), esc(p.name)) : esc(p.name)}</h2><p class="muted">${esc(p.org)}</p></div>${act('delProg', 'Remove', 'bad', { id: p.id })}</div>${now?.req ? `<p><b>Requirements:</b> ${esc(now.req)}</p>` : ''}<div class="grid2">${field(`progs.${i}.status`, 'Status', { opts: PST, redraw: 1 })}${field(`progs.${i}.follow`, 'Follow-up date', { type: 'date', redraw: 1 })}</div>${field(`progs.${i}.note`, 'Notes', { type: 'area', hint: 'Who you spoke to, what documents they need, when it starts.' })}</li>`; }).join('')}</ul>` : `<p>Nothing saved yet. Save a program and you can add notes and a follow-up date here.</p>${link('local/find', 'Find a program', 'btn main')}`}`;
}

/* ---------- licences ---------- */
function licView() {
  const G = LIC.map(([g, l]) => [g, l.filter(x => has1(LQ, x[0], x[1], x[3] || ''))]).filter(g => g[1].length);
  return `${head('Licences', `Some jobs need a licence or certificate in Nova Scotia. Contact the regulator before you pay for an assessment. Checked ${CHECKED}.`)}${localTabs('licences')}<div class="mid">${find('lic-q', 'data-lq', LQ, 'Find your work', 'For example, nurse, engineer or plumber')}</div>
  <div role="status">${G.length ? '' : `<p class="note">Your work is not on this list. That may mean you do not need a licence. Check the ${out(REGLIST, 'province\'s full list of regulators')}.</p>`}</div>
  ${G.map(([g, l]) => `<section class="tight"><h2>${g}</h2><ul class="list finder">${l.map(x => `<li><div><h3>${esc(x[0])}</h3></div><div class="tight"><p>${out(x[2], esc(x[1]))}</p>${x[3] ? `<p>${esc(x[3])}</p>` : ''}${x[4] ? `<p>${out(x[4][1], esc(x[4][0]))}</p>` : ''}</div></li>`).join('')}</ul></section>`).join('')}
  <section class="tight"><h2>Next steps</h2><ul><li>${link('worksheets/credentials', 'Fill in the credential action list', '')}</li><li>${link('guides/credentials', 'Read how credential recognition works', '')}</li><li>${out(REGLIST, 'See the province\'s full list of regulators')}</li></ul></section>`;
}

/* ---------- first weeks ---------- */
const firstDone = () => FIRST_ALL.filter(x => U.first[x[0]]).length;
const firstBox = () => youth() || firstDone() === FIRST_ALL.length ? '' : `<section class="tight"><h2>First weeks in Nova Scotia</h2><p>${firstDone() ? `${firstDone()} of ${FIRST_ALL.length} steps done.` : 'SIN, health card, bank, driving and more.'}</p>${link('guides/arrival', 'Open the checklist', '')}</section>`;
function firstView() {
  return `<p>${link('guides', 'All guides', '')}</p>${head('First weeks in Nova Scotia', `${firstDone()} of ${FIRST_ALL.length} steps done. Skip what does not apply to you.`)}<p class="note">General information from official pages, checked ${CHECKED}. Amounts and rules change, so open the link before you act.</p>
  ${FIRST.map(([g, l]) => `<section class="tight"><h2>${g}</h2><ul class="list steps">${l.map(([id, t, d, u, r, by]) => `<li>${tick('first.' + id, `<b>${esc(t)}</b>`, { redraw: 1 })}<div class="tight"><p>${esc(d)}</p>${by?.[U.intake.status] ? `<p><b>For you:</b> ${esc(by[U.intake.status])}</p>` : by && !U.intake.status ? `<ul>${Object.values(by).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<p class="links">${u.map(([l, h]) => out(h, esc(l))).join('')}${r ? link(r, 'Open in Local help', '') : ''}</p></div></li>`).join('')}</ul></section>`).join('')}`;
}

/* ---------- job boards ---------- */
const boardsView = () => `${head('Job boards', `Official places to look. Checked ${CHECKED}.`)}${appTabs('boards')}${BOARDS.map(([g, l]) => `<section class="tight"><h2>${g}</h2><ul class="list finder">${l.map(x => `<li><div><h3>${out(x[1], esc(x[0]))}</h3></div><p>${esc(x[2])}</p></li>`).join('')}</ul></section>`).join('')}
  <section class="tight"><h2>When you find a job</h2><ul><li>${link('guides/scams', 'Check that the posting is real', '')}</li><li>${link('resume/match', 'Compare the posting with your resume', '')}</li><li>Save it in ${link('applications', 'My applications', '')} with a follow-up date</li></ul></section>`;

/* ---------- pay and offers ---------- */
const otFrom = () => today() >= '2027-04-01' ? 44 : 48;
function payOf(rate, hours) {
  const ot = otFrom(), reg = Math.min(hours, ot), extra = Math.max(0, hours - ot), week = rate * reg + rate * 1.5 * extra, year = week * 52, y = +today().slice(0, 4), yr = y >= 2027 ? 2027 : 2026, r = RATES[yr];
  const cpp = youth() ? 0 : Math.max(0, Math.min(year, r.ympe) - 3500) * r.cpp + Math.max(0, Math.min(year, r.yampe) - r.ympe) * .04, ei = Math.min(year, r.mie) * r.ei;
  return { week, year, extra, cpp, ei, yr, ot };
}
function payView() {
  const rate = numOf(U.pay.rate), hours = Math.min(168, numOf(U.pay.hours)), p = rate && hours ? payOf(rate, hours) : null, net = p && p.year - p.cpp - p.ei, row = (l, n, b) => `<tr><th scope="row">${l}</th>${[n / 52, n / 26, n / 12, n].map(v => `<td>${b ? '<b>' : ''}${money(v, 2)}${b ? '</b>' : ''}</td>`).join('')}</tr>`;
  const O = U.offers.map(o => { const r = numOf(o.rate), h = Math.min(168, numOf(o.hours)), q = payOf(r, h), tc = numOf(o.cost), th = numOf(o.time); return { o, h, q, after: q.week - tc, per: h + th ? (q.week - tc) / (h + th) : 0 }; }), full = O.filter(x => x.q.week);
  return `${head('Pay and offers', 'Work out what a job pays, then compare offers.')}${appTabs('pay')}
  <section class="stack"><h2>Pay calculator</h2><div class="grid2 mid">${field('pay.rate', 'Pay per hour, in dollars', { type: 'number', redraw: 1 })}${field('pay.hours', 'Hours each week', { type: 'number', redraw: 1 })}</div>
  <div aria-live="polite">${p ? `${rate < MINWAGE ? `<p class="note warn">This is below the general minimum wage of ${out(PAYSRC.min, `$${MINWAGE} an hour`)}. Ask Labour Standards before you accept.</p>` : ''}<div class="scroll" tabindex="0" role="region" aria-label="Pay table"><table class="nums"><thead><tr><td></td><th scope="col">Week</th><th scope="col">Two weeks</th><th scope="col">Month</th><th scope="col">Year</th></tr></thead><tbody>${row('Pay before deductions', p.year)}${youth() ? '' : row(`CPP (pension), ${p.yr}`, -p.cpp).replaceAll('$-', '-$')}${row(`EI, ${p.yr}`, -p.ei).replaceAll('$-', '-$')}${row('Left before income tax', net, 1)}</tbody></table></div>` : '<p class="muted">Enter the pay and hours to see the result.</p>'}</div>
  <div class="stack mid"><ul><li>Income tax is not included, so your pay will be lower than the last line. The ${out(PAYSRC.pdoc, 'federal payroll calculator')} gives the full amount.</li>
  <li>The table assumes 52 paid weeks. CPP and EI use the ${out(PAYSRC.cpp, `federal rates for ${p?.yr || (today() >= '2027' ? 2027 : 2026)}`)}.${youth() ? ` You do not pay CPP ${out(PAYSRC.eighteen, 'before you turn 18')}.` : ''}</li>
  <li>Hours over ${otFrom()} in a week are counted at 1.5 times your pay. ${otFrom() === 48 ? `The limit changes from 48 to ${out(PAYSRC.ot, '44 hours on April 1, 2027')}.` : ''} Some jobs have different rules.</li><li>Vacation pay is ${out(PAYSRC.guide, 'at least 4% of your pay')}, and 6% from your eighth year. Ask if it is on top of the hourly rate.</li></ul></div></section>
  <section class="stack"><h2>Compare offers</h2><p>The travel cost and travel time can change which job is better.</p>${full.length > 1 ? `<div class="scroll" tabindex="0" role="region" aria-label="Offer comparison"><table class="nums"><thead><tr><th scope="col">Offer</th><th scope="col">Hours a week</th><th scope="col">Pay a week</th><th scope="col">After travel cost</th><th scope="col">Per hour with travel time</th></tr></thead><tbody>${full.map(x => `<tr><th scope="row">${esc(x.o.name || 'Offer')}</th><td>${x.h}</td><td>${money(x.q.week, 2)}</td><td>${money(x.after, 2)}</td><td><b>${money(x.per, 2)}</b></td></tr>`).join('')}</tbody></table></div><p class="small muted">All amounts are before deductions and tax.</p>` : ''}
  ${U.offers.map((o, i) => `<fieldset class="panel"><legend class="vh">Offer ${i + 1}</legend><div class="stack"><div class="row between"><h3>${esc(o.name || 'Offer ' + (i + 1))}</h3>${act('delOffer', 'Remove', 'bad', { id: o.id })}</div><div class="grid2">${field(`offers.${i}.name`, 'Employer or job', { redraw: 1 })}${field(`offers.${i}.rate`, 'Pay per hour', { type: 'number', redraw: 1 })}${field(`offers.${i}.hours`, 'Hours each week', { type: 'number', redraw: 1 })}${field(`offers.${i}.cost`, 'Travel cost each week', { type: 'number', redraw: 1 })}${field(`offers.${i}.time`, 'Travel hours each week', { type: 'number', redraw: 1 })}</div>${field(`offers.${i}.note`, 'Benefits, schedule and what I would learn', { type: 'area' })}</div></fieldset>`).join('')}<div>${act('addOffer', U.offers.length ? 'Add another offer' : 'Add an offer')}</div><p>${link('guides/offer', 'Read about offers and your first 90 days', '')}</p></section>`;
}
ACT.addOffer = () => { U.offers.push({ id: uid(), name: '', rate: '', hours: '', cost: '', time: '', note: '' }); touch(); save(); render(); $(`#f-offers-${U.offers.length - 1}-name`)?.focus(); };
ACT.delOffer = el => ask('Remove this offer?', 'Your notes about it will be deleted.', 'Remove', () => { U.offers = U.offers.filter(o => o.id !== el.dataset.id); save(); render(); }, 1);

/* ---------- conversations ---------- */
function talkView() {
  const t = TALKS.find(x => x.id === TK.id), top = wordTop('talk');
  if (!t) return `${top}<p>Short conversations from work. Listen, answer the questions, then play one of the people.</p>${[[1, 'Simpler'], [2, 'Fuller']].map(([n, l]) => `<section class="tight"><h2>${l}</h2><ul class="list">${TALKS.filter(x => x.lvl === n).map(x => `<li class="row between"><div><b>${x.title}</b>${U.talks[x.id] ? ' <span class="tag ok">Done</span>' : ''}<br><span class="muted">${x.scene}</span></div><button type="button" class="btn" data-act="talk" data-id="${x.id}" aria-label="Open: ${x.title}">Open</button></li>`).join('')}</ul></section>`).join('')}`;
  const L = t.lines.map(x => [x[0], x.slice(2)]), hide = TK.role, all = t.ask.every((q, i) => TK['q' + i] != null);
  return `${top}<p><button type="button" class="linkish" data-act="talkBack">All conversations</button></p><article class="stack talk"><div class="tight"><h2 class="big">${t.title}</h2><p>${t.scene}</p></div>
  <div class="row"><label class="f"><span>Practise as</span><select data-tk="role" id="tk-role"><option value="">Read both parts</option><option value="a" ${hide === 'a' ? 'selected' : ''}>${t.a}</option><option value="b" ${hide === 'b' ? 'selected' : ''}>${t.b}</option></select></label>${act('talkPlay', hide ? 'Read the other part aloud' : 'Read aloud', 'end')}${act('talkStop', 'Stop', 'end')}</div>${TK.err ? `<p class="note warn">${esc(TK.err)}</p>` : ''}
  ${hide ? '<p class="muted">Your lines are hidden. Say something suitable, then show the line and compare. Different words are fine.</p>' : ''}
  <dl class="lines">${L.map(([w, x], i) => `<div class="${w}"><dt>${t[w]}</dt><dd>${w === hide && !TK['s' + i] ? `<button type="button" class="btn" data-act="talkShow" data-id="${i}" aria-label="Show line ${i + 1}">Show the line</button>` : esc(x)}</dd></div>`).join('')}</dl>
  <section class="tight"><h3>Useful phrases</h3><ul>${t.say.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(t.why)}</p></section>
  <section class="stack"><h3>Check your understanding</h3>${t.ask.map(([q, o, k], i) => { const v = TK['q' + i]; return `<fieldset><legend class="lab">${esc(q)}</legend><div class="opts">${o.map((x, j) => `<label><input type="radio" name="tk-${i}" id="tk-${i}-${j}" data-tk="q${i}" value="${j}" ${String(v) === String(j) ? 'checked' : ''}>${esc(x)}</label>`).join('')}</div><p role="status">${v == null ? '' : +v === k ? '<span class="tag ok">Correct</span>' : '<span class="tag hot">Try again</span>'}</p></fieldset>`; }).join('')}
  <div class="row">${act('talkDone', U.talks[t.id] ? 'Done. Choose another' : 'Finish', all ? 'main' : '')}</div></section></article>`;
}
const curTalk = () => TALKS.find(x => x.id === TK.id);
ACT.talk = el => { TK = { id: el.dataset.id }; render(); scrollTo(0, 0); $('#main').focus({ preventScroll: true }); };
ACT.talkBack = () => { const id = TK.id; ACT.talkStop(); TK = {}; render(); $(`[data-act=talk][data-id=${id}]`)?.focus(); };
ACT.talkShow = el => { TK['s' + el.dataset.id] = 1; const n = +el.dataset.id; render(); $$('[data-act=talkShow]').find(b => +b.dataset.id > n)?.focus(); };
ACT.talkPlay = () => { const L = curTalk().lines.filter(x => x[0] !== TK.role); TK.err = speakText(L.map(x => x.slice(2)), i => L[i][0] === 'a' ? .85 : 1.15); if (TK.err) render(); };
ACT.talkStop = () => { try { speechSynthesis.cancel(); } catch { } };
ACT.talkDone = () => { U.talks[TK.id] = today(); touch(); save(); ACT.talkBack(); say('Conversation finished'); };

/* ---------- dates, calendar file, appointment page ---------- */
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
function dates() {
  const D = [], add = (id, d, t, r, note = '') => { if (nice(d)) D.push({ id, d, t, r, note }); };
  U.apps.filter(a => ['applied', 'interview'].includes(a.status)).forEach(a => add('a' + a.id, a.follow, `Follow up with ${a.company || 'employer'}`, 'applications', a.role));
  U.contacts.filter(c => c.status !== 'done').forEach(c => add('c' + c.id, c.next, `Contact ${c.name}`, 'network/contacts', c.where));
  U.progs.filter(p => !['joined', 'no'].includes(p.status)).forEach(p => add('p' + p.id, p.follow, `Follow up: ${p.name}`, 'local/saved', p.org));
  plan().forEach(w => { const left = w.tasks.filter(t => !U.plan.done[t.id]); if (left.length && w.n >= curWeek()) add('w' + w.n + U.plan.start, addDays(U.plan.start, (w.n - 1) * 7), `Week ${w.n}: ${w.theme}`, 'roadmap/' + w.n, left.map(t => '- ' + t.t).join('\n')); });
  return D.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
}
const icsText = s => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
/* Calendar lines may be at most 75 bytes, so long ones continue on the next line after a space. */
const fold = l => { const e = new TextEncoder(); let o = '', n = 0; for (const c of l) { const b = e.encode(c).length; if (n + b > 74) { o += '\r\n '; n = 1; } o += c; n += b; } return o; };
function ics(D) {
  const st = new Date().toISOString().replace(/[-:]|\.\d+/g, ''), day = s => s.replaceAll('-', '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Newcomer Job-Readiness Toolkit//EN', 'CALSCALE:GREGORIAN', ...D.flatMap(x => ['BEGIN:VEVENT', `UID:${x.id.replace(/[^\w-]/g, '')}-${U.id}@toolkit.local`, 'DTSTAMP:' + st, 'DTSTART;VALUE=DATE:' + day(x.d), 'DTEND;VALUE=DATE:' + day(addDays(x.d, 1)), 'SUMMARY:' + icsText(x.t), ...(x.note ? ['DESCRIPTION:' + icsText(x.note)] : []), 'TRANSP:TRANSPARENT', 'END:VEVENT']), 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
ACT.ics = () => { const D = dates().filter(x => x.d >= today()); if (!D.length) return ask('No dates to export', 'Add a follow-up date to an application, a person or a program first.', 'OK', null); download(`toolkit-dates-${slug(U.name)}.ics`, ics(D), 'text/calendar'); say('Calendar file downloaded'); };
const plainLines = t => String(t || '').trim();
function visitParts() {
  const i = U.intake, g = U.sheets.goals || {}, v = U.visit, P = plan(), n = curWeek(), nm = (o, k) => o.find(x => x[0] === k)?.[1] || k;
  const about = [['Looking for', i.target], ['Backup job', i.backup], ['Area', { hrm: 'Halifax area', valley: 'Annapolis Valley', rural: 'Another part of the province' }[i.region]], ['English level', i.clb && 'CLB ' + i.clb.replace('-', ' to ') + ', my estimate'], ['Licence needed', { yes: 'Yes', no: 'No', unsure: 'Not sure' }[i.regulated]], ['Experience', { 0: 'None yet', '1-3': '1 to 3 years', '4-9': '4 to 9 years', '10+': '10 years or more' }[i.years]], ...(v.status && i.status ? [['Immigration status', { pr: 'Permanent resident', refugee: 'Refugee or protected person', worker: 'Temporary worker', student: 'International student', citizen: 'Canadian citizen', other: 'Other' }[i.status]]] : []), ...(v.barriers && (i.barriers || []).length ? [['What makes it harder', i.barriers.map(b => nm(BARR, b)).join(', ')]] : [])].filter(x => plainLines(x[1]));
  return [['About me', about.map(x => x[0] + ': ' + x[1])], ['My goals', ['g1', 'g2', 'g3'].map(k => plainLines(g[k])).filter(Boolean)],
    ['My progress', [`Week ${n} of ${U.plan.length}: ${P[n - 1].theme}`, `${P.reduce((s, w) => s + w.d, 0)} tasks done`, `${U.apps.filter(a => a.status !== 'saved').length} applications sent, ${U.apps.filter(a => a.status === 'interview').length} at interview`, U.resumes.length ? 'Resume saved in the app' : i.hasResume === 'yes' ? 'I have a resume in English' : 'I need help with my resume']],
    ['Programs I am looking at', U.progs.filter(p => p.status !== 'no').map(p => `${p.name}, ${p.org} (${nm(PST, p.status)})`)], ['My questions', plainLines(v.ask).split('\n').map(x => x.trim()).filter(Boolean)]].filter(x => x[1].length);
}
function progressExtra(s) {
  if (s === 'dates') {
    const D = dates();
    return `${progressTop('dates')}<div class="row">${act('ics', 'Download a calendar file', 'main')}</div><p>Open the file to add these dates to Google Calendar, Outlook or Apple Calendar. It is a copy, so download it again when your dates change.</p>${D.length ? `<ul class="list">${D.map(x => `<li class="row"><span class="when">${nice(x.d)}</span><span class="grow">${link(x.r, esc(x.t), '')}${x.note && !x.id.startsWith('w') ? `<br><span class="muted">${esc(x.note)}</span>` : ''}</span>${x.d < today() && !x.id.startsWith('w') ? '<span class="tag hot">Late</span>' : ''}</li>`).join('')}</ul>` : '<p class="note">No dates yet. Add a follow-up date to an application, a person or a program.</p>'}`;
  }
  return `<div class="no-print">${progressTop('summary')}<div class="stack mid">${field('visit.ask', 'What do you want to ask?', { type: 'area', redraw: 1, hint: 'One question on each line.' })}<div>${tick('visit.status', 'Include my immigration status', { redraw: 1 })}${tick('visit.barriers', 'Include what makes my search harder', { redraw: 1 })}</div><div class="row">${act('print', 'Print this page', 'main')}${act('visitTxt', 'Download as text')}</div></div></div>
  <article class="panel stack sheet"><div><h2 class="big">${esc(U.resume.name || U.name)}</h2><p class="muted">Prepared ${nice(today())}</p></div>${visitParts().map(([t, l]) => `<section class="tight"><h3>${t}</h3><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</article>`;
}
ACT.print = () => window.print();
ACT.visitTxt = () => download(`appointment-${slug(U.name)}.txt`, `${U.resume.name || U.name}\nPrepared ${nice(today())}\n\n` + visitParts().map(([t, l]) => `${t}\n${l.map(x => '- ' + x).join('\n')}\n`).join('\n'));

/* ---------- search the whole app ---------- */
let IDX;
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const searchIndex = () => IDX ||= [
  ...Object.entries(GUIDES).map(([k, g]) => ({ k: 'Guides', t: g.title, r: 'guides/' + k, x: strip(g.body) })), ...FIRST_ALL.map(f => ({ k: 'First weeks', t: f[1], r: 'guides/arrival', x: f[2] })),
  ...allProgs().map(p => ({ k: 'Programs', t: p.name, u: p.url, x: p.what + ' ' + p.req, s: p.s.name })), ...SERVICES.map(s => ({ k: 'Organizations', t: s.name, svc: s.id, x: (s.what || '') + ' ' + (s.addr || '') })),
  ...LIC.flatMap(g => g[1]).map(l => ({ k: 'Licences', t: l[0], u: l[2], x: l[1] + ' ' + (l[3] || ''), s: l[1] })), ...BOARDS.flatMap(g => g[1]).map(b => ({ k: 'Job boards', t: b[0], u: b[1], x: b[2] })),
  ...Object.entries(SHEETS).map(([k, w]) => ({ k: 'Worksheets', t: w.title, r: 'worksheets/' + k, x: w.intro })), ...TALKS.map(t => ({ k: 'Conversations', t: t.title, talk: t.id, x: t.scene + ' ' + t.lines.map(l => l.slice(2)).join(' ') })),
  ...Object.entries(VOCAB).flatMap(([k, v]) => v.items.map(w => ({ k: 'Words', t: w[0], r: 'words/list', set: k, x: w[1] }))), ...TEMPLATES.map(t => ({ k: 'Messages', t: t.title, r: 'network/templates', x: t.body }))];
VIEWS.search = () => {
  const q = SQ.trim(), R = q.length < 2 ? [] : searchIndex().filter(e => has1(q, e.t, e.x, e.s || '') && !(youth() && e.r === 'worksheets/credentials')), by = {}; R.sort((a, b) => has1(q, b.t) - has1(q, a.t)).forEach(e => (by[e.k] ||= []).push(e));
  const item = (e, i) => `<li>${e.u ? out(e.u, esc(e.t)) : e.r && !e.set ? link(e.r, esc(e.t), '') : `<button type="button" class="linkish" data-act="hit" data-id="${esc((e.svc || e.talk || e.set) + '-' + i)}" data-svc="${e.svc || ''}" data-talk="${e.talk || ''}" data-set="${e.set || ''}">${esc(e.t)}</button>`}<br><span class="muted">${e.s ? esc(e.s) + '. ' : ''}${esc(e.x.length > 130 ? e.x.slice(0, 130).replace(/\s\S*$/, '') + ' …' : e.x)}</span></li>`;
  return `${head('Search', 'Guides, programs, licences, words and everything else in the app.')}<div class="mid">${find('sq', 'data-sq', SQ, 'What are you looking for?')}</div><p role="status">${q.length < 2 ? '' : R.length ? `${R.length} ${R.length === 1 ? 'result' : 'results'}` : 'Nothing found. Try one shorter word.'}</p>${Object.entries(by).map(([k, l]) => `<section class="tight"><h2>${k}</h2><ul class="list">${l.slice(0, 8).map(item).join('')}</ul>${l.length > 8 ? `<p class="muted">${l.length - 8} more. Add a word to narrow the search.</p>` : ''}</section>`).join('')}`;
};
ACT.hit = el => {
  const d = el.dataset;
  if (d.svc) { LF = true; go('local'); setTimeout(() => { if ($('#s-' + d.svc)) ACT.jump({ dataset: { id: d.svc } }); }, 80); } else if (d.talk) { TK = { id: d.talk }; go('words/talk'); } else { WD = { ...newWD(), set: d.set }; go('words/list'); }
};
