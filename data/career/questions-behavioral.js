/* data/career/questions-behavioral.js — collection: questions (behavioural and HR rounds, Indian context) */
window.SITE.questions.push({
  id: 'q-beh-star-method',
  title: 'How should you structure answers to behavioural questions? (The STAR method)',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'Behavioural questions (“Tell me about a time when…”) assume that past behaviour predicts future behaviour. Product companies such as Amazon, Flipkart, Atlassian and Microsoft run whole rounds of them; service companies ask them in HR and managerial rounds.',
    '**STAR** keeps answers focused, about 2 minutes each:\n- **Situation:** one or two lines of context — team, project, stakes.\n- **Task:** what *you* were responsible for.\n- **Action:** what *you* did, step by step — the longest part. Say “I”, not “we”, for your own contribution.\n- **Result:** the outcome with numbers where possible (latency down from 800 ms to 200 ms, release on time, ₹ saved, customer escalations dropped), plus what you learnt.',
    '**Preparation:** build a bank of 6–8 real stories from your work (a conflict, a failure, a tight deadline, leading something, a technical deep-dive, helping a teammate, customer impact). One story can answer several questions with a different emphasis. Write them down and practise aloud.',
    '- Be honest — interviewers probe with follow-ups (“What would you do differently?”, “What did your manager say?”) and invented stories fall apart.\n- Avoid blaming others; show ownership and learning.'
  ],
  followups: ['What would you do differently next time?', 'What was your specific contribution versus the team’s?'],
  tags: ['behavioral', 'star'],
  related: ['q-beh-conflict', 'q-beh-failure', 'q-beh-tell-me-about-yourself'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' },
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' }
  ]
}, {
  id: 'q-beh-tell-me-about-yourself',
  title: 'Tell me about yourself.',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'This is not a request for your life story — it is a 60–90 second pitch that sets the agenda for the interview. Use **present → past → future**:',
    '- **Present:** current role and what you work on. “I’m a backend engineer at a fintech in Bengaluru with 3 years of experience, building payment reconciliation services in Java and Spring Boot on AWS.”\n- **Past:** one or two highlights that show impact and relevant skills. “I led the migration of our settlement job from a nightly batch to Kafka-based streaming, cutting reconciliation delay from 24 hours to about 15 minutes.”\n- **Future:** why this role. “I’m looking for a role where I can work on larger-scale distributed systems, which is why this platform team interests me.”',
    '**Avoid:** reciting your resume line by line, personal details (hometown, marital status, hobbies) unless asked, and negativity about your current employer.',
    'Tailor it for each company and practise until it sounds natural, not memorised. Freshers can use projects, internships, hackathons and competitive programming in the “past” part.'
  ],
  followups: ['Walk me through the project you mentioned.', 'Why did you choose this technology stack?'],
  tags: ['behavioral', 'introduction'],
  related: ['q-beh-star-method', 'q-beh-why-this-company'],
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' },
    { t: 'Elevator pitch — Wikipedia', u: 'https://en.wikipedia.org/wiki/Elevator_pitch', k: 'wiki' }
  ]
}, {
  id: 'q-beh-conflict',
  title: 'Tell me about a time you had a conflict with a teammate.',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'The interviewer checks whether you handle disagreement professionally — focusing on the problem, not the person — and whether you can disagree and still move forward.',
    '**Sample STAR answer:**\n- **S:** “A senior colleague and I disagreed on how to fix slow order-history pages. He wanted to add Redis caching; I thought the root cause was a missing index and an N+1 query.”\n- **T:** “I owned the ticket and we had a release in a week.”\n- **A:** “Instead of arguing in the PR, I asked for 30 minutes together. I shared the query plan showing a sequential scan, and agreed to try the index first while he outlined the caching design. We ran both against production-like data.”\n- **R:** “The index plus a batched query cut p95 latency from 2.1 seconds to 180 ms without caching complexity. We documented the cache design for later. Our working relationship actually improved, and we began pairing on performance issues.”',
    '**Tips:** pick a real, work-related disagreement (not a personality clash); show listening, data, and a respectful resolution; mention what you learnt. Never trash the colleague.'
  ],
  followups: ['What if the data had shown he was right?', 'What would you do if the conflict could not be resolved between you?'],
  tags: ['behavioral', 'conflict', 'teamwork'],
  related: ['q-beh-star-method', 'q-beh-disagree-manager'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' },
    { t: 'Conflict resolution — Wikipedia', u: 'https://en.wikipedia.org/wiki/Conflict_resolution', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-failure',
  title: 'Tell me about a time you failed or made a mistake.',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'They want **ownership, honesty and learning** — not a disguised boast (“I work too hard”). Choose a real mistake with moderate impact that you fixed and learnt from.',
    '**Sample STAR answer:**\n- **S:** “I deployed a configuration change that pointed our notification service to the wrong SMS template.”\n- **T:** “About 20,000 users received a confusing OTP message for roughly 40 minutes.”\n- **A:** “When alerts and a support ticket came in, I flagged it in the incident channel, rolled back the change, and confirmed with the provider that messages were back to normal. I then wrote a blameless post-mortem: the root cause was that config changes skipped the staging check. I added template validation to the pipeline and a canary step that sends to internal numbers first.”\n- **R:** “No similar incident since. I also learnt to treat config changes with the same rigour as code changes.”',
    '- Do not blame others or the process alone; say what *you* would do differently.\n- Keep it recent enough to be relevant but not so serious that it raises doubts about judgement.'
  ],
  followups: ['How did you communicate the issue to stakeholders?', 'What process changes did you make?'],
  tags: ['behavioral', 'failure', 'ownership'],
  related: ['q-beh-production-incident', 'q-beh-star-method'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' },
    { t: 'Postmortem Culture: Learning from Failure — Google SRE Book', u: 'https://sre.google/sre-book/postmortem-culture/', k: 'book' }
  ]
}, {
  id: 'q-beh-leadership',
  title: 'Tell me about a time you showed leadership without formal authority.',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'Leadership for an engineer usually means taking initiative, influencing others and raising the team’s output — not managing people.',
    '**Sample STAR answer:**\n- **S:** “Our team’s builds took about 25 minutes and flaky tests failed about a third of runs, so people kept re-running pipelines.”\n- **T:** “Nobody owned CI; I was a mid-level developer, but it was hurting everyone.”\n- **A:** “I collected data on the slowest steps and the flakiest tests, shared a one-page proposal in our sprint retro, and got my lead to give me 20% time for two sprints. I parallelised test jobs, added dependency caching and quarantined the ten worst flaky tests with tickets assigned to their owners. I also wrote a short guide so others could keep it healthy.”\n- **R:** “Build time dropped to about 9 minutes and pipeline failures fell sharply. Two teammates started contributing fixes, and the practice was adopted by a sister team.”',
    'Other good themes: mentoring a new joiner, driving a cross-team design decision, leading an incident, organising knowledge-sharing sessions.'
  ],
  followups: ['How did you convince people who were sceptical?', 'What would you do if your lead had said no?'],
  tags: ['behavioral', 'leadership', 'initiative'],
  related: ['q-beh-star-method', 'q-beh-challenging-project'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' },
    { t: 'Leadership — Wikipedia', u: 'https://en.wikipedia.org/wiki/Leadership', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-why-leave',
  title: 'Why are you leaving your current company? (Or: why are you looking for a change after only one year?)',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'Keep it **positive, honest and forward-looking**. The interviewer wants to know you are moving *towards* something this role offers, not just escaping.',
    '**Good reasons:** growth (larger scale, harder problems), learning a new domain or stack, moving from a service company to building a product, more ownership, a role change (to backend, data, SRE), relocation, or a project ending.',
    '**Sample:** “I’ve learnt a lot in my three years — especially on the reconciliation platform. The work has become mostly maintenance, and I want to work on systems at a larger scale with end-to-end ownership. This role’s focus on the payments platform matches that.”',
    '- Never criticise your manager or company, even if it was bad — say something neutral like “limited scope for growth” instead.\n- Short stints: explain briefly and factually (project closed, company downsized, relocated) and emphasise that you are looking for a long-term fit.\n- If you were laid off, say so plainly — it is common and not a stigma; focus on what you did and learnt.\n- Salary can be a reason, but do not lead with it.'
  ],
  followups: ['What would make you stay at your current company?', 'Where do you see yourself in a few years?'],
  tags: ['behavioral', 'hr-round'],
  related: ['q-beh-why-this-company', 'q-beh-five-years'],
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' }
  ]
}, {
  id: 'q-beh-notice-period',
  title: 'Your notice period is 90 days. Can you join earlier? Will you buy out your notice?',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'Notice periods of 60–90 days are common in Indian IT, especially at large service companies, and recruiters ask about them early because a long notice delays hiring.',
    '**How to answer:**\n- Be accurate about your **contractual** notice period (check your appointment letter and HR policy) and any unused leave that can be adjusted against it.\n- Say what is realistic: “My notice is 90 days. Once I resign, I’ll request an early release after completing handover; based on past cases in my team, 45–60 days is possible, but I can’t guarantee it.”\n- **Buyout:** some employers allow paying salary in lieu of the remaining notice; some new employers reimburse the buyout. Ask whether they do, and get it in writing in the offer if so.\n- If you are already serving notice, give your exact last working day — it is a strong advantage.',
    '**Avoid:** promising a date you cannot meet, or “absconding” (leaving without completing notice or getting a relieving letter). Many companies require a relieving/experience letter and run background verification, so absconding can cost you the new offer as well.',
    'Also remember that accepting several offers and backing out at the last moment harms your reputation with recruiters — be transparent about timelines.'
  ],
  followups: ['Are you holding any other offers?', 'What is your last working day if you resign this week?'],
  tags: ['behavioral', 'hr-round', 'india'],
  related: ['q-beh-salary-expectations', 'q-beh-counter-offer'],
  checked: '2026-12',
  confidence: 'medium',
  sources: [
    { t: 'Ministry of Labour and Employment, Government of India', u: 'https://labour.gov.in/', k: 'gov' },
    { t: 'Garden leave — Wikipedia', u: 'https://en.wikipedia.org/wiki/Garden_leave', k: 'wiki' }
  ]
}, {
  id: 'q-beh-salary-expectations',
  title: 'What is your current CTC and what are your salary expectations?',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    '**Understand the terms first:**\n- **CTC (cost to company):** everything the employer spends — fixed pay, variable/bonus, employer’s PF contribution, gratuity, insurance, sometimes joining bonus and ESOPs/RSUs.\n- **Fixed vs variable:** variable pay depends on performance and may not be paid in full.\n- **In-hand (take-home):** monthly pay after employee PF, professional tax and income tax (TDS). It can be noticeably lower than CTC/12.\n- **ESOPs/RSUs:** value depends on vesting schedule and, for startups, a future liquidity event — do not count them as cash.',
    '**Answering:**\n- Research the market range for the role and level (offer data shared by peers, salary sites, recruiters).\n- Give a **researched range** anchored on the role, not only on your current pay: “Based on the scope of this role and market data, I’m looking at ₹28–32 lakh fixed.”\n- If pressed for a number early, you can say you would like to understand the role and level first. In India, many companies ask for current CTC and payslips during verification, so do not inflate it.\n- Compare offers on **fixed pay** and total value over a few years, not headline CTC.',
    'Negotiate politely, with evidence (a competing offer, specific skills), and get everything — joining bonus, relocation, notice buyout — in the written offer.'
  ],
  followups: ['How much of your CTC is variable?', 'Would you accept a lower fixed salary for more ESOPs?'],
  tags: ['behavioral', 'hr-round', 'negotiation', 'india'],
  related: ['q-beh-notice-period', 'q-beh-counter-offer'],
  checked: '2026-12',
  confidence: 'medium',
  sources: [
    { t: 'Employees’ Provident Fund Organisation (EPFO)', u: 'https://www.epfindia.gov.in/', k: 'gov' },
    { t: 'Income Tax Department, Government of India', u: 'https://www.incometax.gov.in/', k: 'gov', unverified: true }
  ]
}, {
  id: 'q-beh-why-this-company',
  title: 'Why do you want to join our company?',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'Generic answers (“great brand, good culture”) score poorly. Show that you researched the company and connect it to your skills and goals.',
    '**Structure:**\n- **The product/mission:** something specific — “I use your app to invest in mutual funds; I’m interested in how you handle market-open traffic spikes.”\n- **The engineering:** tech blogs, open-source projects, conference talks, the team’s scale and stack.\n- **The role fit:** how your experience helps them and what you will learn. “I’ve built Kafka-based pipelines, and this team owns the event platform.”',
    'Sources for research: the company’s engineering blog, careers page, recent news and funding, annual reports for listed companies, Glassdoor/AmbitionBox reviews (read critically), and the interviewer’s LinkedIn profile.',
    'For service companies (TCS, Infosys, Wipro, Accenture, etc.), mention training programmes, exposure to varied clients and domains, and global delivery experience.'
  ],
  followups: ['What do you know about our products?', 'Which of our competitors would you also consider, and why?'],
  tags: ['behavioral', 'hr-round'],
  related: ['q-beh-tell-me-about-yourself', 'q-beh-questions-for-interviewer'],
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' }
  ]
}, {
  id: 'q-beh-strengths-weaknesses',
  title: 'What are your strengths and weaknesses?',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    '**Strengths:** pick two or three relevant to the role and prove each with a short example. “I’m good at debugging production issues — last quarter I traced a memory leak in our Spring service to an unbounded cache using heap dumps, which stopped weekly restarts.”',
    '**Weakness:** choose a real, non-fatal one, and show what you are actively doing about it. Avoid clichés such as “I’m a perfectionist” or “I work too hard”.\n- Example: “I used to hesitate to speak up in design discussions with senior engineers. I now prepare a short written note before design reviews and volunteered to present our team’s architecture in the monthly tech talk. It has helped, though I’m still working on it.”\n- Other workable ones: delegating, saying no to too many requests, public speaking, a technology gap you are closing (with evidence: a course, a side project).',
    'Do not pick a weakness that is core to the job (e.g. “I don’t like writing tests” for an SDET role).'
  ],
  followups: ['What feedback have you received from your manager about this weakness?', 'How would your colleagues describe you?'],
  tags: ['behavioral', 'self-awareness'],
  related: ['q-beh-feedback', 'q-beh-star-method'],
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' }
  ]
}, {
  id: 'q-beh-tight-deadline',
  title: 'Tell me about a time you worked under a tight deadline or had to prioritise competing tasks.',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'They look for **prioritisation, communication and trade-off decisions**, not heroics like working three nights straight.',
    '**Sample STAR answer:**\n- **S:** “Two weeks before a festive-season sale, our team was asked to add a new coupon type while also fixing checkout timeouts.”\n- **T:** “I owned the coupon feature and the estimate was three weeks.”\n- **A:** “I broke the work down and met the product manager to separate must-haves from nice-to-haves. We agreed to launch with a single coupon rule and a config toggle and defer the admin UI, using a script for setup. I flagged the risk early to my manager, wrote tests for the critical path first, and paired with QA daily.”\n- **R:** “The feature launched on time behind a feature flag and handled sale traffic without incidents. The admin UI shipped two weeks later.”',
    '- Show that you communicate early when something will slip, and negotiate scope rather than quietly cutting quality.\n- Frameworks you can mention: impact vs effort, urgent vs important (Eisenhower matrix).'
  ],
  followups: ['What did you decide not to do?', 'What would you do if the deadline could not be met?'],
  tags: ['behavioral', 'prioritisation'],
  related: ['q-beh-star-method', 'q-beh-challenging-project'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Time management — Wikipedia', u: 'https://en.wikipedia.org/wiki/Time_management', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-disagree-manager',
  title: 'Tell me about a time you disagreed with your manager or a product decision.',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'Companies want people who speak up with evidence **and** commit once a decision is made (Amazon calls this “disagree and commit”).',
    '**Sample STAR answer:**\n- **S:** “My manager wanted to release a reporting feature by reading directly from the production primary database to save time.”\n- **T:** “I was implementing it and worried that heavy reports would slow down live transactions.”\n- **A:** “I ran the main report query on a staging copy with production-sized data and showed it held locks and took around 40 seconds. I proposed using the existing read replica with a small change to the data-access layer — about two extra days. I presented the numbers and the trade-off in our planning meeting.”\n- **R:** “He agreed to the replica approach; we shipped two days later and avoided impact on payment latency. On another occasion when my suggestion was not accepted, I committed fully and documented the risk.”',
    'Key signals: data over opinion, private and respectful disagreement, proposing alternatives, and supporting the final decision.'
  ],
  followups: ['What if your manager had still said no?', 'Tell me about a time you were wrong in a disagreement.'],
  tags: ['behavioral', 'communication'],
  related: ['q-beh-conflict', 'q-beh-star-method'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' }
  ]
}, {
  id: 'q-beh-challenging-project',
  title: 'Describe the most challenging project you have worked on.',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'Often the longest conversation in a managerial or “project deep-dive” round. The interviewer will drill into technical decisions, so pick a project you know end to end.',
    '**Structure:**\n- **Context and goal:** the business problem, scale (users, requests per second, data size), team size, your role.\n- **The challenge:** what made it hard — technical (latency, scale, legacy code, data migration without downtime), ambiguity, or coordination across teams.\n- **Your decisions:** options considered, trade-offs, why you chose what you did. Draw a simple architecture diagram if possible.\n- **Execution:** risks, testing, rollout (feature flags, canary), what went wrong and how you handled it.\n- **Results:** measurable outcomes, and what you would do differently now.',
    'Example outline: “Migrating 30 crore transaction records from a monolithic MySQL to a sharded setup with zero downtime using dual writes, backfill, verification jobs and a gradual read switch.”',
    'Be ready for questions like “Why not Kafka?”, “What was the bottleneck?”, “How did you test it?” — do not claim decisions you were not part of.'
  ],
  followups: ['What would you change if you rebuilt it today?', 'What was the hardest bug in that project?', 'How did you measure success?'],
  tags: ['behavioral', 'project-deep-dive'],
  related: ['q-beh-leadership', 'q-sd-approach'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' }
  ]
}, {
  id: 'q-beh-production-incident',
  title: 'Tell me about a production incident you handled.',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'This tests calm under pressure, debugging method, communication and follow-through.',
    '**What a strong answer covers:**\n- **Detection:** how you found out (alert, dashboard, customer complaint) and how severe it was.\n- **Mitigation first:** restore service before finding the root cause — roll back the last deploy, fail over, scale up, disable a feature flag.\n- **Communication:** updates in the incident channel, informing support and stakeholders with clear status and ETA.\n- **Root cause:** how you investigated (logs, metrics, traces, recent changes) and what it was.\n- **Follow-up:** a blameless post-mortem with action items — monitoring gaps, tests, runbooks — and evidence they were done.',
    '**Example:** “At 9 pm during a sale, checkout errors jumped to 8%. I saw the spike began right after a deploy, rolled it back within 10 minutes, and errors dropped. The cause was a connection-pool setting reduced in a config refactor. We added a pool-saturation alert and a load test to the release pipeline.”'
  ],
  followups: ['How did you decide between rolling back and fixing forward?', 'What was in the post-mortem?'],
  tags: ['behavioral', 'incident', 'ownership'],
  related: ['q-beh-failure', 'q-observability'],
  checked: '2026-12',
  sources: [
    { t: 'Postmortem Culture: Learning from Failure — Google SRE Book', u: 'https://sre.google/sre-book/postmortem-culture/', k: 'book' },
    { t: 'Incident management — Wikipedia', u: 'https://en.wikipedia.org/wiki/Incident_management', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-career-gap',
  title: 'How do you explain a career gap in an interview?',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'Gaps are common — layoffs, higher studies, health, family responsibilities, caregiving, maternity or paternity, exam preparation (GATE, CAT, UPSC), or a startup attempt. Interviewers mainly want to know that your skills are current and that you are committed now.',
    '**Approach:**\n- State the reason briefly and honestly, without over-explaining or apologising. “I took a year off to care for a family member; that’s resolved now.”\n- Show what you did to stay current: courses, certifications, open-source contributions, freelance work, projects on GitHub, LeetCode practice.\n- Pivot to why you are ready and excited for this role.',
    'Mention the gap on your resume and LinkedIn rather than hiding it with misleading dates — background verification checks employment dates and mismatches can cost you the offer.',
    'Some companies run “returnship” programmes for people returning after a break — worth searching for.'
  ],
  followups: ['What did you do to keep your skills updated?', 'Why do you want to return now?'],
  tags: ['behavioral', 'hr-round', 'career-gap'],
  related: ['q-beh-why-leave'],
  checked: '2026-12',
  confidence: 'medium',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' },
    { t: 'Résumé — Wikipedia', u: 'https://en.wikipedia.org/wiki/R%C3%A9sum%C3%A9', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-five-years',
  title: 'Where do you see yourself in five years?',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'The interviewer checks ambition, self-awareness and whether your goals fit what the company can offer — and whether you are likely to stay.',
    '**Good shape:** a direction rather than a title. “In five years I’d like to be a senior engineer who owns the design of major systems end to end and mentors others. Whether that becomes a tech-lead or a management track, I’d decide based on where I add most value. This role is a strong step because of its scale and ownership.”',
    '- Mention both depth (technical expertise) and breadth (impact on the team and product).\n- Avoid answers that signal you will leave soon (“doing an MBA abroad”, “starting my own company next year”) unless you are comfortable with that signal, and avoid claiming your interviewer’s job.\n- Indian context: it is fine to mention the IC (individual contributor) track — many product companies now have senior IC paths (staff/principal engineer) equal to management.'
  ],
  followups: ['Do you want to move into management?', 'What skills are you building now towards that goal?'],
  tags: ['behavioral', 'career-goals'],
  related: ['q-beh-why-leave', 'q-beh-why-this-company'],
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' }
  ]
}, {
  id: 'q-beh-counter-offer',
  title: 'Do you have other offers? What will you do if your current company makes a counter-offer?',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    '**Other offers:** be honest and brief. “Yes, I have one offer and I’m in final rounds elsewhere; this role is my first preference because of the team and problem space.” Mention timelines if you need a quick decision. Do not invent offers to negotiate — recruiters often check and the industry is smaller than it looks.',
    '**Counter-offer:** the company is checking whether you will accept their offer and then stay back. A balanced answer: “I’m moving for the role and growth, not only money, so a counter-offer wouldn’t change my decision.” Only say this if it is true.',
    '**Things to weigh privately:** a counter-offer rarely fixes the reasons you wanted to leave (scope, growth, team); trust may change once you have resigned; but sometimes a counter-offer with a genuine role change is worth considering. Decide before you resign.',
    '- Professional etiquette: once you accept an offer, decline others promptly and politely. Repeatedly accepting and then backing out (offer shopping) damages your reputation with recruiters and companies.'
  ],
  followups: ['What would make you choose the other offer over ours?', 'What is the most important factor in your decision?'],
  tags: ['behavioral', 'hr-round', 'negotiation', 'india'],
  related: ['q-beh-salary-expectations', 'q-beh-notice-period'],
  checked: '2026-12',
  confidence: 'medium',
  sources: [
    { t: 'Negotiation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Negotiation', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-feedback',
  title: 'Tell me about a time you received critical feedback. How did you respond?',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'They look for a **growth mindset**: listening without defensiveness, acting on feedback and following up.',
    '**Sample STAR answer:**\n- **S:** “In my first appraisal, my lead said my pull requests were too large and hard to review, which slowed the team.”\n- **T:** “I wanted to change that before the next cycle.”\n- **A:** “I asked for two examples and what ‘good’ would look like. I started splitting work into smaller PRs (under about 300 lines), writing a short description with context and testing notes, and using feature flags so incomplete work could be merged safely. After a month I asked my lead and two reviewers whether it had improved.”\n- **R:** “Review time dropped from days to hours on average, and my lead mentioned it as a strength in the next review. I now coach new joiners on the same habit.”',
    'You can also describe giving difficult feedback to a peer — specific, private, about behaviour and impact, with a suggestion.'
  ],
  followups: ['Tell me about feedback you disagreed with.', 'How do you give feedback to a peer who is senior to you?'],
  tags: ['behavioral', 'feedback', 'growth'],
  related: ['q-beh-strengths-weaknesses', 'q-beh-star-method'],
  checked: '2026-12',
  sources: [
    { t: 'Situation, task, action, result — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situation,_task,_action,_result', k: 'wiki' },
    { t: 'Feedback — Wikipedia', u: 'https://en.wikipedia.org/wiki/Feedback', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-service-to-product',
  title: 'You have worked at a service company. Why do you want to move to a product company, and can you handle the difference?',
  topic: 'behavioral',
  level: 'medium',
  answer: [
    'A very common question for engineers moving from IT services (TCS, Infosys, Wipro, HCLTech, Cognizant, Accenture and others) to product companies or startups. The hidden concern is whether you have worked on design decisions and ownership rather than only executing tickets defined by a client.',
    '**Answer outline:**\n- Appreciate what services gave you: exposure to large enterprise clients, process discipline, working across time zones, multiple domains.\n- Explain the pull: “I want to own a product long-term, see the impact of my work on users and metrics, and work on scale and design end to end.”\n- **Prove readiness with evidence:** times you went beyond the assigned scope — proposed a design, improved performance, automated something; strong DSA and system design preparation; side projects or open-source work; relevant certifications.',
    '- Acknowledge the differences you expect: faster pace, more ambiguity, on-call responsibilities, being measured on outcomes rather than hours or utilisation.\n- Avoid speaking negatively about service companies — many interviewers started there themselves.'
  ],
  followups: ['Give an example where you took ownership beyond your assigned task.', 'How do you handle ambiguous requirements?'],
  tags: ['behavioral', 'career-switch', 'india'],
  related: ['q-beh-why-leave', 'q-beh-leadership'],
  checked: '2026-12',
  confidence: 'medium',
  sources: [
    { t: 'Information technology in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Information_technology_in_India', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-beh-questions-for-interviewer',
  title: 'Do you have any questions for us?',
  topic: 'behavioral',
  level: 'easy',
  answer: [
    'Always ask two or three — “No, everything is clear” signals low interest. Good questions also help you judge the company.',
    '**About the work:** “What would success look like in the first 90 days?” “What are the biggest technical challenges the team is facing this year?” “How are priorities decided between product and engineering?”',
    '**About the team:** “How is the team structured, and who would I work with most closely?” “How do code reviews, on-call and incidents work here?” “How do engineers grow here — is there a senior IC track?”',
    '**About the process:** “What are the next steps, and when can I expect to hear back?”',
    'Tailor questions to the interviewer: technical questions for engineers, culture and growth for managers, logistics and benefits for HR (save salary details for the HR or offer stage). Avoid questions answered on the careers page.'
  ],
  followups: ['What would make someone fail in this role?'],
  tags: ['behavioral', 'closing'],
  related: ['q-beh-why-this-company'],
  checked: '2026-12',
  sources: [
    { t: 'Job interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Job_interview', k: 'wiki' }
  ]
});
