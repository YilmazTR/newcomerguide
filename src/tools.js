/* ---------- resume ---------- */
const jobsOf = r => Array.isArray(r.jobs) ? r.jobs.filter(plain) : [];
function resumeText(r = U.resume) {
  const sec = (t, b) => b && b.trim() ? `\n${t.toUpperCase()}\n${b.trim()}\n` : '', bl = s => String(s || '').split('\n').map(x => x.trim().replace(/^[-•*]\s*/, '')).filter(Boolean).map(x => '- ' + x).join('\n');
  const S = k => String(r[k] || '');
  return [S('name'), S('headline'), S('contact')].filter(s => s.trim()).join('\n') + '\n' + sec('Summary', S('summary')) + sec('Skills', bl(S('skills'))) + sec('Experience', jobsOf(r).map(j => [[j.title, j.org].filter(Boolean).join(', '), [j.place, j.dates].filter(Boolean).join(' | '), bl(j.bullets)].filter(Boolean).join('\n')).join('\n\n')) + sec('Education', S('edu')) + sec('Certificates and training', bl(S('certs'))) + sec('Volunteering', bl(S('vol')));
}
const curResume = () => U.resume.src === 'paste' ? String(U.resume.paste || '') : resumeText();
const rtfLine = l => { let o = ''; for (let i = 0; i < l.length; i++) { const c = l[i], n = l.charCodeAt(i); o += '\\{}'.includes(c) ? '\\' + c : n < 128 ? c : `\\u${n > 32767 ? n - 65536 : n}?`; } return o; };
const rtf = (t, title = true) => '{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Calibri;}}\\f0\\fs22 ' + t.trim().split('\n').map((l, i) => i === 0 && title ? `{\\b\\fs32 ${rtfLine(l)}}\\par` : /^[A-Z ]{5,}$/.test(l) ? `{\\b ${rtfLine(l)}}\\par` : rtfLine(l) + '\\par').join('\n') + '}';
const trim1 = s => String(s || '').trim().replace(/\.$/, '');
VIEWS.resume = s => {
  s = ['build', 'bullets', 'match', 'letter'].includes(s) ? s : 'build';
  const t = head('Resume') + tabs('resume', [['build', 'Build'], ['bullets', 'Bullets'], ['match', 'Keyword matcher'], ['letter', 'Cover letter']], s), r = U.resume;
  if (s === 'bullets') { const b = U.bullet || {}, made = b.verb && trim1(b.duty) ? [b.verb + ' ' + trim1(b.duty), trim1(b.how), trim1(b.result)].filter(Boolean).join(', ') + '.' : ''; return `${t}<div class="stack mid"><p>Turn a duty into proof: verb, what you did, result.</p>${field('bullet.verb', 'Action verb', { redraw: 1, opts: [['', 'Choose a verb'], ...Object.values(VERBS).flat().map(v => [v, v])] })}${field('bullet.duty', 'What did you do?', { redraw: 1, ph: '12 new staff on safety steps' })}${field('bullet.how', 'How, or with what tools? (optional)', { redraw: 1, ph: 'using weekly practice sessions' })}${field('bullet.result', 'What changed? Use a true number if you have one', { redraw: 1, ph: 'which cut errors by a third' })}
    <div aria-live="polite">${made ? `<p class="out" id="made">${esc(made)}</p>` : '<p class="muted">Your bullet appears here.</p>'}</div>${made ? `<div class="row">${act('copyMade', 'Copy')}${jobsOf(r).length ? act('bulletAdd', 'Add to my latest job') : ''}</div>` : ''}${aiBox('bullet')}</div>`; }
  if (s === 'match') return `${t}<p>Paste a job posting and your resume. The matcher finds skills and repeated words. This is not a score from an employer's system.</p>
    <div class="grid2">${field('match.job', 'Job posting', { type: 'area', tall: 1 })}<div class="tight">${field('match.text', 'Your resume', { type: 'area', tall: 1 })}${curResume().trim() ? act('useResume', 'Use the resume from Build') : ''}</div></div>
    <div class="row">${act('match', 'Compare', 'main')}<span class="small muted">This runs on your device.</span></div><div aria-live="polite">${M ? matchView(M) : ''}</div>${aiBox('match')}`;
  if (s === 'letter') return `${t}<div class="stack mid">${field('letter.role', 'Job title')}${field('letter.company', 'Employer')}${field('letter.why', 'Why this employer?', { type: 'area', hint: 'One specific reason, from their website or posting.' })}${field('letter.proof', 'Your best proof', { type: 'area', hint: 'One or two things you have done that match the posting.' })}
    <div class="row">${act('letter', 'Make a draft')}</div>${aiBox('letter')}${field('letter.text', 'Your letter', { type: 'area', tall: 1 })}<div class="row">${act('letterCopy', 'Copy')}${act('letterRtf', 'Download for Word')}</div></div>`;
  const txt = curResume();
  return `${t}${radios('resume.src', 'How do you want to work?', [['form', 'Fill in a form'], ['paste', 'Paste my resume']], { redraw: 1 })}
  ${r.src === 'paste' ? field('resume.paste', 'Your resume', { type: 'area', tall: 1 }) : `<div class="stack mid"><div class="grid2">${field('resume.name', 'Full name')}${field('resume.headline', 'Target job title')}</div>${field('resume.contact', 'Phone, email, city', { ph: '902-555-0100 | name@email.com | Halifax, NS', hint: 'Leave out your age, photo, marital status and SIN.' })}
    ${field('resume.summary', 'Summary', { type: 'area', hint: 'Two or three sentences: your field, your strongest proof, the job you want.' })}${field('resume.skills', 'Skills, one on each line', { type: 'area' })}
    <h2>Experience</h2><p class="small muted">Newest first.${youth() ? ' Volunteering, babysitting and school projects count.' : ''}</p>${jobsOf(r).map((j, i) => `<fieldset class="panel"><legend class="vh">Job ${i + 1}</legend><div class="stack"><h3>Job ${i + 1}</h3><div class="grid2">${field(`resume.jobs.${i}.title`, 'Job title')}${field(`resume.jobs.${i}.org`, 'Employer')}${field(`resume.jobs.${i}.place`, 'City, country')}${field(`resume.jobs.${i}.dates`, 'Dates')}</div>${field(`resume.jobs.${i}.bullets`, 'Achievements, one on each line', { type: 'area' })}${act('delJob', 'Remove this job', 'bad', { id: i })}</div></fieldset>`).join('')}<div>${act('addJob', 'Add a job')}</div>
    ${field('resume.edu', 'Education', { type: 'area' })}${field('resume.certs', 'Certificates and training, one on each line', { type: 'area' })}${field('resume.vol', 'Volunteering, one on each line', { type: 'area' })}</div>`}
  <div class="row">${act('check', 'Check my resume', 'main')}${act('rtf', 'Download for Word')}${act('txt', 'Download as text')}${act('saveVer', 'Save a version')}</div>
  <div aria-live="polite">${OUT.check && words(txt) ? `<section class="stack"><h2>Check</h2><ul class="list">${resumeChecks(txt).map(c => `<li><span class="tag ${c[0] ? 'ok' : 'hot'}">${c[0] ? 'Good' : 'Fix'}</span> ${esc(c[1])}</li>`).join('')}</ul></section>` : ''}</div>
  ${U.resumes.length ? `<section class="stack"><h2>Saved versions</h2><ul class="list">${U.resumes.map(v => `<li class="row between"><span><b>${esc(v.name)}</b><br><span class="small muted">${nice(v.date)}</span></span><span class="row">${act('verDl', 'Download', '', { id: v.id })}${act('verLoad', 'Edit', '', { id: v.id })}${act('verDel', 'Delete', 'bad', { id: v.id })}</span></li>`).join('')}</ul></section>` : ''}`;
};
let M = null;
function matchView(m) {
  const kw = (l, c) => `<ul class="kw">${l.map(i => `<li><span class="tag ${c}">${esc(i.k)}${i.n ? ` (${i.n} times)` : ''}</span></li>`).join('')}</ul>`, y = m.items.filter(i => i.ok), n = m.items.filter(i => !i.ok), ns = n.filter(i => i.skill), nw = n.filter(i => !i.skill);
  return m.items.length ? `<section class="panel stack"><h2>Your resume shows ${m.ok} of ${m.of} ${m.items.some(i => i.skill) ? 'skills' : 'repeated words'} from the posting</h2>${ns.length ? `<h3>Skills not found</h3>${kw(ns, 'hot')}` : ''}${nw.length ? `<h3>Repeated words not found</h3>${kw(nw, '')}<p class="small muted">Some of these may not matter. Use your judgement.</p>` : ''}${y.length ? `<h3>Found</h3>${kw(y, 'ok')}` : ''}<p class="note">Add a word only if it is true for you and you can give an example in an interview.</p>${act('saveMatch', 'Save this posting to my applications')}</section>` : '<p class="note warn">No keywords found. Paste the full posting, including duties and requirements.</p>';
}
ACT.match = () => { if (!U.match.job.trim() || !U.match.text.trim()) return ask('Add both texts', 'Paste the job posting and your resume, then compare.', 'OK', null); M = matchKeywords(U.match.job, U.match.text); touch(); save(); render(); };
ACT.useResume = () => { U.match.text = curResume(); M = null; save(); render(); };
ACT.saveMatch = () => { const n = M.items.filter(i => !i.ok).slice(0, 12).map(i => i.k).join(', '); appDlg({ note: n ? 'Words not in my resume: ' + n : '' }); };
ACT.addJob = () => { U.resume.jobs = [...jobsOf(U.resume), { title: '', org: '', place: '', dates: '', bullets: '' }]; save(); render(); $(`#f-resume-jobs-${U.resume.jobs.length - 1}-title`)?.focus(); };
ACT.delJob = el => ask('Remove this job?', 'The text for this job will be deleted from your resume.', 'Remove', () => { U.resume.jobs.splice(+el.dataset.id, 1); save(); render(); }, 1);
ACT.check = () => { if (!words(curResume())) return ask('Your resume is empty', 'Add some text first.', 'OK', null); OUT.check = 1; render(); };
ACT.rtf = () => download(`resume-${slug(U.resume.name || U.name)}.rtf`, rtf(curResume()), 'application/rtf');
ACT.txt = () => download(`resume-${slug(U.resume.name || U.name)}.txt`, curResume());
ACT.saveVer = () => { if (!words(curResume())) return ACT.check(); formDlg('Save a version', inp('n', 'Name this version', { v: U.intake.target || 'Resume', req: 1 }), 'Save', d => { U.resumes.unshift({ id: uid(), name: d.n, date: today(), text: curResume(), data: JSON.parse(JSON.stringify(U.resume)) }); touch(); save(); render(); say('Version saved'); }); };
const ver = el => U.resumes.find(v => v.id === el.dataset.id);
ACT.verDl = el => download(`resume-${slug(ver(el).name)}.rtf`, rtf(String(ver(el).text)), 'application/rtf');
ACT.verLoad = el => { const v = ver(el); ask('Edit this version?', 'It replaces what is in the form now. Save the current one first if you need it.', 'Edit it', () => { U.resume = plain(v.data) ? JSON.parse(JSON.stringify(v.data)) : { src: 'paste', paste: v.text }; save(); render(); }); };
ACT.verDel = el => { const v = ver(el); ask('Delete this version?', v.name, 'Delete', () => { U.resumes = U.resumes.filter(x => x !== v); save(); render(); }, 1); };
ACT.copyMade = () => copy($('#made').textContent);
ACT.bulletAdd = () => { const j = U.resume.jobs[0]; j.bullets = [j.bullets, $('#made').textContent].filter(Boolean).join('\n'); U.bullet = {}; touch(); save(); render(); say('Added to resume'); };
const replaceIf = (cur, what, mk) => (cur || '').trim() ? ask(`Replace your ${what}?`, 'This will replace the text you have now.', 'Replace', mk) : mk();
ACT.letter = () => { const l = U.letter; replaceIf(l.text, 'letter', () => { l.text = `Dear Hiring Manager,\n\nI am applying for the ${l.role || '[job title]'} position at ${l.company || '[employer]'}. ${l.why || '[Say why you chose this employer.]'}\n\n${l.proof || '[Give your best proof for this job.]'}\n\nI would welcome the chance to talk about how I can help your team. My resume is attached. Thank you for your time.\n\nKind regards,\n${U.resume.name || U.name}`; touch(); save(); render(); }); };
ACT.letterCopy = () => copy(U.letter.text || ''); ACT.letterRtf = () => download('cover-letter.rtf', rtf(U.letter.text || '', false), 'application/rtf');

/* ---------- interview ---------- */
const newIV = () => ({ q: null, sec: 90, c: '', l: '', answer: '', on: false, left: 0, rate: {}, url: '', err: '' });
let IV = newIV(), tick1, REC = null;
const pool = () => QUESTIONS.filter(q => (IV.c ? q.c === IV.c : q.c !== 'youth' || youth()) && (!IV.l || q.l === +IV.l));
function nextQ() { const p = pool(), o = p.filter(q => q !== IV.q), a = o.length ? o : p; IV.q = a[Math.floor(Math.random() * a.length)] || null; stopTimer(); stopRec(); if (IV.url) URL.revokeObjectURL(IV.url); Object.assign(IV, { answer: '', rate: {}, url: '', err: '', left: IV.sec }); delete OUT.answer; }
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function stopTimer() { clearInterval(tick1); IV.on = false; }
function stopRec() { if (REC) { const r = REC; REC = null; if (r.state !== 'inactive') r.stop(); r.stream.getTracks().forEach(t => t.stop()); } }
VIEWS.interview = s => {
  s = ['practise', 'stories', 'scores'].includes(s) ? s : 'practise';
  const t = head('Interview') + tabs('interview', [['practise', 'Practise'], ['stories', 'STAR stories'], ['scores', 'My scores']], s);
  if (s === 'stories') return `${t}<p>Write short stories you can use for many questions: situation, task, action, result. Aim for five. ${link('guides/interview', 'Read the STAR guide', '')}</p>${U.stories.map((x, i) => `<details class="panel" id="st${esc(x.id)}" ${x.title ? '' : 'open'}><summary><b>${esc(x.title || 'New story')}</b></summary><div class="stack" style="margin-top:1rem">${field(`stories.${i}.title`, 'Title', { ph: 'For example, the late delivery' })}${field(`stories.${i}.s`, 'Situation: where and when?', { type: 'area' })}${field(`stories.${i}.t`, 'Task: what was your job?', { type: 'area' })}${field(`stories.${i}.a`, 'Action: what did you do?', { type: 'area' })}${field(`stories.${i}.r`, 'Result: what changed?', { type: 'area' })}${act('delStory', 'Delete this story', 'bad', { id: x.id })}</div></details>`).join('')}<div>${act('addStory', 'Add a story', 'main')}</div>`;
  if (s === 'scores') { const P = U.practice, L = P.slice(0, 10), av = k => (L.reduce((a, x) => a + (+x.rate?.[k] || 0), 0) / L.length).toFixed(1); return `${t}${P.length ? `<p>${P.length} ${P.length === 1 ? 'answer' : 'answers'} practised. Averages use your latest ${L.length}.</p><dl class="facts"><dt>Clarity</dt><dd>${av('clear')} of 5</dd><dt>Structure</dt><dd>${av('struct')} of 5</dd><dt>Tone</dt><dd>${av('tone')} of 5</dd></dl>` : '<p>No scores yet. Practise a question and rate your answer.</p>'}${field('fixes', 'My top two things to fix', { type: 'area' })}<ul class="list">${P.map(x => `<li><details><summary><b>${esc(x.q)}</b> <span class="small muted">${nice(x.date)}</span></summary><div class="stack" style="padding-top:.6rem"><p class="small">Clarity ${esc(x.rate?.clear)}, structure ${esc(x.rate?.struct)}, tone ${esc(x.rate?.tone)}</p>${x.answer ? `<p class="out">${esc(x.answer)}</p>` : ''}${act('delPrac', 'Delete', 'bad', { id: x.id })}</div></details></li>`).join('')}</ul>`; }
  if (!IV.q) { if (clbLow()) IV.l = '1'; if (youth()) IV.c = 'youth'; nextQ(); }
  const sel = (k, l, o) => `<label class="f"><span>${l}</span><select data-iv="${k}" id="iv-${k}">${o.map(([v, n]) => `<option value="${v}" ${String(IV[k]) === String(v) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`, q = IV.q;
  return `${t}<div class="grid2">${sel('c', 'Questions', [['', 'All types'], ...Object.entries(CATS).filter(([k]) => k !== 'youth' || youth())])}${sel('l', 'Level', [['', 'All levels'], ['1', 'Simpler'], ['2', 'Fuller answers']])}${sel('sec', 'Time', [[60, '60 seconds'], [90, '90 seconds'], [120, '2 minutes']])}</div>
  ${!q ? '<p class="note">There are no questions at this level for this type. Choose another level.</p>' : `<section class="panel stack"><p class="big">${esc(q.q)}</p><div class="row">${act('speak', 'Read aloud')}${act('nextQ', 'Another question')}</div>
  <details id="tip"><summary>Show a tip</summary><p>${esc(q.tip)}</p></details>
  <div class="row"><span class="clock" id="clock" role="timer">${mmss(IV.left)}</span>${act('timer', IV.on ? 'Stop' : 'Start the timer', IV.on ? '' : 'main')}${act('rec', REC ? 'Stop recording' : 'Record my answer')}</div><p class="small muted">Recordings stay in memory and disappear when you change question or close the app.</p>${IV.err ? `<p class="note warn">${esc(IV.err)}</p>` : ''}${IV.url ? `<audio controls src="${IV.url}"></audio>` : ''}
  <label class="f" for="ans"><span>Type your answer (optional)</span><textarea id="ans" data-ans>${esc(IV.answer)}</textarea></label>${aiBox('answer')}
  <h2 class="h3">Rate your answer, from 1 (needs work) to 5 (strong)</h2>${[['clear', 'Clarity', 'Could a stranger follow it?'], ['struct', 'Structure', 'Did it have a start, a middle and a result?'], ['tone', 'Tone', 'Did you sound calm and positive?']].map(([k, l, h]) => `<fieldset><legend class="lab">${l} <span class="small muted" style="font-weight:400">${h}</span></legend><div class="opts">${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="rate-${k}" id="r-${k}-${n}" data-rate="${k}" value="${n}" ${IV.rate[k] === n ? 'checked' : ''}>${n}</label>`).join('')}</div></fieldset>`).join('')}
  <div class="row">${act('savePrac', 'Save my score', 'main')}</div></section>`}`;
};
ACT.nextQ = () => { nextQ(); render(); };
ACT.timer = () => { if (IV.on) { stopTimer(); return render(); } IV.left = IV.sec; IV.on = true; render(); const end = Date.now() + IV.sec * 1000; tick1 = setInterval(() => { IV.left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); const c = $('#clock'); if (c) c.textContent = mmss(IV.left); if (!IV.left) { stopTimer(); render(); say('Time is up. Finish your sentence, then rate your answer.'); } }, 250); };
ACT.speak = () => { const e = speakText([IV.q.q]); if (e) { IV.err = e; render(); } };
/* Reads lines aloud with an offline voice only. Returns a message when that is not possible. */
function speakText(lines, pitch = () => 1) {
  const vs = window.speechSynthesis?.getVoices() || [], v = vs.find(x => x.localService && /^en-CA/i.test(x.lang)) || vs.find(x => x.localService && /^en/i.test(x.lang));
  if (!v) return 'This device has no offline English voice, so reading aloud is off. Some browser voices send text to a server.';
  speechSynthesis.cancel(); lines.forEach((x, i) => { const u = new SpeechSynthesisUtterance(x); u.voice = v; u.lang = v.lang; u.rate = clbLow() ? .8 : .95; u.pitch = pitch(i); speechSynthesis.speak(u); }); return '';
}
ACT.rec = async () => {
  if (REC) { stopRec(); return; }
  const q = IV.q, here = lastRoute;
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }); if (lastRoute !== here || IV.q !== q || REC) return st.getTracks().forEach(t => t.stop());
    const r = new MediaRecorder(st), ch = []; r.ondataavailable = e => ch.push(e.data); r.onstop = () => { if (IV.q !== q || lastRoute !== here) return; if (IV.url) URL.revokeObjectURL(IV.url); IV.url = URL.createObjectURL(new Blob(ch, { type: r.mimeType })); render(); }; r.start(); REC = r; IV.err = '';
  } catch { IV.err = 'The microphone is not available. Allow it in your browser, or practise without recording.'; } if (lastRoute === here) render();
};
ACT.savePrac = () => { if (!['clear', 'struct', 'tone'].every(k => IV.rate[k])) return ask('Rate all three', 'Choose a number for clarity, structure and tone.', 'OK', null); U.practice.unshift({ id: uid(), date: today(), q: IV.q.q, c: IV.q.c, answer: IV.answer, rate: { ...IV.rate } }); touch(); save(); nextQ(); render(); scrollTo(0, 0); say('Score saved'); };
ACT.delPrac = el => { U.practice = U.practice.filter(p => p.id !== el.dataset.id); save(); render(); };
ACT.addStory = () => { U.stories.push({ id: uid(), title: '', s: '', t: '', a: '', r: '' }); save(); render(); $(`#f-stories-${U.stories.length - 1}-title`)?.focus(); };
ACT.delStory = el => ask('Delete this story?', 'This cannot be undone.', 'Delete', () => { U.stories = U.stories.filter(s => s.id !== el.dataset.id); save(); render(); }, 1);

/* ---------- words ---------- */
const newWD = () => ({ set: '', show: false, cur: null, quiz: null, from: '', last: '' });
let WD = newWD();
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const setSel = () => `<label class="f" style="max-width:340px"><span>Topic</span><select data-wset id="wset"><option value="">All topics</option>${Object.entries(VOCAB).map(([k, v]) => `<option value="${k}" ${WD.set === k ? 'selected' : ''}>${v.title}</option>`).join('')}</select></label>`;
VIEWS.words = s => {
  if (Object.hasOwn(VOCAB, s)) { if (WD.from !== s) WD = { ...newWD(), set: s, from: s }; s = 'cards'; } else { WD.from = ''; if (s === 'talk') return talkView(); if (!['quiz', 'list'].includes(s)) s = 'cards'; }
  const all = allWords(WD.set), t = wordTop(s), known = all.filter(w => (U.vocab[w.id]?.box || 0) >= 4).length;
  if (s === 'list') return `${t}${setSel()}<p>Add a translation or note in your own language.</p><ul class="list">${all.map(w => `<li class="grid2"><div><b>${esc(w.w[0])}</b><br>${esc(w.w[1])}<br><span class="small muted">${esc(w.w[2])}</span></div>${field('vnotes.' + w.id, `<span class="small">My note for "${esc(w.w[0])}"</span>`)}</li>`).join('')}</ul>`;
  if (s === 'quiz') {
    const Q = WD.quiz;
    if (!Q) return `${t}${setSel()}<p>Ten questions. Choose the word that fits the meaning.</p>${act('quiz', 'Start the quiz', 'main')}`;
    if (Q.i >= Q.items.length) return `${t}<section class="panel stack"><h2>You got ${Q.ok} of ${Q.items.length}</h2>${Q.miss.length ? `<p>Review these:</p><ul>${Q.miss.map(w => `<li><b>${esc(w.w[0])}</b>: ${esc(w.w[1])}</li>`).join('')}</ul><p class="small muted">They are back in your flashcards for today.</p>` : ''}${act('quiz', 'New quiz', 'main')}</section>`;
    const it = Q.items[Q.i], ok = Q.pick != null && it.o[Q.pick] === it.w; return `${t}<section class="panel stack"><p class="muted">Question ${Q.i + 1} of ${Q.items.length}</p><p class="big">${esc(it.w.w[1])}</p><div class="opts">${it.o.map((o, i) => `<button type="button" class="btn" data-act="pick" data-id="${i}" ${Q.pick != null ? 'disabled' : ''}>${esc(o.w[0])}</button>`).join('')}</div><div aria-live="polite">${Q.pick != null ? `<p><span class="tag ${ok ? 'ok' : 'hot'}">${ok ? 'Correct' : 'Not this time'}</span> <b>${esc(it.w.w[0])}</b>: ${esc(it.w.w[2])}</p>` : ''}</div>${Q.pick != null ? act('quizNext', 'Next', 'main') : ''}</section>`;
  }
  const due = all.filter(isDue); if (!WD.cur || !due.find(w => w.id === WD.cur.id)) { const pick = due.filter(w => U.vocab[w.id]).concat(due.filter(w => !U.vocab[w.id])), o = pick.filter(w => w.id !== WD.last); WD.cur = (o.length ? o : pick)[0] || null; WD.show = false; }
  const w = WD.cur;
  return `${t}${setSel()}<p class="muted">${due.length} to practise now, ${known} of ${all.length} known well.</p>${w ? `<section class="panel flash"><p class="big">${esc(w.w[0])}</p>${WD.show ? `<p>${esc(w.w[1])}</p><p class="muted">${esc(w.w[2])}</p>${U.vnotes[w.id] ? `<p>Your note: ${esc(U.vnotes[w.id])}</p>` : ''}<div class="row">${act('know', 'I knew it', 'main')}${act('again', 'Not yet')}</div>` : `<p class="muted">Say the meaning, then check.</p>${act('show', 'Show the meaning', 'main')}`}</section>` : '<p class="note">You are done for today. Come back tomorrow, or choose another topic.</p>'}`;
};
ACT.show = () => { WD.show = true; render(); $('[data-act=know]')?.focus(); };
const rateCard = ok => { grade(WD.cur.id, ok); WD.last = WD.cur.id; WD.cur = null; render(); $('[data-act=show]')?.focus(); };
ACT.know = () => rateCard(true); ACT.again = () => rateCard(false);
ACT.quiz = () => { const a = allWords(WD.set); WD.quiz = { i: 0, ok: 0, miss: [], pick: null, items: shuffle(a).slice(0, 10).map(w => ({ w, o: shuffle([w, ...shuffle(a.filter(x => x !== w)).slice(0, 3)]) })) }; render(); };
ACT.pick = el => { const Q = WD.quiz, it = Q.items[Q.i]; if (Q.pick != null) return; Q.pick = +el.dataset.id; if (it.o[Q.pick] === it.w) Q.ok++; else { Q.miss.push(it.w); grade(it.w.id, false); } touch(); save(); render(); $('[data-act=quizNext]')?.focus(); };
ACT.quizNext = () => { WD.quiz.i++; WD.quiz.pick = null; render(); };

/* ---------- applications ---------- */
const ST = [['saved', 'Saved'], ['applied', 'Applied'], ['interview', 'Interview'], ['offer', 'Offer'], ['closed', 'Closed']];
const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
function appDlg(v = {}) { formDlg('Add an application', inp('company', 'Employer', { req: 1 }) + inp('role', 'Job title', { v: U.intake.target }) + inp('url', 'Link to the posting (optional)', { type: 'url' }) + inp('status', 'Status', { opts: ST }) + inp('follow', 'Follow-up date', { type: 'date', v: plus(7) }) + inp('note', 'Notes', { area: 1, v: v.note }), 'Add', d => { U.apps.unshift({ id: uid(), date: today(), ...d }); touch(); save(); go('applications'); say('Application added'); }); }
ACT.addApp = () => appDlg();
VIEWS.applications = s => s === 'boards' ? boardsView() : s === 'pay' ? payView() : `${appTabs('')}<div class="row between">${head('Applications', U.apps.length ? `${U.apps.filter(a => a.status !== 'saved').length} sent, ${U.apps.filter(a => a.status === 'interview').length} at interview.` : 'Keep every application in one place and set a follow-up date.')}<div class="row">${act('addApp', 'Add an application', 'main')}${U.apps.length ? act('csv', 'Download as spreadsheet') : ''}</div></div>
  <ul class="list">${U.apps.map((a, i) => `<li class="stack"><div class="row between"><div><b>${esc(a.role || 'Job')}</b>, ${esc(a.company)}<br><span class="small muted">Added ${nice(a.date)}</span>${a.follow && a.follow <= today() && ['applied', 'interview'].includes(a.status) ? ' <span class="tag hot">Follow up now</span>' : ''}</div><div class="row">${safeUrl(a.url) ? `<a class="btn" href="${esc(safeUrl(a.url))}" target="_blank" rel="noopener noreferrer">Posting</a>` : ''}${act('delApp', 'Delete', 'bad', { id: a.id })}</div></div><div class="grid2">${field(`apps.${i}.status`, 'Status', { opts: ST, redraw: 1 })}${field(`apps.${i}.follow`, 'Follow-up date', { type: 'date', redraw: 1 })}</div>${field(`apps.${i}.note`, 'Notes')}</li>`).join('')}</ul>`;
ACT.delApp = el => ask('Delete this application?', 'This cannot be undone.', 'Delete', () => { U.apps = U.apps.filter(a => a.id !== el.dataset.id); save(); render(); }, 1);
ACT.csv = () => { const q = v => { v = String(v ?? ''); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }; download('applications.csv', '\ufeff' + [['Employer', 'Job title', 'Status', 'Added', 'Follow-up', 'Link', 'Notes'], ...U.apps.map(a => [a.company, a.role, a.status, a.date, a.follow, a.url, a.note])].map(r => r.map(q).join(',')).join('\r\n'), 'text/csv'); };

/* ---------- network ---------- */
const fill = s => s.replaceAll('{name}', () => U.resume.name || U.name).replaceAll('{target}', () => U.intake.target || '[your target job]');
const CS = [['to do', 'To contact'], ['sent', 'Message sent'], ['talked', 'We talked'], ['done', 'Finished']];
VIEWS.network = s => {
  s = ['pitch', 'contacts', 'templates', 'questions'].includes(s) ? s : 'pitch';
  const t = `${head('Networking')}${tabs('network', [['pitch', 'Pitch'], ['contacts', 'Contacts'], ['templates', 'Messages'], ['questions', 'Questions to ask']], s)}`;
  if (s === 'contacts') return `${t}<div>${act('addCon', 'Add a person', 'main')}</div>${U.contacts.length ? '' : `<p>Start with people you know: ${youth() ? 'teachers, coaches, neighbours and family friends' : 'classmates, neighbours, former colleagues and people from your community'}.</p>`}<ul class="list">${U.contacts.map((c, i) => `<li class="stack"><div class="row between"><div><b>${esc(c.name)}</b><br><span class="small muted">${esc(c.where)}</span></div>${act('delCon', 'Delete', 'bad', { id: c.id })}</div><div class="grid2">${field(`contacts.${i}.status`, 'Status', { opts: CS })}${field(`contacts.${i}.next`, 'Next contact', { type: 'date' })}</div>${field(`contacts.${i}.note`, 'Notes', { type: 'area' })}</li>`).join('')}</ul>`;
  if (s === 'templates') return `${t}<p>Copy a message, change the words in brackets, and send it from your own email.</p><ul class="list">${TEMPLATES.map(x => `<li class="tight"><h2>${x.title}</h2><p class="out">${esc(fill(x.body))}</p>${act('tpl', 'Copy', '', { id: x.id })}</li>`).join('')}</ul>`;
  if (s === 'questions') return `${t}<p>Choose six to eight for a 20-minute talk. Do not ask for a job in this meeting.</p><ul>${ASKS.map(q => `<li>${esc(q)}</li>`).join('')}</ul>${field('pitch.asks', 'My own questions', { type: 'area' })}`;
  const n = words(U.pitch.text), sc = Math.round(n / 2.2);
  return `${t}<div class="stack mid"><div class="grid2">${field('pitch.now', 'Who are you now?', { ph: 'an accountant with six years of experience' })}${field('pitch.proof', 'One proof from your past', { ph: 'I managed payroll for 80 people' })}${field('pitch.want', 'What are you looking for?', { ph: 'a bookkeeping role in Halifax' })}</div><div>${act('pitch', 'Put it together')}</div>
  ${field('pitch.text', 'My pitch', { type: 'area', tall: 1, redraw: 1 })}<p class="muted">${n ? `${n} words, about ${sc} seconds at a calm speed. ${sc < 25 ? 'Add one more proof.' : sc > 65 ? 'Too long. Cut one detail.' : 'A good length.'}` : 'Aim for 30 to 60 seconds, which is about 65 to 130 words.'}</p>${aiBox('pitch')}${field('pitch.email', 'Short version for email', { type: 'area' })}</div>`;
};
ACT.pitch = () => { const p = U.pitch; replaceIf(p.text, 'pitch', () => { p.text = `Hi, I'm ${U.name}. I'm ${trim1(p.now) || '[who you are now]'}. ${trim1(p.proof) || '[one proof]'}. I'm looking for ${trim1(p.want) || '[what you want]'}. What kind of work do you do?`; touch(); save(); render(); }); };
ACT.tpl = el => copy(fill(TEMPLATES.find(t => t.id === el.dataset.id).body));
ACT.addCon = () => formDlg('Add a person', inp('name', 'Name', { req: 1 }) + inp('where', 'Work or how you know them') + inp('status', 'Status', { opts: CS }) + inp('next', 'When will you contact them?', { type: 'date', v: plus(3) }), 'Add', d => { U.contacts.unshift({ id: uid(), note: '', ...d }); touch(); save(); render(); });
ACT.delCon = el => ask('Delete this person?', 'This cannot be undone.', 'Delete', () => { U.contacts = U.contacts.filter(c => c.id !== el.dataset.id); save(); render(); }, 1);

/* ---------- local help ---------- */
let LF = false;
VIEWS.local = s => {
  if (s === 'find') return findView(); if (s === 'saved') return savedView(); if (s === 'licences') return licView();
  const need = Object.hasOwn(NEEDS, s) ? s : '', reg = U.intake.region, near = !reg || reg === 'hrm', inHfx = x => x.region === 'hrm' || (near && x.id === 'isans');
  const all = SERVICES.filter(x => !need || x.needs.includes(need)), hfx = all.filter(inHfx), area = all.filter(x => !inHfx(x) && x.region !== 'all' && (LF || !reg || x.region === reg)), prov = all.filter(x => !inHfx(x) && x.region === 'all'), shown = near ? [...hfx, ...prov, ...area] : [...area, ...prov, ...hfx], np = shown.reduce((s, x) => s + (PROGRAMS[x.id] || []).filter(Array.isArray).length, 0);
  const site = (u, l) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${l}</a>`, FLAG = { n: ['hot', 'Not for work or study permits'], y: ['ok', 'Some permits accepted'] };
  const prog = ([n, w, q, u, f], h) => `<li><div><h${h}>${site(u, esc(n))}</h${h}>${f ? `<span class="tag ${FLAG[f][0]}">${FLAG[f][1]}</span>` : ''}</div><div><p>${esc(w)}</p><p><b>Requirements:</b> ${q ? esc(q) : 'none listed on the program page. Ask before you apply.'}</p></div></li>`;
  const progs = (x, lv) => { const P = PROGRAMS[x.id]; if (!P) return ''; const n = P.filter(Array.isArray).length, R = RULES[x.id]; let out = '', on = false; for (const e of P) { if (typeof e === 'string') { out += `${on ? '</ul>' : ''}<h${lv + 1} class="pg">${e}</h${lv + 1}>`; on = false; } else { if (!on) out += '<ul class="progs">'; on = true; out += prog(e, P.some(q => typeof q === 'string') ? lv + 2 : lv + 1); } }
    return `<details class="pd" id="p-${x.id}" ${n < 4 ? 'open' : ''}><summary>${n === 1 ? 'Program and requirements' : `${n} programs and their requirements`}</summary>${R ? `<div class="rules"><h${lv + 1}>${R[0]}</h${lv + 1}><ul>${R[1].map(r => `<li>${r}</li>`).join('')}</ul><p>${R[2]} ${site(R[3], 'Read the official page')}</p></div>` : ''}${out}</ul></details>`; };
  const card = (x, lv, mine) => { const one = (PROGRAMS[x.id] || []).length === 1 && x.id !== 'op'; return `<li class="org" ${mine ? '' : `id="s-${x.id}"`}><div class="org-id"><h${lv} tabindex="-1">${esc(x.name)}</h${lv}>${x.addr ? `<p>${esc(x.addr)}</p>` : ''}<p class="contact">${[x.phone && `<a href="tel:${esc(String(x.phone).replace(/[^\d+]/g, ''))}">${esc(x.phone)}</a>`, x.email && `<a href="mailto:${esc(x.email)}">${esc(x.email)}</a>`, safeUrl(x.url) && site(safeUrl(x.url), 'Website')].filter(Boolean).join('')}</p>${mine ? act('delSvc', 'Remove', 'bad', { id: x.id }) : ''}</div><div class="org-what">${x.what ? `<p>${esc(x.what)}</p>` : ''}${x.who && !one ? `<p><b>Who it is for:</b> ${esc(x.who)}</p>` : ''}${mine ? '' : progs(x, lv)}</div></li>`; };
  const ul = (l, lv = 3) => `<ul class="list">${l.map(x => card(x, lv)).join('')}</ul>`, sec = (t, l) => l.length ? `<section class="stack"><h2>${t}</h2>${ul(l)}</section>` : '';
  const H = hfx.length ? `<section class="stack" id="hfx"><h2 class="big">Halifax employment services</h2><p>Services in Halifax, Dartmouth, Bedford and Sackville.</p>${Object.entries(HFX_GROUPS).map(([k, t]) => { const l = hfx.filter(x => (x.group || '') === k); return l.length ? `<div class="tight"><h3 class="grp">${t}</h3>${ul(l, 4)}</div>` : ''; }).join('')}</section>` : '';
  const A = sec('Outside Halifax', area), P = sec('Across Nova Scotia', prov);
  return `${head('Local help', `Programs and supports for newcomers, with the requirements for each one. Checked ${CHECKED}. Call or email before you go, because programs and rules change.`)}${localTabs('')}<div class="grid2"><label class="f"><span>I need help with</span><select data-go="local" id="need"><option value="">Everything</option>${Object.entries(NEEDS).map(([k, v]) => `<option value="${k}" ${k === need ? 'selected' : ''}>${v}</option>`).join('')}</select></label>${reg ? `<label class="check" style="align-self:end"><input type="checkbox" data-lf id="lf" ${LF ? 'checked' : ''}><span>Show services in every area</span></label>` : ''}</div>
  ${shown.length ? `<section class="index"><h2>${np ? `${np} programs from ${shown.length} organizations` : `${shown.length} organizations`}</h2><ul>${shown.map(x => `<li><button type="button" data-act="jump" data-id="${x.id}">${esc(x.name)}</button></li>`).join('')}</ul><p>A program name opens its official page. The label “Not for work or study permits” means the page limits the program to groups such as citizens, permanent residents or refugees. No label means we could not confirm it from the page, so ask first.</p></section>` : ''}
  ${U.services.length ? `<section class="stack"><h2>Services I added</h2><ul class="list">${U.services.map(x => card(x, 3, 1)).join('')}</ul></section>` : ''}${(near ? H + P + A : A + P + H) || '<p>No service matches. Choose another need.</p>'}<div>${act('addSvc', 'Add a service I know')}</div>`;
};
ACT.jump = el => { const s = $('#s-' + el.dataset.id), d = $('details', s); if (d) d.open = true; s.scrollIntoView(); $('[tabindex]', s).focus({ preventScroll: true }); };
ACT.addSvc = () => formDlg('Add a service', inp('name', 'Name', { req: 1 }) + inp('what', 'What they do') + inp('phone', 'Phone') + inp('url', 'Website', { type: 'url' }), 'Add', d => { U.services.unshift({ id: uid(), ...d }); save(); render(); });
ACT.delSvc = el => { U.services = U.services.filter(x => x.id !== el.dataset.id); save(); render(); };

/* ---------- events ---------- */
/* Redraws wait until the current click or Tab finishes, so they never swallow it. */
let down = false, pend = false;
const later = () => { pend = true; if (!down) setTimeout(flush, 0); };
const flush = () => { if (pend && !down) { pend = false; render(); } };
for (const e of ['pointerup', 'pointercancel']) document.addEventListener(e, () => { down = false; setTimeout(flush, 40); }, true);
document.addEventListener('pointerdown', () => { down = true; }, true);
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) { if (b.dataset.act === 'skip') e.preventDefault(); ACT[b.dataset.act]?.(b); } else if (e.target.closest('#side a')) $('#side').classList.remove('open'); });
document.addEventListener('submit', e => { const f = e.target.closest('[data-form]'); if (f) { e.preventDefault(); FORM[f.dataset.form](Object.fromEntries(new FormData(f)), f); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#side.open')) ACT.menu(); });
function onField(e) {
  const t = e.target, d = t.dataset, done = e.type === 'change'; if (!d || !U) return;
  if (d.bind) {
    if (t.type === 'radio' && !t.checked) return;
    const p = d.bind, v = t.type === 'checkbox' ? t.checked : 'num' in d ? +t.value : t.value, old = getPath(p), diff = old !== v;
    if (p === 'name' && !v.trim()) { if (done) later(); return; }
    setPath(p, v);
    if (diff && /^ai\.(provider|base|model)$/.test(p)) { aiChanged(); if (p !== 'ai.model') { MODELS = []; U.ai.key = ''; delete keys[U.id]; const k = $('#aikey'); if (k) k.value = ''; if (p === 'ai.provider') U.ai.model = ''; } }
    if (p === 'ai.remember') { const k = aiKey(); keys[U.id] = k; U.ai.key = v ? k : ''; }
    if (diff && /^match\./.test(p)) M = null;
    if (diff && U.plan.active && !/^(ai|settings|mode|name|color)/.test(p)) touch();
    if (diff) save(); if (done && 'redraw' in d) later();
  } else if (d.multi) { if (!done) return; const s = new Set(getPath(d.multi) || []); t.checked ? s.add(t.value) : s.delete(t.value); setPath(d.multi, [...s]); save(); }
  else if (d.task) { if (!done) return; if (t.checked) U.plan.done[d.task] = today(); else delete U.plan.done[d.task]; touch(); save(); later(); }
  else if ('key' in d) { if (t.value.trim() === aiKey()) return; keys[U.id] = t.value.trim(); U.ai.key = U.ai.remember ? keys[U.id] : ''; aiChanged(); save(); }
  else if ('model' in d) { if (done && t.value) { U.ai.model = t.value; aiChanged(); save(); later(); } }
  else if (d.go) { if (done) go(d.go + (t.value ? '/' + t.value : '')); }
  else if (d.iv) { if (!done) return; IV[d.iv] = d.iv === 'sec' ? +t.value : t.value; if (d.iv === 'sec') { stopTimer(); IV.left = IV.sec; } else nextQ(); later(); }
  else if ('ans' in d) IV.answer = t.value;
  else if (d.rate) IV.rate[d.rate] = +t.value;
  else if ('wset' in d) { if (done) { WD = { ...newWD(), set: t.value, from: WD.from }; later(); } }
  else if ('lf' in d && done) { LF = t.checked; later(); }
  else if (d.pf) { PF[d.pf] = t.type === 'checkbox' ? t.checked : t.value; PF.n = 20; later(); }
  else if ('lq' in d) { LQ = t.value; later(); }
  else if ('sq' in d) { SQ = t.value; later(); }
  else if (d.tk && done) { TK[d.tk] = t.type === 'checkbox' ? t.checked : t.value; later(); }
}
document.addEventListener('input', onField); document.addEventListener('change', onField);
addEventListener('hashchange', render);
addEventListener('pagehide', () => { if (U) save(true); });
document.addEventListener('visibilitychange', () => { if (document.hidden && U) save(true); });
/* Another tab changed the same data: use the newest copy. */
addEventListener('storage', e => { if (e.key === K + 'index') index = merge({ seen: false, users: [] }, store.get('index')); if (U && e.key === K + 'user:' + U.id) { clearTimeout(saveT); U = loadUser(U.id); if (!U) resetTemp(); render(); } else if (!U && e.key?.startsWith(K)) render(); });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);
render();
