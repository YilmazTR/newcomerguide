/* Content for the program finder, first weeks, licences, job boards, conversations and pay tools.
   Facts come from the linked official pages, seen on the CHECKED date. */

/* One entry per program, in the same order as PROGRAMS. Letters: PTYPE keys, plus y = young people, f = women, d = disability or health. */
const PTAG = {
  isans: 'w,w,w,w,m,p,w,t,te,t,pc,t,t,c,cp,c,cp,c,c,c,c,c,yw,yp,fw,wp,e,e,e,e,s,s,s,s,s,s,b,bf', ymca: 'tpc,w,e,s,s,s,s', yrise: 'fpw', yreach: 's,e,e', nsworks: 'w', ens: 't,t,b,p,p,w',
  ymcaworks: 'w,p,yp,yt', team: 'w,dt,dm,dw,db,d', jj: 'w,w,w,t,t', op: 'w', reach: 'w,w,w,w,d', connector: 'm,m,m', library: 'e,e,w', jobfair: 'w', steanne: 'etp', phoenix: 'yw,yd,yd', yworx: 'yp', yreachsuccess: 'yw',
  ywca: 'fpd,fp', wu: 'ft', lakecity: 'dw', den: 'm', people: 'w,w,yw', cdene: 'w'
};
const PTYPE = { w: 'Job search help', p: 'Paid work or placement', m: 'Mentors and contacts', t: 'Training and computer skills', e: 'English or French', c: 'Licences and professions', b: 'Starting a business', s: 'Settling in' };
const PWHO = { y: 'Young people', f: 'Women and gender-diverse people', d: 'Disability, health or wellbeing' };
/* English limits stated on the program page: [lowest CLB, highest CLB] */
const PCLB = { 'EVolveSkills: automotive career exploration': [5, 12], 'Bridge to Work: early childhood education': [6, 12], 'Y-RISE': [1, 4] };
const PST = [['saved', 'Interested'], ['asked', 'I contacted them'], ['applied', 'Applied'], ['joined', 'Joined'], ['no', 'Not for me']];

/* ---------- first weeks ---------- [id, title, text, [[link label, url]]] */
const CA = 'https://www.canada.ca/en/', NSG = 'https://www.novascotia.ca/';
const FIRST = [
  ['First days', [
    ['sin', 'Apply for your Social Insurance Number (SIN)', 'You need this nine-digit number to work and to use government programs. You can apply online, by mail or in person. A temporary resident gets a SIN that starts with 9 and has an end date, so renew it when you renew your permit. Give it to an employer only after you are hired.', [['Apply for a SIN', CA + 'employment-social-development/services/sin/apply.html']]],
    ['help', 'Save two phone numbers: 211 and 811', 'Call 211 to find services near you. It is free, confidential and open all day and night. Call 811 for advice from a nurse at any hour, in more than 125 languages. In an emergency, call 911.', [['211 Nova Scotia', 'https://ns.211.ca/'], ['811 Nova Scotia', 'https://811.novascotia.ca/']]],
    ['settle', 'Contact a settlement organization', 'A counsellor can go through this list with you. Local help shows who each organization can serve.', [], 'local/settle'],
    ['bank', 'Open a bank account', 'You can open an account without a job and without money to put in. Take original identification, usually two documents. Ask for a $0 account: newcomers in their first year are one of the groups who can get one at participating banks.', [['Opening a bank account', CA + 'financial-consumer-agency/services/banking/opening-bank-account.html'], ['Free and low-cost accounts', CA + 'financial-consumer-agency/news/2025/11/canadians-can-now-access-free-and-low-cost-bank-accounts-featuring-more-monthly-transactions.html']]]]],
  ['First month', [
    ['msi', 'Apply for a health card (MSI)', 'It is free. You need the form, proof of your status and proof of your address. The card takes about four weeks by mail. After you apply, you get an email link: upload your documents within 24 hours. Questions: 902-496-7008 or 1-800-563-8880.', [['Apply for a health card', NSG + 'apply-health-card'], ['Documents you need', NSG + 'documents-needed-apply-health-card'], ['When coverage starts', NSG + 'healthcare-coverage-if-you-move-nova-scotia-health-card']], '', { worker: 'With a work permit: the permit must be for 12 months or more.', student: 'With a study permit: the form says coverage starts on the first day of the 13th month. Check what insurance your school gives you.', pr: 'Permanent residents who arrive from outside Canada are usually covered from the day they become residents of the province.' }],
    ['doctor', 'Join the family doctor waiting list', 'Register online or call 811, Monday to Friday, 10 am to 6 pm. If you do not have a health card yet, you must call, and then give your card number within four months.', [['Need a Family Practice Registry', 'https://needafamilypractice.nshealth.ca/']]],
    ['benefits', 'Apply for federal benefits', 'You do not have to wait for your first tax return. Form RC151 is for the Canada Groceries and Essentials Benefit, which used to be the GST/HST credit. For the Canada child benefit, send forms RC66 and RC66SCH. Temporary residents may get the child benefit from their 19th month in Canada with a valid permit.', [['Newcomers and taxes', CA + 'revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html']]],
    ['rent', 'Know the rules before you sign a lease', 'A deposit can be at most half of one month\'s rent. The landlord must give you a signed copy of the lease within 10 days. When you leave, the landlord returns the deposit within 10 days or files a claim. Questions: 1-800-670-4357.', [['Residential tenancies', 'https://novascotia.ca/residential-tenancies-tenants-and-landlords/'], ['Renting guide', NSG + 'documents/residential-tenancies-renting-guide-tenants-and-landlords']]],
    ['bus', 'Check bus fares and discounts', 'In Halifax an adult fare is $3.25 and a monthly pass is $97.50. Children up to 12 ride free. If your household income is $59,000 or less, you can apply for half-price passes. Refugees in their first year can ask about the free Welcomed in Halifax pass.', [['Fares and passes', 'https://www.halifax.ca/transportation/halifax-transit/fares-tickets-passes'], ['Half-price pass', 'https://www.halifax.ca/transportation/halifax-transit/transit-programs-services/affordable-access-transit-pass-program'], ['Help for refugees', 'https://www.halifax.ca/about-halifax/diversity-inclusion/immigration-services/help-refugees-halifax']]]]],
  ['First six months', [
    ['drive', 'Exchange your driver\'s licence', 'You have 180 days after you become a resident. People from some countries, such as the UK, Germany, Japan, South Korea and Ukraine, need only a vision test for certain licence classes. If your country is not on the list, you take vision, knowledge and road tests. Türkiye, India, China and the Philippines were not on it. A licence that is not in English or French needs a certified translation.', [['Exchange a licence', 'https://novascotia.ca/exchange-your-out-of-province-drivers-licence/']]],
    ['tax', 'File your first tax return', 'If you arrived in 2026, file by April 30, 2027. The page explains what newcomers report. A settlement counsellor can help you find someone to check it.', [['Newcomers and taxes', CA + 'revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html']]],
    ['licence', 'Find out if your profession needs a licence', 'Some licences take months, so ask the regulator early.', [], 'local/licences']]],
  ['If you have children', [
    ['school', 'Register for school', 'You need proof of age, address and status. In Halifax you register online, and the Newcomer Welcome Centre helps by appointment: 6981 Mumford Road, 902-464-2000 ext. 8717, nwc@hrce.ca.', [['Schools in Halifax', 'https://www.hrce.ca/families/general-information/new-halifax'], ['Schools across the province (PDF)', 'https://www.ednet.ns.ca/docs/publicschoolshowtoregisteren.pdf']]],
    ['care', 'Look for child care and the subsidy', 'The subsidy pays part of the fee for children aged 12 and under in licensed or approved care. Families with an assessed income under $70,000 are eligible. Ask which immigration documents they accept: 1-844-804-2084.', [['Child Care Subsidy Program', 'https://childcarenovascotia.ca/families/child-care-subsidy'], ['Making child care more affordable', 'https://childcarenovascotia.ca/families/affordable-child-care']]]]]
];
const FIRST_ALL = FIRST.flatMap(g => g[1]);

/* ---------- licences ---------- [work, regulator, url, notes, [label, url]] */
const HREG = 'https://www.novascotia.ca/sites/default/files/documents/1-3973/health-profession-regulators-en.pdf', REGLIST = 'https://novascotia.ca/lae/fair-registration-practices/regulatory-bodies.asp';
const LIC = [
  ['Health', [
    ['Nurse (RN, LPN, NP) or midwife', 'Nova Scotia Nursing and Midwifery Regulator', 'https://www.nsnmr.ca/', 'New rules began on December 1, 2026. You must be allowed to work in Canada as a nurse before you apply. Applications from international nurses without a job offer in Nova Scotia are closed until May 4, 2027. While you wait, you can work on the Transition to Practice course and the NNAS Advisory Report. Nurses educated or working in the USA follow different steps.', ['International nurse applicants', 'https://www.nsnmr.ca/registration-licensing/apply-be-nurse-nova-scotia/international-nurse-applicants']],
    ['Doctor, physician assistant or podiatrist', 'College of Physicians & Surgeons of Nova Scotia', 'https://cpsns.ns.ca/'],
    ['Pharmacist or pharmacy technician', 'Nova Scotia Pharmacy Regulator', 'https://nspharmacy.ca/'],
    ['Dentist or dental assistant', 'Nova Scotia Regulator of Dentistry and Dental Assisting', 'https://www.nsrdda.ca/'],
    ['Dental hygienist, dental technologist or denturist', 'Nova Scotia Regulator of Dental Hygiene, Dental Technology, and Denturism', 'https://oralhealthns.ca/'],
    ['Physiotherapist', 'Nova Scotia Regulator of Physiotherapy', 'https://nsphysio.com/'],
    ['Medical laboratory technologist', 'Nova Scotia Regulator of Medical Laboratory Sciences', 'https://www.nscmlt.org/'],
    ['X-ray, ultrasound, MRI or radiation therapy technologist', 'Nova Scotia Regulator of Medical Imaging and Radiation Therapy', 'https://nscmirtp.ca/'],
    ['Respiratory therapist', 'Nova Scotia Regulator of Respiratory Therapy', 'https://www.nscrt.com/'],
    ['Paramedic', 'Nova Scotia Regulator of Paramedicine', 'https://www.nsrop.ca/'],
    ['Psychologist', 'Nova Scotia Regulator of Psychology', 'https://ns-rp.ca/'],
    ['Counselling therapist', 'Nova Scotia College of Counselling Therapists', 'https://nscct.ca/'],
    ['Optometrist', 'Nova Scotia College of Optometrists', 'https://www.nsco.ca/', 'The name changes to Nova Scotia Regulator of Optometry on January 5, 2027.', ['Province\'s list of health regulators (PDF)', HREG]],
    ['Occupational therapist, dietitian, audiologist, chiropractor or optician', 'Each has its own regulator', HREG, 'The link opens the province\'s list of health regulators. We could not open these regulators\' own websites when we checked.']]],
  ['Education, care and community', [
    ['Teacher', 'Nova Scotia teacher certification', 'https://certification.ednet.ns.ca/internationally-educated-teachers', 'If you trained outside Canada, start with Pathways to Teach Canada, then apply to the province. The certificate fee was $106.15.', ['Pathways to Teach Canada', 'https://pathwaystoteach.ca/']],
    ['Early childhood educator', 'Department of Education and Early Childhood Development', 'https://childcarenovascotia.ca/educators/future-educators/classification', 'You apply for a classification level. A 2022 provincial report says you need a course-by-course credential assessment, and CLB 7 if English or French is not your first language. Confirm this at 902-424-3431 or classification@novascotia.ca.', ['The 2022 report (PDF)', 'https://novascotia.ca/lae/fair-registration-practices/documents/2022-11-07-frpa-department-education-early-childhood-development-final-review-report.pdf']],
    ['Social worker', 'Nova Scotia College of Social Workers', 'https://nscsw.org/']]],
  ['Trades', [
    ['Electrician, plumber, automotive technician and 10 other compulsory trades', 'Nova Scotia Apprenticeship Agency', 'https://www.nsapprenticeship.ca/get-started/compulsory-certified-trades', 'You need a certificate or an apprenticeship to work in these 13 trades. Experienced workers can apply as trade qualifiers with proof of hours and two references. The exam pass mark is 70%, and a temporary permit can last up to three months.', ['Trade qualifiers', 'https://www.nsapprenticeship.ca/tradespersons/trade-qualifiers-military']],
    ['Barber', 'Nova Scotia Registered Barbers Association', 'https://nsbarbers.ca/'],
    ['Hairstylist, nail technician or esthetician', 'Cosmetology Association of Nova Scotia', 'http://www.nscosmetology.ca/']]],
  ['Engineering, science and design', [
    ['Engineer', 'Engineers Nova Scotia', 'https://engineersnovascotia.ca/', 'You can start before you arrive. You need a degree assessment (unless there is an agreement with your country), 48 months of experience, the NPPE exam, and CLB 8 or IELTS Academic 6.5. They decide within six months of a complete file.', ['Internationally educated engineers', 'https://engineersnovascotia.ca/registration/internationally-educated-engineers/']],
    ['Engineering technician or technologist', 'TechNova', 'https://technova.wildapricot.org/'],
    ['Architect', 'Nova Scotia Association of Architects', 'https://nsaa.ns.ca/'],
    ['Geoscientist', 'Geoscientists Nova Scotia', 'https://www.geoscientistsns.ca/'],
    ['Agrologist', 'Nova Scotia Institute of Agrologists', 'https://nsagrologists.ca/'],
    ['Veterinarian', 'Nova Scotia Veterinary Medical Association', 'https://nsvma.ca/']]],
  ['Business, law and property', [
    ['Chartered professional accountant (CPA)', 'CPA Nova Scotia', 'https://www.cpans.ca/', 'Bookkeepers and many accounting staff work without this title.'],
    ['Lawyer', 'Nova Scotia Barristers\' Society', 'https://www.nsbs.org/'],
    ['Real estate agent', 'Nova Scotia Real Estate Commission', 'https://www.nsrec.ns.ca/']]]
];

/* ---------- job boards ---------- */
const BOARDS = [
  ['Start here', [
    ['Job Bank for newcomers', 'https://www.jobbank.gc.ca/findajob/newcomers', 'The federal job board, with a filter for employers who support newcomers. Without a valid work permit, you can apply only to jobs that are open to international candidates.'],
    ['Nova Scotia Works', 'https://novascotiaworks.ca/', 'A provincial job board, and free help from a centre near you.'],
    ['Job Bank wages and trends', 'https://www.jobbank.gc.ca/trend-analysis', 'Look up typical pay and job prospects for your occupation before you apply.']]],
  ['Large public employers', [
    ['Government of Nova Scotia', 'https://jobs.novascotia.ca/', 'Jobs with provincial departments and offices.'],
    ['Nova Scotia Health', 'https://jobs.nshealth.ca/', 'Jobs with the provincial health authority.'],
    ['Halifax Regional Municipality', 'https://www.halifax.ca/about-halifax/employment', 'Jobs with the city.'],
    ['Halifax Regional Centre for Education', 'https://www.hrce.ca/careers', 'Jobs in Halifax public schools.']]]
];

/* ---------- workplace conversations ---------- original dialogues.
   {id,title,lvl,scene,a,b,lines:[who,text],say:[phrases],ask:[question,[options],index of answer],why} */
const TALKS = [
  { id: 'first', title: 'Your first day', lvl: 1, scene: 'Amina starts work at a grocery store. Dave is her supervisor.', a: 'Dave', b: 'Amina',
    lines: ['a|Good morning, Amina. Welcome to the team. Did you find the staff door okay?', 'b|Good morning. Yes, thank you. I came a little early.', 'a|Great. You can leave your coat in the staff room. Then I will show you around.', 'b|Thanks. Where should I sign in?', 'a|On the tablet by the office. Do that at the start and end of every shift, and for your lunch break.', 'b|So I sign in now, at lunch, and when I leave?', 'a|Exactly. If you have a question, ask me or Joan at the front desk.', 'b|Perfect. Thank you, Dave.'],
    say: ['Where should I sign in?', 'So I do this first, and then that?', 'Who should I ask if I have a question?'],
    ask: [['When does Amina use the tablet?', ['Only in the morning', 'At the start, at lunch and at the end', 'Only when she has a question'], 1], ['What does Amina do to check that she understood?', ['She repeats the instruction in her own words', 'She writes an email', 'She asks Joan'], 0]],
    why: 'Repeating an instruction in your own words is normal and professional. It shows that you listened.' },
  { id: 'repeat', title: 'Asking someone to explain again', lvl: 1, scene: 'Luis works in a warehouse. Karen speaks quickly and uses short forms.', a: 'Karen', b: 'Luis',
    lines: ['a|Can you grab the BOL for bay four and get it to shipping ASAP?', 'b|Sorry, I did not catch that. What is a BOL?', 'a|Oh, sorry. The bill of lading. It is the paper that lists what is on the truck.', 'b|Thank you. The paper for bay four. And where is shipping?', 'a|The desk beside the loading doors. They need it before ten.', 'b|Okay. I will take the bill of lading for bay four to the shipping desk before ten.', 'a|You got it. Thanks, Luis.'],
    say: ['Sorry, I did not catch that.', 'What does that mean?', 'Could you say that more slowly, please?'],
    ask: [['What is a bill of lading?', ['A price list', 'A paper that lists what is on a truck', 'A safety form'], 1], ['What does "You got it" mean here?', ['Take it with you', 'You are right', 'You have a problem'], 1]],
    why: 'Ask at once. People expect new staff to ask about short forms, and a wrong guess costs more time.' },
  { id: 'sick', title: 'Calling in sick', lvl: 1, scene: 'Mei works in a café. She calls her manager, Paul, at 6:30 in the morning.', a: 'Paul', b: 'Mei',
    lines: ['a|Good morning, Harbour Café, Paul speaking.', 'b|Hi Paul, it is Mei. I am sorry, but I am sick and I cannot come in today.', 'a|Oh no. Thanks for calling early. What time was your shift?', 'b|Eight to four. I hope to be back tomorrow. I will call you tonight to confirm.', 'a|That works. Can you also text Sam? He may be able to cover for you.', 'b|Yes, I will text him now.', 'a|Thanks. Rest up, and feel better.'],
    say: ['I am sick and I cannot come in today.', 'My shift was eight to four.', 'I will call tonight to confirm.'],
    ask: [['What will Mei do tonight?', ['Go to work', 'Call Paul', 'Visit a doctor'], 1], ['What does "cover for you" mean?', ['Work your shift', 'Pay you', 'Give you a blanket'], 0]],
    why: 'Say it simply. You do not need to describe your illness. Call before the shift, and say when you will be in touch again.' },
  { id: 'smalltalk', title: 'Small talk at break time', lvl: 1, scene: 'Omar and Beth are in the staff room on Monday.', a: 'Beth', b: 'Omar',
    lines: ['a|Hey Omar, how was your weekend?', 'b|Pretty good, thanks. We went to the waterfront. It was windy, though.', 'a|Ha, it is always windy. Did you try the fish and chips?', 'b|Not yet. Is there a place you like?', 'a|There is a little one near the ferry. You should go before it gets busy.', 'b|Thanks, I will. How about you? Did you do anything fun?', 'a|Not much. I shovelled snow and watched hockey.', 'b|That sounds like a very Canadian weekend.'],
    say: ['Pretty good, thanks. How about you?', 'Is there a place you like?', 'Did you do anything fun?'],
    ask: [['What does Beth recommend?', ['A hockey game', 'A place to eat near the ferry', 'A snow shovel'], 1], ['How does Omar keep the conversation going?', ['He asks a question back', 'He talks about work', 'He says goodbye'], 0]],
    why: 'Give a short answer, add one detail, then ask a question back. Weather, food and weekends are safe topics.' },
  { id: 'shift', title: 'Asking to change a shift', lvl: 2, scene: 'Priya works at a hotel. She talks to her manager, Colin.', a: 'Colin', b: 'Priya',
    lines: ['b|Hi Colin, do you have a minute? It is about next week\'s schedule.', 'a|Sure, what is up?', 'b|I have an English test on Thursday morning. Would it be possible to change my shift that day?', 'a|Thursday is a busy one. We have a conference checking in.', 'b|I understand. I spoke to Daniel, and he can take my Thursday if I take his Saturday.', 'a|Oh, that would solve it. Saturday starts at seven, though. Is that okay for you?', 'b|Yes, seven is fine. Should I send you an email so that you have it in writing?', 'a|Please do, and copy Daniel. Good luck on your test.'],
    say: ['Do you have a minute?', 'Would it be possible to change my shift?', 'Should I send you an email so that you have it in writing?'],
    ask: [['Why does Colin agree?', ['Priya already has a solution', 'Thursday is quiet', 'Daniel is sick'], 0], ['What will Priya do next?', ['Work on Thursday', 'Send an email and include Daniel', 'Call the conference'], 1]],
    why: 'Come with a solution, not only a problem. "Would it be possible to" is more polite than "I want to".' },
  { id: 'hazard', title: 'Reporting something unsafe', lvl: 2, scene: 'Yusuf works on a building site. Marie is the site supervisor.', a: 'Marie', b: 'Yusuf',
    lines: ['b|Marie, I need to tell you about a safety problem.', 'a|Go ahead.', 'b|The ladder by the north wall has a cracked step. I have not used it, and I put tape across it.', 'a|Good call. Did anyone else use it this morning?', 'b|I do not think so, but I am not sure. I do not feel safe working up there until we have another one.', 'a|You are right, and you should not. I will take it off the site now and get one from the truck.', 'b|Thank you. Do I need to fill in a form?', 'a|Yes, a hazard report. I will show you, and we will do it together.'],
    say: ['I need to tell you about a safety problem.', 'I do not feel safe doing this until it is fixed.', 'Do I need to fill in a form?'],
    ask: [['What did Yusuf do first?', ['He used the ladder carefully', 'He blocked the ladder with tape', 'He filled in a form'], 1], ['What does "Good call" mean?', ['It was a good decision', 'It was a good phone call', 'You are too loud'], 0]],
    why: 'In Nova Scotia you have the right to refuse unsafe work. Say what you saw, what you did, and what you need.' },
  { id: 'recruiter', title: 'A call from an employer', lvl: 2, scene: 'Elena applied for an office job. Ms. Grant phones her while she is on a bus.', a: 'Ms. Grant', b: 'Elena',
    lines: ['a|Hello, may I speak to Elena, please? This is Susan Grant from Bayside Dental.', 'b|Hello, Ms. Grant. This is Elena. Thank you for calling.', 'a|I am calling about the receptionist position. Is this a good time?', 'b|I am very interested, but I am on a bus and it is noisy. Could I call you back in twenty minutes?', 'a|Of course. I would like to set up an interview, either Tuesday at ten or Wednesday at two.', 'b|Wednesday at two works well. Is it in person or online?', 'a|In person, at our Dartmouth office. I will email you the address.', 'b|Wonderful. So that is Wednesday at two at the Dartmouth office. Could you tell me who will be in the interview?', 'a|Me and Dr. Shah. See you then.'],
    say: ['Could I call you back in twenty minutes?', 'Is it in person or online?', 'Could you tell me who will be in the interview?'],
    ask: [['When is the interview?', ['Tuesday at ten', 'Wednesday at two', 'In twenty minutes'], 1], ['Why does Elena ask who will be there?', ['To prepare', 'To change the date', 'To be friendly'], 0]],
    why: 'It is fine to say that it is not a good moment and offer a time. Then repeat the day, time and place.' },
  { id: 'feedback', title: 'Hearing feedback from your boss', lvl: 2, scene: 'Tariq has worked in accounts for one month. Nora is his manager.', a: 'Nora', b: 'Tariq',
    lines: ['a|Thanks for coming in, Tariq. How do you feel your first month has gone?', 'b|I feel good about the invoices. I am still learning the reporting system.', 'a|I agree. Your invoices are very accurate. One thing to work on: in meetings, you are quiet, and I would love to hear your ideas.', 'b|Thank you for telling me. Sometimes I need a moment to put my idea into English.', 'a|That makes sense. Would it help if I sent you the topics the day before?', 'b|Yes, that would help a lot. I will prepare one point for each meeting.', 'a|Great. Let us talk again in two weeks and see how it is going.', 'b|I appreciate it. I will put it in my calendar.'],
    say: ['Thank you for telling me.', 'I am still learning the reporting system.', 'Yes, that would help a lot.'],
    ask: [['What does Nora want Tariq to do?', ['Speak more in meetings', 'Work faster on invoices', 'Take an English test'], 0], ['What will Nora do to help?', ['Cancel the meetings', 'Send the topics one day earlier', 'Speak for him'], 1]],
    why: 'Feedback often starts with something good, then "one thing to work on". That second part is the message. Answer with thanks and one action.' },
  { id: 'customer', title: 'An unhappy customer', lvl: 2, scene: 'Grace works at a pharmacy checkout. A customer is upset about a price.', a: 'Customer', b: 'Grace',
    lines: ['a|This was on sale. The sign said two for ten dollars, and you charged me fourteen.', 'b|I am sorry about that. Let me check it for you.', 'a|I am in a hurry, you know.', 'b|I understand. This will take one minute. Which shelf was the sign on?', 'a|The end of aisle three.', 'b|Thank you. You are right, the sign is there. It is for the small size, and these are the large ones.', 'a|Well, that is not clear at all.', 'b|I see why it was confusing. Would you like to change them for the small size, or return them?', 'a|I will take the small ones. Thanks for checking.'],
    say: ['I am sorry about that. Let me check it for you.', 'I see why it was confusing.', 'Would you like to change it or return it?'],
    ask: [['What was the problem?', ['The sale was for a smaller size', 'The sale had finished', 'The sign was in the wrong shop'], 0], ['How does Grace finish?', ['She argues', 'She gives the customer a choice', 'She calls the police'], 1]],
    why: 'Say sorry for the problem, not for being wrong. Then act, and offer two choices.' },
  { id: 'intro', title: 'Meeting someone at a job event', lvl: 2, scene: 'Ivan is at a networking evening. He meets Rachel, who works in construction.', a: 'Rachel', b: 'Ivan',
    lines: ['b|Hi, I am Ivan. Is this your first time at this event?', 'a|Hi Ivan, Rachel. No, I come every year. What do you do?', 'b|I am a civil engineer. I worked on bridges for six years in Kyiv, and I moved here in March.', 'a|Oh, interesting. Are you working now?', 'b|I am looking for a junior role while I apply for my licence. What kind of projects does your company do?', 'a|Mostly schools and roads. You should talk to my colleague Peter. He hires for our site team.', 'b|I would like that. Could I have your card, or connect with you on LinkedIn?', 'a|Sure, find me on LinkedIn, and I will introduce you.', 'b|Thank you, Rachel. I will send you a message tomorrow.'],
    say: ['What kind of projects does your company do?', 'I am looking for a junior role while I apply for my licence.', 'Could I connect with you on LinkedIn?'],
    ask: [['What does Ivan ask Rachel for?', ['A job', 'A way to stay in contact', 'Money for a course'], 1], ['What will Ivan do tomorrow?', ['Send a message', 'Start work', 'Visit a school'], 0]],
    why: 'Ivan does not ask for a job. He asks about her work, says what he is looking for, and arranges the next step.' }
];

/* ---------- pay ---------- employee CPP and EI rates from the Canada Revenue Agency */
const RATES = { 2026: { cpp: .0595, ympe: 74600, yampe: 85000, ei: .0163, mie: 68900 }, 2027: { cpp: .0575, ympe: 76700, yampe: 87400, ei: .0164, mie: 70800 } };
const MINWAGE = 17;
const PAYSRC = { cpp: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan/t4127-jan-payroll-deductions-formulas-computer-programs.html', ot: 'https://nslegislature.ca/legislative-business/bills-statutes/bills/assembly-65-session-1/bill-256', guide: 'https://novascotia.ca/lae/employmentrights/docs/LabourStandardsCodeGuide.pdf', min: 'https://novascotia.ca/lae/employmentrights/MinimumWage.asp', pdoc: 'https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-businesses/payroll-deductions-online-calculator.html', eighteen: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/educational-programs/starting-work.html' };
