/* data/career/guides-1.js — collection: guides (India-specific career guides) */
window.SITE.guides.push(
{
  id: 'guide-ctc-in-hand',
  confidence: 'medium', checked: '2026-12',
  title: 'CTC vs in-hand salary in India',
  summary: 'CTC (cost to company) is everything an employer spends on you in a year — including money you never see monthly. Here is how to go from a CTC figure to the salary that actually reaches your bank account.',
  body: [
    '**CTC (cost to company)** is the total annual amount an employer budgets for you. It usually includes your fixed salary, the employer’s Provident Fund (PF) contribution, gratuity provision, performance bonus or variable pay, and sometimes insurance premiums, joining bonuses and stock grants. Your **in-hand** (take-home) pay is what lands in your bank account each month after deductions. The gap is often 20–35% of CTC.',
    '## Common CTC components',
    '- **Basic salary** — often 40–50% of fixed pay. Many other items (PF, gratuity, HRA) are calculated from it. Under India’s new labour codes, which took effect on 21 November 2025, the definition of “wages” (used for PF and gratuity) can pull in a larger share of your pay — check how your employer applies the current rules.\n- **HRA (house rent allowance)** — partly tax-exempt under the old tax regime if you pay rent; not exempt under the new regime.\n- **Special allowance** — the balancing figure; fully taxable.\n- **Employer PF** — 12% of basic (often capped at the statutory wage ceiling, which was ₹15,000 — i.e. ₹1,800/month — until the Union Cabinet raised it to ₹25,000 in September 2026; check what your employer applies). Goes to your PF account, not your bank.\n- **Gratuity** — typically shown as about 4.81% of basic. Paid only when you leave after qualifying service (usually 5 years).\n- **Variable pay / bonus** — paid yearly or quarterly, depending on company and individual performance; rarely 100% guaranteed.\n- **One-time items** — joining bonus, relocation, retention bonus; ESOPs/RSUs listed at an assumed value.',
    '## Deductions from your monthly salary',
    '- **Employee PF**: another 12% of basic (your own contribution).\n- **Professional tax**: a small state tax, commonly ₹200 a month in states such as Karnataka and Maharashtra (thresholds vary by state and salary); some states do not levy it.\n- **Income tax (TDS)**: deducted monthly by the employer based on your projected annual income and the tax regime you choose.',
    '## Tax regimes',
    'Salaried employees choose between the **new regime** (lower slab rates, few deductions; the default) and the **old regime** (higher rates, but deductions such as 80C, HRA and home-loan interest). For FY 2025-26 (the rules used in the example below), the new regime has nil tax on income up to ₹4 lakh, slabs of 5% to 30% above that, a standard deduction of ₹75,000, and a rebate that makes income up to ₹12 lakh effectively tax-free. Slabs and rebates were revised again in Budget 2026, and the Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026, so figures for the current year may differ. Tax rules change almost every Budget — always check the current rules on the Income Tax Department website.',
    '## A worked example (new regime, FY 2025-26 rules)',
    '- CTC ₹18,00,000. Basic = ₹7,20,000 (40%). Employer PF (12% of basic, uncapped) = ₹86,400. Gratuity provision (4.81%) ≈ ₹34,600. Variable pay = ₹1,80,000 (10%).\n- **Fixed cash salary** = 18,00,000 − 86,400 − 34,600 − 1,80,000 ≈ **₹15,00,000**.\n- Taxable = 15,00,000 − 75,000 standard deduction = ₹14,25,000. Tax = ₹20,000 (4–8 lakh at 5%) + ₹40,000 (8–12 lakh at 10%) + ₹33,750 (12–14.25 lakh at 15%) = ₹93,750 + 4% cess ≈ **₹97,500**.\n- In-hand = 15,00,000 − employee PF 86,400 − professional tax ~2,500 − tax 97,500 ≈ **₹13,13,600 a year, about ₹1.09 lakh a month** — versus CTC ÷ 12 = ₹1.5 lakh. Variable pay, when paid, comes on top (taxed at your marginal rate).',
    '## Tips',
    '- Always ask for the CTC **annexure** and compute in-hand before comparing offers.\n- PF is not “lost” money: it is your savings, earning interest, and it is portable across jobs via your UAN.\n- A higher fixed component is worth more than the same amount in variable pay or one-time bonuses.\n- Submit investment/rent proofs on time (old regime) or tell HR you chose the new regime, so TDS matches your real liability.'
  ],
  tags: ['salary', 'ctc', 'tax', 'pf'],
  related: ['checklist-offer-evaluation', 'guide-negotiating-offer', 'checklist-job-switch-logistics'],
  sources: [
    { t: 'Income Tax Department e-filing portal', u: 'https://www.incometax.gov.in/', k: 'gov' },
    { t: 'EPFO — Employees’ Provident Fund Organisation', u: 'https://www.epfindia.gov.in/', k: 'gov' },
    { t: 'Employees’ Provident Fund Organisation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Employees%27_Provident_Fund_Organisation', k: 'wiki' },
    { t: 'Ministry of Labour — labour codes press release (PIB)', u: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2192463', k: 'gov' }
  ]
},
{
  id: 'guide-notice-period',
  confidence: 'medium', checked: '2026-12',
  title: 'Notice periods and buyouts',
  summary: 'Indian tech employers commonly require 30 to 90 days’ notice. Here is how notice periods work, how buyouts and leave adjustments are negotiated, and how to handle them with a new employer.',
  body: [
    'A **notice period** is the time you must continue working after resigning, as set by your employment contract. In Indian tech it typically ranges from **30 days** (many startups) to **60–90 days** (large IT services firms, many MNCs and GCCs). Senior roles sometimes have longer terms. During probation, notice is usually shorter.',
    '## How the clock runs',
    '- It starts on the date your resignation is accepted (or submitted, depending on policy). Resign by email so there is a timestamp.\n- Your **last working day (LWD)** is resignation date + notice period, unless the employer agrees to an early release.',
    '## Ways to shorten it',
    '- **Early release:** your manager agrees you can leave sooner once handover is done. Often the simplest route — ask politely and offer a strong knowledge-transfer plan.\n- **Leave adjustment:** some policies let unused earned leave offset part of the notice. Others encash leave instead and do not allow adjustment.\n- **Buyout:** you (or your new employer) pay the old employer your salary for the unserved days, usually calculated on basic or gross pay as the contract specifies. Some employers do not accept buyouts at all.',
    '## Who pays for a buyout?',
    'New employers sometimes **reimburse** a buyout, typically as a joining bonus. Ask for this in writing in the offer, and check any clawback clause (for example, repay if you leave within a year). A reimbursement is generally taxable as income — check the current rules.',
    '## Things to avoid',
    '- **Absconding** (just stopping work) can mean no relieving letter, withheld final settlement and a negative background-verification result.\n- Do not accept an offer that requires you to join earlier than your notice allows unless your release is confirmed in writing.\n- Be honest with the new employer about your notice period from the first call; surprises late in the process damage trust.',
    '## Counter-offers',
    'Your current employer may offer a raise to stay. Consider why you started looking; many people who accept counter-offers leave within a year because the underlying reasons did not change. If you do accept, withdraw from the new offer promptly and professionally.',
    'Contract terms and their enforceability vary; if a dispute arises over a large recovery amount, consider getting advice on the current legal position.'
  ],
  tags: ['notice-period', 'resignation', 'buyout'],
  related: ['checklist-job-switch-logistics', 'checklist-hr-round', 'guide-negotiating-offer'],
  sources: [
    { t: 'Employment contract — Wikipedia', u: 'https://en.wikipedia.org/wiki/Employment_contract', k: 'wiki', unverified: true },
    { t: 'Ministry of Labour and Employment', u: 'https://labour.gov.in/', k: 'gov' }
  ]
},
{
  id: 'guide-campus-vs-lateral',
  confidence: 'medium', checked: '2026-12',
  title: 'Campus vs lateral hiring',
  summary: 'Campus hiring brings freshers in through college placement drives and off-campus tests; lateral hiring is for people with work experience. The processes, timelines and what is evaluated differ a lot.',
  body: [
    '**Campus hiring** is how most Indian engineers get their first job: companies visit colleges (or run national tests) to hire final-year students in bulk. **Lateral hiring** recruits people who already have work experience, one role at a time, through job postings, referrals and recruiters.',
    '## Campus hiring',
    '- **Placement seasons** usually run from about July/August of the final year. Many colleges use “Day 0 / Day 1” slots where the highest-paying companies visit first and a student who accepts one offer may be barred from later ones.\n- **Pre-placement offers (PPOs)** come from internships — often the best route into product companies.\n- **Process:** online aptitude/coding test → technical interviews → HR. Eligibility often filters on CGPA (for example 6.5 or 7 and above) and backlogs.\n- **Mass recruiters** (large IT services firms) run national hiring tests open to many colleges. Off-campus drives and hackathons help students from colleges with few visiting companies.\n- Offers sometimes have long joining delays; keep skilling during the wait.',
    '## Lateral hiring',
    '- Evaluated on **what you have done**: impact, scope, technologies, and depth in interviews. Marks rarely matter after 2–3 years.\n- Process: recruiter screen → online assessment (sometimes) → 2–5 technical rounds (coding, low-level design, system design for SDE-2+) → hiring-manager round → HR.\n- **Notice periods** matter; candidates who can join sooner have an edge.\n- Salary negotiation happens against your current CTC and competing offers — see the negotiation guide.',
    '## Moving between tracks',
    'A common path is to join a services company through campus hiring and switch to a product company after 1–3 years. To make that switch: build strong DSA skills, own visible work on your project, add personal projects or open-source contributions, and use referrals.',
    '## Tips for freshers',
    '- Internships > certificates. One real internship often outweighs five online certificates.\n- Keep the resume to one page with projects that have links and numbers.\n- Practise aptitude (quantitative, logical, verbal) as well as coding — many first-round tests still include it.'
  ],
  tags: ['campus', 'freshers', 'lateral', 'hiring'],
  related: ['guide-product-vs-service', 'checklist-resume-ats', 'checklist-coding-round'],
  sources: [
    { t: 'Internship — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internship', k: 'wiki', unverified: true },
    { t: 'National Career Service (Ministry of Labour)', u: 'https://www.ncs.gov.in/', k: 'gov', unverified: true }
  ]
},
{
  id: 'guide-product-vs-service',
  confidence: 'medium', checked: '2026-12',
  title: 'Product vs service companies',
  summary: 'Service companies build software for clients; product companies build and sell their own software. Both can be good careers, but they differ in work, pay, growth and interview style.',
  body: [
    '**IT services companies** (large Indian firms and global consultancies) deliver software projects, maintenance and operations for client companies around the world. **Product companies** build their own products — from consumer apps and SaaS tools to fintech platforms — and earn money from users or customers. **GCCs** (global capability centres) are in-house technology centres of multinational companies in India, and sit somewhere between the two.',
    '## Services: strengths and trade-offs',
    '- **Strengths:** structured training for freshers, large-scale hiring, exposure to many domains and client environments, stability, onsite opportunities abroad, process discipline.\n- **Trade-offs:** entry-level pay is lower; work can be maintenance-heavy; your technology stack depends on the client; growth is often tenure-based; notice periods tend to be longer.',
    '## Product: strengths and trade-offs',
    '- **Strengths:** higher pay bands (especially at well-funded and large tech companies), ownership of features end to end, modern stacks, faster growth for strong performers, ESOPs/RSUs.\n- **Trade-offs:** tougher interviews (DSA + system design), higher expectations, startups carry layoff and shutdown risk, ESOPs may never become liquid.',
    '## How interviews differ',
    '- Services: aptitude test, basic programming, communication; for experienced hires, depth in a technology and project discussion.\n- Product: multiple coding rounds on data structures and algorithms, low-level design, system design (SDE-2+), behavioural/culture rounds.',
    '## Choosing',
    '- Early career: what matters most is learning rate. A strong team in a services company beats a chaotic startup that teaches you little — and vice versa.\n- If your goal is a product role, start preparing DSA and building real projects while in services; switching after 1–3 years is very common.\n- Look at the specific team, manager and work, not just the company label.'
  ],
  tags: ['career-choice', 'product', 'services', 'gcc'],
  related: ['guide-campus-vs-lateral', 'guide-remote-gcc', 'roadmap-backend-engineer'],
  sources: [
    { t: 'Information technology in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Information_technology_in_India', k: 'wiki', unverified: true },
    { t: 'NASSCOM', u: 'https://nasscom.in/', k: 'official', unverified: true }
  ]
},
{
  id: 'guide-getting-referrals',
  confidence: 'medium', checked: '2026-12',
  title: 'Getting referrals',
  summary: 'A referral from a current employee is the single most effective way to get an interview at many tech companies. Here is how to ask without being awkward — and how to make it easy to say yes.',
  body: [
    'Most tech companies run **employee referral programmes**: an employee submits your profile through an internal tool, and the company often pays them a bonus if you are hired. Referred resumes are usually reviewed faster and more seriously than cold applications. That makes a referral a favour that also helps the referrer — which is why polite, well-prepared requests often succeed.',
    '## Who to ask',
    '- **Warm connections first:** ex-colleagues, college seniors and alumni, friends, people you have met at meetups or conferences.\n- **Second-degree connections** on LinkedIn: ask a mutual contact for an introduction.\n- **Strangers** at the company: lower success rate, but works when the message is specific and respectful.',
    '## The message',
    '- Keep it short: who you are, the **exact job link or job ID**, why you fit (one or two lines with evidence), and your resume attached or linked.\n- Example: “Hi Priya — I’m a backend engineer with 3 years on Java/Kafka at a fintech (cut payment latency 40%). I saw the SDE-2 Payments role (ID 12345) at your company. Would you be comfortable referring me? Resume attached. Totally fine if not — thanks either way!”\n- Do not send just “Hi” or “Please refer me” without details.',
    '## Make it easy',
    '- Many referral tools ask for your email, phone, resume and the job ID — send all of them up front.\n- Ask for one or two specific roles that match you, not “anything suitable”.\n- Respect their judgment: some employees refer only people whose work they know.',
    '## After the referral',
    '- Thank them and update them on progress; let them know the result.\n- Do not ask them to influence the interview — they usually cannot, and asking puts them in an awkward spot.\n- Pay it forward: refer others when you can.',
    '## Build the network before you need it',
    'Help others, share useful posts, stay in touch with ex-colleagues and attend community meetups. A referral request to someone who already knows you is far more likely to succeed than a cold message sent the week you start job hunting.'
  ],
  tags: ['referrals', 'networking', 'job-search'],
  related: ['checklist-linkedin-job-search', 'checklist-linkedin-profile'],
  sources: [
    { t: 'Employee referral — Wikipedia', u: 'https://en.wikipedia.org/wiki/Employee_referral', k: 'wiki', unverified: true },
    { t: 'LinkedIn Help', u: 'https://www.linkedin.com/help/linkedin', k: 'official', unverified: true }
  ]
},
{
  id: 'guide-negotiating-offer',
  confidence: 'medium', checked: '2026-12',
  title: 'Negotiating a job offer',
  summary: 'Negotiation is expected in Indian tech hiring. Know your market value, negotiate on the full package, use competing offers honestly, and keep the tone collaborative.',
  body: [
    'Most offers have some room to move, and recruiters expect candidates to negotiate. A calm, well-researched conversation rarely harms an offer; bluffing or ultimatums sometimes do.',
    '## Before you negotiate',
    '- **Know your market range:** talk to peers at similar levels, check salary-sharing sites and community data, and look at the company’s level structure.\n- **Know your numbers:** current fixed pay, variable, ESOP value, and your notice period.\n- **Decide your walk-away point** and what matters beyond cash (role, level, remote work, joining date).',
    '## Expected CTC and “hike” norms',
    'Many Indian recruiters anchor offers to your current CTC with a percentage “hike”. Switches commonly bring hikes of roughly 20–50%, with larger jumps when moving from services to product companies or up a level. You can steer the conversation towards the **role’s pay band** instead of your current salary: “Based on the scope of this role and market data, I’m looking for a fixed component around ₹X.”',
    '## What you can negotiate',
    '- **Fixed salary** — the most valuable lever; it compounds in future hikes.\n- **Level/title** — often matters more than a one-time bump, because it sets your band.\n- **Joining bonus** — to cover a notice buyout or a bonus you forfeit by leaving.\n- **ESOPs/RSUs**, relocation support, joining date, remote/hybrid terms, learning budget.',
    '## Using competing offers',
    '- Mention real offers factually: “I have an offer at ₹X fixed from Y; I’d prefer to join you because of Z. Is there flexibility?”\n- Never invent offers — companies may ask for the letter, and the industry is small.\n- Do not accept an offer you have no intention of joining just to use it as leverage, and do not keep many offers pending for weeks; it hurts other candidates and your reputation.',
    '## How to say it',
    '- Express enthusiasm first, then the ask. Be specific with a number.\n- Ask once, clearly; then let the recruiter come back. Silence is fine.\n- Get the final package in writing before resigning.',
    'Example: offer of ₹24 lakh CTC (₹20 lakh fixed, ₹2 lakh variable, ₹2 lakh joining bonus). You have a competing offer at ₹22 lakh fixed and a 60-day notice period with a possible buyout of ~₹3 lakh. A reasonable ask: fixed ₹22 lakh and a ₹3 lakh joining bonus to cover the buyout. Even if only the fixed pay moves to ₹21.5 lakh, that ₹1.5 lakh increase carries into every future hike.'
  ],
  tags: ['negotiation', 'salary', 'offer'],
  related: ['guide-ctc-in-hand', 'checklist-offer-evaluation', 'checklist-hr-round'],
  sources: [
    { t: 'Salary negotiation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Salary_negotiation', k: 'wiki', unverified: true },
    { t: 'Negotiation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Negotiation', k: 'wiki', unverified: true }
  ]
},
{
  id: 'guide-remote-gcc',
  confidence: 'medium', checked: '2026-12',
  title: 'Remote jobs and GCCs',
  summary: 'GCCs — multinationals’ own tech and operations centres in India — are now a major employer of engineers. Remote roles for foreign companies are another option, with their own contracts, payment and tax questions.',
  body: [
    'A **global capability centre (GCC)**, earlier often called a captive centre, is a multinational company’s own subsidiary in India doing technology, product, analytics or operations work for the global business. India hosts well over a thousand GCCs, by industry estimates (counts vary by source), concentrated in Bengaluru, Hyderabad, Pune, Chennai, NCR and Mumbai — banks, retailers, automakers, chipmakers and software companies among them.',
    '## Working at a GCC',
    '- **Pros:** product-like ownership of internal platforms, stable employers, good benefits, global exposure, often better work-life balance than high-growth startups.\n- **Cons:** some centres still act as “support” teams for headquarters; decisions may be made in another time zone; late-evening calls with US teams.\n- **Interviews** vary: some follow product-company style (DSA + system design), others focus on domain and technology depth.\n- Ask during interviews: does the India team own products end to end? Are there senior roles (principal, director) in India?',
    '## Remote roles for foreign companies',
    '- **Employer of Record (EoR):** a third-party firm employs you in India on the foreign company’s behalf. You get a normal Indian payslip, PF and TDS.\n- **Independent contractor:** you invoice the company and receive foreign currency. You handle your own taxes and may need to deal with GST registration (export of services) and foreign remittance documentation from your bank.\n- **Indian entity of a foreign company:** a regular employment contract, sometimes fully remote.',
    '## Tax and money basics for contractors',
    '- Income is taxable in India if you are a tax resident. Freelancers and professionals may be able to use the **presumptive taxation** scheme for professionals (Section 44ADA under the old 1961 Act; the same scheme now sits in Section 58 of the Income-tax Act, 2025), which treats a fixed share of receipts as income, subject to turnover limits.\n- Keep records of every foreign inward remittance; banks issue certificates you may need for GST and tax.\n- Thresholds, forms and section numbers change (the Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026) — check current rules or use a chartered accountant.',
    '## Avoiding remote-job scams',
    '- Be wary of “remote jobs” that ask for fees, training charges or your bank login, or that pay you to “like videos” or “review products” — these are common scams.\n- Verify the company domain, interview with real engineers, and never share OTPs.',
    '## Getting hired remotely',
    'Remote employers hire globally and compare you with candidates from many countries. Strong written English, async communication, a public portfolio (GitHub, writing) and overlap with their working hours all help.'
  ],
  tags: ['remote', 'gcc', 'freelance', 'tax'],
  related: ['guide-product-vs-service', 'guide-ctc-in-hand', 'checklist-linkedin-job-search'],
  sources: [
    { t: 'NASSCOM', u: 'https://nasscom.in/', k: 'official', unverified: true },
    { t: 'Income Tax Department e-filing portal', u: 'https://www.incometax.gov.in/', k: 'gov', unverified: true },
    { t: 'GST portal', u: 'https://www.gst.gov.in/', k: 'gov', unverified: true },
    { t: 'Income-tax Act 2025 comes into force from 1 April 2026 — Income Tax Department', u: 'https://www.incometaxindia.gov.in/documents/d/guest/press-release-income-tax-act-2025-comes-into-force-from-01-april-2026-pdf', k: 'gov' }
  ]
},
{
  id: 'guide-free-upskilling',
  confidence: 'medium', checked: '2026-12',
  title: 'Upskilling for free: NPTEL, SWAYAM and more',
  summary: 'You can learn almost every skill in a tech career for free. India’s government platforms add low-cost proctored certificates from IIT and IISc faculty; global platforms add official documentation and university courses.',
  body: [
    'The limiting factor in upskilling is rarely money — it is a plan and consistency. Pick one goal (for example “move from manual QA to SDET in 9 months”), choose one main course per skill, and build projects as you go.',
    '## NPTEL',
    '- **NPTEL** (National Programme on Technology Enhanced Learning) is an initiative of the IITs and IISc, funded by the Ministry of Education. It has offered free video courses for many years, covering computer science, electronics, mathematics, management and more.\n- Courses run in 4, 8 or 12-week semesters. Learning is free; an optional **proctored exam** for a certificate has a modest fee (about ₹1,000 per course; check current fees). Toppers get badges, and certificates show your score.\n- Good picks: data structures and algorithms, operating systems, DBMS, computer networks, machine learning, cloud computing.',
    '## SWAYAM',
    '- **SWAYAM** is the Government of India’s MOOC platform hosting courses from IITs, IIMs, central universities, UGC, AICTE and others, including NPTEL’s courses.\n- Some universities accept SWAYAM credits towards degrees under UGC regulations — check with your institution.',
    '## Other free resources',
    '- **Official documentation and courses:** MDN, react.dev, Python docs, Android Developers courses, Google’s Machine Learning Crash Course, Kubernetes tutorials, AWS Skill Builder and Microsoft Learn free modules.\n- **University courses:** MIT OpenCourseWare, Stanford course pages, CS50 from Harvard (free to audit).\n- **Practice platforms:** LeetCode, HackerRank, Kaggle (free tiers).\n- **Books:** Pro Git, Operating Systems: Three Easy Pieces, the Google SRE books — all free online.',
    '## Turn learning into evidence',
    '- Certificates help shortlisting a little; **projects** help a lot. After each course, build something small and put it on GitHub with a clear README.\n- Write short blog posts or LinkedIn notes about what you learned — teaching cements learning and makes you visible.\n- Join study groups or local meetups to stay consistent.',
    '## A sample 6-month plan (backend, ~8 hours a week)',
    '- Months 1–2: NPTEL DSA course + 60 practice problems.\n- Months 3–4: Java/Go and Spring/net-http from official docs; build a REST API with PostgreSQL.\n- Month 5: Docker + a free-tier cloud deployment; add Redis caching.\n- Month 6: system-design primer on this site; write a design doc for your project; mock interviews.'
  ],
  tags: ['upskilling', 'nptel', 'swayam', 'free-courses'],
  related: ['roadmap-backend-engineer', 'roadmap-ml-engineer', 'guide-campus-vs-lateral'],
  sources: [
    { t: 'NPTEL', u: 'https://nptel.ac.in/', k: 'official' },
    { t: 'SWAYAM', u: 'https://swayam.gov.in/', k: 'gov' },
    { t: 'MIT OpenCourseWare', u: 'https://ocw.mit.edu/', k: 'course', unverified: true }
  ]
},
{
  id: 'guide-handling-layoffs',
  checked: '2026-12',
  title: 'Handling layoffs: dues, PF, gratuity',
  summary: 'If you are laid off, slow down, get the paperwork right, understand your dues (notice pay, severance, leave encashment, gratuity, PF), protect your health cover, and then plan the search.',
  body: [
    'Layoffs are about business decisions, not your worth. The first days matter for money and paperwork, so take a breath, read everything carefully before signing, and ask questions in writing.',
    '## What to clarify immediately',
    '- **Last working day** and whether you are being paid **in lieu of notice** (salary for the notice period without having to work).\n- **Severance**: many tech companies offer a package (for example, a number of weeks’ pay per year of service). The legal minimum depends on your role and the law that applies; IT employees in managerial or supervisory roles may not be covered by the retrenchment compensation rules for “workmen”. Check current rules or get advice if the amount looks wrong.\n- **Leave encashment**, pending bonus or variable pay, reimbursements.\n- **ESOPs/RSUs**: what happens to unvested grants, and the deadline to exercise vested options after leaving (often short — sometimes extended in layoffs).\n- **Health insurance**: when group cover ends, and whether you can convert to an individual policy without losing waiting-period credit.\n- **Relieving letter, experience letter and payslips** — and whether the separation agreement includes non-disparagement or other clauses.',
    '## Gratuity',
    '- Under the Payment of Gratuity Act, 1972 — now consolidated into the Code on Social Security, 2020, which took effect in late 2025 — gratuity is generally payable after **5 years of continuous service** (the requirement does not apply on death or disablement, and the new code provides for fixed-term employees after one year). Check current rules.\n- Formula (for employees covered by the Act): **15/26 × last drawn monthly basic + DA × completed years of service**, where more than six months in the final year usually counts as a full year.\n- Example: basic ₹60,000/month, 6 years → 15 ÷ 26 × 60,000 × 6 ≈ **₹2.08 lakh**. Gratuity is tax-exempt up to a lifetime limit of ₹20 lakh across employers, under rules in force at the time of writing.',
    '## Provident Fund (PF)',
    '- **Do not rush to withdraw PF.** It earns a good, tax-free (within limits) interest rate, and keeping service continuous helps you avoid tax on later withdrawals.\n- If you need the money, EPFO allows withdrawals after a period of unemployment, and partial withdrawals for specific needs. EPFO overhauled these rules in October 2025 (for example, a longer wait before a full final settlement, with part of the balance available sooner) and reports since then differ, so rules have been revised more than once in recent months — check the current conditions on the EPFO portal.\n- Withdrawals before 5 years of continuous service can be taxable, with TDS deducted above a threshold.\n- When you join a new job, give them your existing UAN and transfer the balance.',
    '## Money and job-search plan',
    '- List monthly essentials and how many months your savings plus severance cover. Pause discretionary spending; keep EMIs current or talk to your lender early.\n- Update your resume and LinkedIn; ask former managers for recommendations while memories are fresh. Being part of a layoff is widely understood by recruiters — say so plainly.\n- Tell your network specifically what roles you want. Many companies hire laid-off engineers quickly through referrals.\n- Keep some structure: a daily routine of applications, preparation and rest.'
  ],
  tags: ['layoffs', 'severance', 'gratuity', 'pf'],
  related: ['checklist-job-switch-logistics', 'guide-ctc-in-hand', 'guide-getting-referrals'],
  sources: [
    { t: 'Payment of Gratuity Act, 1972 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Payment_of_Gratuity_Act,_1972', k: 'wiki', unverified: true },
    { t: 'EPFO — Employees’ Provident Fund Organisation', u: 'https://www.epfindia.gov.in/', k: 'gov' },
    { t: 'Ministry of Labour and Employment', u: 'https://labour.gov.in/', k: 'gov' }
  ]
}
);
