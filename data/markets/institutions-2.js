/* data/markets/institutions-2.js — collection: institutions (market infrastructure, funds, industry bodies) */
window.SITE.institutions.push(
  {
    id: 'nsdl',
    title: 'National Securities Depository Ltd (NSDL)',
    type: 'depository',
    founded: '1996',
    hq: 'Mumbai',
    website: 'https://nsdl.co.in/',
    summary: 'NSDL, India’s first depository, began operations in 1996 and holds shares, bonds and other securities in electronic form; it holds the larger share of demat assets by value.',
    body: [
      'A depository is like a bank for securities: your shares sit in a demat account as electronic entries, and transfers happen by book entry instead of paper certificates. Investors deal with NSDL through **depository participants** (DPs) — banks and brokers registered with it.',
      'NSDL was promoted by IDBI, UTI and NSE. Its arrival ended the era of forged and lost share certificates and made faster settlement possible. It also handles PAN-related and other government services, and listed its own shares in 2025.'
    ],
    tags: ['depository', 'demat', 'nsdl'],
    related: ['nsdl-depositories-act-1996', 'compulsory-demat-1998', 'cdsl', 'karvy-pledge-case-2019'],
    sources: [
      { t: 'National Securities Depository Limited — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Securities_Depository_Limited', k: 'wiki' },
      { t: 'NSDL — official site', u: 'https://nsdl.co.in/', k: 'official' }
    ]
  },
  {
    id: 'cdsl',
    title: 'Central Depository Services (India) Ltd (CDSL)',
    type: 'depository',
    founded: '1999',
    hq: 'Mumbai',
    website: 'https://www.cdslindia.com/',
    summary: 'CDSL, promoted by BSE and registered in 1999, is India’s second depository; thanks to app-based brokers it now holds the majority of demat accounts by number.',
    body: 'CDSL listed on NSE in 2017, becoming India’s first listed depository. Its growth tracks the retail boom: most of the crores of demat accounts opened online since 2020 were opened with CDSL participants. It also runs a KYC registration agency and e-voting services.',
    tags: ['depository', 'demat', 'cdsl'],
    related: ['cdsl-1999', 'nsdl', 'bse', 'demat-10-crore-2022'],
    sources: [
      { t: 'Central Depository Services — Wikipedia', u: 'https://en.wikipedia.org/wiki/Central_Depository_Services', k: 'wiki' },
      { t: 'CDSL — official site', u: 'https://www.cdslindia.com/', k: 'official' }
    ]
  },
  {
    id: 'nse-clearing',
    title: 'NSE Clearing Ltd (formerly NSCCL)',
    type: 'clearing',
    founded: '1995',
    hq: 'Mumbai',
    website: 'https://www.nseindia.com/',
    summary: 'NSE Clearing, set up in 1995 as National Securities Clearing Corporation Ltd, clears and settles trades on NSE and guarantees them, so that a broker’s default does not hurt the other side of the trade.',
    body: 'As a **central counterparty**, it becomes the buyer to every seller and the seller to every buyer. It manages risk by collecting margins, marking positions to market every day and keeping a Settlement Guarantee Fund. Clearing corporations are among the most important — and least visible — parts of market plumbing.',
    tags: ['clearing', 'risk', 'nse'],
    related: ['nsccl-formed-1995', 'nse', 'iccl'],
    sources: [
      { t: 'National Stock Exchange of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Stock_Exchange_of_India', k: 'wiki' },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' }
    ]
  },
  {
    id: 'iccl',
    title: 'Indian Clearing Corporation Ltd (ICCL)',
    type: 'clearing',
    founded: '2007',
    hq: 'Mumbai',
    summary: 'ICCL is BSE’s clearing corporation, clearing and guaranteeing settlement of trades on BSE; since interoperability in 2019, trades can be cleared through either NSE’s or BSE’s clearing corporation.',
    body: '**Interoperability** lets a broker clear all its trades through a single clearing corporation of its choice, regardless of which exchange they were made on, which reduces the amount of margin it has to keep in different places.',
    tags: ['clearing', 'bse'],
    related: ['bse', 'nse-clearing'],
    sources: [
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki' },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' }
    ]
  },
  {
    id: 'nse-indices',
    title: 'NSE Indices Ltd (formerly India Index Services & Products)',
    type: 'index',
    founded: '1998',
    hq: 'Mumbai',
    website: 'https://www.niftyindices.com/',
    summary: 'NSE Indices, originally India Index Services & Products Ltd (IISL), set up in 1998 as a joint venture of NSE and CRISIL, owns and calculates the NIFTY 50 and hundreds of other NIFTY indices.',
    body: 'An index company decides which stocks belong in an index, how they are weighted and when to rebalance. Its decisions matter because index funds and ETFs must buy whatever enters the index — so inclusion in the NIFTY 50 can bring large automatic buying. Many index funds, ETFs and derivatives contracts are based on its indices.',
    tags: ['index', 'nifty', 'nse'],
    related: ['nifty-launch-1996', 'nse', 'asia-index', 'crisil'],
    sources: [
      { t: 'NIFTY 50 — Wikipedia', u: 'https://en.wikipedia.org/wiki/NIFTY_50', k: 'wiki' },
      { t: 'NSE Indices — official site', u: 'https://www.niftyindices.com/', k: 'official' }
    ]
  },
  {
    id: 'asia-index',
    title: 'Asia Index Pvt Ltd (BSE indices)',
    type: 'index',
    hq: 'Mumbai',
    summary: 'Asia Index calculates the Sensex and other BSE indices; it began as a joint venture of BSE and S&P Dow Jones Indices (hence the "S&P BSE Sensex" name from 2013), and became wholly owned by BSE in 2024.',
    body: 'After BSE bought out S&P Dow Jones Indices’ stake, the "S&P" prefix was dropped and the flagship index is again simply called the BSE Sensex.',
    tags: ['index', 'sensex', 'bse'],
    related: ['sensex-launch-1986', 'bse', 'nse-indices'],
    sources: [
      { t: 'BSE SENSEX — Wikipedia', u: 'https://en.wikipedia.org/wiki/BSE_SENSEX', k: 'wiki' },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' }
    ]
  },
  {
    id: 'amfi',
    title: 'Association of Mutual Funds in India (AMFI)',
    type: 'other',
    founded: '1995',
    hq: 'Mumbai',
    website: 'https://www.amfiindia.com/',
    summary: 'AMFI is the industry body of India’s mutual fund houses; it registers mutual fund distributors, publishes daily NAVs and industry data, and runs investor-awareness campaigns such as "Mutual Funds Sahi Hai".',
    body: 'AMFI is not a regulator — SEBI regulates mutual funds — but it sets codes of conduct for its members and distributors. Distributors need an AMFI Registration Number (ARN) and a NISM certification. Its monthly data on SIP (systematic investment plan) inflows is widely followed as a gauge of retail participation.',
    tags: ['mutual-funds', 'industry-body'],
    related: ['private-mutual-funds-1993', 'mf-entry-load-ban-2009', 'nism', 'uti'],
    sources: [
      { t: 'Association of Mutual Funds in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Association_of_Mutual_Funds_in_India', k: 'wiki' },
      { t: 'AMFI — official site', u: 'https://www.amfiindia.com/', k: 'official' }
    ]
  },
  {
    id: 'nism',
    title: 'National Institute of Securities Markets (NISM)',
    type: 'other',
    founded: '2006',
    hq: 'Navi Mumbai / Patalganga (Maharashtra)',
    website: 'https://www.nism.ac.in/',
    summary: 'NISM, set up by SEBI in 2006, runs the certification exams that many market professionals — mutual fund distributors, investment advisers, research analysts and broker staff — must pass, along with education and research programmes.',
    body: 'If you plan to work in Indian markets, a NISM certificate is often the first formal requirement. Its free study material is also a useful, regulator-backed introduction for beginners.',
    tags: ['education', 'certification', 'sebi'],
    related: ['sebi', 'amfi'],
    sources: [
      { t: 'National Institute of Securities Markets — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Institute_of_Securities_Markets', k: 'wiki' },
      { t: 'NISM — official site', u: 'https://www.nism.ac.in/', k: 'official' }
    ]
  },
  {
    id: 'uti',
    title: 'Unit Trust of India (UTI) and UTI Mutual Fund',
    type: 'fund',
    founded: '1963 (operations from 1964)',
    hq: 'Mumbai',
    website: 'https://www.utimf.com/',
    summary: 'UTI was India’s first mutual fund and, for decades, the main way households invested in shares; after the US-64 crisis it was split in 2003, and its fund business continues as UTI Mutual Fund.',
    body: [
      'Created by an Act of Parliament in 1963, UTI had a monopoly on mutual funds until 1987. Its flagship US-64 scheme paid steady dividends and was treated by millions as a safe deposit.',
      'When US-64’s announced prices drifted far above the value of its assets, UTI froze repurchases in 2001. The government split the institution in 2003: SUUTI took the guaranteed schemes, and UTI Mutual Fund became an ordinary SEBI-regulated fund house. UTI Asset Management Company listed its shares in 2020.'
    ],
    tags: ['mutual-funds', 'uti', 'history'],
    related: ['uti-founded-1963', 'us64-launch-1964', 'us64-crisis-2001', 'uti-split-2003', 'amfi'],
    sources: [
      { t: 'Unit Trust of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unit_Trust_of_India', k: 'wiki' },
      { t: 'UTI Mutual Fund — official site', u: 'https://www.utimf.com/', k: 'official' }
    ]
  },
  {
    id: 'lic',
    title: 'Life Insurance Corporation of India (LIC)',
    type: 'fund',
    founded: '1956',
    hq: 'Mumbai (Yogakshema)',
    website: 'https://licindia.in/',
    summary: 'LIC, formed in 1956 by nationalising life insurance, is India’s largest insurer and one of the largest institutional investors in Indian shares and government bonds.',
    body: [
      'Because it invests a huge pool of policyholders’ premiums, LIC often buys when others sell, and has at times been used to support government share sales (disinvestment) and weak markets — which has drawn both praise and criticism.',
      'LIC listed through an IPO in May 2022 of about ₹21,000 crore, India’s largest IPO until Hyundai Motor India’s issue in 2024. The government remains the dominant shareholder.'
    ],
    tags: ['insurance', 'institutional-investor', 'lic'],
    related: ['lic-formed-1956', 'ipo-boom-2021', 'irdai', 'ilfs-crisis-2018'],
    sources: [
      { t: 'Life Insurance Corporation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Life_Insurance_Corporation', k: 'wiki' },
      { t: 'LIC of India — official site', u: 'https://licindia.in/', k: 'official' }
    ]
  },
  {
    id: 'npci',
    title: 'National Payments Corporation of India (NPCI)',
    type: 'other',
    founded: '2008',
    hq: 'Mumbai',
    website: 'https://www.npci.org.in/',
    summary: 'NPCI, set up in 2008 under RBI guidance by a group of banks, runs India’s retail payment systems including UPI, RuPay and IMPS; UPI mandates are now the standard way retail investors apply for IPOs.',
    body: 'UPI (Unified Payments Interface), launched in 2016, lets people send money instantly from a phone. Its "mandate" feature, which blocks rather than debits money, made it possible to use UPI for IPO applications from 2019 and for features such as blocking funds for secondary-market trades.',
    tags: ['payments', 'upi', 'ipo'],
    related: ['upi-ipo-2019', 'asba-2008', 'rbi', 'demonetisation-2016'],
    sources: [
      { t: 'National Payments Corporation of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Payments_Corporation_of_India', k: 'wiki' },
      { t: 'NPCI — official site', u: 'https://www.npci.org.in/', k: 'official' }
    ]
  },
  {
    id: 'crisil',
    title: 'CRISIL and India’s credit rating agencies',
    type: 'other',
    founded: '1987',
    hq: 'Mumbai',
    website: 'https://www.crisil.com/',
    summary: 'CRISIL, founded in 1987, was India’s first credit rating agency and is now majority-owned by S&P Global; together with ICRA, CARE Ratings, India Ratings and others, rating agencies grade the creditworthiness of bonds and loans.',
    body: [
      'A credit rating (from AAA down to D for default) is an opinion on how likely a borrower is to repay on time. Debt mutual funds, insurers and pension funds rely heavily on ratings, and many investment rules are tied to them.',
      'Rating agencies are regulated by SEBI (since 1999). They were sharply criticised after IL&FS and DHFL, whose top ratings were cut to default within weeks, and SEBI later penalised some agencies and tightened disclosure rules.'
    ],
    tags: ['rating-agencies', 'credit', 'bonds'],
    related: ['ilfs-crisis-2018', 'dhfl-collapse-2019', 'nse-indices'],
    sources: [
      { t: 'CRISIL — Wikipedia', u: 'https://en.wikipedia.org/wiki/CRISIL', k: 'wiki' },
      { t: 'CRISIL — official site', u: 'https://www.crisil.com/', k: 'official' }
    ]
  },
  {
    id: 'discount-brokers',
    title: 'Discount and app-based brokers (Zerodha and others)',
    type: 'broker',
    founded: '2010 (Zerodha)',
    hq: 'Bengaluru (Zerodha)',
    website: 'https://zerodha.com/',
    summary: 'Discount brokers such as Zerodha, founded in 2010 by Nithin and Nikhil Kamath, replaced percentage-based brokerage with flat or zero fees and online-only service, and app-based brokers like Groww and Upstox brought millions of first-time investors into the market.',
    body: [
      'Traditional full-service brokers charged a percentage of each trade and offered research and branch support. Discount brokers charge a small flat fee per order (and often nothing for long-term equity delivery), relying on technology, scale and online account opening.',
      'Zerodha became India’s largest broker by active clients in the late 2010s; app-first Groww overtook it around 2023. Their growth, alongside online KYC and UPI, drove the retail boom after 2020. Critics note that easy apps also made frequent trading and F&O speculation more accessible — a concern behind SEBI’s 2024 derivatives curbs.'
    ],
    tags: ['broker', 'retail-investors', 'fintech'],
    related: ['demat-10-crore-2022', 'covid-crash-2020', 'fo-curbs-2024', 'cdsl'],
    sources: [
      { t: 'Zerodha — Wikipedia', u: 'https://en.wikipedia.org/wiki/Zerodha', k: 'wiki' },
      { t: 'Zerodha — official site', u: 'https://zerodha.com/', k: 'official' }
    ]
  },
  {
    id: 'controller-of-capital-issues',
    title: 'Controller of Capital Issues (CCI)',
    type: 'government',
    founded: '1947',
    hq: 'New Delhi',
    summary: 'The Controller of Capital Issues, a government office under the Capital Issues (Control) Act, 1947, decided whether companies could raise money from the public and at what price, until it was abolished in 1992.',
    body: 'CCI approval usually fixed issue prices well below market value, so share issues were oversubscribed and allotment was a lottery. Its abolition in 1992 handed oversight of public issues to SEBI and ushered in free pricing — and a boom, and some abuses, in new issues.',
    tags: ['government', 'ipo', 'history', 'licence-raj'],
    related: ['capital-issues-control-1947', 'cci-abolished-1992', 'vanishing-companies-1990s', 'ministry-of-finance-dea'],
    sources: [
      { t: 'Economic liberalisation in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Economic_liberalisation_in_India', k: 'wiki' },
      { t: 'SEBI — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_and_Exchange_Board_of_India', k: 'wiki' }
    ]
  }
);
