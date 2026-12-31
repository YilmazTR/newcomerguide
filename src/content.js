/* All built-in content. Nothing here is personal data. */
const CHECKED = 'December 31, 2026';

const PHASES = ['Foundations', 'Application materials', 'Network and hidden market', 'Interview and launch'];

/* lvl: 1 = light plan and up, 2 = standard and up, 3 = intensive only. go = route. */
const WEEKS = [
  { n: 1, phase: 0, theme: 'Starting point', lesson: 'hiring', vocab: 'basics', tasks: [
      { id: '1a', lvl: 1, t: 'List your strengths and the barriers you want help with', go: 'worksheets/barriers' },
      { id: '1b', lvl: 1, t: 'Choose a target job title and a backup, then write three SMART goals', go: 'worksheets/goals' },
      { id: '1c', lvl: 2, t: 'Read three real postings for your target job and note what they repeat', go: 'worksheets/market' },
      { id: '1d', lvl: 3, t: 'Collect your documents: ID, status papers, diplomas, reference letters', go: 'worksheets/documents' } ],
    make: 'Personal roadmap and goal sheet',
    human: 'Book an intake or case-management appointment at a settlement or employment centre. Bring ID, status documents and any resume you have.' },
  { n: 2, phase: 0, theme: 'Know the market', lesson: 'rights', vocab: 'safety', tasks: [
      { id: '2a', lvl: 1, t: 'Start a list of 10 target employers', go: 'worksheets/market' },
      { id: '2b', lvl: 1, t: 'Read the workplace rights guide', go: 'guides/rights' },
      { id: '2c', lvl: 2, t: 'Read how hiring works in Canada', go: 'guides/hiring' },
      { id: '2d', lvl: 3, t: 'Compare pay, hours and requirements across five postings', go: 'worksheets/market' } ],
    make: 'Target employer list (10 organizations)',
    human: 'Ask an employment centre which employers in your area are hiring and what labour market information they have.' },
  { n: 3, phase: 0, theme: 'Credentials and skills', lesson: 'credentials', vocab: 'basics', tasks: [
      { id: '3a', lvl: 1, t: 'Fill in your skills inventory', go: 'worksheets/skills' },
      { id: '3b', lvl: 1, t: 'Check whether your occupation is regulated in Nova Scotia', go: 'worksheets/credentials' },
      { id: '3c', lvl: 2, t: 'Rewrite two past duties in words a Canadian employer uses', go: 'guides/experience' },
      { id: '3d', lvl: 3, t: 'List any short certificate your target jobs ask for', go: 'worksheets/credentials' } ],
    make: 'Skills inventory and credential action list',
    human: 'Ask an employment specialist whether your profession is regulated and who to contact.' },
  { n: 4, phase: 1, theme: 'Canadian-style resume', lesson: 'resume', vocab: 'posting', tasks: [
      { id: '4a', lvl: 1, t: 'Build or rewrite your resume', go: 'resume/build' },
      { id: '4b', lvl: 1, t: 'Turn three duties into achievement bullets', go: 'resume/bullets' },
      { id: '4c', lvl: 2, t: 'Run the keyword matcher against two real postings', go: 'resume/match' },
      { id: '4d', lvl: 3, t: 'Make a second resume version for your backup job', go: 'resume/build' } ],
    make: 'Resume draft, version 1',
    human: 'Attend a resume workshop or book a one-on-one resume review.' },
  { n: 5, phase: 1, theme: 'Cover letter and online profile', lesson: 'ats', vocab: 'email', tasks: [
      { id: '5a', lvl: 1, t: 'Draft your cover letter', go: 'resume/letter' },
      { id: '5b', lvl: 1, t: 'Add honest missing keywords to your resume', go: 'resume/match' },
      { id: '5c', lvl: 2, t: 'Update your LinkedIn headline, summary and location', go: 'guides/ats' },
      { id: '5d', lvl: 3, t: 'Ask two people to be your references', go: 'network/templates' } ],
    make: 'Cover letter and online profile',
    human: 'Ask a job developer or mentor for feedback on both documents.' },
  { n: 6, phase: 1, theme: 'Tailoring and applying', lesson: 'scams', vocab: 'posting', tasks: [
      { id: '6a', lvl: 1, t: 'Tailor your materials to three postings', go: 'resume/match' },
      { id: '6b', lvl: 1, t: 'Send three applications and record them', go: 'applications' },
      { id: '6c', lvl: 2, t: 'Set a follow-up date for every application', go: 'applications' },
      { id: '6d', lvl: 3, t: 'Send two more tailored applications', go: 'applications' } ],
    make: 'Three tailored applications in your tracker',
    human: 'Review one application with a staff member at an employment centre.' },
  { n: 7, phase: 2, theme: 'Elevator pitch', lesson: 'network', vocab: 'smalltalk', tasks: [
      { id: '7a', lvl: 1, t: 'Write a 30 to 60 second pitch', go: 'network/pitch' },
      { id: '7b', lvl: 1, t: 'Say it aloud five times and record one', go: 'network/pitch' },
      { id: '7c', lvl: 2, t: 'Practise small talk phrases', go: 'words' },
      { id: '7d', lvl: 3, t: 'Write a second version of your pitch for email', go: 'network/pitch' } ],
    make: 'Final pitch and one recording',
    human: 'Practise your pitch with a job developer, a friend or a classmate.' },
  { n: 8, phase: 2, theme: 'Informational interviews', lesson: 'network', vocab: 'networking', tasks: [
      { id: '8a', lvl: 1, t: 'Add five people you could contact', go: 'network/contacts' },
      { id: '8b', lvl: 1, t: 'Send at least three outreach messages', go: 'network/templates' },
      { id: '8c', lvl: 2, t: 'Prepare 6 to 8 questions', go: 'network/questions' },
      { id: '8d', lvl: 3, t: 'Hold one informational interview and take notes', go: 'network/contacts' } ],
    make: 'At least three outreach messages sent',
    human: 'Ask about mentoring and the Halifax Connector Program.' },
  { n: 9, phase: 2, theme: 'Hidden market and events', lesson: 'network', vocab: 'networking', tasks: [
      { id: '9a', lvl: 1, t: 'Pick one job fair, workshop or networking event and plan for it', go: 'worksheets/event' },
      { id: '9b', lvl: 1, t: 'Follow up with everyone you contacted', go: 'network/contacts' },
      { id: '9c', lvl: 2, t: 'Contact two target employers that have no posting', go: 'network/templates' },
      { id: '9d', lvl: 3, t: 'Send three more tailored applications', go: 'applications' } ],
    make: 'Event plan and follow-up notes',
    human: 'Attend a job fair, workshop or networking session.' },
  { n: 10, phase: 3, theme: 'Interview basics', lesson: 'interview', vocab: 'interview', tasks: [
      { id: '10a', lvl: 1, t: 'Write your STAR stories (aim for five)', go: 'interview/stories' },
      { id: '10b', lvl: 1, t: 'Practise "Tell me about yourself"', go: 'interview/practise' },
      { id: '10c', lvl: 2, t: 'Prepare answers about gaps and experience from abroad', go: 'interview/practise' },
      { id: '10d', lvl: 3, t: 'Research one employer as if you had an interview tomorrow', go: 'worksheets/market' } ],
    make: 'Five written STAR stories',
    human: 'Book a mock interview with a staff member.' },
  { n: 11, phase: 3, theme: 'Interview practice', lesson: 'interview', vocab: 'interview', tasks: [
      { id: '11a', lvl: 1, t: 'Complete three timed practice sessions', go: 'interview/practise' },
      { id: '11b', lvl: 1, t: 'Choose your top two things to fix', go: 'interview/scores' },
      { id: '11c', lvl: 2, t: 'Test your camera, sound, light and background', go: 'guides/interview' },
      { id: '11d', lvl: 3, t: 'Practise three questions for your sector', go: 'interview/practise' } ],
    make: 'Practice scores and top two fixes',
    human: 'Do a real mock interview and ask for honest feedback.' },
  { n: 12, phase: 3, theme: 'Offer, start and review', lesson: 'offer', vocab: 'feedback', tasks: [
      { id: '12a', lvl: 1, t: 'Read the offer and pay guide', go: 'guides/offer' },
      { id: '12b', lvl: 1, t: 'Write your first-90-days plan', go: 'worksheets/ninety' },
      { id: '12c', lvl: 2, t: 'Compare your results with your Week 1 goals', go: 'worksheets/goals' },
      { id: '12d', lvl: 3, t: 'Choose the next steps for the following 12 weeks', go: 'worksheets/ninety' } ],
    make: '90-day plan and updated roadmap',
    human: 'Meet your case manager to plan what comes next, including support after you are hired.' }
];

/* Youth wording replaces the adult wording for the same task. */
const YOUTH = {
  '1b': 'Choose the kind of first job you want and write three goals',
  '1d': 'Collect what you need: ID, your SIN, and an adult who can help',
  '3a': 'List skills from school, sports, volunteering and home',
  '3b': 'List any certificate you have or could get, such as first aid or food safety',
  '5c': 'Set up a simple, professional email address and voicemail',
  '5d': 'Ask a teacher or coach to be your reference',
  '8a': 'Add five people who know you: teachers, coaches, neighbours, family friends',
  '10c': 'Prepare an answer for "You have no work experience. Why should we hire you?"'
};
const YOUTH_HUMAN = {
  1: 'Talk with a parent or guardian and a school counsellor about your plan.',
  3: 'Ask a school counsellor about co-op, volunteering and short certificates.',
  8: 'Ask a teacher or coach who they know in the kind of job you want.',
  12: 'Talk with a parent, guardian or counsellor about balancing work and school.'
};
const YOUTH_THEME = { 3: 'Skills and certificates', 12: 'Offer, first job and review' };

const SHEETS = {
  barriers: { title: 'Strengths and barriers', week: 1, intro: 'This page is for you. Share it with a support worker only if you want to.', fields: [
    ['strengths', 'Three things I do well', 'area'], ['proud', 'Work I am proud of', 'area'], ['barrier', 'What makes the job search hard right now', 'area'],
    ['helped', 'What has helped me before', 'area'], ['ask', 'Help I want to ask for first', 'area'] ] },
  goals: { title: 'SMART goals', week: 1, intro: 'Specific, measurable, achievable, relevant, with a date. Example: "Send three tailored applications for office assistant jobs by March 15."', fields: [
    ['target', 'Target job title', 'text'], ['backup', 'Backup job title', 'text'], ['g1', 'Goal 1', 'area'], ['g2', 'Goal 2', 'area'], ['g3', 'Goal 3', 'area'], ['review', 'Week 12: what did I achieve?', 'area'] ] },
  documents: { title: 'Document checklist', week: 1, intro: 'Tick what you have. Do not type document numbers into this app.', checks: [
    'Photo ID', 'Status or work permit papers', 'Social Insurance Number (keep it private until you are hired)', 'Diplomas and transcripts', 'Translations of documents', 'Reference letters', 'Driver\'s licence', 'Certificates (first aid, WHMIS, food safety)', 'Names of two references' ],
    fields: [['missing', 'What I still need, and how I will get it', 'area']] },
  market: { title: 'Market and target employers', week: 2, intro: 'Include large and small employers. For each one, write why you chose it.', fields: [
    ['words', 'Words and requirements that postings repeat', 'area'], ['pay', 'Pay and hours I see in postings', 'area'],
    ['e1', 'Employers 1 to 5', 'area'], ['e2', 'Employers 6 to 10', 'area'], ['notes', 'What I learned about one employer', 'area'] ] },
  skills: { title: 'Skills inventory', week: 3, intro: 'Skills from another country, from school, from home and from volunteering all count.', fields: [
    ['tech', 'Technical skills and tools', 'area'], ['people', 'People and communication skills', 'area'], ['lang', 'Languages I use', 'area'],
    ['proof', 'Proof: a time I used each skill', 'area'], ['learn', 'Skills I want to build', 'area'] ] },
  credentials: { title: 'Credential action list', week: 3, intro: 'Contact the regulator before you pay for any assessment. Each regulator sets its own process.', checks: [
    'I checked whether my occupation is regulated in Nova Scotia', 'I found the regulator\'s website', 'I know which assessment the regulator accepts', 'I asked about cost and time', 'I asked about a bridging program or related job' ],
    fields: [['reg', 'Regulator and contact', 'text'], ['steps', 'Steps, costs and dates', 'area'], ['related', 'Related jobs I can do while I wait', 'area']] },
  event: { title: 'Event plan', week: 9, intro: 'Small goals work best. Two good conversations are enough.', fields: [
    ['name', 'Event, date and place', 'text'], ['who', 'Employers or people I want to meet', 'area'], ['open', 'My first sentence', 'area'], ['goal', 'My goal for the event', 'text'], ['after', 'Who I met and when I will follow up', 'area'] ] },
  ninety: { title: 'First 90 days', week: 12, intro: 'Plan this before you start. Bring it to your first meeting with your supervisor.', fields: [
    ['d30', 'Days 1 to 30: learn (people, tools, safety, expectations)', 'area'], ['d60', 'Days 31 to 60: contribute (tasks I will own)', 'area'], ['d90', 'Days 61 to 90: improve (feedback I will ask for)', 'area'],
    ['support', 'Who I can ask for help', 'area'], ['next', 'My next career step', 'area'] ] }
};

/* [term, meaning, example] */
const VOCAB = {
  basics: { title: 'Workplace basics', items: [
    ['shift', 'the hours you are scheduled to work', 'My shift is from 9 to 5.'],
    ['supervisor', 'the person who directs your work each day', 'Ask your supervisor if you need a day off.'],
    ['schedule', 'the plan that shows who works and when', 'The new schedule is posted on Fridays.'],
    ['full-time', 'working most of a normal week, often 35 to 40 hours', 'She moved from casual to full-time work.'],
    ['casual', 'working only when the employer needs you', 'It is a casual position, so hours change.'],
    ['probation', 'a trial period at the start of a job', 'My probation is three months.'],
    ['pay stub', 'the record of your pay and deductions', 'Check your pay stub for the correct hours.'],
    ['deductions', 'money taken from pay, such as tax, CPP and EI', 'My pay after deductions is lower.'],
    ['direct deposit', 'pay sent straight to your bank account', 'Fill in this form for direct deposit.'],
    ['benefits', 'extras beyond pay, such as health or dental coverage', 'Benefits start after three months.'],
    ['ASAP', 'as soon as possible', 'Please send the form ASAP.'],
    ['call in sick', 'tell work you are ill and cannot come', 'Call in sick before your shift starts.'] ] },
  safety: { title: 'Safety at work', items: [
    ['hazard', 'something that could hurt you', 'A wet floor is a hazard.'],
    ['PPE', 'personal protective equipment, such as gloves or a hard hat', 'Wear your PPE at all times.'],
    ['WHMIS', 'the Canadian system of labels and training for hazardous products', 'You need WHMIS training before you use these cleaners.'],
    ['incident report', 'a written record of an accident or near accident', 'Fill in an incident report today.'],
    ['near miss', 'an event that almost caused harm', 'Report every near miss.'],
    ['evacuate', 'leave a building because of danger', 'Evacuate when you hear the alarm.'],
    ['first aid', 'simple medical help given right away', 'The first aid kit is by the door.'],
    ['lift with your legs', 'bend your knees to protect your back', 'Lift with your legs, not your back.'],
    ['out of order', 'not working', 'The elevator is out of order.'],
    ['refuse unsafe work', 'use your legal right to say no to dangerous work', 'She refused unsafe work and told her supervisor.'] ] },
  posting: { title: 'Job-posting language', items: [
    ['must have', 'required; you need it to be considered', 'A driver\'s licence is a must have.'],
    ['an asset', 'helpful but not required', 'French is an asset.'],
    ['nice to have', 'not required, but it helps', 'Excel skills are nice to have.'],
    ['equivalent experience', 'work that can replace a diploma', 'A degree or equivalent experience is required.'],
    ['fast-paced', 'busy, with many tasks at once', 'This is a fast-paced kitchen.'],
    ['self-starter', 'someone who works without being told each step', 'We want a self-starter.'],
    ['detail-oriented', 'careful about small things', 'Bookkeepers must be detail-oriented.'],
    ['team player', 'someone who works well with others', 'He is a real team player.'],
    ['entry-level', 'for people with little experience in the field', 'It is an entry-level job.'],
    ['term position', 'a job with an end date', 'It is a one-year term position.'],
    ['competitive salary', 'pay similar to other employers; ask for the number', 'They offer a competitive salary.'],
    ['qualified candidates', 'people who meet the requirements', 'Only qualified candidates will be contacted.'] ] },
  email: { title: 'Email etiquette', items: [
    ['subject line', 'the short title of an email', 'Put the job title in the subject line.'],
    ['attached', 'sent with the email as a file', 'My resume is attached.'],
    ['CC', 'send a copy to another person', 'Please CC my manager.'],
    ['reply all', 'answer everyone on the email', 'Do not reply all unless everyone needs it.'],
    ['follow up', 'contact someone again about the same thing', 'I am following up on my application.'],
    ['at your earliest convenience', 'when you have time, but soon', 'Please call me at your earliest convenience.'],
    ['heads-up', 'an early warning or notice', 'Thanks for the heads-up.'],
    ['FYI', 'for your information; no action needed', 'FYI, the office closes at 4 today.'],
    ['circle back', 'return to a topic later', 'Let\'s circle back on Monday.'],
    ['kind regards', 'a polite way to end an email', 'Kind regards, Amina'] ] },
  smalltalk: { title: 'Small talk', items: [
    ['How\'s it going?', 'a greeting; a short answer is enough', '"How\'s it going?" "Good, thanks. You?"'],
    ['How was your weekend?', 'a friendly Monday question', '"How was your weekend?" "Quiet, but nice."'],
    ['Any plans for the weekend?', 'a friendly Friday question', '"Any plans for the weekend?" "Just resting."'],
    ['Not too bad', 'fairly good', '"How are you?" "Not too bad."'],
    ['Busy day?', 'a light question about work', '"Busy day?" "Yes, very."'],
    ['It was nice chatting', 'a polite way to end a conversation', 'It was nice chatting. I should get back to work.'],
    ['catch up', 'talk about recent news', 'Let\'s catch up at lunch.'],
    ['grab a coffee', 'meet for a short, informal talk', 'Want to grab a coffee?'],
    ['I hear you', 'I understand how you feel', '"I\'m so tired." "I hear you."'],
    ['Have a good one', 'have a good day', 'See you tomorrow. Have a good one.'] ] },
  networking: { title: 'Networking and follow-up', items: [
    ['reach out', 'contact someone', 'Thank you for reaching out.'],
    ['touch base', 'make short contact to check in', 'Let\'s touch base next week.'],
    ['referral', 'when someone recommends you to an employer', 'She got the interview through a referral.'],
    ['informational interview', 'a short talk to learn about a job, not to ask for one', 'I asked him for an informational interview.'],
    ['mentor', 'an experienced person who guides you', 'My mentor works in the same field.'],
    ['elevator pitch', 'a short introduction of who you are and what you want', 'Keep your elevator pitch under a minute.'],
    ['keep me in mind', 'remember me if something comes up', 'Please keep me in mind for future openings.'],
    ['put you in touch', 'introduce you to someone', 'I can put you in touch with our manager.'],
    ['I appreciate your time', 'a polite thank-you', 'I appreciate your time today.'],
    ['hidden job market', 'jobs filled without a public posting', 'Networking helps you find the hidden job market.'] ] },
  interview: { title: 'Interview phrases', items: [
    ['walk me through', 'explain step by step', 'Walk me through your last job.'],
    ['strengths', 'things you do well', 'One of my strengths is planning.'],
    ['areas for growth', 'a polite way to say weaknesses', 'What are your areas for growth?'],
    ['Could you repeat that, please?', 'a polite request to hear it again', 'Could you repeat that, please? I want to answer well.'],
    ['That\'s a good question', 'a phrase that gives you time to think', 'That\'s a good question. Let me think for a moment.'],
    ['transferable skills', 'skills you can use in a new job', 'I have transferable skills from teaching.'],
    ['meet a deadline', 'finish work on time', 'I always meet my deadlines.'],
    ['conflict resolution', 'solving disagreements', 'Tell me about your conflict resolution skills.'],
    ['availability', 'the days and hours you can work', 'What is your availability?'],
    ['next steps', 'what happens after the interview', 'What are the next steps?'],
    ['salary expectations', 'the pay you hope for', 'What are your salary expectations?'],
    ['references', 'people who can speak about your work', 'I can provide two references.'] ] },
  feedback: { title: 'Feedback and conversations', items: [
    ['constructive feedback', 'comments that help you improve', 'She gave me constructive feedback.'],
    ['Do you have a minute?', 'a polite way to start a talk with a busy person', 'Do you have a minute? I have a question.'],
    ['on the same page', 'in agreement', 'Let\'s make sure we are on the same page.'],
    ['clarify', 'make something clearer', 'Could you clarify the second step?'],
    ['You might want to...', 'a soft instruction; usually you should do it', 'You might want to check those numbers again.'],
    ['I\'d suggest', 'a polite way to give advice', 'I\'d suggest calling the client first.'],
    ['take initiative', 'start useful work without being asked', 'She takes initiative on slow days.'],
    ['performance review', 'a formal meeting about your work', 'My performance review is in June.'],
    ['my mistake', 'I was wrong; a simple apology', 'My mistake. I will fix it now.'],
    ['going forward', 'from now on', 'Going forward, please use the new form.'] ] }
};

const CATS = { common: 'Common questions', behaviour: 'Behavioural (STAR)', abroad: 'Gaps and experience abroad', service: 'Retail, food and customer service', office: 'Office and administration', care: 'Health care and child care', tech: 'Technology', trades: 'Trades, transport and warehouse', education: 'Education', youth: 'First job' };
/* c category, l: 1 = simpler English, 2 = fuller answer expected */
const QUESTIONS = [
  { c: 'common', l: 1, q: 'Tell me about yourself.', tip: 'Present, past, future. What you do now, one proof from your past, why this job. Leave out age, family and religion.' },
  { c: 'common', l: 1, q: 'Why do you want this job?', tip: 'Name one thing about the employer and one skill you bring.' },
  { c: 'common', l: 1, q: 'What are your strengths?', tip: 'Give two strengths, each with a short example.' },
  { c: 'common', l: 2, q: 'What is an area you are working to improve?', tip: 'Choose a real but manageable one. Say what you are doing about it.' },
  { c: 'common', l: 1, q: 'What is your availability?', tip: 'Be clear and honest. Give days and hours.' },
  { c: 'common', l: 2, q: 'Where do you see yourself in three years?', tip: 'Show interest in growing in this field, and connect it to this employer.' },
  { c: 'common', l: 2, q: 'What are your salary expectations?', tip: 'Give a range based on postings you have read, and say you are open to discussion.' },
  { c: 'common', l: 1, q: 'Do you have any questions for us?', tip: 'Always ask at least one. "What would a good first month look like?" works well.' },
  { c: 'behaviour', l: 2, q: 'Tell me about a time you solved a difficult problem.', tip: 'Spend most of your answer on your own actions. Finish with the result.' },
  { c: 'behaviour', l: 2, q: 'Tell me about a disagreement with a co-worker.', tip: 'Stay calm and fair. Show that you listened and found a solution.' },
  { c: 'behaviour', l: 1, q: 'Tell me about a time you worked in a team.', tip: 'Say "we" for the team, but "I" for what you did.' },
  { c: 'behaviour', l: 2, q: 'Describe a mistake you made at work.', tip: 'Pick a small, real mistake. Say what you learned and changed.' },
  { c: 'behaviour', l: 2, q: 'Tell me about a time you had too much to do.', tip: 'Explain how you decided what came first, and who you told.' },
  { c: 'behaviour', l: 1, q: 'Tell me about a time you learned something quickly.', tip: 'Say how you learned it: watching, asking, practising.' },
  { c: 'abroad', l: 2, q: 'You don\'t have Canadian experience. How would you adapt?', tip: 'Connect your experience to the task. "I have done this work for six years. What is new is the local system, and I learn systems quickly."' },
  { c: 'abroad', l: 2, q: 'Can you explain the gap in your resume?', tip: 'One honest sentence, then what you did in that time, then why you are ready now. You do not need private details.' },
  { c: 'abroad', l: 2, q: 'You seem overqualified. Why this role?', tip: 'Give a real reason: the field, the local experience, the team. Say you plan to stay and contribute.' },
  { c: 'abroad', l: 2, q: 'How does your experience in another country apply here?', tip: 'Give numbers and tools an employer here understands. Explain what your former employer does.' },
  { c: 'abroad', l: 1, q: 'Are you legally allowed to work in Canada?', tip: 'A yes or no, and any limit on your permit, is enough. Employers may ask this.' },
  { c: 'service', l: 1, q: 'How would you help an unhappy customer?', tip: 'Listen, apologize, offer a solution, check that they are satisfied.' },
  { c: 'service', l: 1, q: 'What does good customer service mean to you?', tip: 'Give a short definition and an example from your life.' },
  { c: 'service', l: 2, q: 'It is busy, a customer is waiting and the phone is ringing. What do you do?', tip: 'Acknowledge both people. Say who comes first and why.' },
  { c: 'office', l: 2, q: 'How do you keep your work organized?', tip: 'Name the real tools you use: calendar, task list, shared files.' },
  { c: 'office', l: 2, q: 'Tell me about a time you handled confidential information.', tip: 'Describe how you protected it. Do not share the information itself.' },
  { c: 'office', l: 1, q: 'Which computer programs do you use?', tip: 'Name each program and one task you do with it.' },
  { c: 'care', l: 2, q: 'How do you respond when a client or child is upset?', tip: 'Safety first, calm voice, find the cause, tell the right person, write it down.' },
  { c: 'care', l: 1, q: 'Why do you want to work in care?', tip: 'Give a personal reason, but keep it professional and short.' },
  { c: 'care', l: 2, q: 'How do you support someone\'s dignity and independence?', tip: 'Ask before helping. Offer choices. Respect culture and privacy.' },
  { c: 'tech', l: 2, q: 'Walk me through a project you are proud of.', tip: 'The problem, your part, the technology, the result. Leave time for questions.' },
  { c: 'tech', l: 2, q: 'How do you explain a technical problem to someone who is not technical?', tip: 'Give a real example and use plain words in the answer itself.' },
  { c: 'tech', l: 2, q: 'How do you find the cause of a problem you have never seen before?', tip: 'Show your steps: reproduce it, isolate it, test one change, record it.' },
  { c: 'trades', l: 1, q: 'What would you do if you saw something unsafe?', tip: 'Stop, warn others, tell the supervisor, report it.' },
  { c: 'trades', l: 1, q: 'What equipment or tools have you used?', tip: 'Name them, say how long, and mention any training or licence.' },
  { c: 'trades', l: 2, q: 'Tell me about a time you had to follow strict instructions.', tip: 'Explain why the steps mattered and how you checked your work.' },
  { c: 'education', l: 2, q: 'How do you support students with different needs in one class?', tip: 'Give one real lesson and two ways you adapted it.' },
  { c: 'education', l: 2, q: 'How do you work with parents and families?', tip: 'Regular contact, respect for culture, good news as well as problems.' },
  { c: 'education', l: 2, q: 'How do you manage a difficult class?', tip: 'Clear routines first, then calm and private correction. Give a result.' },
  { c: 'youth', l: 1, q: 'This is your first job. Why should we hire you?', tip: 'Use proof from school, sports, volunteering or home. Show you are on time and want to learn.' },
  { c: 'youth', l: 1, q: 'How will you balance work and school?', tip: 'Say which days you can work and how you plan your homework.' },
  { c: 'youth', l: 1, q: 'Tell me about a time you were responsible for something.', tip: 'Babysitting, a team role or a school project all count.' }
];

/* Guides: body is trusted HTML written here. */
const GUIDES = {
  hiring: { title: 'How hiring works in Canada', body: `
    <ol><li><strong>Posting.</strong> The employer lists duties and requirements. If you meet most of the requirements, it is usually worth applying.</li>
    <li><strong>Screening.</strong> A person or software looks for the words in the posting.</li>
    <li><strong>Short call.</strong> Ten to fifteen minutes to check your interest, availability and communication.</li>
    <li><strong>Interview.</strong> Often one or two, with behavioural questions.</li>
    <li><strong>References and checks.</strong> The employer calls people you have named. Some jobs need a criminal record or vulnerable sector check.</li>
    <li><strong>Offer.</strong> Ask for it in writing.</li></ol>
    <p>Silence is common. Many employers contact only the people they want to interview. Follow up once, politely, after a week or two.</p>` },
  resume: { title: 'The Canadian-style resume', body: `
    <ul><li>One or two pages, most recent work first.</li><li>Name, phone, email and city at the top.</li><li>No photo, age, birth date, marital status, religion, or SIN.</li>
    <li>Start each bullet with an action verb and end with a result, using numbers where you can.</li><li>Change the resume for each job.</li></ul>
    <p>A useful pattern is <strong>verb + what you did + result</strong>: "Trained 12 new staff on safety steps, which cut errors by a third." Only use numbers that are true.</p>` },
  ats: { title: 'Applicant tracking systems and LinkedIn', body: `
    <p>Many employers use an applicant tracking system (ATS) to store and search applications. You cannot see how a specific employer's system is set up, so aim for clear and accurate.</p>
    <ul><li>Use the same words as the posting when they are true for you.</li><li>Write both the short and long form once: "customer relationship management (CRM)".</li>
    <li>Use simple headings: Experience, Education, Skills.</li><li>Avoid text boxes, tables and images.</li><li>Never hide keywords or claim skills you do not have.</li></ul>
    <p>On LinkedIn, write your target job in the headline, set your location to Nova Scotia, and make your dates match your resume.</p>` },
  experience: { title: 'Explaining experience from abroad', body: `
    <ul><li>Explain the employer in a few words: "Ülker (large food manufacturer, Türkiye)".</li><li>Use a job title an employer here will recognize, and keep the original title in brackets if it differs.</li>
    <li>Convert scale into something clear: number of clients, size of team, volume, budget.</li><li>Name tools and standards that are used here too.</li>
    <li>Add local proof when you can: volunteering, a short course, a local reference.</li></ul>
    <p>Say "I have done this work for six years", not "I only have foreign experience".</p>` },
  credentials: { title: 'Credential recognition', body: `
    <p>Some jobs are regulated, which means you need a licence or certificate to work in them or use the title. Many jobs are not regulated.</p>
    <ol><li>Check whether your occupation is on the <a href="https://novascotia.ca/lae/fair-registration-practices/regulatory-bodies.asp" target="_blank" rel="noopener">Nova Scotia list of regulatory bodies</a>. You can also use the <a href="#/local/licences">licence list in this app</a>.</li>
    <li>Contact that regulator first. The province says <a href="https://novascotia.ca/lae/rpllabourmobility/iqr.asp" target="_blank" rel="noopener">every regulated occupation has its own assessment process</a>.</li>
    <li>Ask which credential assessment they accept before you pay for one. An assessment <a href="https://www.cicic.ca/938/occupational_profile.canada?id=26" target="_blank" rel="noopener">does not guarantee recognition</a>.</li>
    <li>Ask about bridging programs and related jobs you can do while you wait.</li></ol>
    <p>The federal <a href="https://www.canada.ca/en/employment-social-development/programs/foreign-credential-recognition.html" target="_blank" rel="noopener">Foreign Credential Recognition page</a> also helps you find the right regulator.</p>` },
  rights: { title: 'Your rights at work in Nova Scotia', legal: true, body: `
    <ul><li><strong>Minimum wage.</strong> At least <a href="https://novascotia.ca/lae/employmentrights/MinimumWage.asp" target="_blank" rel="noopener">$17 an hour since October 1, 2026</a>, under the general order.</li>
    <li><strong>Overtime.</strong> Generally 1.5 times your pay after <a href="https://novascotia.ca/lae/employmentrights/docs/LabourStandardsCodeGuide.pdf" target="_blank" rel="noopener">48 hours in a week</a>. From April 1, 2027 it starts <a href="https://nslegislature.ca/legislative-business/bills-statutes/bills/assembly-65-session-1/bill-256" target="_blank" rel="noopener">after 44 hours, under a law passed in September 2026</a>. Some jobs have different rules, so confirm what applies to you.</li>
    <li><strong>Tips.</strong> From April 1, 2027, the same law says that tips belong to the employee who receives them. Employers can still share tips among staff.</li>
    <li><strong>Vacation.</strong> Generally <a href="https://novascotia.ca/lae/employmentrights/docs/LabourStandardsCodeGuide.pdf" target="_blank" rel="noopener">two weeks after each 12 months of work</a>.</li>
    <li><strong>No fee for a job.</strong> It is <a href="https://novascotia.ca/lae/employmentrights/fw/ForeignWorker_Fact_Sheet.asp" target="_blank" rel="noopener">against the law to charge a worker a fee for finding work</a>.</li>
    <li><strong>Your papers are yours.</strong> Employers and recruiters <a href="https://novascotia.ca/lae/employmentrights/FW/ForeignWorkers_LabourStandardsCode.asp" target="_blank" rel="noopener">cannot keep a foreign worker's passport or work permit</a>.</li>
    <li><strong>Safety.</strong> You have the <a href="https://novascotia.ca/lae/healthandsafety/docs/ohs-rights-responsibilites.pdf" target="_blank" rel="noopener">right to know, to participate, and to refuse unsafe work</a>. Tell your supervisor first. Safety line: 1-800-952-2687.</li>
    <li><strong>Discrimination.</strong> The Human Rights Act <a href="https://humanrights.novascotia.ca/sites/default/files/editor-uploads/ns_human_rights_act.doc" target="_blank" rel="noopener">covers employment</a>, including race, religion, sex, disability, age, and ethnic or national origin.</li></ul>
    <h3>Deadlines</h3><ul><li>Labour Standards complaints: <a href="https://novascotia.ca/lae/employmentrights/introtols.asp" target="_blank" rel="noopener">within six months</a>.</li>
    <li>Human rights complaints: <a href="https://humanrights.novascotia.ca/DR-FAQ" target="_blank" rel="noopener">within 12 months</a>.</li></ul>
    <h3>Your responsibilities</h3><p>Arrive on time, tell your supervisor early if you cannot come, follow safety rules, and give notice when you leave a job.</p>` },
  young: { title: 'Young workers and their parents', legal: true, body: `
    <p>These points come from the <a href="https://novascotia.ca/lae/employmentrights/docs/LabourStandardsCodeGuide.pdf" target="_blank" rel="noopener">province's Labour Standards guide</a>.</p>
    <ul><li><strong>Under 14:</strong> paid work must not harm health or development or make school harder. Hours are limited, and work between 10 pm and 6 am is not allowed.</li>
    <li><strong>Under 16:</strong> no work in some industries, including construction, manufacturing, forestry, garages and hotels. There is an exception for family businesses.</li>
    <li><strong>14 and 15 in restaurants:</strong> allowed with safety training and supervision, but not operating cooking equipment.</li>
    <li><strong>16 and over:</strong> the child employment rules no longer apply, and normal workplace rights do.</li></ul>
    <p>Young workers can ask questions, get training before using equipment, and refuse unsafe work. Never pay to get a job, and never share your SIN before you are hired.</p>` },
  network: { title: 'Networking and the hidden job market', body: `
    <p>Some jobs are filled through people before they are posted. Networking here means short, friendly conversations, not asking strangers for a job.</p>
    <ul><li>Ask for 15 to 20 minutes and for advice, not for work.</li><li>Prepare questions. Finish on time.</li><li>Ask: "Is there one other person you think I should talk to?"</li><li>Send a thank-you message within a day.</li></ul>
    <p>The <a href="https://halifaxpartnership.com/build-your-career/halifax-connector-program/" target="_blank" rel="noopener">Halifax Connector Program</a> matches you with a professional in your field for a 30-minute talk, then refers you to at least three more people. Check its eligibility and excluded sectors first.</p>` },
  interview: { title: 'Interview basics and the STAR method', body: `
    <dl><dt>Situation</dt><dd>Where and when. One or two sentences.</dd><dt>Task</dt><dd>What you had to do.</dd><dt>Action</dt><dd>What <em>you</em> did. This is the longest part.</dd><dt>Result</dt><dd>What changed. Use a number if you have one.</dd></dl>
    <h3>Online interviews</h3><ul><li>Test the link, camera and sound the day before.</li><li>Put light in front of you and keep the background plain.</li><li>Look at the camera when you speak.</li><li>Have the phone number ready in case the connection fails.</li></ul>
    <h3>Personal questions</h3><p>Interviewers should not ask about religion, plans for children, age or national origin. You can answer the need behind the question: "I can work the hours in the posting."</p>` },
  offer: { title: 'Offers, pay and your first 90 days', body: `
    <ul><li>Ask for the offer in writing: pay, hours, start date, duties, benefits, probation.</li><li>It is normal to ask for a day or two to think.</li>
    <li>You can negotiate politely: "Thank you. Based on my experience, is there room to move to $X?"</li><li>You give your SIN after you are hired, not when you apply.</li></ul>
    <h3>After you start</h3><ul><li>Write down names and instructions.</li><li>Ask questions early. It is seen as interest, not weakness.</li><li>Ask for feedback after two weeks: "What is going well, and what should I change?"</li><li>Check your first pay stub.</li></ul>
    <p><a href="#/applications/pay">Work out your pay and compare offers</a></p>` },
  scams: { title: 'Job scams and how to avoid them', body: `
    <p>Stop and ask someone you trust if an "employer":</p><ul><li>asks you to pay for a job, training kit or work permit;</li><li>offers a job without speaking to you;</li><li>wants your SIN, bank details or passport before an offer;</li>
    <li>sends you a cheque and asks you to send part of it back;</li><li>uses only a messaging app and a free email address.</li></ul>
    <p>Look up the company's phone number yourself and call to confirm the posting.</p>` }
};

const TEMPLATES = [
  { id: 'info', title: 'Ask for an informational interview', body: 'Subject: Quick question about working in [field]\n\nHello [Name],\n\nMy name is {name}. I recently moved to Nova Scotia and I am looking for work as {target}. I saw that you work at [company], and I would like to learn from your experience.\n\nWould you have 15 minutes for a short call in the next two weeks? I am not asking for a job, only for your advice.\n\nThank you for your time,\n{name}' },
  { id: 'linkedin', title: 'Short LinkedIn message', body: 'Hello [Name], I am a {target} new to Nova Scotia. Your work at [company] caught my attention. I would like to connect and learn about the field here. Thank you, {name}' },
  { id: 'follow', title: 'Follow up on an application', body: 'Subject: Following up: [job title] application\n\nHello [Name],\n\nI applied for the [job title] position on [date]. I am still very interested, and I would be happy to share more information.\n\nCould you tell me about the next steps?\n\nKind regards,\n{name}' },
  { id: 'thanks', title: 'Thank-you after an interview', body: 'Subject: Thank you: [job title] interview\n\nHello [Name],\n\nThank you for meeting with me today. I enjoyed learning about [something you discussed]. Our talk made me even more interested in the role, and I believe my experience with [skill] would help your team.\n\nPlease let me know if you need anything else.\n\nKind regards,\n{name}' },
  { id: 'cold', title: 'Contact an employer with no posting', body: 'Subject: {target} interested in [company]\n\nHello [Name],\n\nI am a {target} living in Nova Scotia. I have followed [company] because [reason]. I have experience in [skill] and [skill].\n\nI know you may not be hiring now. Could I send my resume for future openings, or speak with someone for ten minutes?\n\nThank you,\n{name}' },
  { id: 'ref', title: 'Ask someone to be a reference', body: 'Hello [Name],\n\nI am applying for jobs as {target}. Would you be comfortable being a reference for me? An employer may call or email you to ask about our work together.\n\nI can send you my resume and the job description. Thank you for considering it.\n\n{name}' }
];
const ASKS = ['How did you start in this field?', 'What does a normal week look like?', 'Which skills matter most here?', 'What surprised you about working in Nova Scotia?', 'How do employers in this field see experience from other countries?', 'Which certificates are worth the time and money?', 'What would you do first if you were in my position?', 'Is there one other person you think I should talk to?'];

/* need tags: settle, resume, interview, mentor, language, barriers, credentials, rights, jobs. region: hrm, valley, rural, all */
const SERVICES = [
  { id: 'isans', name: 'ISANS', what: 'Employment counselling, job readiness, practice interviews, professional mentorship and bridging programs.', who: 'Eligibility changed on April 1, 2026 and depends on your immigration category and dates. Ask before you go.', region: 'all', group: 'new', needs: ['settle', 'resume', 'interview', 'mentor', 'language', 'credentials'], phone: '902-423-3607', email: 'employment_services@isans.ca', addr: '6960 Mumford Road, Suite 2120, Halifax', url: 'https://isans.ca/find-employment/', extra: ['Eligibility changes', 'https://isans.ca/settlement-program-eligibility-changes/'] },
  { id: 'ymca', name: 'YMCA Immigrant Services, Halifax', what: 'Newcomer Employment Hub with four sessions a month: resume, cover letter, mock interview, practical session. English at Work is a 12-week course for unemployed newcomers.', who: 'Newcomers aged 16 and over. Each program has its own rules.', region: 'hrm', group: 'new', needs: ['settle', 'resume', 'interview', 'language', 'jobs'], phone: '902-457-9622', email: 'yis@halifax.ymca.ca', addr: '7071 Bayers Road, Suite 104, Halifax', url: 'https://ymcahfx.ca/ymca-employment-and-education/' },
  { id: 'yrise', name: 'YMCA Y-RISE', what: 'Employment readiness for racialized newcomer women who are building basic English.', who: 'CLB 4 or below.', region: 'hrm', group: 'new', needs: ['language', 'barriers', 'settle'], phone: '902-222-4237', email: 'yrise@halifax.ymca.ca', addr: '7071 Bayers Road, Suite 104, Halifax', url: 'https://ymcahfx.ca/y-rise/' },
  { id: 'yreach', name: 'YMCA YREACH Settlement', what: 'Settlement plans, pre-employment guidance and referrals, with staff in smaller communities.', who: 'Newcomers living outside Halifax Regional Municipality.', region: 'rural', needs: ['settle', 'resume', 'language'], phone: '', email: 'yreach@halifax.ymca.ca', addr: 'Communities across Nova Scotia', url: 'https://ymcahfx.ca/yreach/' },
  { id: 'nsworks', name: 'Nova Scotia Works', what: 'Province-wide network of employment centres and an online job board.', who: 'Job seekers across Nova Scotia. Use the site to find the centre nearest you.', region: 'all', needs: ['resume', 'interview', 'jobs'], phone: '1-877-223-0888', email: '', addr: 'Centres across the province', url: 'https://novascotiaworks.ca/' },
  { id: 'ens', name: 'Employment Nova Scotia: training and work funding', what: 'Provincial money for training, starting a business and work experience.', who: 'Mostly unemployed people with a link to Employment Insurance. Start with a Nova Scotia Works centre, which helps you apply.', region: 'all', needs: ['jobs', 'credentials', 'barriers'], phone: '1-877-223-0888', email: '', addr: 'Government of Nova Scotia', url: 'https://novascotia.ca/employmentnovascotia/programs/' },
  { id: 'ymcaworks', name: 'YMCA Nova Scotia Works Centre', what: 'Free job search help and meetings with a career practitioner, in English and French.', who: 'Job seekers in the Halifax and Dartmouth area. Ask about offices in Eastern Passage, Porters Lake, Middle Musquodoboit and Sheet Harbour.', region: 'hrm', needs: ['resume', 'interview', 'jobs'], phone: '902-425-3464', email: 'novascotiaworks@halifax.ymca.ca', addr: '1888 Brunswick Street, Suite 608, Halifax, and 112 Wyse Road, Dartmouth (902-461-2513, ext. 221)', url: 'https://www.ymcansworks.ca/contact-us' },
  { id: 'team', name: 'TEAM Work Cooperative', what: 'Inclusive Nova Scotia Works centre with career support and workshops. You register through novascotiaworks.ca and choose TEAM Work.', who: 'Nova Scotians looking for work or exploring careers.', region: 'hrm', needs: ['resume', 'interview', 'barriers', 'jobs', 'mentor'], phone: '902-422-8900', email: 'reception@teamworkbridge.org', addr: '7051 Bayers Road, Suite 501, Halifax', url: 'https://www.teamworkcooperative.ca/' },
  { id: 'jj', name: 'Job Junction', what: 'Free employment and career services, with case managers and workshops.', who: 'Job seekers in Halifax, Bedford and Sackville. The Halifax office moved in May 2026.', region: 'hrm', needs: ['resume', 'interview', 'jobs'], phone: '902-455-9675', email: 'contact@jobjunction.ca', addr: '7001 Mumford Road, Suite 200, Halifax, and 1550 Bedford Highway, Suite 721, Bedford', url: 'https://jobjunction.ca/' },
  { id: 'op', name: 'Opportunity Place', what: 'Free Nova Scotia Works services for job seekers.', who: 'Job seekers in Lower Sackville and the wider municipality. Call before you go: its website was not working when we checked. Job Junction in Bedford also serves Sackville.', region: 'hrm', needs: ['resume', 'interview', 'jobs'], phone: '902-864-7520', email: 'staff@opportunityplace.ca', addr: '108 Cobequid Road, Suite 100, Lower Sackville', url: 'https://ns.211.ca/services/6030226/agency/opportunity-place-career-resource-centre/' },
  { id: 'reach', name: 'reachAbility Association', what: 'Free pre-employment support, employment boot camp and a job developer.', who: 'People who face barriers to employment.', region: 'hrm', group: 'barriers', needs: ['barriers', 'resume', 'interview'], phone: '902-429-5878', email: 'info@reachability.org', addr: '3845 Joseph Howe Drive, Suite 201, Halifax', url: 'https://reachability.org/client-services/' },
  { id: 'connector', name: 'Halifax Connector Program', what: 'A 30-minute meeting with a professional in your field, then at least three referrals.', who: 'Recent immigrants, international graduates and local graduates living in Halifax.', region: 'hrm', group: 'new', needs: ['mentor', 'jobs'], phone: '', email: '', addr: 'Halifax Partnership', url: 'https://halifaxpartnership.com/build-your-career/halifax-connector-program/' },
  { id: 'library', name: 'Halifax Public Libraries', what: 'One-on-one meetings with local employment centres at library branches. Check the events list for dates, and whether you need to register.', who: 'Job seekers who want help close to home.', region: 'hrm', needs: ['resume', 'interview', 'jobs', 'language'], phone: '', email: '', addr: 'Several branches', url: 'https://www.halifaxpubliclibraries.ca/business-careers/' },
  { id: 'jobfair', name: 'HRM Job Fair', what: 'Job fairs run by the Nova Scotia Works centres in Halifax. See the website for the next date.', who: 'Job seekers who want to meet employers in person.', region: 'hrm', needs: ['jobs'], phone: '', email: '', addr: 'The location is posted for each fair', url: 'https://hrmjobfair.ca/' },
  { id: 'steanne', name: 'Université Sainte-Anne: training and work experience', what: 'Free program with English for work, job search workshops, computer skills and help finding work experience.', who: 'French-speaking immigrants in the Halifax area who are permanent residents, protected persons or citizens born outside Canada. Other rules apply.', region: 'hrm', group: 'new', needs: ['language', 'resume', 'interview', 'settle'], phone: '902-424-2630', email: '', addr: '5657 Spring Garden Road, Suite 100, Halifax', url: 'https://www.usainteanne.ca/etudes/formation-continue/immigrants-francophones' },
  { id: 'phoenix', name: 'Phoenix Learning and Employment Centre', what: 'Job search help, workshops, paid work placements, training and certificates.', who: 'Young people aged 16 to 24.', region: 'hrm', group: 'youth', needs: ['resume', 'interview', 'jobs', 'barriers'], phone: '902-431-9111', email: 'plec@phoenixyouth.ca', addr: '6169 Quinpool Road, Suite 220, Halifax', url: 'https://www.phoenixyouth.ca/ourprograms' },
  { id: 'yworx', name: 'Youth Worx (Halifax Regional Municipality)', what: 'Up to 24 weeks of paid job and life skills training.', who: 'Ages 16 to 24, not employed or in school full-time. Applications were closed when we checked. The next group is planned for spring 2027.', region: 'hrm', group: 'youth', needs: ['jobs', 'barriers'], phone: '902-490-5589', email: 'youthworx@halifax.ca', addr: 'Sackville Sports Stadium and Zatzman Sportsplex', url: 'https://www.halifax.ca/parks-recreation/halifax-youth/youth-worx-job-experience-program' },
  { id: 'yreachsuccess', name: 'YMCA Reach for Success', what: 'Employment and education help on Tuesdays and Thursdays, 4 to 6 pm.', who: 'Young people. Ask about age limits and current dates.', region: 'hrm', group: 'youth', needs: ['resume', 'jobs', 'settle'], phone: '', email: '', addr: 'Keshen Goodman Public Library and the YMCA Centre for Immigrant Programs', url: 'https://ymcahfx.ca/ymca-employment-and-education/' },
  { id: 'ywca', name: 'YWCA Halifax employment programs', what: 'Ready 4 Launch is 14 weeks, with paid workshops and a paid work placement. ACCESS is a paid 22-week program for people whose mental health or neurodivergence is a barrier to work.', who: 'Women and gender-diverse people who are citizens, permanent residents or have refugee status. Ready 4 Launch is for ages 15 to 30, and ACCESS for 25 and over. ACCESS does not accept people on work or study visas.', region: 'hrm', group: 'women', needs: ['resume', 'interview', 'jobs', 'barriers'], phone: '902-423-6162', email: 'employmentprograms@ywcahalifax.com', addr: 'ACCESS meets at 51 Boland Road, Dartmouth', url: 'https://www.ywcahalifax.com/programs/employment-skills/' },
  { id: 'wu', name: 'Women Unlimited (NSCC)', what: 'Free 16-week program to try trades and technology careers, with workplace visits and mentors.', who: 'Women aged 18 and over with a high school diploma or equivalent, who are unemployed or underemployed and entitled to work in Canada. International applicants are not accepted. Applications for January 2027 are closed, so ask about the next start.', region: 'hrm', group: 'women', needs: ['mentor', 'barriers'], phone: '902-471-5901', email: '', addr: 'Institute of Technology Campus, Halifax, and Akerley Campus, Dartmouth (902-943-9786)', url: 'https://www.nscc.ca/about/schools/access/women-unlimited.asp' },
  { id: 'lakecity', name: 'LakeCity Works', what: 'Free help with resumes, interviews, networking, career decisions and keeping a job.', who: 'People aged 19 and over living with mental illness.', region: 'hrm', group: 'barriers', needs: ['barriers', 'resume', 'interview'], phone: '902-465-5000', email: 'employment@lakecityworks.ca', addr: '386 Windmill Road, Dartmouth', url: 'https://lakecityworks.ca/employment/' },
  { id: 'den', name: 'Diversity Employment Network', what: 'Mentorship and connections to employers. A Black Business Consulting initiative.', who: 'Black, Indigenous and other job seekers from underrepresented groups.', region: 'hrm', group: 'barriers', needs: ['mentor', 'jobs', 'barriers'], phone: '', email: '', addr: '1660 Hollis Street, Suite 910, Halifax', url: 'https://diversityemployment.ca/contact/' },
  { id: 'people', name: 'PeopleWorx', what: 'Nova Scotia Works centres in Coldbrook, Middleton and Annapolis Royal, in person and online.', who: 'Job seekers in the Annapolis Valley.', region: 'valley', needs: ['resume', 'interview', 'jobs'], phone: '1-866-609-9675', email: 'contact@peopleworx.ca', addr: '11 Opportunity Lane, Coldbrook', url: 'https://peopleworx.ca/nova-scotia-works-centre/' },
  { id: 'cdene', name: 'CDÉNÉ', what: 'Employment support in French and English.', who: 'Job seekers across Nova Scotia, including Francophone newcomers.', region: 'all', needs: ['resume', 'interview', 'language', 'settle'], phone: '902-422-2752', email: '', addr: '1809 Barrington Street, Office 1104, Halifax, and across Nova Scotia', url: 'https://cdene.ns.ca/en/services/employment-assistance' },
  { id: 'ls', name: 'Labour Standards Division', what: 'Questions and complaints about pay, hours, vacation and recruitment fees.', who: 'Most employees in Nova Scotia.', region: 'all', needs: ['rights'], phone: '1-888-315-0110', email: 'labourstandards@novascotia.ca', addr: 'Government of Nova Scotia', url: 'https://novascotia.ca/lae/employmentrights/' },
  { id: 'hr', name: 'Nova Scotia Human Rights Commission', what: 'Help with discrimination and harassment based on a protected characteristic.', who: 'Anyone in Nova Scotia.', region: 'all', needs: ['rights'], phone: '', email: '', addr: 'Province-wide', url: 'https://humanrights.novascotia.ca/making-inquiry-0' }
];
const HFX_GROUPS = { '': 'For most job seekers', new: 'For newcomers', youth: 'For young people', women: 'For women and gender-diverse people', barriers: 'For people facing barriers to work' };
const NEEDS = { settle: 'Settling in', resume: 'Resume help', interview: 'Interview practice', mentor: 'Mentoring and networking', language: 'English or French', barriers: 'Barriers and accessibility', credentials: 'Credentials', jobs: 'Job leads', rights: 'Rights at work' };

/* Phrases the matcher recognises as skills. "a|b" = same skill. */
const SKILLS = 'customer service|client service;communication skills|verbal communication|written communication;teamwork|team player|team environment;time management;problem solving|problem-solving;attention to detail|detail-oriented|detail oriented;microsoft office|ms office|office 365|microsoft 365;excel;powerpoint;outlook;data entry;scheduling;filing;bookkeeping;quickbooks;accounts payable;accounts receivable;payroll;invoicing|invoices;budgeting|budgets;reporting|reports;project management;crm|customer relationship management|salesforce;sales;marketing;social media;cash handling|cash register|point of sale|pos system;merchandising;inventory|stock control;food safety|food handler;food preparation|food prep;cleaning|sanitation;first aid|cpr;whmis;health and safety|occupational health;forklift;warehouse;shipping|receiving;order picking|picking and packing;driver\'s licence|driver\'s license|valid licence|class 5;heavy lifting|lift up to;power tools|hand tools;blueprint|blueprints;welding;carpentry;electrical;plumbing;maintenance;quality control|quality assurance;manufacturing|production line;patient care|personal care;medication;vulnerable sector check|vulnerable sector;criminal record check|background check;child care|childcare|early childhood;lesson planning|lesson plans;curriculum;classroom management;teaching|instruction;esl|efl|english as an additional language|eal;training|train staff;coaching|mentoring;leadership|supervisory|supervising;conflict resolution;interpersonal skills|interpersonal;organizational skills|organized;multitasking|multi-task|multitask;fast-paced|fast paced;flexible|flexibility;bilingual|french;public speaking|presentation skills|presentations;research;data analysis|analytics;sql;python;javascript;java;html|css;linux;networking hardware|network administration;cloud|aws|azure;cybersecurity|information security;technical support|help desk|helpdesk;troubleshooting;agile|scrum;git|github;autocad|cad;lead generation|prospecting;business development;negotiation;account management;stakeholder|stakeholders;community outreach|outreach;case management;intake;confidentiality|confidential;policy|policies;compliance;procurement|purchasing;logistics|supply chain;event planning|event coordination;volunteer|volunteering;diversity|inclusion|inclusive'.split(';').map(s => s.split('|'));
const STOP = new Set('a an the and or but if of to in on at by for from with without as is are was were be been being this that these those it its we our us you your they their he she his her i my me will would can could should may might must shall do does did have has had not no yes all any each every other others some such more most than then so also both either about into over under per via within across during after before between through while who whom which what when where why how job jobs work working works position role candidate candidates applicant applicants apply application applications company team teams employer employee employees employment opportunity opportunities experience experienced required requirements require requires requirement qualifications qualification skills skill ability able strong excellent good great new including include includes etc responsibilities responsible duties duty ensure provide provides providing support supporting well years year day days week weeks hour hours time full part salary wage pay benefits please send resume cover letter join looking seeking ideal successful preferred asset knowledge related relevant using use used make help need needs one two three up out canada canadian nova scotia halifax dartmouth based level high daily minimum plus we\'re you\'ll'.split(' '));
const VERBS = { 'Helped people': ['Assisted', 'Advised', 'Supported', 'Served', 'Guided', 'Resolved'], 'Led or trained': ['Led', 'Trained', 'Supervised', 'Coordinated', 'Mentored', 'Delegated'], 'Made or fixed': ['Built', 'Repaired', 'Designed', 'Installed', 'Prepared', 'Produced'], 'Organized': ['Organized', 'Scheduled', 'Planned', 'Tracked', 'Maintained', 'Processed'], 'Improved': ['Improved', 'Reduced', 'Increased', 'Simplified', 'Updated', 'Streamlined'], 'Communicated': ['Presented', 'Wrote', 'Translated', 'Negotiated', 'Explained', 'Reported'] };
