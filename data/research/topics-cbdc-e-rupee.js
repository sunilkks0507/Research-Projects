/* data/research/topics-cbdc-e-rupee.js — collection: topics */
window.SITE.topics.push({
  id: 'cbdc-e-rupee',
  title: 'Central bank digital currencies and the e-rupee',
  area: 'finance',
  confidence: 'medium',
  checked: '2026-12',
  summary: 'A central bank digital currency (CBDC) is money issued directly by a central bank in digital form — like a banknote that lives in a phone wallet instead of a purse. India’s Reserve Bank has been piloting the e-rupee (e₹) since late 2022, and this explainer covers how it works, why central banks want CBDCs, how it differs from UPI and crypto, and the open questions about privacy and banking.',
  keyFacts: [
    'The Union Budget of 1 February 2022 announced a digital rupee to be issued by the RBI, and the RBI Act was amended that year to allow currency in digital form.',
    'The RBI published its Concept Note on CBDC on 7 October 2022.',
    'The wholesale e-rupee (e₹-W) pilot began on 1 November 2022 for settling secondary-market trades in government securities, with nine banks.',
    'The retail e-rupee (e₹-R) pilot began on 1 December 2022 within a closed user group in four cities — Mumbai, New Delhi, Bengaluru and Bhubaneswar — with a first group of the eight banks identified for it, and later expanded to more banks and cities.',
    'The retail e-rupee is token-based, does not pay interest, and is distributed through banks (and later some non-bank payment firms) in a two-tier model.',
    'Retail e-rupee wallets were made interoperable with UPI QR codes from 2023, and offline and “programmable” features were added in later pilots.',
    'The Bahamas’ Sand Dollar (20 October 2020) was the first nationwide CBDC; Nigeria’s eNaira followed on 25 October 2021.',
    'Trackers such as the Atlantic Council’s count well over 100 countries (about 130 or more), representing about 98% of world GDP, as exploring a CBDC.',
    'A US presidential executive order of 23 January 2025 (EO 14178) barred federal agencies from any action to establish, issue or promote a CBDC in the United States.'
  ],
  sections: [
    {
      h: 'What a CBDC is — and what it is not',
      p: [
        'Most money you use is not issued by the central bank at all. When your salary sits in a bank account, that balance is a **deposit** — a promise by your bank to pay you. Only two forms of money are direct liabilities of the Reserve Bank of India: **cash** (banknotes and coins) held by the public, and **reserves** that banks keep in their accounts at the RBI. A **central bank digital currency** is a third form: a digital claim directly on the central bank, usable by the public (a *retail* CBDC) or by banks and financial institutions (a *wholesale* CBDC).',
        'A CBDC is not a **cryptocurrency**. Bitcoin and similar assets are issued by no one, have no legal-tender status in India and swing wildly in price. A CBDC is the rupee itself, always worth exactly one rupee, issued and controlled by the central bank. Nor is it a **stablecoin**, which is a private token (such as USDT or USDC) that tries to hold its value by holding reserves of dollars or bonds. And it is not **UPI**: UPI is a way of moving bank deposits between accounts; the e-rupee is a different kind of money that can itself be moved.',
        'The simplest mental picture: the retail e-rupee is a **digital banknote**. It comes in denominations, sits in a wallet on your phone, and when you pay someone the token moves from your wallet to theirs. Like cash, it earns no interest.',
        'A side-by-side example makes the difference concrete. When Ravi pays a vegetable seller ₹120 by **UPI**, his bank reduces his deposit balance and the seller’s bank increases hers; both balances are promises by commercial banks, and the banks settle with each other later through their accounts at the RBI. When Ravi pays ₹120 in **e-rupee**, tokens worth ₹120 move from his wallet to the seller’s wallet; what she receives is a direct claim on the RBI, just as if he had handed over a ₹100 note and a ₹20 note. If a commercial bank failed, deposits above the ₹5 lakh insurance limit would be at risk, but e-rupee tokens — like cash — would not be, because they are not the bank’s liability. For everyday shoppers the two feel similar on screen; the difference lies in who owes the money.'
      ]
    },
    {
      h: 'Why central banks are interested',
      p: [
        'Different central banks give different reasons. In countries where cash use is falling fast, such as Sweden, the worry is that the public could lose access to central-bank money altogether, leaving payments entirely in private hands. In others, the aim is financial inclusion — reaching people without bank accounts — or cheaper, more resilient payments. Several central banks have also been motivated by the rise of private digital money: Facebook’s proposed *Libra* stablecoin in 2019 alarmed regulators worldwide, and the spread of crypto and dollar stablecoins raises fears of “digital dollarisation” in smaller economies.',
        'For India the RBI’s Concept Note listed goals such as reducing the cost of printing, storing and transporting cash; supporting competition and innovation in payments; making cross-border payments faster and cheaper; and giving the public a safe, central-bank-backed digital alternative to private virtual currencies. The RBI has repeatedly argued that a CBDC offers the benefits people seek in crypto without the risks.',
        '**Wholesale** CBDCs attract a different interest: settling large interbank, securities and cross-border transactions on new platforms, potentially with instant “delivery versus payment” — the security and the money change hands at the same moment. Multinational experiments led by the Bank for International Settlements (BIS) have tested this.'
      ]
    },
    {
      h: 'How India’s e-rupee works',
      p: [
        'India uses a **two-tier** (or “intermediated”) model. The RBI creates e-rupee tokens and distributes them to participating banks; the banks distribute them to customers through e-rupee wallet apps and handle customer onboarding, know-your-customer (KYC) checks and grievances. The RBI does not hold individual customer accounts. When you load ₹2,000 into your e-rupee wallet, your bank debits your savings account and gives you ₹2,000 worth of tokens; when you “unload”, the reverse happens.',
        'The retail e-rupee is **token-based**: payment is validated by checking the token itself rather than by debiting one account and crediting another, which is how it can mimic cash. It is **non-interest bearing**, partly to avoid people moving their savings out of bank deposits. Wallets can pay a person (P2P) or a merchant (P2M). From 2023, e-rupee wallets could scan existing **UPI QR codes**, so a shopkeeper did not need special equipment.',
        'Later pilots tested features that cash cannot offer. **Programmability** lets money be restricted to a purpose — for example, a government subsidy that can only be spent on farm inputs, or a company expense allowance that can only be spent on travel. **Offline payments**, using technologies such as near-field communication, aim to work in areas with weak connectivity. The RBI later allowed selected non-bank payment firms to offer e-rupee wallets; fintechs such as MobiKwik and Cred had approval by early 2025.',
        'The **wholesale** pilot, which began in November 2022, settled trades in government bonds between banks using e-rupee, and was later extended to other interbank uses such as the call money market.'
      ]
    },
    {
      h: 'How the pilot has gone',
      p: [
        'Adoption has been modest. Ordinary users already have UPI, which is free, instant and accepted almost everywhere, so there has been little reason for most people to load money into a separate wallet. On 27 December 2023 the e-rupee crossed the RBI’s target of **one million retail transactions in a day**, but Reuters and others reported that this was helped by banks paying part of employees’ salaries in e-rupee and offering incentives, and daily volumes fell back sharply afterwards. The value of e-rupee in circulation has stayed a tiny fraction of the cash in circulation, which is measured in tens of lakh crore rupees.',
        'Supporters say that judging the e-rupee by its early usage misses the point: it is infrastructure, like a new road built before traffic arrives, and its value may come from programmable government payments, offline use, cross-border settlement and resilience if private systems fail. Sceptics ask whether India needs a retail CBDC at all, given UPI’s success, and whether the benefits justify the cost and privacy risk.'
      ]
    },
    {
      h: 'The big design trade-offs',
      p: [
        '**Bank disintermediation.** If people could hold unlimited, risk-free central-bank money digitally, they might pull deposits out of banks — especially during a scare — reducing banks’ ability to lend and making bank runs faster. Designers respond with holding limits (the European Central Bank has discussed a cap of a few thousand euros per person for a digital euro), zero interest, and two-tier distribution through banks.',
        '**Privacy.** Cash is anonymous; most digital payments are not. A CBDC could, in principle, let a central bank or government see every transaction. The RBI’s Concept Note discussed preserving cash-like anonymity for small-value payments, but the final rules are still evolving. Privacy is the main political objection in the United States, where it fed into the 2025 executive order against a CBDC.',
        '**Programmability versus fungibility.** Money that can be restricted is useful for subsidies but raises worries about money with an expiry date or spending controls. Most central banks, including the RBI, describe programmability as optional and purpose-specific rather than a feature of all e-rupees.',
        '**Cyber-security and resilience.** A CBDC must work during power and network outages and resist hacking; a failure would damage trust in the central bank itself.'
      ]
    },
    {
      h: 'The global picture',
      p: [
        'The **Bahamas** launched the Sand Dollar nationwide on 20 October 2020. **Nigeria** launched the eNaira on 25 October 2021 and **Jamaica** later launched its JAM-DEX, but take-up in all three has been low. **China**’s digital renminbi (e-CNY), piloted since around 2020, is by far the largest experiment, used in many cities and at the 2022 Beijing Winter Olympics, though it still accounts for a small share of Chinese payments, which are dominated by Alipay and WeChat Pay.',
        'The **European Central Bank** moved its digital euro project into a “preparation phase” in late 2023, while EU lawmakers debated the necessary legislation. **Sweden**’s e-krona project has run since 2017 without a launch decision. The **Bank of England** has consulted on a possible “digital pound”. In the **United States**, the political tide turned against a retail CBDC, culminating in the January 2025 executive order, even as the country passed rules for private dollar stablecoins.',
        'On cross-border payments, the BIS-backed **Project mBridge** connected the central banks of China, Hong Kong, Thailand and the UAE (Saudi Arabia later joined) on a shared wholesale CBDC platform; the BIS stepped back from it in October 2024. The RBI has also explored linking its CBDC and fast-payment systems with other countries, though for now India’s cross-border efforts have relied mainly on linking **UPI** with foreign fast-payment systems.'
      ]
    }
  ],
  timeline: [
    { d: '2017', e: 'Sweden’s Riksbank begins its e-krona project, one of the first major CBDC studies.' },
    { d: '2019-06', e: 'Facebook announces the Libra stablecoin, prompting central banks worldwide to accelerate CBDC work.' },
    { d: '2020-10', e: 'The Bahamas launches the Sand Dollar, the first nationwide CBDC.' },
    { d: '2021-10', e: 'Nigeria launches the eNaira.' },
    { d: '2022-02', e: 'India’s Union Budget announces a digital rupee to be issued by the RBI.' },
    { d: '2022-10', e: 'The RBI publishes its Concept Note on Central Bank Digital Currency.' },
    { d: '2022-11', e: 'Wholesale e-rupee pilot begins for government-securities settlement.' },
    { d: '2022-12', e: 'Retail e-rupee pilot begins in four cities with a first group of banks.' },
    { d: '2023', e: 'Retail e-rupee wallets become interoperable with UPI QR codes; the ECB moves the digital euro into a preparation phase.' },
    { d: '2023-12', e: 'The retail e-rupee pilot crosses one million transactions in a day (27 December), helped by bank salary payments.' },
    { d: '2024', e: 'The RBI moves to add programmability and offline payments to the pilot and opens e-rupee wallets to selected non-banks.' },
    { d: '2025-01', e: 'A US executive order (23 January) prohibits federal agencies from establishing, issuing or promoting a CBDC.' }
  ],
  openQuestions: [
    'With UPI already free and ubiquitous, what “killer use” will make ordinary Indians adopt the retail e-rupee?',
    'How much transaction privacy will e-rupee users get, and will it be written into law or only into RBI policy?',
    'Will programmable money be used narrowly (for subsidies) or creep into broader controls on how money is spent?',
    'Should the e-rupee ever pay interest or carry holding limits to protect bank deposits?',
    'Will wholesale CBDCs become the backbone of cross-border payments, or will linked fast-payment systems and stablecoins win instead?'
  ],
  furtherReading: [
    { t: 'Central bank digital currency — Wikipedia', u: 'https://en.wikipedia.org/wiki/Central_bank_digital_currency', k: 'wiki', unverified: true },
    { t: 'Bank for International Settlements — CBDC topic page', u: 'https://www.bis.org/topic/cbdc.htm', k: 'official', unverified: true },
    { t: 'Atlantic Council — Central Bank Digital Currency Tracker', u: 'https://www.atlanticcouncil.org/cbdctracker/', k: 'dataset', unverified: true },
    { t: 'European Central Bank — Digital euro', u: 'https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html', k: 'official', unverified: true }
  ],
  sources: [
    { t: 'Reserve Bank of India', u: 'https://www.rbi.org.in/', k: 'official' },
    { t: 'Digital rupee — Wikipedia', u: 'https://en.wikipedia.org/wiki/Digital_rupee', k: 'wiki', unverified: true },
    { t: 'Central bank digital currency — Wikipedia', u: 'https://en.wikipedia.org/wiki/Central_bank_digital_currency', k: 'wiki', unverified: true },
    { t: 'Digital renminbi — Wikipedia', u: 'https://en.wikipedia.org/wiki/Digital_renminbi', k: 'wiki', unverified: true },
    { t: 'Bank for International Settlements — CBDC', u: 'https://www.bis.org/topic/cbdc.htm', k: 'official', unverified: true },
    { t: 'Press Information Bureau, Government of India', u: 'https://pib.gov.in/', k: 'gov' },
    { t: 'Operationalisation of Central Bank Digital Currency – Wholesale (e₹-W) Pilot — RBI press release', u: 'https://website.rbi.org.in/web/rbi/-/press-releases/operationalisation-of-central-bank-digital-currency-wholesale-e%E2%82%B9-w-pilot-54616', k: 'official' },
    { t: 'Digital Rupee factsheet — PIB, Ministry of Finance', u: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1882883', k: 'gov' },
    { t: 'Central Bank Digital Currency Tracker — Atlantic Council', u: 'https://www.atlanticcouncil.org/programs/geoeconomics-center/digital-currencies/', k: 'dataset' },
    { t: 'Strengthening American Leadership in Digital Financial Technology (EO 14178) — GovInfo', u: 'https://www.govinfo.gov/content/pkg/DCPD-202500169/html/DCPD-202500169.htm', k: 'gov' },
    { t: 'India’s E-Rupee Hits 1 Mn Daily Transactions In December — Inc42', u: 'https://inc42.com/buzz/indias-e-rupee-hits-1-mn-daily-transactions-in-december-report', k: 'news' }
  ],
  tags: ['CBDC', 'e-rupee', 'RBI', 'digital money', 'payments'],
  related: ['upi-india-stack', 'crypto-regulation-india', 'inflation-targeting-india'],
  updated: '2026-12'
});
