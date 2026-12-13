/* data/markets/cases-1.js — collection: cases (scams & crises) */
window.SITE.cases.push(
  {
    id: 'securities-scam-1992',
    title: 'The 1992 securities scam (Harshad Mehta)',
    year: 1992,
    amount: '≈ ₹4,000–5,000 crore (estimates vary)',
    summary: 'Broker Harshad Mehta and others exploited loopholes in banks’ government-securities trading to divert thousands of crores of bank money into shares, driving a spectacular bull run that crashed when the scheme was exposed in April 1992.',
    body: [
      'In the early 1990s banks had to hold a large share of their deposits in government securities, and they often lent to each other through **ready forward (repo)** deals — selling securities with a promise to buy them back later. These trades were settled through brokers and paper **bank receipts (BRs)**, documents saying that a bank had sold securities and would deliver them. Because settlement was slow and poorly checked, money and securities did not always move together.',
      'Mehta and others used this system to route bank funds into their own accounts for days or weeks at a time, sometimes backed by BRs from small banks that had no securities behind them. They used the money to buy shares such as ACC, pushing the Sensex from around 1,000 in early 1991 to roughly 4,500 by April 1992. Admirers called Mehta the "Big Bull".',
      'In April 1992 journalist Sucheta Dalal reported in The Times of India that State Bank of India was missing a large sum linked to Mehta. As banks demanded their money back, the scheme unravelled: share prices crashed, and several bank officials were implicated. An RBI committee (the Janakiraman Committee) and a Joint Parliamentary Committee investigated.',
      'Mehta was arrested by the CBI in November 1992 and faced dozens of criminal cases and civil suits. He was convicted in a handful of cases and died in custody in Thane at the end of 2001 while many cases were still pending. The scandal became one of the best-known stories in Indian finance and the subject of books, films and a popular web series.'
    ],
    outcome: 'Prosecutions of brokers and bank officials; SEBI’s new statutory powers were used to overhaul the market; reforms led to NSE, screen trading, depositories and tighter bank and money-market rules.',
    lessons: [
      'Weak settlement plumbing — paper receipts and delayed delivery — can be exploited at enormous scale.',
      'A rally driven by borrowed or diverted money can reverse brutally once the funding stops.',
      'Investigative journalism and independent regulators are an important check on market abuse.',
      'Many of today’s safeguards (screen trading, demat, clearing corporations) were direct responses to this scam.'
    ],
    tags: ['scam', 'harshad-mehta', 'banking', '1990s'],
    related: ['securities-scam-breaks-1992', 'sebi-act-1992', 'nse-screen-trading-1994', 'rbi'],
    sources: [
      { t: '1992 Indian stock market scam — Wikipedia', u: 'https://en.wikipedia.org/wiki/1992_Indian_stock_market_scam', k: 'wiki' },
      { t: 'Harshad Mehta — Wikipedia', u: 'https://en.wikipedia.org/wiki/Harshad_Mehta', k: 'wiki' },
      { t: 'Sucheta Dalal — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sucheta_Dalal', k: 'wiki', unverified: true }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'vanishing-companies-1990s',
    title: 'The vanishing companies of the 1990s',
    year: 1995,
    summary: 'After share-issue pricing was freed in 1992, a couple of hundred companies raised money from the public in the IPO boom of the mid-1990s and then could not be traced — the promoters had effectively disappeared with investors’ money.',
    body: [
      'Free pricing and an enthusiastic retail public made it easy to raise money in 1993–96. Many issues were small and backed by thin or misleading prospectuses; some came from "plantation" and similar schemes that promised unrealistic returns.',
      'Once the money was raised, a number of companies stopped filing reports, closed their registered offices and left investors holding worthless share certificates. In 1999 the Ministry of Corporate Affairs and SEBI set up a joint Coordination and Monitoring Committee, with regional task forces, to track such companies and their promoters, and published lists of "vanishing companies" — 238 companies from the 1992–2005 IPOs were identified at one point, though many were later traced and removed from the list.',
      'Recovery for investors was minimal. The episode is one reason why SEBI steadily tightened eligibility rules, disclosure standards and the role of merchant bankers (the investment bankers who manage share issues) for IPOs.'
    ],
    outcome: 'Promoters of some companies were prosecuted or barred; SEBI tightened IPO eligibility and disclosure rules; little money was recovered.',
    lessons: [
      'Freedom to raise money needs strong disclosure and due-diligence rules alongside it.',
      'An IPO is only as good as the business and people behind it — read the prospectus.',
      'Very small, unknown issues in a hot market carry the highest risk of fraud.'
    ],
    tags: ['scam', 'ipo', '1990s', 'retail-investors'],
    related: ['cci-abolished-1992', 'sebi'],
    sources: [
      { t: 'SEBI — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_and_Exchange_Board_of_India', k: 'wiki', unverified: true },
      { t: 'Ministry of Corporate Affairs — official site', u: 'https://www.mca.gov.in/', k: 'gov', unverified: true },
      { t: 'Vanishing Companies — Arthapedia (Indian Economic Service)', u: 'https://ies.gov.in/arthapedia/concept/vanishing-companies', k: 'gov' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'crb-capital-1997',
    title: 'CRB Capital Markets collapse',
    year: 1997,
    amount: '≈ ₹1,000 crore (estimates vary)',
    summary: 'The CRB group, led by C. R. Bhansali, grew rapidly by raising money through public deposits, a mutual fund and share issues, then collapsed in 1997 amid allegations that funds had been diverted and accounts manipulated.',
    body: [
      'CRB Capital Markets was a non-banking finance company (NBFC) that took fixed deposits from the public and was also active in merchant banking and the stock market. The group set up its own mutual fund and in the mid-1990s applied for a banking licence, which gave it an air of official respectability.',
      'In April 1997 interest cheques to depositors began bouncing, the RBI moved court to wind the company up, and investigations alleged that money from depositors and investors had been moved between group companies and used to support share prices. The CBI registered a case naming Bhansali and some State Bank of India officials; Bhansali and several associates were arrested and faced criminal proceedings that dragged on for years.',
      'The case showed that a group could be supervised piecemeal by several regulators — the RBI for deposits, SEBI for the mutual fund and market activity — without anyone seeing the whole picture.'
    ],
    outcome: 'Bhansali was arrested and prosecuted; the collapse came just as the amended RBI Act (1997) made registration with the RBI compulsory for NBFCs and gave the RBI power to seek their winding up — powers it used against CRB.',
    lessons: [
      'High deposit rates from lightly regulated companies usually mean high risk.',
      'Regulators need to share information when one group spans banking, funds and markets.',
      'Official licences in one area do not guarantee the safety of the whole group.'
    ],
    tags: ['scam', 'nbfc', 'deposits', '1990s'],
    related: ['crb-collapse-1997', 'rbi', 'sebi'],
    sources: [
      { t: 'Reserve Bank of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Reserve_Bank_of_India', k: 'wiki', unverified: true },
      { t: 'Reserve Bank of India — official site', u: 'https://www.rbi.org.in/', k: 'official' },
      { t: 'Non-banking financial institutions: summary of the recent amendments to the RBI Act — RBI', u: 'https://website.rbi.org.in/web/rbi/-/press-releases/non-banking-financial-institutions-summary-of-the-recent-amendments-to-the-rbi-act-18530', k: 'official' },
      { t: 'CBI frames charges against Bhansali, top SBI officials — Business Standard (1997)', u: 'https://www.business-standard.com/article/specials/cbi-frames-charges-against-bhansali-top-sbi-officials-197052101054_1.html', k: 'news' }
    ],
    checked: '2026-12'
  },
  {
    id: 'ketan-parekh-scam-2001',
    title: 'The Ketan Parekh scam',
    year: 2001,
    amount: 'Not precisely known; estimates of the bank and promoter funds involved vary widely',
    summary: 'Broker Ketan Parekh, using money from banks and corporate promoters, drove up a group of mainly technology, media and telecom shares (the "K-10" stocks) in the 1999–2000 boom; their crash in 2001 caused payment defaults and the collapse of a co-operative bank.',
    body: [
      'Parekh, a chartered accountant and broker, became the face of the late-1990s technology boom. Shares such as Zee Telefilms, HFCL, Global Trust Bank, DSQ Software and Pentamedia Graphics rose many times over. Much of the buying was allegedly financed with loans and pay orders from banks — notably Madhavpura Mercantile Co-operative Bank — and with funds from company promoters who wanted their share prices higher.',
      'As the global dot-com bubble deflated, a group of bear operators was said to have sold the K-10 shares heavily. After the Union Budget at the end of February 2001, the shares crashed, Parekh’s funding collapsed and payments failed. Madhavpura Mercantile Co-operative Bank could not meet its obligations, hurting depositors, and BSE president Anand Rathi resigned in March 2001 amid allegations that he had sought confidential surveillance data on brokers’ positions.',
      'A Joint Parliamentary Committee examined the scam. Parekh was arrested by the CBI on 30 March 2001, faced several criminal cases, and was barred by SEBI from the securities market for 14 years. In early 2025 SEBI passed a fresh interim order against him in an alleged front-running case.'
    ],
    outcome: 'Criminal cases and a 14-year SEBI ban for Parekh; the crisis hastened the end of the badla carry-forward system and the move to rolling settlement; tighter limits on bank lending to brokers.',
    lessons: [
      'A small group of "momentum" stocks rising on borrowed money is a classic warning sign.',
      'Co-operative banks lending to the stock market can turn a market crash into a depositor crisis.',
      'Settlement systems that allow endless carry-forward make manipulation easier.'
    ],
    tags: ['scam', 'ketan-parekh', 'dot-com', 'banking'],
    related: ['ketan-parekh-crash-2001', 'rolling-settlement-2001', 'sebi'],
    sources: [
      { t: 'Ketan Parekh — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ketan_Parekh', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'us64-crisis-2001',
    title: 'The UTI US-64 crisis',
    year: 2001,
    amount: 'Thousands of crores of government support (estimates vary)',
    summary: 'UTI’s flagship US-64 scheme bought back units at prices it set rather than at their true asset value; when that gap became unsustainable, UTI froze repurchases in July 2001 and the government had to bail out millions of small investors.',
    body: [
      'US-64 was India’s most popular investment product for decades. Unlike a modern mutual fund, it did not publish a daily **net asset value (NAV)** — the market value of its investments per unit — for buying and selling. Instead UTI announced sale and repurchase prices that rose steadily, and paid steady dividends, so investors treated it almost like a guaranteed deposit.',
      'Through the 1990s the scheme’s large equity holdings lost value, and it was paying out more than it earned. A first crisis in 1998 was handled with government support and a review committee. By 2001 the real value of each unit was far below the repurchase price, and UTI was also criticised for poor investment decisions, including in shares linked to the 2001 market scandal.',
      'On 2 July 2001 UTI suspended sales and repurchases of US-64 units for six months, causing panic among millions of unitholders. The government then announced partial guarantees for small holders, and in 2002–03 repealed the UTI Act and split UTI, placing US-64 and assured-return schemes in a government-backed undertaking (SUUTI). UTI’s leadership was replaced and its investment decisions were investigated, though the legal process took many years.'
    ],
    outcome: 'Government-funded rescue; UTI split into SUUTI and a SEBI-regulated UTI Mutual Fund (2003); all mutual funds brought under uniform NAV-based pricing and SEBI rules.',
    lessons: [
      'A fund’s price must reflect the real value of its assets; promised prices create hidden losses.',
      'No market-linked product is risk-free, however familiar or government-linked the sponsor.',
      'Regulatory exemptions (UTI was outside SEBI’s fund rules) can hide problems for years.'
    ],
    tags: ['uti', 'mutual-funds', 'crisis', 'bailout'],
    related: ['us64-freeze-2001', 'us64-launch-1964', 'uti-split-2003', 'uti'],
    sources: [
      { t: 'Unit Trust of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unit_Trust_of_India', k: 'wiki', unverified: true },
      { t: 'UTI Mutual Fund — official site', u: 'https://www.utimf.com/', k: 'official', unverified: true },
      { t: 'US-64 sale suspended for 6 months — Business Standard (2001)', u: 'https://www.business-standard.com/article/markets/us-64-sale-suspended-for-6-months-101070301044_1.html', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'ipo-scam-2005',
    title: 'The 2005 IPO allotment (demat) scam',
    year: 2005,
    summary: 'Investigations found that some operators had opened thousands of fictitious or benami demat accounts to apply for shares in hot IPOs, including Yes Bank and IDFC in 2005, cornering the portion reserved for small investors.',
    body: [
      'IPOs reserve a portion of shares for retail (small) investors, and when an issue is oversubscribed allotment is spread among many applicants. By applying through thousands of accounts in made-up or borrowed names, operators could capture a large share of the retail quota and sell the shares at a profit on listing day.',
      'SEBI’s orders (December 2005 for Yes Bank, January 2006 for IDFC, and a wider April 2006 order covering IPOs from 2003–05) found that money for these applications was funnelled through a small number of financiers, and that depository participants — notably Karvy’s — had opened tens of thousands of apparently benami accounts. SEBI barred two dozen key operators and over 80 financiers from the market, later ordered disgorgement of illegal gains (some of it modified on appeal), and also examined the role of the depositories.',
      'A key outcome was that SEBI soon made the PAN (Permanent Account Number) the compulsory identity number for all securities-market transactions, making it much harder to run multiple fake accounts.'
    ],
    outcome: 'SEBI orders including market bans, disgorgement of illegal gains and restrictions on intermediaries; PAN made mandatory for all market participants; stricter KYC by depository participants.',
    lessons: [
      'Rules that favour small investors invite abuse unless identity checks are strong.',
      'Depository participants are a key line of defence; weak KYC undermines the whole system.',
      'A unique identifier such as PAN makes manipulation through many accounts easier to detect.'
    ],
    tags: ['scam', 'ipo', 'kyc', 'demat'],
    related: ['nsdl', 'cdsl', 'kyc-kra-2011'],
    sources: [
      { t: 'Yes Bank — Wikipedia', u: 'https://en.wikipedia.org/wiki/Yes_Bank', k: 'wiki', unverified: true },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'Order in the matter of Yes Bank Ltd (IPO), December 2005 — SEBI', u: 'https://www.sebi.gov.in/enforcement/orders/dec-2005/order-in-the-matter-of-yes-bank-ltd_10488.html', k: 'official' },
      { t: 'In the matter of investigation into initial public offerings — SEBI', u: 'https://www.sebi.gov.in/enforcement/orders/nov-2006/in-the-matter-of-investigation-into-initial-public-offerings_15056.html', k: 'official' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'satyam-scandal-2009',
    title: 'The Satyam accounting fraud',
    year: 2009,
    amount: '≈ ₹7,000 crore of inflated cash and assets',
    summary: 'In January 2009 B. Ramalinga Raju confessed that Satyam Computer Services, one of India’s top IT companies, had inflated profits and overstated its assets by about ₹5,000 crore, mostly non-existent cash, for years — often called "India’s Enron".',
    body: [
      'Satyam was a respected, NYSE-listed outsourcing company. In December 2008 its board approved a plan to buy two companies linked to Raju’s family (Maytas Properties and Maytas Infra) for well over $1 billion; investor outrage forced the deal to be dropped within hours. Weeks later, on 7 January 2009, Raju wrote to the board admitting that the accounts had been falsified, explaining that the purchase had been a last attempt to fill the hole with real assets.',
      'Satyam’s share price collapsed by about three-quarters in a day. The government dissolved the board and appointed new directors, who ran an auction; Tech Mahindra won control in 2009, and the company later merged into Tech Mahindra.',
      'Raju, several family members and colleagues, and the company’s auditors from the PwC network were investigated. In April 2015 a special CBI court in Hyderabad convicted Raju, his brother and eight others, including two former Price Waterhouse auditors, and sentenced them to seven years in prison; appeals followed. SEBI passed separate orders requiring disgorgement and barring those involved from the market (Raju for 14 years, in 2014), and in January 2018 it barred Price Waterhouse firms from auditing listed companies for two years — a ban the Securities Appellate Tribunal later set aside.'
    ],
    outcome: 'Company rescued via sale to Tech Mahindra; criminal convictions in 2015 (subject to appeal); SEBI orders against promoters and auditors (the auditors’ ban was set aside on appeal); Companies Act 2013 tightened rules on audits, auditor rotation and independent directors.',
    lessons: [
      'Large, round, unexplained cash balances deserve scrutiny — check cash flows, not just reported profits.',
      'Auditors and independent directors are only as good as their independence and diligence.',
      'Related-party deals with promoter-linked firms are a major red flag.'
    ],
    tags: ['scam', 'corporate-governance', 'audit', 'accounting-fraud'],
    related: ['satyam-confession-2009', 'sebi'],
    sources: [
      { t: 'Satyam scandal — Wikipedia', u: 'https://en.wikipedia.org/wiki/Satyam_scandal', k: 'wiki', unverified: true },
      { t: 'B. Ramalinga Raju — Wikipedia', u: 'https://en.wikipedia.org/wiki/B._Ramalinga_Raju', k: 'wiki', unverified: true },
      { t: 'Ramalinga Raju — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ramalinga_Raju', k: 'wiki' },
      { t: 'SEBI bars Price Waterhouse from auditing listed firms for two years — Business Standard (Reuters)', u: 'https://www.business-standard.com/article/reuters/sebi-bars-price-waterhouse-from-auditing-listed-firms-for-two-years-118011100133_1.html', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'sahara-ofcd-case',
    title: 'Sahara’s OFCD case',
    year: 2012,
    amount: '≈ ₹24,000–25,000 crore raised (plus interest ordered)',
    summary: 'Two Sahara group companies raised about ₹24,000 crore from around three crore investors through optionally fully convertible debentures (OFCDs) without following public-issue rules; SEBI and then the Supreme Court ordered refunds, triggering a decade-long enforcement battle.',
    body: [
      'Between about 2008 and 2011, Sahara India Real Estate Corporation and Sahara Housing Investment Corporation sold OFCDs — debt instruments that could later be converted into shares — through a vast agent network, largely to small savers in smaller towns. Sahara argued these were private placements to people associated with the group, and therefore outside SEBI’s jurisdiction.',
      'SEBI disagreed, holding that an offer to more than 50 people is a public issue. In 2011 it ordered the two companies to refund the money; after appeals, on 31 August 2012 the Supreme Court upheld SEBI’s directions and ordered the money refunded, with 15% annual interest, through SEBI.',
      'Sahara said it had already repaid most investors directly, a claim the courts and SEBI did not accept without proof. Group chief Subrata Roy was ordered detained by the Supreme Court in February 2014 for failing to comply with its orders and spent more than two years in Tihar jail before being released on parole in 2016; he died in November 2023. Sahara deposited money with SEBI — the Sahara–SEBI refund account has grown to about ₹25,000 crore with interest — but SEBI received relatively few valid refund claims and had repaid only around ₹140 crore by 2023. Separately, from 2023 part of the money has been used to repay depositors of Sahara’s co-operative societies through a government refund portal.'
    ],
    outcome: 'Supreme Court-ordered refunds via SEBI; Subrata Roy jailed for contempt; large sums remain in a SEBI–Sahara refund account amid disputes over who the investors were.',
    lessons: [
      'Calling an offer "private" does not exempt it from public-issue rules if it is sold to the public at large.',
      'Agent-sold schemes promising safety and high returns to small savers need special caution.',
      'Winning in court is only half the battle; recovering and returning money can take many years.'
    ],
    tags: ['sahara', 'regulation', 'supreme-court', 'collective-investment'],
    related: ['sahara-supreme-court-2012', 'securities-laws-amendment-2014', 'sebi', 'sat'],
    sources: [
      { t: 'Sahara India Pariwar — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sahara_India_Pariwar', k: 'wiki', unverified: true },
      { t: 'Subrata Roy — Wikipedia', u: 'https://en.wikipedia.org/wiki/Subrata_Roy', k: 'wiki' },
      { t: 'Sebi’s refund to Sahara investors reach Rs 138.07 cr in 11 yrs — Business Standard', u: 'https://www.business-standard.com/amp/markets/news/sebi-s-refund-to-sahara-investors-reach-to-rs-138-07-cr-in-11-yrs-123080700537_1.html', k: 'news' },
      { t: 'Ministry of Cooperation — Sahara refunds (PIB)', u: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2241260', k: 'gov' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'nsel-scam-2013',
    title: 'The NSEL payment crisis',
    year: 2013,
    amount: '≈ ₹5,600 crore owed to about 13,000 traders',
    summary: 'The National Spot Exchange Ltd (NSEL), promoted by Jignesh Shah’s Financial Technologies group, offered "paired" buy-and-sell contracts that worked like fixed-return financing; in July 2013 it halted trading and could not pay investors, revealing that much of the stated commodity stock did not exist.',
    body: [
      'NSEL was meant to be an electronic spot market for commodities, exempted from forward-contract regulation on condition that contracts settled within 11 days. In practice, popular "paired contracts" let investors buy a commodity for short-term delivery and simultaneously sell it for longer-term delivery at a higher price, earning a near-fixed return of around 14–16% a year. Brokers marketed them widely to wealthy individuals.',
      'In July 2013 the government directed NSEL to stop launching new contracts, and it soon suspended most trading. Borrowers — the trading members on the selling side — failed to pay, and investigators found that warehouses meant to hold the commodities had far less stock than recorded.',
      'Investigations by the Economic Offences Wing of Mumbai police, the Enforcement Directorate and others followed, with charges against defaulting members, NSEL officials and some brokers. Jignesh Shah was arrested and later released on bail; the group, later renamed 63 moons technologies, has contested liability. Regulators and, in 2018, the NCLT declared Shah not "fit and proper"; a government-ordered merger of NSEL into its parent was struck down by the Supreme Court in 2019, though in 2022 the court upheld Maharashtra’s attachment of 63 moons’ properties, and efforts to recover money and settle with investors have continued for more than a decade.'
    ],
    outcome: 'Long-running criminal and civil proceedings; partial recoveries from defaulters; commodity regulation moved to SEBI in 2015.',
    lessons: [
      'A "fixed return" product on an exchange is still a loan to someone — check who the borrower is.',
      'Regulatory exemptions and grey zones are where risks pile up unseen.',
      'Physical collateral must be independently verified; warehouse receipts alone are not enough.'
    ],
    tags: ['scam', 'commodities', 'exchange', 'regulatory-gap'],
    related: ['nsel-default-2013', 'fmc-merger-2015', 'forward-markets-commission'],
    sources: [
      { t: 'National Spot Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Spot_Exchange', k: 'wiki', unverified: true },
      { t: 'Jignesh Shah — Wikipedia', u: 'https://en.wikipedia.org/wiki/Jignesh_Shah', k: 'wiki', unverified: true },
      { t: 'Supreme Court sets aside merger of 63 Moons Technologies with NSEL — BloombergQuint', u: 'https://www.bloombergquint.com/law-and-policy/supreme-court-sets-aside-merger-of-63-moon-technologies-with-nsel', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'nse-colocation-case',
    title: 'The NSE co-location case',
    year: 2015,
    amount: 'SEBI sought ≈ ₹625 crore disgorgement from NSE (2019)',
    summary: 'Investigations found that between about 2010 and 2014 some brokers using NSE’s co-location facility could get price data marginally ahead of others because of how NSE’s systems disseminated it; the case raised serious questions about exchange governance.',
    body: [
      'In co-location, trading firms rent server space inside the exchange’s data centre. NSE’s older system sent market data to connected servers one by one, in the order they logged in, over a TCP-based protocol. Whoever connected first — and reconnected to the least-loaded server — could receive data a fraction of a second earlier, which is valuable for high-frequency algorithmic trading.',
      'After whistleblower complaints in 2015, SEBI commissioned technical studies. In 2019 it found that NSE had not ensured fair and equal access, ordered NSE to disgorge about ₹625 crore with interest, restricted it from launching new products for a period, and acted against former senior officials and certain brokers, notably OPG Securities.',
      'NSE appealed. In January 2023 the Securities Appellate Tribunal set aside the ₹625 crore disgorgement, directing NSE instead to pay ₹100 crore for lack of due diligence; it also overturned the orders against former chiefs Chitra Ramkrishna and Ravi Narain and partly upheld the order against OPG Securities. SEBI appealed to the Supreme Court, which in 2026 reportedly disposed of the appeals after a settlement between SEBI and NSE. A related inquiry into governance under former managing director Chitra Ramkrishna — including revelations in 2022 that she had shared confidential information with an unidentified email correspondent — led to a SEBI order in February 2022 and her arrest by the CBI in March 2022, after her former adviser Anand Subramanian had been arrested. Some criminal and regulatory proceedings continued into the mid-2020s.'
    ],
    outcome: 'SEBI orders against NSE, former executives and some brokers, largely set aside or reduced on appeal; NSE moved to fairer data dissemination; its long-planned IPO was delayed for years.',
    lessons: [
      'Market infrastructure — not just traders — must be held to strict standards of fairness.',
      'In high-frequency markets, microseconds of advantage can be worth crores.',
      'Board oversight and technology audits matter as much at exchanges as at listed companies.'
    ],
    tags: ['nse', 'algo-trading', 'governance', 'co-location'],
    related: ['colocation-whistleblower-2015', 'nse', 'sat', 'sebi'],
    sources: [
      { t: 'National Stock Exchange of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Stock_Exchange_of_India', k: 'wiki', unverified: true },
      { t: 'Chitra Ramkrishna — Wikipedia', u: 'https://en.wikipedia.org/wiki/Chitra_Ramkrishna', k: 'wiki' },
      { t: 'SAT sets aside Rs 624 cr disgorgement case against NSE, former top brass — Business Standard', u: 'https://business-standard.com/article/markets/sat-sets-aside-rs-624-cr-disgorgement-case-against-nse-former-top-brass-123012300702_1.html', k: 'news' }
    ],
    checked: '2026-12'
  },
  {
    id: 'ilfs-crisis-2018',
    title: 'The IL&FS crisis',
    year: 2018,
    amount: '≈ ₹91,000 crore of group debt',
    summary: 'Infrastructure Leasing & Financial Services (IL&FS), a large infrastructure financier owned by LIC, SBI and other institutions and rated AAA until mid-2018, defaulted in September 2018, setting off a credit crunch across India’s non-bank lenders and debt funds.',
    body: [
      'IL&FS and its hundreds of group companies funded roads, power and other long-gestation projects, largely with short- and medium-term borrowing. When projects were delayed and cash flows dried up, the group could not roll over its loans. Its credit ratings were cut from top grade to "default" within weeks — a failure that drew heavy criticism of rating agencies.',
      'In October 2018 the government used powers under the Companies Act to supersede the board and appoint a new one, initially chaired by banker Uday Kotak, to resolve the group’s debts. Investigations by the Serious Fraud Investigation Office alleged mismanagement and irregular lending by former executives; former vice-chairman Hari Sankaran was arrested in April 2019, and others were later arrested by the SFIO and the Enforcement Directorate.',
      'Mutual funds, provident funds and insurers held IL&FS debt and had to write it down. Lenders became wary of all NBFCs and housing-finance companies, contributing to the later failure of DHFL and to stress in credit-risk debt funds. The new board then spent years selling assets to repay creditors.'
    ],
    outcome: 'Government takeover of the board; criminal cases against former executives; SEBI penalties on rating agencies; years-long resolution with partial recovery for creditors.',
    lessons: [
      'Borrowing short to lend long is dangerous, even for a "too big to fail" institution.',
      'Credit ratings can lag reality; a AAA rating is not a guarantee.',
      '"Safe" debt funds and pension funds can carry hidden credit risk.'
    ],
    tags: ['crisis', 'nbfc', 'credit', 'debt-funds', 'rating-agencies'],
    related: ['ilfs-default-2018', 'dhfl-collapse-2019', 'franklin-templeton-windup-2020', 'crisil'],
    sources: [
      { t: 'Infrastructure Leasing & Financial Services — Wikipedia', u: 'https://en.wikipedia.org/wiki/Infrastructure_Leasing_%26_Financial_Services', k: 'wiki' },
      { t: 'Ministry of Corporate Affairs — official site', u: 'https://www.mca.gov.in/', k: 'gov', unverified: true },
      { t: 'IL&FS scam: SFIO arrests ex-chairman Hari Sankaran — Moneylife', u: 'https://www.moneylife.in/article/ilfs-scam-sfio-arrests-ex-chairman-hari-sankaran/56749.html', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'dhfl-collapse-2019',
    title: 'The DHFL collapse',
    year: 2019,
    amount: '≈ ₹34,615 crore (alleged bank fraud, per CBI, 2022)',
    summary: 'Dewan Housing Finance Corporation (DHFL), once one of India’s largest housing-finance companies, defaulted in 2019 amid allegations that its promoters had diverted large sums through shell companies; it became one of the first financial companies taken through the Insolvency and Bankruptcy Code.',
    body: [
      'After the IL&FS default, lenders became reluctant to fund housing-finance companies, and DHFL — which relied heavily on short-term borrowing — ran into trouble. Its shares and bonds slumped, and in early 2019 an investigative news report alleged that billions of rupees had been routed to entities linked to the promoters. DHFL began defaulting on bonds by mid-2019.',
      'In late 2019 the RBI superseded DHFL’s board and referred it to insolvency proceedings. Piramal Group won the bidding; the NCLT approved its plan in June 2021 and the acquisition was completed in September 2021, with creditors recovering only part of what they were owed. The Supreme Court confirmed the plan in 2025, dismissing challenges by the former promoters.',
      'In June 2022 the CBI registered a case against former promoters Kapil and Dheeraj Wadhawan alleging a fraud of about ₹34,615 crore on a consortium of 17 banks led by Union Bank of India — at the time described as the largest bank-fraud case the agency had taken up. The brothers were also accused in other cases, including one linked to Yes Bank, and denied wrongdoing; in 2025 SEBI barred both from the securities market for five years, and the criminal cases were still before the courts.'
    ],
    outcome: 'Insolvency resolution with Piramal (2021); criminal cases against former promoters; large losses for banks, mutual funds and fixed-deposit holders.',
    lessons: [
      'Fast-growing lenders funded by short-term money are vulnerable to sudden loss of confidence.',
      'Company fixed deposits and bonds can lose money; they are not bank deposits with insurance cover.',
      'Promoter-linked lending and complex group structures deserve close scrutiny.'
    ],
    tags: ['crisis', 'nbfc', 'housing-finance', 'fraud', 'insolvency'],
    related: ['ilfs-crisis-2018', 'yes-bank-crisis-2020', 'rbi'],
    sources: [
      { t: 'Dewan Housing Finance Corporation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dewan_Housing_Finance_Corporation', k: 'wiki', unverified: true },
      { t: 'Reserve Bank of India — official site', u: 'https://www.rbi.org.in/', k: 'official' },
      { t: 'CBI books DHFL in biggest banking fraud of Rs 34,615 crore; 17 banks hit — Business Standard', u: 'https://www.business-standard.com/amp/article/companies/cbi-books-dhfl-former-cmd-and-director-in-rs-34-615-crore-bank-fraud-case-122062200611_1.html', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'karvy-pledge-case-2019',
    title: 'Karvy Stock Broking and the misuse of client securities',
    year: 2019,
    amount: '≈ ₹2,000 crore+ of client securities misused (estimates range up to about ₹2,900 crore)',
    summary: 'Karvy Stock Broking, then one of India’s largest brokers, was found to have moved clients’ shares into its own accounts using power-of-attorney authority and pledged them to banks and NBFCs to borrow money for itself and group companies.',
    body: [
      'Brokers commonly held a **power of attorney (POA)** from clients that let them move shares out of clients’ demat accounts to settle trades. An NSE inspection in 2019 found that Karvy had used this authority to transfer securities belonging to clients — including some who had no outstanding dues — to a demat account it controlled, and pledged them as collateral for loans, allegedly diverting funds to group real-estate businesses.',
      'In November 2019 SEBI barred Karvy from taking new clients and directed the depositories to act. NSDL, in an unusual step, transferred securities back to tens of thousands of clients who had fully paid for them. Lenders who had accepted the pledged shares went to court, contesting the return.',
      'Karvy was later expelled from the exchanges and declared a defaulter by NSE and BSE in November 2020. Its chairman, C. Parthasarathy, was arrested by Hyderabad police in August 2021 in loan-default cases filed by banks, and by the Enforcement Directorate in January 2022 in a money-laundering case; SEBI later passed orders barring Karvy and him from the securities market. The case is often cited as the trigger for a wave of reforms on how brokers handle client assets.'
    ],
    outcome: 'Broker expelled; most fully paid clients got securities back; reforms including the pledge–repledge system (2020), limits on POA use, direct payouts of shares to client accounts and daily reporting of client balances.',
    lessons: [
      'Read what a power of attorney or demat instruction lets your broker do; give only the minimum authority.',
      'Check your demat holdings directly with the depository (consolidated account statement), not just the broker’s app.',
      'Market structure reforms often follow a single large failure.'
    ],
    tags: ['broker', 'scam', 'investor-protection', 'demat'],
    related: ['karvy-ban-2019', 'peak-margin-2020', 'nsdl', 'cdsl'],
    sources: [
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'NSDL — official site', u: 'https://nsdl.co.in/', k: 'official', unverified: true },
      { t: 'Karvy Corporate — Wikipedia', u: 'https://en.wikipedia.org/wiki/Karvy_Corporate', k: 'wiki' },
      { t: 'Karvy Stock Broking chairman C Parthasarathy arrested in IndusInd Bank loan default case — Moneylife', u: 'https://www.moneylife.in/article/karvy-stock-broking-chairman-c-parthasarthy-arrested-in-indusind-bank-loan-default-case/64907.html', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'yes-bank-crisis-2020',
    title: 'The Yes Bank crisis',
    year: 2020,
    amount: '≈ ₹8,415 crore of AT1 bonds written off (later struck down by the courts)',
    summary: 'In March 2020 the RBI placed Yes Bank under a moratorium, capping how much depositors could withdraw, after years of rising bad loans and failed attempts to raise capital; a State Bank of India-led group rescued it within weeks.',
    body: [
      'Yes Bank had grown rapidly in the 2010s, lending heavily to corporate groups that later ran into trouble. The RBI questioned its bad-loan reporting, and in 2018 declined to extend co-founder Rana Kapoor’s term as chief executive. Over 2019 the bank’s shares fell steeply as it struggled to raise fresh capital.',
      'On 5 March 2020 the RBI superseded the board and imposed a moratorium. Under a reconstruction scheme, SBI and several other banks and financial institutions bought shares, and the moratorium was lifted later that month. Depositors did not lose money, but existing shareholders were heavily diluted and part of their holdings were locked in for three years.',
      'Holders of the bank’s **Additional Tier 1 (AT1) bonds** — a risky type of bond that banks issue to count as capital, which can be written off if the bank gets into trouble — saw about ₹8,415 crore written down to zero on 14 March 2020. Many had been sold these bonds as "safe" deposit-like products, which led to complaints of mis-selling. Bondholders challenged the write-off: the Bombay High Court quashed it, and in October 2026 the Supreme Court reportedly upheld that ruling. Rana Kapoor was later accused in money-laundering and corruption cases, including one linked to DHFL, and denied the allegations.'
    ],
    outcome: 'SBI-led rescue; depositors protected; AT1 write-off quashed by the Bombay High Court, a ruling the Supreme Court reportedly upheld in 2026; criminal cases against the former CEO.',
    lessons: [
      'Bank deposits and bank bonds are very different risks — AT1 bonds can be wiped out.',
      'Falling share prices and failed capital raises are warnings about a bank’s health.',
      'Be wary of anyone selling a complex product as "as safe as an FD".'
    ],
    tags: ['crisis', 'banking', 'bonds', 'mis-selling'],
    related: ['dhfl-collapse-2019', 'rbi'],
    sources: [
      { t: 'Yes Bank — Wikipedia', u: 'https://en.wikipedia.org/wiki/Yes_Bank', k: 'wiki', unverified: true },
      { t: 'Rana Kapoor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Rana_Kapoor', k: 'wiki', unverified: true },
      { t: 'Yes Bank AT1 bondholders win in Supreme Court as ₹8,415 crore write-off is struck down — Moneylife', u: 'https://www.moneylife.in/article/yes-bank-at1-bondholders-win-in-supreme-court-as-8415-crore-writeoff-is-struck-down/81958.html', k: 'news' },
      { t: 'Yes Bank moratorium: government notifies Yes Bank reconstruction scheme — BloombergQuint', u: 'https://www.bloombergquint.com/business/yes-bank-moratorium-government-notifies-yes-bank-reconstruction-scheme', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'franklin-templeton-windup-2020',
    title: 'Franklin Templeton winds up six debt funds',
    year: 2020,
    amount: '≈ ₹25,000 crore of investor money frozen',
    summary: 'On 23 April 2020, amid COVID-era turmoil in the bond market, Franklin Templeton Mutual Fund shut six credit-oriented debt schemes, freezing the money of around three lakh investors until the portfolios could be sold off.',
    body: [
      'The six schemes held large amounts of lower-rated, less liquid corporate bonds that earned higher interest. When the pandemic hit, investors rushed to withdraw, but the bonds could not be sold quickly without heavy losses. Rather than sell in a fire sale, the fund house chose to wind the schemes up — something investors in "open-ended" funds had not expected.',
      'Investors and others went to court. Unitholders voted on the winding-up, and the Supreme Court appointed SBI Mutual Fund to oversee the sale of assets and distribution of money. Over the next two years or so, the large majority of the frozen money was returned in instalments as bonds matured or were sold.',
      'SEBI found lapses in how the schemes were managed, including concentration and liquidity risks, and in June 2021 imposed a ₹5 crore penalty, barred the fund house from launching new debt schemes for two years and ordered it to refund about ₹512 crore of management fees, alongside separate penalties on its executives and trustee; parts of its orders were challenged on appeal.'
    ],
    outcome: 'Schemes wound up; most of the money returned to investors over roughly two years; SEBI penalties; new rules on liquidity, risk-o-meters and potential-risk class labels for debt funds.',
    lessons: [
      'Debt funds are not fixed deposits — higher yields usually mean higher credit and liquidity risk.',
      'An open-ended fund can still be closed if it cannot meet redemptions.',
      'Check a debt fund’s portfolio quality and concentration, not just its past returns.'
    ],
    tags: ['mutual-funds', 'debt-funds', 'crisis', 'liquidity', 'covid'],
    related: ['ilfs-crisis-2018', 'covid-crash-2020', 'amfi', 'sebi'],
    sources: [
      { t: 'Franklin Templeton — Wikipedia', u: 'https://en.wikipedia.org/wiki/Franklin_Templeton', k: 'wiki', unverified: true },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'SEBI orders Franklin Templeton AMC to refund over Rs 500 crore, bars new debt schemes for two years — BloombergQuint', u: 'https://www.bloombergquint.com/law-and-policy/sebi-orders-franklin-templeton-to-refund-over-rs-500-crore-bars-new-debt-schemes-for-two-years', k: 'news' }
    ],
    confidence: 'medium', checked: '2026-12'
  }
);
