/* data/research/topics-ransomware-economy.js — collection: topics */
window.SITE.topics.push({
  id: 'ransomware-economy',
  title: 'Ransomware and the cybercrime economy',
  area: 'tech',
  summary: 'Ransomware is malicious software that locks or steals an organisation’s data and demands payment, usually in cryptocurrency, to restore it or keep it private. Over the past decade it has grown into an organised criminal industry with franchise-style business models, hitting hospitals, banks, factories and governments — including in India.',
  keyFacts: [
    'The first known ransomware, the **AIDS Trojan** of 1989, was spread on floppy disks and demanded US$189 sent by post to Panama.',
    'The **WannaCry** attack of May 2017 infected over 200,000 computers in about 150 countries within days, disrupting the UK’s National Health Service among many others.',
    'Blockchain analysis firm **Chainalysis** estimated ransomware payments at about US$1.25 billion in 2023, a record, falling by about 35% to roughly US$814 million in 2024 as law-enforcement action grew and more victims refused to pay.',
    'In May 2021 **Colonial Pipeline**, which carries about 45% of the fuel used on the US East Coast, paid about US$4.4 million in bitcoin; US authorities later seized most of the bitcoin (63.7 of 75 BTC), by then worth about US$2.3 million.',
    'In November 2022 a ransomware attack crippled servers at **AIIMS New Delhi**, forcing staff to manual registration for around two weeks.',
    'Under directions issued on 28 April 2022 (in force from 27 June 2022), Indian organisations must report specified cyber incidents, including ransomware, to **CERT-In** within **six hours** of noticing them.',
    'In **ransomware-as-a-service (RaaS)**, developers rent out their malware to “affiliates” who carry out attacks, with affiliates commonly keeping around 70–80% of each ransom.',
    'In February 2024 an international police operation led by the UK’s National Crime Agency with the FBI, **Operation Cronos**, seized infrastructure of LockBit, then the most prolific ransomware group, and obtained more than 1,000 decryption keys.'
  ],
  sections: [
    {
      h: 'What ransomware is',
      p: [
        '**Ransomware** is a type of **malware** (malicious software) that, once inside a computer network, **encrypts** files — scrambles them with a secret key so they cannot be opened — and displays a ransom note demanding payment for the key. Modern attacks usually go further and **steal** copies of sensitive data first, then threaten to publish it on a “leak site” if the victim does not pay. This is called **double extortion**. Some groups add a third lever, such as overwhelming the victim’s website with traffic (a DDoS attack) or contacting their customers and patients directly.',
        'Unlike most cybercrime, which tries to stay hidden, ransomware announces itself. Its business depends on causing enough pain — a hospital that cannot see patient records, a factory whose production line stops, a bank branch network that goes offline — that paying seems cheaper than recovering.',
        'Payment is almost always demanded in cryptocurrency, mainly bitcoin and increasingly privacy-focused coins such as Monero, because it can be sent across borders quickly without a bank. Cryptocurrency is not truly anonymous, though: every bitcoin transaction is recorded on a public ledger, which lets investigators follow the money.'
      ]
    },
    {
      h: 'How an attack unfolds',
      p: [
        '**Initial access.** Attackers get a foothold through phishing emails that trick an employee into opening a malicious attachment or entering a password; stolen or weak passwords for remote-access services (such as Remote Desktop or a VPN without multi-factor authentication); or unpatched security holes in internet-facing systems. Specialised criminals called **initial access brokers** sell such footholds to ransomware gangs.',
        '**Moving inside.** Once in, attackers spend days or weeks quietly exploring the network, stealing administrator credentials, finding backups and identifying the most valuable data. This “dwell time” is the defender’s best chance to catch them.',
        '**Exfiltration and encryption.** Data is copied out to the attackers’ servers. Then, often at night or over a weekend or holiday when staff are scarce, the ransomware is triggered across as many machines as possible at once, and backups are deleted or encrypted where they can be reached.',
        '**Negotiation.** The ransom note points to a chat portal on the dark web. Demands are often pitched at a fraction of the victim’s revenue, and professional negotiators on both sides haggle over price and deadlines. Paying does not guarantee recovery: decryption tools can be slow or buggy, and stolen data may be leaked or sold anyway.'
      ]
    },
    {
      h: 'The business model: ransomware as an industry',
      p: [
        'Ransomware is now a specialised supply chain. **Developers** write and maintain the malware and run leak sites and payment portals. **Affiliates** carry out intrusions and share the proceeds. **Access brokers** sell entry points; **money launderers** convert cryptocurrency into cash through mixers, exchanges with weak checks and over-the-counter brokers. Some groups even run help desks for victims and publish “codes of conduct”.',
        'This **ransomware-as-a-service** model, which took off around 2019–2020 with groups such as REvil, Conti and later LockBit and ALPHV/BlackCat, let a small number of skilled developers scale their reach through hundreds of affiliates. Leaked internal chats from the Conti group in 2022 revealed an operation run like a company, with salaries, HR, performance reviews and office managers.',
        'Many of the most prolific groups have been linked to Russian-speaking criminal communities, which often operate with little fear of arrest at home, and North Korean state-linked hackers have also used ransomware and cryptocurrency theft to raise money. When pressure rises, groups frequently disband and **rebrand** under new names, making the ecosystem resilient to takedowns.'
      ]
    },
    {
      h: 'Landmark attacks',
      p: [
        '**WannaCry (May 2017)** spread automatically between Windows computers using **EternalBlue**, a hacking tool developed by the US National Security Agency that had been leaked. It hit hospitals, railways and companies worldwide; the US and UK later attributed it to North Korea. A security researcher halted its spread by registering a web domain that acted as a “kill switch”.',
        '**NotPetya (June 2017)** looked like ransomware but was effectively a destructive cyberweapon, widely attributed to Russian military intelligence, that started in Ukraine and spread globally. It shut down shipping giant Maersk’s systems and is estimated to have caused around US$10 billion in damage — one of the costliest cyberattacks ever.',
        '**Colonial Pipeline (May 2021)** led to fuel shortages and panic buying across the south-eastern US after the company shut down its pipeline as a precaution. **Kaseya (July 2021)**, attacked by REvil through IT management software, affected hundreds to over a thousand businesses through their IT service providers. **Change Healthcare (February 2024)**, a US health-payments firm hit by ALPHV/BlackCat, disrupted pharmacies and insurance claims nationwide; its parent company said it paid a ransom of US$22 million.'
      ]
    },
    {
      h: 'India angle: hospitals, banks and CERT-In',
      p: [
        'India is among the most frequently targeted countries, reflecting its rapid digitisation and many organisations with limited security budgets. The **AIIMS New Delhi** attack, which took its eHospital servers down from 23 November 2022, forced India’s premier hospital back to manual working; the government told Parliament that most e-hospital functions were restored after about two weeks, prompting reviews of government hospital IT security. Other reported incidents have involved companies such as Oil India and SpiceJet (both 2022), and in July 2024 an attack on **C-Edge Technologies**, a technology provider to many cooperative and regional rural banks, temporarily disrupted payment services at around 300 small banks.',
        'The **Indian Computer Emergency Response Team (CERT-In)**, set up in 2004 under the Ministry of Electronics and IT and given statutory powers under Section 70B of the Information Technology Act, 2000, is the national agency for incident response. Its directions of 28 April 2022 require service providers, intermediaries, data centres and government bodies to report specified cyber incidents within six hours and to keep system logs for 180 days. Critical sectors such as power, banking and telecom are also overseen by the **National Critical Information Infrastructure Protection Centre (NCIIPC)**.',
        'The **Reserve Bank of India** and **SEBI** have issued cyber-security frameworks for banks and market intermediaries, and the **Digital Personal Data Protection Act, 2023** adds obligations to protect personal data and notify breaches once its rules take full effect. Individuals and small businesses can report cybercrime on the national portal cybercrime.gov.in or the helpline 1930.'
      ]
    },
    {
      h: 'Fighting back: defence, policy and the payment debate',
      p: [
        '**Basic hygiene works.** Most attacks exploit preventable weaknesses. Key defences are: multi-factor authentication on email and remote access; prompt patching of internet-facing systems; offline or immutable backups that attackers cannot delete, tested regularly; limiting administrator privileges; segmenting networks so one infected PC cannot reach everything; and monitoring tools that flag unusual behaviour. Staff training against phishing helps but cannot be the only line of defence.',
        '**Law enforcement** has become more aggressive. Operations have seized servers and leak sites (Hive in 2023, LockBit in 2024), released free decryption keys, indicted developers and sanctioned money launderers and cryptocurrency mixers. The **No More Ransom** project, started in 2016 by Europol, Dutch police and security firms, offers free decryption tools for many older strains. The International Counter Ransomware Initiative, launched by the US in 2021, includes India among dozens of member countries.',
        '**Should victims pay?** Governments generally advise against it: payment funds further crime and marks the victim as willing to pay again. But for a hospital with patients at risk, the choice is not simple. Some countries have debated banning ransom payments by public bodies or requiring them to be reported — the UK announced plans in 2025 to ban payments by public-sector bodies and operators of critical national infrastructure. Cyber insurers, once willing to reimburse ransoms, have tightened their terms and now demand stronger security before offering cover.'
      ]
    }
  ],
  timeline: [
    { d: '1989', e: 'The AIDS Trojan, the first known ransomware, is mailed on floppy disks to attendees of a WHO AIDS conference.' },
    { d: '2004', e: 'India sets up CERT-In under the Department of Information Technology.' },
    { d: '2013', e: 'CryptoLocker popularises strong encryption plus bitcoin payments.' },
    { d: '2016-07', e: 'Europol, Dutch police and security firms launch the No More Ransom project.' },
    { d: '2017-05', e: 'WannaCry infects over 200,000 computers in about 150 countries.' },
    { d: '2017-06', e: 'NotPetya causes an estimated US$10 billion in damage worldwide.' },
    { d: '2019', e: 'The Maze group popularises “double extortion” — stealing data before encrypting it.' },
    { d: '2021-05', e: 'Colonial Pipeline attack causes fuel shortages in the US; a ransom of about US$4.4 million is paid.' },
    { d: '2022-04', e: 'CERT-In issues directions requiring cyber incidents to be reported within six hours.' },
    { d: '2022-11', e: 'Ransomware attack paralyses AIIMS New Delhi’s servers for about two weeks.' },
    { d: '2024-02', e: 'Operation Cronos disrupts LockBit; Change Healthcare attack disrupts US health payments.' },
    { d: '2024-07', e: 'Attack on C-Edge Technologies disrupts services at around 300 Indian cooperative and rural banks.' }
  ],
  openQuestions: [
    'Should paying ransoms be banned, restricted or simply made reportable — and would a ban protect or endanger victims such as hospitals?',
    'Can international cooperation reach ransomware operators based in countries that do not extradite them?',
    'Will tighter rules on cryptocurrency exchanges and mixers meaningfully cut ransomware profits?',
    'How can India raise the security of thousands of small hospitals, cooperative banks and municipalities with limited IT budgets?',
    'Will AI tools make phishing and intrusion cheaper for attackers faster than they make defence easier?'
  ],
  furtherReading: [
    { t: 'No More Ransom — free decryption tools and advice', u: 'https://www.nomoreransom.org/', k: 'official' },
    { t: 'StopRansomware — US CISA', u: 'https://www.cisa.gov/stopransomware', k: 'gov' },
    { t: 'CERT-In — Indian Computer Emergency Response Team', u: 'https://www.cert-in.org.in/', k: 'gov' },
    { t: 'National Cyber Crime Reporting Portal', u: 'https://cybercrime.gov.in/', k: 'gov' }
  ],
  sources: [
    { t: 'Ransomware — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ransomware', k: 'wiki', unverified: true },
    { t: 'WannaCry ransomware attack — Wikipedia', u: 'https://en.wikipedia.org/wiki/WannaCry_ransomware_attack', k: 'wiki', unverified: true },
    { t: 'Colonial Pipeline ransomware attack — Wikipedia', u: 'https://en.wikipedia.org/wiki/Colonial_Pipeline_ransomware_attack', k: 'wiki', unverified: true },
    { t: '2017 Ukraine ransomware attacks (NotPetya) — Wikipedia', u: 'https://en.wikipedia.org/wiki/2017_Ukraine_ransomware_attacks', k: 'wiki', unverified: true },
    { t: 'CERT-In — Indian Computer Emergency Response Team', u: 'https://www.cert-in.org.in/', k: 'gov', unverified: true },
    { t: 'StopRansomware — US CISA', u: 'https://www.cisa.gov/stopransomware', k: 'gov', unverified: true },
    { t: 'No More Ransom', u: 'https://www.nomoreransom.org/', k: 'official', unverified: true },
    { t: 'NCA leads international investigation targeting world’s most harmful ransomware group — National Crime Agency', u: 'https://nationalcrimeagency.gov.uk/news/nca-leads-international-investigation-targeting-worlds-most-harmful-ransomware-group', k: 'gov' },
    { t: 'DOJ has reclaimed some of the ransom paid in Colonial Pipeline hack — NPR', u: 'https://www.npr.org/2021/06/07/1004075986/doj-has-reclaimed-some-of-the-ransom-paid-in-colonial-pipeline-hack', k: 'news' },
    { t: 'Ransomware payments drop 35% in 2024 — CyberScoop', u: 'https://cyberscoop.com/ransomware-payments-drop-35-percent-2024-chainalysis/', k: 'news' },
    { t: 'Over 300 Indian banks suffer payment disruption from ransomware attack — CSO Online', u: 'https://www.csoonline.com/article/3480250/over-300-indian-banks-suffer-payment-disruption-from-ransomware-attack.html', k: 'news' }
  ],
  tags: ['cybersecurity', 'ransomware', 'cybercrime', 'cryptocurrency', 'cert-in'],
  related: ['quantum-computing', 'undersea-cables'],
  updated: '2026-12',
  confidence: 'medium',
  checked: '2026-12'
});
