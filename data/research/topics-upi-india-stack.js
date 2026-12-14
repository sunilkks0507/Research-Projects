/* data/research/topics-upi-india-stack.js — collection: topics */
window.SITE.topics.push({
  id: 'upi-india-stack',
  title: 'UPI and India Stack',
  area: 'policy',
  summary: 'The Unified Payments Interface (UPI) lets anyone send money instantly from one bank account to another using just a phone and an ID like name@bank, and it has become the world’s largest real-time payment system by number of transactions. It sits on top of “India Stack” — a set of public digital building blocks for identity, payments and data sharing — and this explainer covers how UPI works, how it grew, who profits, and the debates about concentration, fraud and exporting the model.',
  keyFacts: [
    'UPI was built and is run by the National Payments Corporation of India (NPCI), a not-for-profit company set up in 2008 by banks under the guidance of the RBI and the Indian Banks’ Association.',
    'UPI was launched as a pilot with 21 member banks by RBI Governor Raghuram Rajan on 11 April 2016, and banks’ UPI apps reached the public from late August 2016.',
    'The government’s BHIM app launched on 30 December 2016, weeks after the November 2016 demonetisation.',
    'From 1 January 2020 the law barred any merchant discount rate (MDR) on UPI payments; a 2026 amendment narrowed the guaranteed fee-free zone to UPI payments of up to ₹2,000 (and RuPay debit cards), a change that has been challenged in the Supreme Court.',
    'UPI crossed 1 billion transactions in a month in late 2019 and 10 billion in a month in August 2023; it first topped 20 billion in August 2025 and reached a record of about 24.5 billion in August 2026.',
    'Two apps, PhonePe and Google Pay, together handle roughly 80% of UPI transactions (nearly 85% at the end of 2024, reported below 78% by late 2026); NPCI has proposed a 30% market-share cap per app but repeatedly postponed the deadline, currently 31 December 2026.',
    'UPI was linked with Singapore’s PayNow on 21 February 2023, India’s first cross-border real-time payment linkage; UPI-based payments are also accepted at merchants in a growing list of countries (NPCI International publishes the current list).',
    'India Stack’s layers include Aadhaar identity and e-KYC, UPI payments, DigiLocker documents, e-Sign, and the Account Aggregator data-sharing framework.'
  ],
  sections: [
    {
      h: 'What UPI is and why it was different',
      p: [
        'Before UPI, sending money in India meant cash, cheques, or bank transfers such as NEFT and RTGS that required the recipient’s account number and IFSC code. NPCI’s **IMPS** (2010) made transfers instant and available round the clock, but was still clumsy for everyday use. Mobile wallets such as Paytm grew quickly but were closed systems: money in a Paytm wallet could not easily be sent to a MobiKwik wallet.',
        'The **Unified Payments Interface** solved three problems at once. First, it is **interoperable**: any UPI app can pay any other UPI app, because all of them connect to the same NPCI switch and settle through banks. Second, it uses a simple **virtual payment address** (a UPI ID like *priya@okbank*) or a phone number or QR code instead of account details, so you can pay without revealing your bank account number. Third, it is **real-time** and runs 24×7, and allows both *push* payments (you send money) and *pull* requests (a merchant or friend requests money, and you approve).',
        'Security relies on **two-factor authentication**: your registered phone (device binding through your SIM) plus a **UPI PIN** that only you know. Money moves directly from your bank account to the recipient’s bank account; the app is only the interface. That is why UPI is sometimes described as “a payment protocol, not a product”.'
      ]
    },
    {
      h: 'How a UPI payment works, step by step',
      p: [
        'Suppose Priya pays ₹250 at a tea stall by scanning its QR code with her app. The app — a **third-party application provider (TPAP)** such as PhonePe or Google Pay, or a bank’s own app — sends the request through its **payment service provider (PSP) bank** to NPCI’s central UPI switch. NPCI looks up which bank holds the stall owner’s account, asks Priya’s bank to verify her UPI PIN and debit ₹250, then asks the stall owner’s bank to credit ₹250. Both sides get a confirmation within a few seconds.',
        'Behind the scenes, banks do not actually move money to each other for every single payment. NPCI calculates the net amounts each bank owes others over a settlement cycle, and the final **settlement** happens across banks’ accounts at the RBI several times a day. This design keeps transactions cheap and fast.',
        'Three layers of organisations are involved, and the distinction explains several policy debates. The **RBI** regulates payment systems under the Payment and Settlement Systems Act, 2007 and holds the settlement accounts. **NPCI** owns the rules and runs the central switch. **Banks** hold the money and the customer relationship, and every UPI app must work through at least one partner bank. A large app like PhonePe or Google Pay therefore never holds your money; it is a front-end that sends instructions. That is why rules such as transaction limits (generally ₹1 lakh per transaction, higher for some categories such as tax payments, hospitals and education), dispute resolution and data-storage requirements are set by the RBI and NPCI and apply equally to every app.',
        'Over time NPCI has added features: **UPI Lite** (2022) for small payments from an on-device balance without a PIN for each payment; **UPI 123PAY** (2022) for feature phones without internet; **RuPay credit cards on UPI** (2022) and **pre-sanctioned credit lines** on UPI (2023); **UPI AutoPay** mandates for recurring payments such as SIPs and subscriptions; and conversational and voice payments in Indian languages.'
      ]
    },
    {
      h: 'From launch to the world’s largest real-time payment system',
      p: [
        'UPI was launched as a pilot in April 2016 and opened to the public in August 2016, but growth was slow until **demonetisation** on 8 November 2016 suddenly withdrew about 86% of cash by value. The government launched the **BHIM** app in December 2016 and promoted digital payments heavily. In September 2017 Google launched **Tez** (renamed Google Pay in 2018), and Walmart-owned **PhonePe**, Paytm and later WhatsApp Pay (approved in 2020) turned UPI into a mass-market consumer product.',
        'Two further shifts powered UPI’s explosion. Cheap smartphones and the price war in mobile data after Reliance Jio’s launch in 2016 put internet-connected phones in hundreds of millions of hands. And the **static QR code** — a printed sticker that any small shop can display for free — let even street vendors accept digital payments without card machines. COVID-19 then made contactless payments a habit.',
        'The numbers tell the story: about 1 billion transactions a month in late 2019, 10 billion a month by August 2023, and more than 20 billion a month from August 2025 (worth about ₹25 lakh crore that month), rising to about 24.5 billion in August 2026. Industry studies estimated that India accounted for nearly half of all real-time payment transactions worldwide by the early 2020s. Most UPI payments are small — a few hundred rupees — showing that UPI has displaced cash for daily purchases, not just replaced bank transfers.'
      ]
    },
    {
      h: 'India Stack: the building blocks underneath',
      p: [
        '**India Stack** is the informal name, popularised by the volunteer think tank iSPIRT, for a set of open, government-backed digital systems that anyone can build on — often called **digital public infrastructure (DPI)**. The idea is that the state provides shared rails, and private and public organisations build services on top, much as roads support many businesses.',
        'The main layers are: a **presence-less identity layer** — Aadhaar, with online authentication and **e-KYC**, which lets banks open accounts in minutes; a **cashless layer** — UPI, along with older NPCI systems like IMPS, the Aadhaar-enabled Payment System and RuPay; a **paperless layer** — **DigiLocker** (2015) for official documents such as driving licences and marksheets, and **e-Sign** for legally valid electronic signatures; and a **consent layer** — the **Account Aggregator** framework, licensed by the RBI from 2016 and live from 2021, which lets you share your financial data (bank statements, investments) with a lender or adviser only with your explicit, revocable digital consent.',
        'Newer projects extend the approach to other sectors: the **Open Network for Digital Commerce (ONDC)** for online shopping, the **Ayushman Bharat Digital Mission** for health records, and the **Unified Lending Interface** for credit. India has promoted DPI internationally, notably during its **G20 presidency in 2023**, and supported open-source platforms such as **MOSIP** for digital ID.'
      ]
    },
    {
      h: 'Who pays for UPI? The business-model debate',
      p: [
        'From **1 January 2020**, using amendments made in 2019 to Section 10A of the Payment and Settlement Systems Act and Section 269SU of the Income-tax Act, the government barred any **merchant discount rate (MDR)** — the fee merchants usually pay on card payments — on UPI and RuPay debit card transactions. That made UPI free for both customers and merchants, a key reason for its spread. But banks, NPCI and apps still bear costs for running systems, handling fraud and complaints. The government has partly compensated through an **incentive scheme** for small-value person-to-merchant UPI payments, budgeted at a few thousand crore rupees a year at its peak, then reduced.',
        'Payment apps say zero MDR makes UPI unprofitable on its own; they earn instead from adjacent businesses like lending, insurance and advertising, and from the small interchange fee NPCI allowed in 2023 on merchant payments made through prepaid wallets (not from bank accounts). Large merchants could arguably afford a small fee, and the industry long lobbied for MDR on larger payments. In 2026 Parliament amended Section 10A so that the government can notify which payments stay charge-free; the resulting notification guarantees zero fees only for UPI payments of up to ₹2,000 and RuPay debit cards, opening the door to fees on larger merchant payments. The change has been challenged in the Supreme Court, and details may still shift — check NPCI and RBI for the current position.'
      ]
    },
    {
      h: 'Concerns, debates and comparisons',
      p: [
        '**Concentration.** PhonePe and Google Pay together process roughly 80% of UPI volume — both foreign-owned. A system failure at one of them could disrupt a large share of payments. NPCI proposed in 2020 to cap any app at 30% of transactions, but has repeatedly extended the deadline (most recently, in December 2024, to 31 December 2026) because enforcing it could disrupt users; reports in December 2026 suggested a further extension was likely. Paytm’s share fell sharply after the RBI acted against **Paytm Payments Bank** in early 2024.',
        '**Fraud and outages.** Fast, irreversible payments are attractive to fraudsters, who trick users into approving pull requests or sharing PINs, or impersonate officials. Reported digital-payment frauds have risen with volumes, though the fraud rate per transaction is low. NPCI and banks have added features like device binding, transaction limits and alerts. Occasional outages, such as several in 2025, show how much the economy now depends on a single system.',
        '**Exporting the model.** UPI has been linked to Singapore’s **PayNow** (2023) and is accepted in a growing list of countries. NPCI International works with central banks to build UPI-like systems abroad. Other countries have built similar systems: **Brazil’s Pix**, launched by its central bank in November 2020, spread even faster in its early years; the UK has had Faster Payments since 2008; the US Federal Reserve launched **FedNow** in July 2023. India’s distinctive feature is the combination of public rails, private apps, zero fees and a layered stack of identity and data infrastructure.'
      ]
    }
  ],
  timeline: [
    { d: '2008-12', e: 'NPCI is incorporated as a not-for-profit umbrella body for retail payments.' },
    { d: '2010', e: 'NPCI launches IMPS for instant 24×7 interbank transfers; Aadhaar numbers start being issued.' },
    { d: '2012', e: 'RuPay, India’s domestic card network, is launched by NPCI.' },
    { d: '2014-08', e: 'Pradhan Mantri Jan Dhan Yojana starts opening bank accounts for the unbanked.' },
    { d: '2015-07', e: 'Digital India programme and DigiLocker are launched.' },
    { d: '2016-04', e: 'UPI pilot is launched with 21 member banks by RBI Governor Raghuram Rajan (11 April).' },
    { d: '2016-08', e: 'Banks’ UPI apps become available to customers from 25 August.' },
    { d: '2016-11', e: 'Demonetisation of ₹500 and ₹1,000 notes accelerates digital payments.' },
    { d: '2016-12', e: 'The government launches the BHIM UPI app.' },
    { d: '2020-01', e: 'Zero merchant discount rate on UPI and RuPay debit card payments takes effect.' },
    { d: '2023-02', e: 'UPI is linked with Singapore’s PayNow for cross-border transfers.' },
    { d: '2023-08', e: 'UPI crosses 10 billion transactions in a single month.' },
    { d: '2025-08', e: 'UPI tops 20 billion transactions in a month for the first time.' },
    { d: '2026-08', e: 'Amended law limits the guaranteed zero-MDR rule to UPI payments of up to ₹2,000 and RuPay debit cards.' }
  ],
  openQuestions: [
    'Can UPI stay free for users and merchants in the long run, and who should pay for its infrastructure?',
    'Will NPCI ever enforce the 30% market-share cap, and would doing so improve resilience or merely disrupt users?',
    'How can fraud be reduced without slowing down the instant, frictionless experience that made UPI popular?',
    'Will UPI-style systems and cross-border linkages make a serious dent in card networks and correspondent banking worldwide?',
    'How should consent-based data-sharing systems such as Account Aggregators interact with the DPDP Act’s privacy rules?'
  ],
  furtherReading: [
    { t: 'National Payments Corporation of India', u: 'https://www.npci.org.in/', k: 'official' },
    { t: 'India Stack', u: 'https://indiastack.org/', k: 'official' },
    { t: 'Unified Payments Interface — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface', k: 'wiki' },
    { t: 'Pix (payment system) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Pix_(payment_system)', k: 'wiki' }
  ],
  sources: [
    { t: 'National Payments Corporation of India', u: 'https://www.npci.org.in/', k: 'official' },
    { t: 'Unified Payments Interface — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface', k: 'wiki' },
    { t: 'India Stack — Wikipedia', u: 'https://en.wikipedia.org/wiki/India_Stack', k: 'wiki', unverified: true },
    { t: 'National Payments Corporation of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Payments_Corporation_of_India', k: 'wiki', unverified: true },
    { t: 'Reserve Bank of India', u: 'https://www.rbi.org.in/', k: 'official' },
    { t: 'Press Information Bureau, Government of India', u: 'https://pib.gov.in/', k: 'gov' },
    { t: 'UPI launch press release, 11 April 2016 — NPCI', u: 'https://www.npci.org.in/PDF/npci/press-releases/2016/UPI_Launch_Press_Release_April_11_2016.pdf', k: 'official' },
    { t: 'Launch of real-time payments between Singapore and India — MAS', u: 'https://www.mas.gov.sg/news/media-releases/2023/launch-of-real-time-payments-between-singapore-and-india', k: 'gov' },
    { t: 'NPCI extends 30% UPI market share cap deadline to December 2026 — Business Today', u: 'https://www.businesstoday.in/amp/tech-today/news/story/npci-extends-30-upi-market-share-cap-deadline-on-3rd-party-apps-to-december-2026-459171-2024-12-31', k: 'news' },
    { t: 'BHIM — Wikipedia', u: 'https://en.wikipedia.org/wiki/BHIM', k: 'wiki' }
  ],
  tags: ['UPI', 'NPCI', 'payments', 'digital public infrastructure', 'India Stack', 'fintech'],
  related: ['aadhaar-dbt', 'cbdc-e-rupee', 'dpdp-act-2023'],
  updated: '2026-12',
  confidence: 'medium',
  checked: '2026-12'
});
