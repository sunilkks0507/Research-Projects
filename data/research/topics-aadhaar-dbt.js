/* data/research/topics-aadhaar-dbt.js — collection: topics */
window.SITE.topics.push({
  id: 'aadhaar-dbt',
  title: 'Aadhaar and direct benefit transfer',
  area: 'policy',
  confidence: 'medium',
  checked: '2026-12',
  summary: 'Aadhaar is a 12-digit identity number linked to each resident’s fingerprints, iris scans and photograph, and it has become the backbone of how India sends welfare payments straight into people’s bank accounts — a system called direct benefit transfer (DBT). This explainer covers how Aadhaar and DBT work, the history from 2009 to the 2018 Supreme Court verdict, the savings the government claims, and the debates about exclusion, privacy and data security.',
  keyFacts: [
    'The Unique Identification Authority of India (UIDAI) was set up by a notification of 28 January 2009 as an attached office of the Planning Commission; Infosys co-founder Nandan Nilekani was appointed its first chairman in July 2009.',
    'The first Aadhaar numbers were issued on 29 September 2010 in Tembhli village, Nandurbar district, Maharashtra, where Prime Minister Manmohan Singh and Sonia Gandhi handed out the first ten.',
    'Enrolment captures ten fingerprints, both irises and a facial photograph, plus name, date of birth, gender and address.',
    'Well over a billion Aadhaar numbers have been generated, covering the vast majority of India’s residents (see UIDAI for the current count).',
    'The Aadhaar Act was passed in March 2016 as a money bill, giving UIDAI statutory status.',
    'In September 2018 a five-judge Supreme Court bench upheld Aadhaar for welfare and PAN linking by 4–1 but struck down its compulsory use by private companies, such as for bank accounts and mobile connections.',
    'Direct benefit transfer was launched on 1 January 2013 in selected districts, and the “JAM trinity” of Jan Dhan, Aadhaar and Mobile became the government’s shorthand for the system from about 2015.',
    'The PAHAL scheme for LPG subsidy, launched in 54 districts in November 2014 and in the rest of India on 1 January 2015, was recognised by Guinness World Records in 2015 as the world’s largest cash-transfer programme by number of households.',
    'PM-KISAN, launched in February 2019, pays eligible landholding farmer families ₹6,000 a year in instalments directly into bank accounts.'
  ],
  sections: [
    {
      h: 'The problem: proving who you are, and leaky welfare',
      p: [
        'Before Aadhaar, many Indians — especially the poor, migrants and people in remote areas — had no reliable identity document. Ration cards, voter IDs and birth certificates were issued by different agencies, were easy to forge or duplicate, and were often not accepted outside one’s home state. Opening a bank account or getting a mobile connection required documents many people did not have.',
        'Meanwhile India’s welfare system was notoriously **leaky**. Subsidies on food grain, kerosene, cooking gas (LPG) and fertiliser, along with pensions, scholarships and wages under the rural employment guarantee (MGNREGA), passed through many hands. **Ghost beneficiaries** (fake or dead people), **duplicates** (one person on several lists) and middlemen siphoning off cash or grain were widespread. Former Prime Minister Rajiv Gandhi famously remarked in the 1980s that only about 15 paise of every rupee spent reached the intended beneficiary.',
        'Aadhaar was designed to give everyone a single, unique, verifiable identity, and to make it possible to **de-duplicate** welfare lists and pay people directly, removing intermediaries.'
      ]
    },
    {
      h: 'How Aadhaar works',
      p: [
        'At enrolment, a person provides **demographic** data (name, date of birth, gender, address, and optionally mobile number and email) and **biometric** data: photographs of all ten fingerprints, scans of both irises and a facial photograph. Documents are verified, or an “introducer” vouches for those without documents. The central system then checks the new biometrics against every existing record to ensure no one gets two numbers — this **biometric de-duplication** at the scale of over a billion people was a technical first. If the person is unique, a random 12-digit **Aadhaar number** is issued. Aadhaar is proof of identity, not of citizenship; any resident who has lived in India for 182 days in the preceding year can enrol.',
        'Aadhaar’s main use is **authentication**: an organisation sends an Aadhaar number with a fingerprint, iris scan, face image or one-time password (OTP) to UIDAI’s Central Identities Data Repository, which answers only “yes” or “no” — it does not return the person’s data. **e-KYC** goes a step further: with the person’s consent, UIDAI shares their name, address, photo and date of birth with a bank or telecom firm, letting them open an account in minutes without paper documents. **Offline verification** using signed QR codes or XML files lets people prove identity without online authentication.',
        'To reduce misuse of the number itself, UIDAI introduced a **Virtual ID** (a temporary, revocable 16-digit number) and **masked Aadhaar** (showing only the last four digits) around 2018, and limits which agencies may store Aadhaar numbers. Face authentication has grown rapidly in the 2020s, since fingerprints of manual labourers and the elderly often fail to match.'
      ]
    },
    {
      h: 'History and the courts',
      p: [
        'UIDAI was created by executive notification in **January 2009** as an attached office of the Planning Commission, and **Nandan Nilekani** was appointed chairman in July 2009. The first numbers were issued on **29 September 2010** in Tembhli, a tribal village in Maharashtra’s Nandurbar district. Enrolment proceeded at astonishing speed — reaching tens of crores within a few years — using thousands of private enrolment agencies.',
        'Aadhaar faced legal challenges from the start, because it was operating without a law and collecting biometric data. Over 2013–2015 the Supreme Court issued interim orders that Aadhaar should not be mandatory for welfare. While hearing the challenge, the Court referred the question of whether privacy is a fundamental right to a larger bench, which ruled in **August 2017** (*Puttaswamy*) that it is.',
        'The government passed the **Aadhaar (Targeted Delivery of Financial and Other Subsidies, Benefits and Services) Act** in **March 2016**, as a **money bill**, which meant the Rajya Sabha, where the government lacked a majority, could not block it — a choice that was itself challenged. In **September 2018**, a five-judge bench upheld the Act by **4–1**. The majority held that Aadhaar served a legitimate aim (targeted welfare) proportionately, and upheld mandatory linking of Aadhaar with **PAN** for income-tax filing. But it struck down **section 57**, which had allowed private companies to demand Aadhaar, and said it could not be made compulsory for bank accounts, mobile SIMs or school admissions. Justice **D.Y. Chandrachud** dissented, holding the entire Act unconstitutional, including because it was wrongly passed as a money bill.',
        'Parliament then passed the **Aadhaar and Other Laws (Amendment) Act, 2019**, which allowed **voluntary** use of Aadhaar for KYC by banks and telecom companies, with offline verification options and penalties for misuse.'
      ]
    },
    {
      h: 'Direct benefit transfer: how money reaches people',
      p: [
        '**Direct benefit transfer (DBT)** means paying subsidies and benefits — in cash or in kind — directly to identified beneficiaries rather than through intermediaries or price subsidies. It was launched on **1 January 2013** in a set of pilot districts (initially about 20) for scholarships and some pensions, and greatly expanded after 2014. A **DBT Mission** coordinates schemes across ministries.',
        'The plumbing relies on the **JAM trinity**: **J**an Dhan bank accounts (from August 2014) so every household has an account; **A**adhaar to identify beneficiaries uniquely and link them to their accounts; and **M**obile phones for alerts and access. Payments flow through the **Aadhaar Payments Bridge System (APBS)**, run by NPCI, which routes money to whichever bank account is linked (“seeded”) to a beneficiary’s Aadhaar number, so the government does not need to know account numbers. To withdraw cash in villages without bank branches, people can use the **Aadhaar-enabled Payment System (AePS)** at a local banking correspondent’s micro-ATM, authenticating with a fingerprint.',
        'Flagship examples include **PAHAL** (the LPG subsidy, credited to bank accounts and launched in 54 districts in November 2014 and nationwide from 1 January 2015), MGNREGA wages, pensions, scholarships, fertiliser subsidy (paid to companies after Aadhaar-authenticated sales at point-of-sale machines), and **PM-KISAN** (February 2019), which pays eligible landholding farmer families ₹6,000 a year in instalments. For food grain under the National Food Security Act, Aadhaar-based authentication at **ePoS machines** in ration shops verifies the beneficiary before grain is handed over, and **One Nation One Ration Card** (rolled out from about 2019) lets migrants draw rations anywhere in India.',
        'The scale is enormous: DBT now covers hundreds of schemes across dozens of ministries, and cumulative transfers through DBT amount to tens of lakh crore rupees since 2013. The government has claimed cumulative “savings” of several lakh crore rupees, largely from removing duplicate, fake and ineligible beneficiaries.'
      ]
    },
    {
      h: 'The debates: exclusion, savings, privacy and security',
      p: [
        '**Exclusion errors.** Biometric authentication fails for some people — manual labourers with worn fingerprints, the elderly, people with disabilities — and in places with poor connectivity. Making authentication mandatory for rations has led to people being denied food. The death of 11-year-old **Santoshi Kumari** in Jharkhand’s Simdega district in September 2017, after her family’s ration card was reportedly cancelled for not being linked to Aadhaar, became a national symbol of this risk. Later, making Aadhaar-based payment mandatory for MGNREGA wages from January 2024 was criticised by researchers for excluding workers whose accounts were not correctly linked. The government has responded with exception-handling rules, face authentication and OTP alternatives, but critics argue that the burden falls on the poorest.',
        '**How big are the savings?** Researchers have questioned some official savings figures — for example, arguing that part of the LPG “savings” came from lower global oil prices rather than from removing fake connections, and that removing names from lists does not prove they were fake. Supporters point to independent studies showing reduced leakages in programmes such as LPG and the public distribution system in states with good implementation.',
        '**Privacy and surveillance.** Critics, including the dissent in the 2018 judgment, worry that a single number linked to bank accounts, phones, tax, health and welfare databases makes it easy to profile and track citizens. The **DPDP Act, 2023** now governs personal data, but government processing has broad exemptions. **Security** concerns arise from repeated reports of Aadhaar numbers and demographic data exposed through poorly secured government websites and third-party databases, though UIDAI says its core biometric database has never been breached.',
        '**Aadhaar and other linkages.** Successive governments have pushed linkages — PAN, voter ID (voluntary under a 2021 law), bank accounts, and many state schemes — prompting debate about where voluntary ends and coercion begins.'
      ]
    },
    {
      h: 'How India compares',
      p: [
        'Many countries have national ID systems: **Estonia**’s digital ID card is a model for online public services; **Pakistan**’s NADRA database underpins its Benazir Income Support Programme; **Peru** and **Thailand** have long-standing national IDs. What makes Aadhaar unusual is its **scale** (well over a billion people), its use of **multi-modal biometrics** for de-duplication, and its role as open infrastructure that banks, telecoms and payment systems can plug into.',
        'Cash-transfer programmes are common worldwide, most famously **Brazil’s Bolsa Família** (2003) and **Mexico’s Progresa/Oportunidades** (1997), which pay families conditionally on children’s schooling and health check-ups. India’s DBT is less about conditional cash transfers and more about modernising the delivery of existing subsidies. The open-source **MOSIP** platform, developed at IIIT Bangalore and inspired by Aadhaar, has been adopted by several countries, as India promotes digital public infrastructure abroad.'
      ]
    }
  ],
  timeline: [
    { d: '2009-01', e: 'UIDAI is constituted as an attached office of the Planning Commission.' },
    { d: '2009-07', e: 'Nandan Nilekani is appointed UIDAI chairman.' },
    { d: '2010-09', e: 'The first Aadhaar numbers are issued in Tembhli village, Maharashtra.' },
    { d: '2013-01', e: 'Direct benefit transfer is launched in selected districts.' },
    { d: '2014-08', e: 'Pradhan Mantri Jan Dhan Yojana starts, providing accounts to receive transfers.' },
    { d: '2015-01', e: 'The PAHAL LPG direct-subsidy scheme is rolled out nationwide.' },
    { d: '2015-08', e: 'Guinness World Records recognises PAHAL as the world’s largest cash-transfer programme.' },
    { d: '2016-03', e: 'Parliament passes the Aadhaar Act as a money bill.' },
    { d: '2017-08', e: 'The Supreme Court declares privacy a fundamental right in the Puttaswamy case.' },
    { d: '2018-09', e: 'The Supreme Court upholds the Aadhaar Act 4–1 but strikes down compulsory private use.' },
    { d: '2019-02', e: 'PM-KISAN is launched, paying ₹6,000 a year to eligible farmer families.' },
    { d: '2019-07', e: 'The Aadhaar and Other Laws (Amendment) Act (in force from 24 July 2019) permits voluntary Aadhaar-based KYC by banks and telecoms.' },
    { d: '2024-01', e: 'Aadhaar-based payment (APBS) becomes mandatory for MGNREGA wages from 1 January 2024.' }
  ],
  openQuestions: [
    'How can authentication failures be prevented from denying food and pensions to the most vulnerable?',
    'How large are the true fiscal savings from DBT, as measured by independent evaluations rather than official estimates?',
    'Is the money-bill route used for the Aadhaar Act constitutionally valid, given later Supreme Court references on money bills?',
    'Will the DPDP Act’s government exemptions provide enough protection against profiling using Aadhaar-linked databases?',
    'Can face authentication and offline verification make Aadhaar more inclusive without weakening security?'
  ],
  furtherReading: [
    { t: 'Unique Identification Authority of India (UIDAI)', u: 'https://uidai.gov.in/', k: 'gov' },
    { t: 'DBT Bharat — Direct Benefit Transfer portal', u: 'https://dbtbharat.gov.in/', k: 'gov', unverified: true },
    { t: 'Aadhaar — Wikipedia', u: 'https://en.wikipedia.org/wiki/Aadhaar', k: 'wiki', unverified: true },
    { t: 'MOSIP — Modular Open Source Identity Platform', u: 'https://www.mosip.io/', k: 'official', unverified: true }
  ],
  sources: [
    { t: 'Unique Identification Authority of India (UIDAI)', u: 'https://uidai.gov.in/', k: 'gov' },
    { t: 'DBT Bharat — Direct Benefit Transfer Mission', u: 'https://dbtbharat.gov.in/', k: 'gov', unverified: true },
    { t: 'Aadhaar — Wikipedia', u: 'https://en.wikipedia.org/wiki/Aadhaar', k: 'wiki', unverified: true },
    { t: 'Direct Benefit Transfer — Wikipedia', u: 'https://en.wikipedia.org/wiki/Direct_Benefit_Transfer', k: 'wiki', unverified: true },
    { t: 'PM-KISAN official portal', u: 'https://pmkisan.gov.in/', k: 'gov', unverified: true },
    { t: 'National Payments Corporation of India', u: 'https://www.npci.org.in/', k: 'official', unverified: true },
    { t: 'Press Information Bureau, Government of India', u: 'https://pib.gov.in/', k: 'gov' },
    { t: 'About UIDAI', u: 'https://uidai.gov.in/en/about-uidai/unique-identification-authority-of-india', k: 'gov' },
    { t: 'PaHaL – Direct Benefit Transfer Scheme for LPG (Ministry of Petroleum and Natural Gas)', u: 'https://mopng.gov.in/marketing/pahal', k: 'gov' }
  ],
  tags: ['Aadhaar', 'welfare', 'DBT', 'digital identity', 'UIDAI', 'JAM'],
  related: ['upi-india-stack', 'dpdp-act-2023', 'household-savings-india'],
  updated: '2026-12'
});
