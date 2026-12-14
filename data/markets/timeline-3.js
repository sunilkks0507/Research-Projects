/* data/markets/timeline-3.js — collection: timeline (2008 to 2025) */
window.SITE.timeline.push(
  {
    id: 'asba-2008',
    title: 'ASBA: IPO money stays in your bank account',
    year: 2008,
    era: 'electronic',
    summary: 'In the late 2000s SEBI introduced ASBA (Application Supported by Blocked Amount), under which IPO application money is only blocked in the applicant’s bank account and debited just for the shares actually allotted.',
    body: [
      'Earlier, applicants sent cheques and the money left their accounts at once; if they got few or no shares, refunds could take weeks. With ASBA the money keeps earning interest until allotment and there is no refund to chase.',
      'ASBA was optional at first, later became the required route for institutional buyers, and was made compulsory for all public-issue applicants from 1 January 2016, which helped cut the listing time after an issue closed from about 12 working days to six. From 2019 retail investors could also block funds through a UPI mandate on their phone.'
    ],
    tags: ['ipo', 'asba', 'investor-protection'],
    related: ['upi-ipo-2019', 'npci'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' },
      { t: 'SEBI Board Meeting (June 2015) — SEBI press release', u: 'https://www.sebi.gov.in/media/press-releases/jun-2015/sebi-board-meeting_30039.html', k: 'official' },
      { t: 'ASBA — Wikipedia', u: 'https://en.wikipedia.org/wiki/ASBA', k: 'wiki' }
    ]
  },
  {
    id: 'crash-january-2008',
    title: 'January 2008 crash and the Reliance Power IPO',
    year: 2008,
    date: '2008-01',
    era: 'electronic',
    summary: 'After the Sensex peaked above 21,000 in early January 2008, it plunged on 21–22 January 2008 amid global panic, just as the giant Reliance Power IPO was being taken up by investors.',
    body: 'The Reliance Power issue, at about ₹11,500 crore then India’s largest IPO, was oversubscribed many times over in mid-January, but when its shares listed on 11 February they opened at a premium and then slid below the issue price within minutes. For many first-time investors it was an early lesson that a hot IPO is no guarantee of gains.',
    tags: ['crash', 'ipo', 'bubble'],
    related: ['gfc-2008'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'BSE SENSEX — Wikipedia', u: 'https://en.wikipedia.org/wiki/BSE_SENSEX', k: 'wiki', unverified: true },
      { t: 'Reliance Power — Wikipedia', u: 'https://en.wikipedia.org/wiki/Reliance_Power', k: 'wiki', unverified: true },
      { t: 'Sensex plunges 1,400 points (21 January 2008) — Oneindia', u: 'https://www.oneindia.com/2008/01/21/sensex-plunges-1-400-points-lead-1200925860.html', k: 'news' },
      { t: 'Reliance Power slumps on debut — TradeArabia', u: 'https://www.tradearabia.com/news/INTBIZ_138553.html', k: 'news' }
    ]
  },
  {
    id: 'gfc-2008',
    title: 'Global financial crisis hits Indian shares',
    year: 2008,
    date: '2008-10',
    era: 'electronic',
    summary: 'As the US housing and banking crisis turned global in 2008, foreign investors pulled money out of India and the Sensex fell from a peak of about 21,200 in January to below 9,000 by late October — a drop of roughly 60%.',
    body: [
      'The RBI cut interest rates and banks’ reserve requirements and the government announced stimulus packages. Markets bottomed in late 2008 and early 2009 and then rebounded sharply.',
      'Around the same time exchange-traded **currency futures** (on the US dollar–rupee rate) were launched, adding a new derivatives segment.'
    ],
    tags: ['crash', 'global-crisis', 'fii'],
    related: ['crash-january-2008', 'rbi'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: '2008 financial crisis — Wikipedia', u: 'https://en.wikipedia.org/wiki/2008_financial_crisis', k: 'wiki', unverified: true },
      { t: 'BSE SENSEX — Wikipedia', u: 'https://en.wikipedia.org/wiki/BSE_SENSEX', k: 'wiki', unverified: true },
      { t: 'Sensex ends below 9K (24 October 2008) — Oneindia', u: 'https://www.oneindia.com/2008/10/24/sensex-ends-below-9k-plunges-by-107063-1224849967.html', k: 'news' }
    ]
  },
  {
    id: 'satyam-confession-2009',
    title: 'Satyam founder confesses to accounting fraud',
    year: 2009,
    date: '2009-01-07',
    era: 'electronic',
    summary: 'On 7 January 2009 B. Ramalinga Raju, chairman of Satyam Computer Services, then one of India’s largest IT firms, admitted in a letter that the accounts had been falsified for years and that about ₹5,000 crore of reported assets did not exist. Satyam’s shares collapsed.',
    body: 'The government quickly replaced Satyam’s board and in April 2009 the company was sold to Tech Mahindra, becoming Mahindra Satyam. The scandal led to stronger rules on audit, independent directors and corporate governance. See the full case.',
    tags: ['scam', 'corporate-governance', 'audit'],
    related: ['satyam-scandal-2009'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Satyam scandal — Wikipedia', u: 'https://en.wikipedia.org/wiki/Satyam_scandal', k: 'wiki', unverified: true },
      { t: 'Mahindra Satyam — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mahindra_Satyam', k: 'wiki' },
      { t: 'Satyam: Raju’s letter of confession — The Quint', u: 'https://www.thequint.com/news/india/satyam-rajus-letter-of-confession', k: 'news' }
    ]
  },
  {
    id: 'mf-entry-load-ban-2009',
    title: 'SEBI bans entry loads on mutual funds',
    year: 2009,
    date: '2009-08',
    era: 'electronic',
    summary: 'From 1 August 2009 SEBI abolished the "entry load" — a fee of up to about 2.25% deducted from every rupee invested in a mutual fund, which was used to pay distributors.',
    body: [
      'Investors now paid distributors directly or not at all, so more of their money went into the fund. The change hurt distributor income and mutual fund sales slowed for a while.',
      'From January 2013 SEBI added **direct plans**, versions of every scheme with no distributor commission and therefore a lower expense ratio, for investors who buy directly from the fund house.'
    ],
    tags: ['mutual-funds', 'sebi', 'costs', 'investor-protection'],
    related: ['amfi', 'sebi'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Mutual funds in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mutual_funds_in_India', k: 'wiki', unverified: true },
      { t: 'AMFI — official site', u: 'https://www.amfiindia.com/', k: 'official', unverified: true },
      { t: 'SEBI Bans Entry Load on Mutual Funds — Morningstar India', u: 'https://www.morningstar.in/posts/1060/sebi-bans-entry-load-on-mutual-funds.aspx', k: 'news' },
      { t: 'Sebi stops entry load for MFs — Business Standard', u: 'https://www.business-standard.com/article/markets/sebi-stops-entry-load-for-mfs-109070100034_1.html', k: 'news' }
    ]
  },
  {
    id: 'kyc-kra-2011',
    title: 'One-time KYC through KYC Registration Agencies',
    year: 2011,
    era: 'electronic',
    summary: 'Under regulations notified in December 2011, SEBI created KYC Registration Agencies (KRAs) so that an investor who completes KYC ("Know Your Customer" identity checks) once with any SEBI-registered intermediary need not repeat it with every broker or fund house.',
    body: 'KYC means proving who you are (PAN card, address proof, photo) before you can invest. Centralised KYC records — later extended across the financial sector by the Central KYC Registry — and Aadhaar-based e-KYC made it possible to open a demat account online in minutes, one of the ingredients of the later retail boom.',
    tags: ['kyc', 'sebi', 'investor-onboarding'],
    related: ['sebi', 'demat-10-crore-2022'],
    checked: '2026-12',
    sources: [
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'CDSL — official site', u: 'https://www.cdslindia.com/', k: 'official', unverified: true },
      { t: 'SEBI {KYC (Know Your Client) Registration Agency} Regulations, 2011 — SEBI', u: 'https://www.sebi.gov.in/legal/regulations/dec-2011/securities-and-exchange-board-of-india-kyc-know-your-client-registration-agency-regulations-2011_21531.html', k: 'official' }
    ]
  },
  {
    id: 'sahara-supreme-court-2012',
    title: 'Supreme Court orders Sahara to refund investors',
    year: 2012,
    date: '2012-08-31',
    era: 'electronic',
    summary: 'On 31 August 2012 the Supreme Court upheld SEBI’s finding that two Sahara group companies had illegally raised about ₹24,000 crore from millions of investors through optionally fully convertible debentures (OFCDs), and ordered refunds with interest via SEBI.',
    body: 'The judgment confirmed that money raised from the public in this way falls under SEBI, whatever the instrument is called. The long struggle to enforce it is covered in the full case.',
    tags: ['sahara', 'regulation', 'supreme-court'],
    related: ['sahara-ofcd-case', 'sebi'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Sahara India Pariwar — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sahara_India_Pariwar', k: 'wiki', unverified: true },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'Sahara India Pariwar investor fraud case — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sahara_India_Pariwar_investor_fraud_case', k: 'wiki' },
      { t: 'SC tells Sahara to repay Rs 27,000 cr — Business Standard', u: 'https://www.business-standard.com/article/companies/sc-tells-sahara-to-repay-rs-27-000-cr-112090100008_1.html', k: 'news' }
    ]
  },
  {
    id: 'nsel-default-2013',
    title: 'National Spot Exchange halts trading and defaults',
    year: 2013,
    date: '2013-07',
    era: 'electronic',
    summary: 'In July 2013 the National Spot Exchange Ltd (NSEL) suspended most of its contracts and was soon unable to pay about ₹5,600 crore owed to roughly 13,000 traders.',
    body: 'NSEL fell between the gaps of regulation: as a "spot" exchange it was exempt from the forward-contracts law that applied to commodity futures. The crisis contributed to the decision to merge the commodity regulator into SEBI in 2015. See the full case.',
    tags: ['scam', 'commodities', 'regulatory-gap'],
    related: ['nsel-scam-2013', 'fmc-merger-2015'],
    checked: '2026-12',
    sources: [
      { t: 'National Spot Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Spot_Exchange', k: 'wiki' },
      { t: 'Two years of blame game, legal tangles — Business Standard', u: 'https://www.business-standard.com/article/markets/two-years-of-blame-game-legal-tangles-115073001808_1.html', k: 'news' }
    ]
  },
  {
    id: 'securities-laws-amendment-2014',
    title: 'SEBI gets search, seizure and attachment powers',
    year: 2014,
    era: 'electronic',
    summary: 'The Securities Laws (Amendment) Act, 2014, following ordinances from 2013, gave SEBI powers to search premises (with a designated court’s approval), seize records, attach bank accounts and property, and seek call records in investigations.',
    body: 'The Act also brought pooling schemes raising ₹100 crore or more under SEBI’s collective-investment-scheme rules, targeting the kind of unregulated deposit schemes that had cheated many small savers.',
    tags: ['sebi', 'regulation', 'enforcement', 'law'],
    related: ['sebi', 'sahara-ofcd-case'],
    checked: '2026-12',
    sources: [
      { t: 'SEBI — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_and_Exchange_Board_of_India', k: 'wiki', unverified: true },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'Securities Laws (Amendment) Act, 2014 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_Laws_(Amendment)_Act,_2014', k: 'wiki' },
      { t: 'The Securities Laws (Amendment) Bill, 2013 — PRS Legislative Research', u: 'https://prsindia.org/billtrack/the-securities-laws-amendment-bill-2013', k: 'reference' }
    ]
  },
  {
    id: 'fmc-merger-2015',
    title: 'Commodity regulator merged into SEBI',
    year: 2015,
    date: '2015-09-28',
    era: 'digital',
    summary: 'On 28 September 2015 the Forward Markets Commission, which had overseen commodity futures since the 1950s, was merged into SEBI, putting shares and commodity derivatives under one regulator.',
    body: 'The merger followed the NSEL default, which had exposed weaknesses in commodity-market oversight. It later allowed "universal" exchanges and brokers to offer equity and commodity trading under one roof.',
    tags: ['sebi', 'commodities', 'regulation'],
    related: ['forward-markets-commission', 'nsel-default-2013', 'commodity-exchanges-2003'],
    checked: '2026-12',
    sources: [
      { t: 'Forward Markets Commission — Wikipedia', u: 'https://en.wikipedia.org/wiki/Forward_Markets_Commission', k: 'wiki', unverified: true },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'Finance Minister unveils merger of FMC with SEBI — SEBI press release', u: 'https://www.sebi.gov.in/media/press-releases/sep-2015/finance-minister-unveils-merger-of-fmc-with-sebi_30729.html', k: 'official' }
    ]
  },
  {
    id: 'colocation-whistleblower-2015',
    title: 'Whistleblower raises NSE co-location concerns',
    year: 2015,
    era: 'digital',
    summary: 'In January 2015 an anonymous whistleblower wrote to SEBI alleging that some brokers using NSE’s co-location facility had received unfair early access to price data, setting off years of investigations.',
    body: '**Co-location** lets trading firms place their computers inside the exchange’s data centre to cut delays to microseconds. The allegations were that the way NSE’s systems sent data could be gamed by being first to connect. See the full case.',
    tags: ['nse', 'algo-trading', 'governance'],
    related: ['nse-colocation-case', 'nse'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'National Stock Exchange of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Stock_Exchange_of_India', k: 'wiki', unverified: true },
      { t: 'NSE co-location scam — Wikipedia', u: 'https://en.wikipedia.org/wiki/NSE_co-location_scam', k: 'wiki' }
    ]
  },
  {
    id: 'demonetisation-2016',
    title: 'Demonetisation',
    year: 2016,
    date: '2016-11-08',
    era: 'digital',
    summary: 'On 8 November 2016 the government withdrew legal-tender status from ₹500 and ₹1,000 notes — about 86% of cash in circulation — causing short-term disruption but pushing savings and payments towards banks and digital channels.',
    body: 'Share prices fell in the following weeks: the Sensex lost about 6–7% in the fortnight after the announcement, a slide made worse by Donald Trump’s US election win the same week. Almost all the withdrawn cash (about 99%) eventually came back into banks. Over the longer term, RBI staff research and other analysts link demonetisation, together with the rise of UPI payments, to faster “financialisation” of household savings — more money going into bank deposits, mutual funds and SIPs (systematic investment plans).',
    tags: ['policy', 'demonetisation', 'savings'],
    related: ['npci', 'demat-10-crore-2022'],
    checked: '2026-12',
    sources: [
      { t: '2016 Indian banknote demonetisation — Wikipedia', u: 'https://en.wikipedia.org/wiki/2016_Indian_banknote_demonetisation', k: 'wiki' },
      { t: 'Reserve Bank of India — official site', u: 'https://www.rbi.org.in/', k: 'official' },
      { t: 'Financialisation of Savings — RBI Mint Street Memo', u: 'https://www.rbi.org.in/scripts/MSM_FinancialisationofSavings.aspx', k: 'official' },
      { t: 'Demonetisation blues make markets see red, Sensex nears 6-month low — Business Standard', u: 'https://www.business-standard.com/article/markets/demonetisation-blues-make-markets-see-red-116111501924_1.html', k: 'news' }
    ]
  },
  {
    id: 'bse-listing-2017',
    title: 'BSE lists its own shares',
    year: 2017,
    date: '2017-02-03',
    era: 'digital',
    summary: 'On 3 February 2017, after an IPO, BSE’s shares were listed on NSE, making it India’s first listed stock exchange (commodity exchange MCX had listed in 2012).',
    body: 'A listed exchange must publish results and answer to public shareholders like any other company. Depository CDSL later followed it onto the market.',
    tags: ['bse', 'ipo', 'governance'],
    related: ['bse', 'bse-demutualised-2005', 'cdsl'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki', unverified: true },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' },
      { t: 'BSE — History and Milestones', u: 'https://bseindia.com/static/about/History_Milestones.html', k: 'official' },
      { t: 'Multi Commodity Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Multi_Commodity_Exchange', k: 'wiki' }
    ]
  },
  {
    id: 'gift-city-exchanges-2017',
    title: 'International exchanges open at GIFT City',
    year: 2017,
    era: 'digital',
    summary: 'In 2017 BSE’s India INX and NSE’s NSE IFSC (now NSE International Exchange) began operations at GIFT City in Gujarat, India’s first International Financial Services Centre, trading in foreign currencies with special tax and regulatory rules.',
    body: 'An IFSC is a zone treated as "offshore" for many purposes, so that financial services that would otherwise go to Singapore, Dubai or London can be done from Indian soil. Since 2020 all financial activity there is regulated by a single body, the International Financial Services Centres Authority (IFSCA).',
    tags: ['gift-city', 'ifsc', 'exchange'],
    related: ['india-inx', 'nse-ix', 'ifsca', 'gift-nifty-2023'],
    checked: '2026-12',
    sources: [
      { t: 'GIFT City — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_City', k: 'wiki', unverified: true },
      { t: 'IFSCA — official site', u: 'https://ifsca.gov.in/', k: 'official' },
      { t: 'NSE starts operations in Gift City — Business Standard', u: 'https://www.business-standard.com/article/markets/nse-starts-operations-in-gift-city-117060501001_1.html', k: 'news' },
      { t: 'Slow start to BSE’s global exchange — Business Standard', u: 'https://www.business-standard.com/article/specials/slow-start-to-bse-s-global-exchange-117011601521_1.html', k: 'news' }
    ]
  },
  {
    id: 'ltcg-tax-2018',
    title: 'Long-term capital gains tax on shares returns',
    year: 2018,
    date: '2018-02',
    era: 'digital',
    summary: 'The Union Budget of February 2018 reintroduced a 10% tax on long-term capital gains above ₹1 lakh a year from listed shares and equity mutual funds, with gains made up to 31 January 2018 "grandfathered" (left untaxed).',
    body: [
      'For more than a decade before that, such gains had been tax-free, with a small Securities Transaction Tax (STT) collected on each trade instead. **Long-term** here means shares held for more than a year; **grandfathering** means the tax applied only to gains after the cut-off date.',
      'The July 2024 Budget raised the rate to 12.5% and the exemption to ₹1.25 lakh a year, and raised the short-term capital gains rate on shares to 20%. Tax rules change often — check the current position before relying on any figure.'
    ],
    tags: ['tax', 'budget', 'policy'],
    related: ['ministry-of-finance-dea'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Union Budget of India — official site', u: 'https://www.indiabudget.gov.in/', k: 'gov', unverified: true },
      { t: 'Income Tax Department — official site', u: 'https://www.incometax.gov.in/', k: 'gov', unverified: true },
      { t: 'The Evolution of LTCG & STCG Tax in India — 5paisa', u: 'https://www.5paisa.com/blog/evolution-of-ltcg-stcg-tax-in-india', k: 'blog' }
    ]
  },
  {
    id: 'ilfs-default-2018',
    title: 'IL&FS defaults and a credit crunch follows',
    year: 2018,
    date: '2018-09',
    era: 'digital',
    summary: 'In September 2018 the infrastructure lender IL&FS, rated AAA only months earlier, defaulted on its debt; on 1 October the government took control of its board, and fear spread through NBFCs and debt mutual funds.',
    body: 'The default exposed how much short-term money had been lent to long-term infrastructure projects. Funding dried up for many non-bank lenders, contributing to the later collapse of DHFL and stress in debt funds. See the full case.',
    tags: ['crisis', 'nbfc', 'credit', 'debt-funds'],
    related: ['ilfs-crisis-2018', 'dhfl-collapse-2019', 'franklin-templeton-windup-2020'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Infrastructure Leasing & Financial Services — Wikipedia', u: 'https://en.wikipedia.org/wiki/Infrastructure_Leasing_%26_Financial_Services', k: 'wiki', unverified: true },
      { t: 'NCLT allows govt to take over IL&FS, replacing all board members — The Quint', u: 'https://www.thequint.com/amp/story/news/india/nclt-allows-government-to-take-over-ilandfs', k: 'news' },
      { t: 'The Unwinding Of IL&FS: One Year On — BloombergQuint', u: 'https://www.bloombergquint.com/business/the-unwinding-of-ilfs-one-year-on', k: 'news' }
    ]
  },
  {
    id: 'upi-ipo-2019',
    title: 'Apply for IPOs with UPI',
    year: 2019,
    era: 'digital',
    summary: 'From 1 January 2019 SEBI allowed retail investors to apply for IPOs through brokers and apps using a UPI mandate that blocks money in their bank account, and in later steps cut the time from issue closing to listing from six working days to three (T+3).',
    body: 'Applying became a matter of entering a UPI ID and approving a request on the phone. Combined with cheap online demat accounts, this helped make IPOs a mass-market event in the early 2020s, with some issues drawing applications from tens of lakhs of people.',
    tags: ['ipo', 'upi', 'retail-investors'],
    related: ['asba-2008', 'npci', 'ipo-boom-2021'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Unified Payments Interface — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface', k: 'wiki', unverified: true },
      { t: 'NPCI — official site', u: 'https://www.npci.org.in/', k: 'official' },
      { t: 'UPI-based payments for IPOs from Jan 1, 2019 in a three-phased manner — Business Standard', u: 'https://www.business-standard.com/article/markets/upi-based-payments-for-ipos-from-jan-1-2019-in-a-three-phased-manner-118110101327_1.html', k: 'news' }
    ]
  },
  {
    id: 'karvy-ban-2019',
    title: 'Karvy Stock Broking barred over misuse of client shares',
    year: 2019,
    date: '2019-11',
    era: 'digital',
    summary: 'On 22 November 2019 SEBI barred Karvy Stock Broking from taking new clients after an NSE inspection found that it had used clients’ shares, held under a power of attorney, as collateral to raise loans for itself.',
    body: 'The case led to some of the biggest changes in how brokers handle client assets, including a new pledge–repledge system and the end of the broker "pool" account route for client shares. See the full case.',
    tags: ['broker', 'scam', 'investor-protection'],
    related: ['karvy-pledge-case-2019', 'peak-margin-2020'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' },
      { t: 'SEBI bars Karvy Stock Broking from taking new clients for misusing client securities — Moneylife', u: 'https://moneylife.in/article/sebi-bars-karvy-stock-broking-from-taking-new-clients-for-misusing-client-securities/67214.html', k: 'news' }
    ]
  },
  {
    id: 'covid-crash-2020',
    title: 'COVID-19 crash and the retail-investor boom',
    year: 2020,
    date: '2020-03',
    era: 'digital',
    summary: 'As COVID-19 spread, the Sensex fell steeply in February and March 2020, including a fall of about 13% (3,934 points) on 23 March — its biggest one-day fall in points on record. The recovery that followed drew in millions of new investors.',
    body: [
      'Market-wide circuit breakers halted trading twice in March 2020 (on 13 and 23 March). Then low interest rates, lockdowns and easy app-based account opening pushed a wave of new, mostly young investors into the market, and the Sensex recovered strongly over the following months.',
      'Demat accounts, which had numbered about 4 crore before the pandemic, more than doubled within about two and a half years.'
    ],
    tags: ['crash', 'covid', 'retail-investors'],
    related: ['demat-10-crore-2022', 'election-crash-2004', 'discount-brokers'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: '2020 stock market crash — Wikipedia', u: 'https://en.wikipedia.org/wiki/2020_stock_market_crash', k: 'wiki', unverified: true },
      { t: 'BSE SENSEX — Wikipedia', u: 'https://en.wikipedia.org/wiki/BSE_SENSEX', k: 'wiki', unverified: true },
      { t: 'Sensex plunges 3,935 pts in biggest 1-day fall — Business Standard', u: 'https://business-standard.com/article/markets/market-live-markets-sensex-nifty-bse-nse-coronavirus-hdfc-ril-120032300127_1.html', k: 'news' }
    ]
  },
  {
    id: 'peak-margin-2020',
    title: 'Peak margin rules phased in',
    year: 2020,
    date: '2020-12',
    era: 'digital',
    summary: 'From December 2020 to September 2021 SEBI phased in "peak margin" rules: brokers had to collect upfront margin based on the highest intraday position a client took, not just the end-of-day position.',
    body: 'A **margin** is the deposit a trader must keep with the broker. Previously many brokers offered very high intraday leverage because margin was checked only at the end of the day. The new rules, together with stricter handling of client collateral, cut leverage sharply and made the system safer against defaults.',
    tags: ['margin', 'risk', 'sebi', 'leverage'],
    related: ['karvy-ban-2019', 'fo-curbs-2024'],
    checked: '2026-12',
    sources: [
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' },
      { t: '100% Peak Margins Kick-In From 1st September 2021 — 5paisa', u: 'https://www.5paisa.com/blog/peak-margin-rules-sebi-100percent-from-september-1st', k: 'blog' }
    ]
  },
  {
    id: 'ipo-boom-2021',
    title: 'The new-age IPO boom',
    year: 2021,
    era: 'digital',
    summary: 'In 2021 companies raised a record of more than ₹1 lakh crore through IPOs, including start-ups such as Zomato, Nykaa and Paytm; LIC followed in 2022 with an issue of about ₹21,000 crore.',
    body: 'Paytm’s roughly ₹18,300 crore issue was then the biggest Indian IPO, but it was among the year’s worst-performing listings — a reminder that valuations of loss-making companies can swing widely. LIC’s IPO in turn was overtaken as the largest by Hyundai Motor India’s issue of about ₹27,870 crore in October 2024.',
    tags: ['ipo', 'startups', 'retail-investors'],
    related: ['upi-ipo-2019', 'lic'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Paytm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Paytm', k: 'wiki', unverified: true },
      { t: 'Life Insurance Corporation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Life_Insurance_Corporation', k: 'wiki', unverified: true },
      { t: 'Paytm was 2021’s biggest IPO — Outlook', u: 'https://www.outlookindia.com/business/business-news-paytm-was-2021s-biggest-ipo-sigachi-industries-saw-maximum-gain-on-market-debut-news-406458', k: 'news' },
      { t: 'Hyundai Motor India’s record Rs 27,870 crore IPO fully subscribed — Outlook Business', u: 'https://www.outlookbusiness.com/markets/hyundai-motor-indias-record-rs-27870-crore-ipo-fully-subscribed', k: 'news' }
    ]
  },
  {
    id: 'demat-10-crore-2022',
    title: 'Demat accounts cross 10 crore',
    year: 2022,
    date: '2022-08',
    era: 'digital',
    summary: 'The number of demat accounts in India crossed 10 crore in August 2022, up from about 4 crore before the pandemic, and kept climbing steeply after that.',
    body: 'Account numbers overstate the number of people, because many investors have more than one demat account, but NSE’s count of unique registered investors (unique PANs) also crossed 10 crore in August 2024. Most new accounts were opened online with discount and app-based brokers, and many new investors were from smaller towns.',
    tags: ['demat', 'retail-investors', 'milestone'],
    related: ['nsdl', 'cdsl', 'discount-brokers', 'covid-crash-2020'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'CDSL — official site', u: 'https://www.cdslindia.com/', k: 'official', unverified: true },
      { t: 'NSDL — official site', u: 'https://nsdl.co.in/', k: 'official' },
      { t: 'New milestone: Demat accounts surpass 100 million for the first time — Business Standard', u: 'https://www.business-standard.com/amp/article/markets/india-s-demat-account-rally-tops-100-mn-mark-for-the-first-time-in-august-122090501034_1.html', k: 'news' },
      { t: 'NSE registered investor base crosses 10 crore unique investors — NSE', u: 'https://www.nseindia.com/resources/nse-registered-investor-base-crosses-10-crore-(100-million)-unique-investors-(unique-PANs)-and-19-crore-(190-million)-total-accounts', k: 'official' }
    ]
  },
  {
    id: 't-plus-1-2023',
    title: 'Move to T+1 settlement completed',
    year: 2023,
    date: '2023-01',
    era: 'digital',
    summary: 'India’s shift to T+1 settlement — shares and money exchanged one working day after the trade — was phased in starting with the smallest stocks and completed for all stocks in January 2023.',
    body: [
      'India became one of the first large markets to settle equities on T+1. Faster settlement means sellers get their money sooner and less risk builds up between trade and settlement.',
      'On 28 March 2024 an optional same-day (T+0) settlement was launched in beta for a small set of stocks.'
    ],
    tags: ['settlement', 'market-structure', 'milestone'],
    related: ['t-plus-2-2003', 'rolling-settlement-2001'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' },
      { t: 'T+0 settlement kick-starts today — Business Standard', u: 'https://www.business-standard.com/markets/news/t-0-settlement-kick-starts-today-exchanges-witness-token-trades-on-day-1-124032800877_1.html', k: 'news' }
    ]
  },
  {
    id: 'gift-nifty-2023',
    title: 'SGX Nifty becomes GIFT Nifty',
    year: 2023,
    date: '2023-07-03',
    era: 'digital',
    summary: 'From 3 July 2023 trading in dollar-denominated Nifty futures, long done on the Singapore Exchange as "SGX Nifty", moved to NSE International Exchange in GIFT City under the name GIFT Nifty.',
    body: 'Foreign traders use these contracts to take a view on Indian shares outside Indian market hours. Moving them to GIFT City under the NSE–SGX "Connect" arrangement brought that activity onshore.',
    tags: ['gift-city', 'derivatives', 'nifty'],
    related: ['nse-ix', 'gift-city-exchanges-2017', 'ifsca'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'GIFT City — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_City', k: 'wiki', unverified: true },
      { t: 'NSE International Exchange — official site', u: 'https://www.nseix.com/', k: 'official', unverified: true },
      { t: 'GIFT Nifty — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_Nifty', k: 'wiki' },
      { t: 'NSE IX–SGX GIFT Connect becomes fully operational — NSE', u: 'https://www.nseindia.com/resources/nse-ix%E2%80%93sgx-gift-connect-becomes-fully-operational', k: 'official' }
    ]
  },
  {
    id: 'fo-curbs-2024',
    title: 'SEBI’s studies on F&O losses and the 2024 curbs',
    year: 2024,
    date: '2024-10',
    era: 'digital',
    summary: 'SEBI studies found that about 89% of individual futures-and-options (F&O) traders lost money in 2021–22, and about 93% over 2021–22 to 2023–24, with combined net losses of about ₹1.8 lakh crore; in October 2024 SEBI announced measures to cool speculation in index derivatives.',
    body: [
      'The measures, which took effect in stages from late 2024, included a larger minimum contract size, fewer weekly-expiring index contracts per exchange, extra margin on expiry days, upfront collection of option premiums and closer intraday monitoring of position limits — check SEBI’s circular for the exact figures.',
      'Weekly options with very cheap premiums had become hugely popular with small traders, making India one of the world’s busiest derivatives markets by number of contracts. Activity cooled after the curbs, and the rules on expiry days continued to be revised.',
      'The studies’ key message for beginners: in aggregate, individual traders in F&O have lost money year after year, while trading costs alone are significant.'
    ],
    tags: ['derivatives', 'options', 'sebi', 'retail-losses', 'risk'],
    related: ['options-stock-futures-2001', 'peak-margin-2020', 'sebi'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'SEBI — official site (reports and studies)', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' },
      { t: 'Updated SEBI study: 93% of individual traders incurred losses in equity F&O between FY22 and FY24 — SEBI press release', u: 'https://www.sebi.gov.in/media-and-notifications/press-releases/sep-2024/updated-sebi-study-reveals-93-of-individual-traders-incurred-losses-in-equity-fando-between-fy22-and-fy24-aggregate-losses-exceed-1-8-lakh-crores-over-three-years_86906.html', k: 'official' }
    ]
  }
);
