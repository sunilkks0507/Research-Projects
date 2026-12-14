/* data/career/checklists-1.js — collection: checklists (resume, LinkedIn, interviews, offers, job switch) */
window.SITE.checklists.push(
{
  id: 'checklist-resume-ats',
  title: 'Resume: ATS-friendly and India-ready',
  group: 'resume',
  summary: 'Make sure your resume survives applicant tracking systems (ATS) and a recruiter’s 10-second skim — with the India-specific details that help and the ones that hurt.',
  items: [
    { t: 'Keep it to one page (up to ~5 years of experience) or two pages at most', why: 'Recruiters skim dozens a day; a focused resume gets read, a five-page one does not.' },
    { t: 'Use a simple single-column layout with standard headings: Summary, Experience, Projects, Skills, Education', why: 'ATS software parses text in order; tables, text boxes, columns and icons often scramble or disappear.' },
    { t: 'Save and send as a text-based PDF (unless the portal asks for .docx); name it Firstname-Lastname-Role.pdf', why: 'A scanned image PDF has no readable text for the ATS; a clear filename helps recruiters find it.' },
    { t: 'Put contact details at the top: phone, professional email, city, LinkedIn and GitHub/portfolio links', why: 'Recruiters in India usually call first; a city helps for location-based hiring and hybrid roles.' },
    { t: 'Leave out photo, date of birth, religion, marital status, father’s name and full address', why: 'They add no value, take space and can invite bias. Many Indian templates include them by habit — drop them unless a specific employer or government form asks.' },
    { t: 'Mirror keywords from the job description truthfully (e.g. “Spring Boot”, “Kafka”, “AWS”)', why: 'Recruiters and ATS search by keywords; use the employer’s exact terms for skills you really have.' },
    { t: 'Lead each role with impact bullets, not responsibilities', why: '“Cut API latency 40%” beats “Responsible for API development”. See the bullet-impact checklist.' },
    { t: 'Add a Projects section if you have under 2–3 years of experience', why: 'For freshers, projects with links and numbers are the main evidence of skill.' },
    { t: 'Education: degree, college, year; include CGPA/percentage only if it helps (e.g. ≥ 7.5/10 or the employer filters on it)', why: 'Many Indian campus and service-company drives filter on marks; experienced hires rarely need them.' },
    { t: 'Skills section grouped by type (Languages, Frameworks, Cloud, Tools) — no skill-level bars or stars', why: 'Bars mean nothing to a reader and are unreadable to an ATS.' },
    { t: 'Explain gaps briefly and honestly (e.g. “2023–24: career break — caregiving; completed AWS certification”)', why: 'A one-line explanation removes guesswork; unexplained gaps raise more questions than explained ones.' },
    { t: 'Make dates consistent (Mon YYYY – Mon YYYY) and ensure they match your relieving letters and LinkedIn', why: 'Background verification checks dates; mismatches can delay or cancel an offer.' },
    { t: 'Spell-check, then have one person read it aloud', why: 'Typos in a resume suggest carelessness in code.' }
  ],
  tags: ['resume', 'ats'],
  related: ['checklist-resume-bullets', 'checklist-linkedin-profile'],
  checked: '2026-12',
  sources: [
    { t: 'Applicant tracking system — Wikipedia', u: 'https://en.wikipedia.org/wiki/Applicant_tracking_system', k: 'wiki' },
    { t: 'Résumé — Wikipedia', u: 'https://en.wikipedia.org/wiki/R%C3%A9sum%C3%A9', k: 'wiki', unverified: true }
  ]
},
{
  id: 'checklist-resume-bullets',
  title: 'Resume bullets that show impact',
  group: 'resume',
  summary: 'Turn duty lists into evidence: action, what you built, and a measurable result — with honest numbers.',
  items: [
    { t: 'Start every bullet with a strong past-tense verb (Built, Reduced, Migrated, Automated, Led)', why: 'It forces the bullet to describe something you did, not a duty you held.' },
    { t: 'Use the pattern “Accomplished X, measured by Y, by doing Z”', why: 'This formula (popularised by Google’s former HR head Laszlo Bock) packs action, result and method into one line.' },
    { t: 'Quantify: latency, throughput, cost (₹ or $), time saved, users, revenue, error rate', why: '“Cut AWS bill by ₹4 lakh/month” is memorable; “optimised infrastructure” is not.' },
    { t: 'When you lack exact numbers, use honest approximations (“~30%”, “for 2,000+ daily users”)', why: 'Approximate, defensible numbers beat none — but be ready to explain how you estimated them.' },
    { t: 'Name the technologies inside the bullet', why: 'Shows where you used each skill, and feeds ATS keyword matching.' },
    { t: 'Show scope and ownership: team size, your role, scale of the system', why: '“Led 3 engineers”, “service handling 5,000 requests/s” signals seniority.' },
    { t: 'Keep 3–5 bullets per recent role, 1–2 for older ones; one or two lines each', why: 'Long paragraphs get skipped.' },
    { t: 'Remove filler words: “responsible for”, “worked on”, “helped with”, “various”', why: 'They hide what you actually did.' },
    { t: 'Prefer outcomes over activities (“Raised test coverage from 40% to 85%, cutting production bugs by half”)', why: 'Hiring managers buy outcomes.' },
    { t: 'Check every bullet: could you talk about it for 5 minutes in an interview?', why: 'Interviewers will pick bullets and dig in; anything you cannot defend hurts you.' },
    { t: 'Never inflate titles, numbers or technologies', why: 'Background checks and deep-dive interviews catch it; it can lead to offer withdrawal or termination later.' }
  ],
  tags: ['resume', 'writing'],
  related: ['checklist-resume-ats', 'checklist-behavioural-star'],
  checked: '2026-12',
  sources: [
    { t: 'Résumé — Wikipedia', u: 'https://en.wikipedia.org/wiki/R%C3%A9sum%C3%A9', k: 'wiki', unverified: true },
    { t: 'Laszlo Bock — Wikipedia', u: 'https://en.wikipedia.org/wiki/Laszlo_Bock', k: 'wiki', unverified: true },
    { t: 'My Personal Formula for a Winning Resume (Laszlo Bock)', u: 'https://www.calstatela.edu/sites/default/files/formula_for_a_winning_resume.docx', k: 'reference' }
  ]
},
{
  id: 'checklist-linkedin-profile',
  title: 'LinkedIn profile essentials',
  group: 'linkedin',
  summary: 'Recruiters in India search LinkedIn constantly. A complete, keyword-rich profile turns that search into inbound calls.',
  items: [
    { t: 'Professional photo: face clearly visible, plain background, recent', why: 'Profiles with photos get far more views and messages, according to LinkedIn’s own guidance.' },
    { t: 'Headline = target role + core skills + proof (e.g. “Backend Engineer | Java, Spring Boot, Kafka | Payments at scale”)', why: 'The headline appears in search results; “Seeking opportunities” wastes it.' },
    { t: 'Custom URL (linkedin.com/in/yourname)', why: 'Cleaner on your resume and easier to share.' },
    { t: 'About section: 3 short paragraphs — what you do, proof points with numbers, what you are looking for', why: 'Written in first person, it is your elevator pitch.' },
    { t: 'Experience entries match your resume dates and titles, each with 2–4 impact bullets', why: 'Inconsistency between LinkedIn and resume is a red flag for recruiters and background checks.' },
    { t: 'Skills: add your top skills (relevant ones first) and get a few endorsed', why: 'Recruiter search filters use the skills list.' },
    { t: 'Location set to the city you want to work in; open-to-work settings configured', why: 'Recruiters filter by location. You can show “Open to work” only to recruiters rather than publicly.' },
    { t: 'Featured section: GitHub, portfolio, a blog post or talk', why: 'Gives instant proof of work.' },
    { t: 'Ask for 2–3 recommendations from managers or senior colleagues', why: 'Specific third-party praise is more persuasive than self-description.' },
    { t: 'Add certifications with credential links (AWS, Azure, NPTEL)', why: 'Verifiable credentials are easy for recruiters to check.' },
    { t: 'Post or comment thoughtfully a few times a month', why: 'Activity keeps you visible to your network and recruiters.' }
  ],
  tags: ['linkedin', 'personal-brand'],
  related: ['checklist-linkedin-job-search', 'checklist-resume-ats'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'LinkedIn Help', u: 'https://www.linkedin.com/help/linkedin', k: 'official', unverified: true },
    { t: 'LinkedIn — Wikipedia', u: 'https://en.wikipedia.org/wiki/LinkedIn', k: 'wiki', unverified: true },
    { t: 'LinkedIn Help: Open to Work visibility', u: 'https://www.linkedin.com/help/linkedin/answer/67405', k: 'official' }
  ]
},
{
  id: 'checklist-linkedin-job-search',
  title: 'Job search on LinkedIn and job portals',
  group: 'job-search',
  summary: 'A structured weekly routine for finding roles, getting referrals and tracking applications — instead of mass-applying and hoping.',
  items: [
    { t: 'Write down your target: 1–2 roles, level, cities/remote, salary range, company types', why: 'A clear target lets you tailor your resume and filter aggressively.' },
    { t: 'Set saved searches and job alerts on LinkedIn, Naukri and company career pages', why: 'Applying in the first few days after posting improves your odds noticeably.' },
    { t: 'Make a list of 30–50 target companies (product, GCC, startups) and follow their pages', why: 'Targeted applications beat spray-and-pray.' },
    { t: 'Ask for referrals before applying cold — alumni, ex-colleagues, friends of friends', why: 'Referred candidates are far more likely to get an interview than cold applicants.' },
    { t: 'Send short, specific referral messages with the job link/ID and your resume attached', why: 'Make it a 2-minute task for the referrer. See the referrals guide.' },
    { t: 'Tailor the top third of your resume for each role family', why: 'The summary and first bullets should match what that job description emphasises.' },
    { t: 'Connect with recruiters at target companies with a one-line note', why: 'Many Indian tech recruiters actively source on LinkedIn; a polite note gets you onto their radar.' },
    { t: 'Track every application in a spreadsheet: company, role, date, referrer, stage, next step', why: 'Prevents duplicate applications and missed follow-ups.' },
    { t: 'Follow up politely after 7–10 days of silence', why: 'Recruiters juggle many roles; a reminder often revives an application.' },
    { t: 'Beware of job scams: never pay a fee for a job, “training”, or “security deposit”', why: 'Fake offer letters and “pay to get placed” schemes are common in India; real employers do not charge candidates.' },
    { t: 'Block time daily for preparation, not just applications', why: 'Interviews arrive in bursts; being prepared when they come matters more than application count.' }
  ],
  tags: ['job-search', 'linkedin', 'referrals'],
  related: ['guide-getting-referrals', 'checklist-linkedin-profile', 'checklist-before-interview'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'LinkedIn Help', u: 'https://www.linkedin.com/help/linkedin', k: 'official', unverified: true },
    { t: 'Employment scams — Wikipedia', u: 'https://en.wikipedia.org/wiki/Employment_scams', k: 'wiki', unverified: true }
  ]
},
{
  id: 'checklist-before-interview',
  title: 'Before any interview',
  group: 'interview',
  summary: 'The 24 hours before an interview: research, logistics and a calm head. Most avoidable rejections come from skipping these.',
  items: [
    { t: 'Re-read the job description and map your experience to each requirement', why: 'You will be asked about exactly these things.' },
    { t: 'Research the company: product, business model, recent news, engineering blog', why: 'Lets you ask good questions and answer “why us?” convincingly.' },
    { t: 'Know your resume cold — every bullet, number and project', why: 'Interviewers often start from your resume; hesitation on your own work is a red flag.' },
    { t: 'Confirm the format: round type (coding, design, HR), duration, platform, interviewer names', why: 'Ask the recruiter — they want you to succeed and will usually share.' },
    { t: 'Test your setup for online rounds: laptop charged, camera, mic, internet backup (phone hotspot), quiet room', why: 'Power cuts and flaky Wi-Fi are real; have a plan B.' },
    { t: 'Have the coding platform / IDE / whiteboard tool open and practised', why: 'Fumbling with an unfamiliar editor wastes minutes and nerves.' },
    { t: 'Prepare 5–6 STAR stories (conflict, failure, leadership, tight deadline, impact)', why: 'Covers most behavioural questions. See the STAR checklist.' },
    { t: 'Prepare 3 thoughtful questions for each interviewer', why: 'Shows interest and helps you judge the job.' },
    { t: 'Keep your current CTC, expected CTC and notice period details ready', why: 'Indian recruiters ask early; a clear, prepared answer avoids awkward moments.' },
    { t: 'For in-person rounds: ID proof, printed resume, route and buffer time', why: 'Bengaluru and Mumbai traffic can turn 30 minutes into 90.' },
    { t: 'Sleep well; join 5 minutes early', why: 'Being rested improves problem-solving more than last-minute cramming.' }
  ],
  tags: ['interview', 'preparation'],
  related: ['checklist-coding-round', 'checklist-system-design-round', 'checklist-behavioural-star', 'checklist-hr-round'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki', unverified: true }
  ]
},
{
  id: 'checklist-coding-round',
  title: 'Coding round (DSA) checklist',
  group: 'interview',
  summary: 'A step-by-step routine for live coding interviews: clarify, plan, code, test, analyse — out loud.',
  items: [
    { t: 'Restate the problem in your own words and confirm input/output formats', why: 'Solving the wrong problem is the most expensive mistake.' },
    { t: 'Ask about constraints: input size, value ranges, duplicates, empty input, sorted or not', why: 'Constraints hint at the expected complexity — n ≤ 10⁵ usually means O(n log n) or better.' },
    { t: 'Work through one or two small examples by hand, including an edge case', why: 'Examples expose misunderstandings before you write code.' },
    { t: 'State a brute-force approach and its complexity first', why: 'Shows you can always get a working answer; gives a baseline to optimise.' },
    { t: 'Optimise using common patterns: hashing, two pointers, sliding window, binary search, heap, BFS/DFS, DP', why: 'Most interview problems map to a small set of patterns.' },
    { t: 'Agree the approach with the interviewer before coding', why: 'They may nudge you away from a dead end and save you ten minutes.' },
    { t: 'Write clean code: good names, small helper functions, no premature cleverness', why: 'Readability is part of the score.' },
    { t: 'Think aloud while coding', why: 'Interviewers grade your reasoning, and can only help if they can follow it.' },
    { t: 'Dry-run your code on the example and edge cases (empty, one element, large values, negatives)', why: 'Catching your own bugs scores much higher than the interviewer finding them.' },
    { t: 'State final time and space complexity', why: 'Almost always asked; know it without being prompted.' },
    { t: 'If stuck, say what you are thinking and ask for a hint', why: 'Taking a hint gracefully is better than ten minutes of silence.' },
    { t: 'Practise on a timer with 45-minute mock sessions', why: 'Interview pressure is different from solving at your own pace.' }
  ],
  tags: ['interview', 'dsa', 'coding'],
  related: ['sd-big-o-at-scale', 'checklist-before-interview'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Big O notation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Big_O_notation', k: 'wiki', unverified: true },
    { t: 'LeetCode', u: 'https://leetcode.com/', k: 'reference', unverified: true }
  ]
},
{
  id: 'checklist-system-design-round',
  title: 'System-design round checklist',
  group: 'interview',
  summary: 'What to cover, in order, in a 45–60 minute high-level design round — and the trade-offs interviewers listen for.',
  items: [
    { t: 'Clarify functional requirements and agree what is out of scope', why: 'Scoping shows judgment and keeps the design manageable.' },
    { t: 'Clarify non-functional requirements: scale, latency, availability, consistency, durability', why: 'These decide the architecture far more than the features do.' },
    { t: 'Do quick back-of-envelope estimates: QPS (average and peak), storage, bandwidth', why: 'Numbers justify every later decision.' },
    { t: 'Define the core APIs and the data model', why: 'Makes the design concrete and reveals access patterns.' },
    { t: 'Draw the high-level diagram: clients, load balancer, services, data stores, caches, queues, CDN', why: 'Gives you and the interviewer a shared map.' },
    { t: 'Choose databases by access pattern and say why (SQL vs NoSQL, partition key)', why: 'A justified choice beats a fashionable one.' },
    { t: 'Deep-dive into the 2–3 hardest components the interviewer cares about', why: 'Depth is where senior candidates separate themselves.' },
    { t: 'Discuss scaling: caching, replication, sharding, async processing', why: 'Show how the design grows 10×.' },
    { t: 'Discuss failure: single points of failure, retries, idempotency, degradation', why: 'Real systems fail; good designs fail gracefully.' },
    { t: 'Mention observability, security and cost', why: 'Signals production experience.' },
    { t: 'Summarise trade-offs and what you would improve with more time', why: 'A crisp close leaves a strong final impression.' }
  ],
  tags: ['interview', 'system-design', 'hld'],
  related: ['sd-interview-framework', 'sd-estimation', 'checklist-before-interview'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'The System Design Primer (GitHub)', u: 'https://github.com/donnemartin/system-design-primer', k: 'reference', unverified: true }
  ]
},
{
  id: 'checklist-behavioural-star',
  title: 'Behavioural round with STAR stories',
  group: 'interview',
  summary: 'Prepare structured stories using STAR — Situation, Task, Action, Result — so you can answer “tell me about a time…” questions clearly and with evidence.',
  items: [
    { t: 'Learn the STAR structure: Situation (context), Task (your goal), Action (what you did), Result (outcome with numbers)', why: 'It keeps answers to about two minutes and focused on your contribution.' },
    { t: 'Prepare 6–8 stories covering: conflict, failure, leadership, ownership, tight deadline, ambiguity, disagreement with a manager, helping a teammate', why: 'One good story can answer several questions with a different emphasis.' },
    { t: 'Spend most of the answer on Action — say “I”, not “we”', why: 'Interviewers need to know what *you* did.' },
    { t: 'Quantify results and add what you learned', why: 'Results show impact; learning shows maturity.' },
    { t: 'Include at least one genuine failure story with a lesson you applied later', why: '“I have never failed” is a red flag.' },
    { t: 'Map stories to the company’s stated values (e.g. Amazon’s Leadership Principles)', why: 'Many companies score behavioural rounds against published values.' },
    { t: 'Keep stories recent (last 2–3 years) and true', why: 'Follow-up questions quickly expose invented details.' },
    { t: 'Do not badmouth past employers or colleagues', why: 'Describe disagreements neutrally and focus on how you resolved them.' },
    { t: 'Practise out loud and time yourself (target 2–3 minutes per story)', why: 'Rambling is the most common failure in behavioural rounds.' },
    { t: 'Prepare a 60–90 second “tell me about yourself”', why: 'It is almost always the first question; a crisp answer sets the tone.' }
  ],
  tags: ['interview', 'behavioural', 'star'],
  related: ['checklist-before-interview', 'checklist-hr-round', 'checklist-resume-bullets'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' },
    { t: 'Amazon Leadership Principles', u: 'https://www.amazon.jobs/content/en/our-workplace/leadership-principles', k: 'official', unverified: true },
    { t: 'Amazon: Leadership Principles interview', u: 'https://www.aboutamazon.com/news/workplace/amazon-leadership-principles-interview', k: 'official' }
  ]
},
{
  id: 'checklist-hr-round',
  title: 'HR round checklist',
  group: 'interview',
  summary: 'The HR or “managerial fit” round in India covers motivation, notice period, salary expectations and red flags. Prepare answers that are honest and specific.',
  items: [
    { t: 'Have a clear, positive reason for leaving your current job', why: '“Looking for larger-scale problems” works; complaints about your manager do not.' },
    { t: 'Answer “why this company?” with something specific you researched', why: 'Generic answers suggest you are mass-applying.' },
    { t: 'State your notice period accurately, and whether it is negotiable or can be bought out', why: 'Notice period often decides between two equal candidates.' },
    { t: 'Know your current CTC breakdown: fixed, variable, bonuses, ESOPs', why: 'HR will ask for payslips later; numbers must match.' },
    { t: 'Give expected CTC as a researched range or a figure anchored to market data', why: 'Use salary surveys and peers; see the negotiation guide.' },
    { t: 'Be honest about competing offers or ongoing processes, without bluffing', why: 'HR may ask for proof; a fake offer can end the process.' },
    { t: 'Ask about the role, team, work model (remote/hybrid/office), appraisal cycle and joining timelines', why: 'You are evaluating them too.' },
    { t: 'Confirm the next steps and expected timeline before the call ends', why: 'Reduces anxious waiting and helps you manage other offers.' },
    { t: 'Do not share confidential details of your current employer', why: 'It signals you would do the same to them.' },
    { t: 'Follow up with a short thank-you email', why: 'A small courtesy that keeps you top of mind.' }
  ],
  tags: ['interview', 'hr'],
  related: ['guide-negotiating-offer', 'guide-notice-period', 'checklist-offer-evaluation'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki', unverified: true }
  ]
},
{
  id: 'checklist-offer-evaluation',
  title: 'Evaluating a job offer (India)',
  group: 'offer',
  summary: 'Look past the headline CTC: compute in-hand pay, understand variable pay and ESOPs, and check notice-period, bond and background-verification clauses before you sign.',
  items: [
    { t: 'Get the full CTC breakdown in writing (annexure): basic, HRA, special allowance, PF, gratuity, variable, bonuses, ESOPs', why: 'Two “₹30 lakh” offers can differ by lakhs in actual cash.' },
    { t: 'Compute monthly in-hand salary after PF, professional tax and income tax', why: 'In-hand is usually well below CTC ÷ 12. See the CTC guide.' },
    { t: 'Check how variable pay is decided and how much was actually paid last year', why: 'A “20% variable” may pay out at 60–100% depending on company and individual ratings.' },
    { t: 'Separate one-time components: joining bonus (and its clawback clause), relocation, retention bonus', why: 'They inflate first-year CTC but disappear in year two.' },
    { t: 'For ESOPs/RSUs: number of units, strike price, vesting schedule and cliff, exit/liquidity history', why: 'Startup ESOPs may be worth a lot, or nothing; RSUs of listed companies are closer to cash.' },
    { t: 'Check notice period and probation terms in the offer', why: 'A 90-day notice period limits your future flexibility.' },
    { t: 'Look for service bonds or training-cost recovery clauses', why: 'Some employers (often for freshers) include them; understand the amount and conditions before signing.' },
    { t: 'Confirm designation, level, reporting manager, location and work model', why: 'Level decides future pay bands; work model affects costs and life.' },
    { t: 'Review benefits: health insurance (family/parents cover), term life, leave policy, learning budget', why: 'Good family health cover can be worth tens of thousands of rupees a year.' },
    { t: 'Understand background verification: education, past employment, address, sometimes criminal checks', why: 'Discrepancies found after joining can lead to termination; disclose issues upfront.' },
    { t: 'Do not resign until you have a signed offer letter and, ideally, cleared background checks', why: 'Offers are occasionally revoked; protect yourself.' },
    { t: 'Compare offers on a spreadsheet using in-hand, growth, learning and stability — not just CTC', why: 'The best offer is not always the biggest number.' }
  ],
  tags: ['offer', 'ctc', 'esop'],
  related: ['guide-ctc-in-hand', 'guide-negotiating-offer', 'guide-notice-period'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Income Tax Department e-filing portal', u: 'https://www.incometax.gov.in/', k: 'gov', unverified: true },
    { t: 'Employee stock option — Wikipedia', u: 'https://en.wikipedia.org/wiki/Employee_stock_option', k: 'wiki', unverified: true },
    { t: 'Background check — Wikipedia', u: 'https://en.wikipedia.org/wiki/Background_check', k: 'wiki', unverified: true }
  ]
},
{
  id: 'checklist-first-90-days',
  title: 'Your first 90 days in a new job',
  group: 'job-search',
  summary: 'Use the first three months to learn the system, build relationships and deliver an early win — the period when first impressions form and you still have “new joiner” licence to ask anything.',
  items: [
    { t: 'In week 1, agree with your manager on what success looks like at 30, 60 and 90 days', why: 'Shared expectations prevent surprises at probation review.' },
    { t: 'Set up your development environment and ship a small change in the first two weeks', why: 'A tiny merged fix proves the setup works and builds momentum.' },
    { t: 'Schedule 1:1 intro chats with teammates and key partners (product, QA, SRE)', why: 'Relationships make future work faster.' },
    { t: 'Read the architecture docs, runbooks and recent incident postmortems', why: 'Postmortems show where the system really breaks.' },
    { t: 'Keep a “questions and learnings” doc; ask questions freely', why: 'New-joiner questions are welcome early and awkward later.' },
    { t: 'Join the on-call rotation as a shadow before going primary', why: 'Learn production safely.' },
    { t: 'Fix one onboarding-doc gap you hit', why: 'Helps the next joiner and shows ownership.' },
    { t: 'Deliver one visible, scoped win by day 60–90', why: 'Early impact shapes how people see you for years.' },
    { t: 'Learn how performance is evaluated: cycle dates, ratings, promotion criteria', why: 'You cannot meet expectations you do not know.' },
    { t: 'Complete HR formalities: PF/UAN linkage, bank details, insurance enrolment, tax declarations', why: 'Missed declarations mean higher TDS; missed insurance enrolment can leave family uncovered.' },
    { t: 'Ask for feedback at 30 and 60 days', why: 'Course-correct before probation confirmation.' }
  ],
  tags: ['onboarding', 'career-growth'],
  related: ['checklist-job-switch-logistics', 'roadmap-engineering-manager'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Onboarding — Wikipedia', u: 'https://en.wikipedia.org/wiki/Onboarding', k: 'wiki', unverified: true },
    { t: 'EPFO — Employees’ Provident Fund Organisation', u: 'https://www.epfindia.gov.in/', k: 'gov', unverified: true }
  ]
},
{
  id: 'checklist-job-switch-logistics',
  title: 'Job switch logistics: resignation to joining',
  group: 'job-search',
  summary: 'Paperwork that protects your money and your record when you change jobs in India: resignation, relieving letter, full and final settlement, PF transfer via UAN, Form 16 and tax.',
  items: [
    { t: 'Resign in writing (email) only after a signed offer; keep a copy and the acknowledgement', why: 'Your notice period starts from the accepted resignation date.' },
    { t: 'Clarify the last working day: notice served, leave adjustment or buyout', why: 'Some employers adjust earned leave against notice; buyout rules vary — get it in writing.' },
    { t: 'Hand over properly: documentation, knowledge-transfer sessions, access returns', why: 'A clean handover protects your reference and relieving letter.' },
    { t: 'Collect the relieving letter and experience letter', why: 'New employers and background checks ask for them; without one, verification can stall.' },
    { t: 'Collect your final payslips and check the full and final (F&F) settlement: pending salary, leave encashment, bonus, gratuity if eligible, recoveries', why: 'Errors are common; question anything unclear before you lose system access.' },
    { t: 'Make sure your exit date is updated in EPFO by the old employer', why: 'Needed for a smooth PF transfer.' },
    { t: 'Give your existing UAN to the new employer — do not let them create a new one', why: 'One UAN per person; a second UAN makes transfers messy.' },
    { t: 'Transfer your PF balance on the EPFO member portal (or confirm the auto-transfer)', why: 'Keeps your service continuous — important for tax-free withdrawal after 5 years and for pension. Avoid withdrawing PF on every switch.' },
    { t: 'Ensure UAN is linked with Aadhaar, PAN and bank account (KYC) and your mobile number', why: 'Missing KYC is the most common reason PF claims get rejected.' },
    { t: 'Get Form 16 from both employers for the financial year', why: 'You must declare both incomes when filing your return.' },
    { t: 'Declare previous-employer income to the new employer (Form 12B or equivalent)', why: 'Otherwise both employers deduct tax as if each were your only income, and you may owe tax at filing time.' },
    { t: 'Port or replace health insurance cover before the old policy ends', why: 'Group cover usually stops on your last day; a gap is risky for family.' },
    { t: 'Update LinkedIn and resume after joining, not before', why: 'Announcing early can complicate notice periods and counter-offers.' }
  ],
  tags: ['job-switch', 'pf', 'uan', 'tax'],
  related: ['guide-notice-period', 'guide-ctc-in-hand', 'checklist-first-90-days'],
  checked: '2026-12',
  sources: [
    { t: 'EPFO — Employees’ Provident Fund Organisation', u: 'https://www.epfindia.gov.in/', k: 'gov', unverified: true },
    { t: 'EPFO Unified Member Portal', u: 'https://unifiedportal-mem.epfindia.gov.in/', k: 'gov', unverified: true },
    { t: 'Income Tax Department e-filing portal', u: 'https://www.incometax.gov.in/', k: 'gov', unverified: true },
    { t: 'EPFO UAN member FAQ', u: 'https://www.epfindia.gov.in/site_docs/PDFs/UAN_PDFs/UAN_ForMembers/FAQ-Member-Ver1.1.pdf', k: 'gov' }
  ]
}
);
