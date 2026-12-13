/* data/markets/institutions-1.js — collection: institutions (exchanges, regulators, government) */
window.SITE.institutions.push(
  {
    id: 'bse',
    title: 'BSE (Bombay Stock Exchange)',
    type: 'exchange',
    founded: '1875',
    hq: 'Mumbai (Phiroze Jeejeebhoy Towers, Dalal Street)',
    website: 'https://www.bseindia.com/',
    summary: 'BSE, formerly the Bombay Stock Exchange, traces its roots to 1875 and is usually described as Asia’s oldest stock exchange; it publishes the Sensex and lists more companies than any other Indian exchange.',
    body: [
      'BSE began as an association of brokers who once met under banyan trees and became the centre of Indian share trading for more than a century. It traded by open outcry on a crowded floor until 1995, when it switched to its electronic BOLT system under competitive pressure from the newly founded NSE.',
      'In 2005 it was demutualised (separating broker members from ownership) and in 2017 it became India’s first listed stock exchange. Its subsidiaries include the Indian Clearing Corporation, the depository CDSL (in which it holds a stake), the index company Asia Index, India INX at GIFT City and BSE StAR MF, a widely used mutual-fund order platform.',
      'For years NSE dominated derivatives trading, but BSE’s relaunched Sensex options gained a large share of index-options volumes from 2023 onwards.'
    ],
    tags: ['exchange', 'bse', 'sensex'],
    related: ['bse-founded-1875', 'sensex-launch-1986', 'bse-bolt-1995', 'bse-listing-2017', 'iccl', 'asia-index', 'india-inx', 'cdsl'],
    sources: [
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki' },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' }
    ]
  },
  {
    id: 'nse',
    title: 'National Stock Exchange of India (NSE)',
    type: 'exchange',
    founded: '1992',
    hq: 'Mumbai (Exchange Plaza, Bandra Kurla Complex)',
    website: 'https://www.nseindia.com/',
    summary: 'NSE, set up in 1992 by government-owned financial institutions and trading since 1994, brought fully electronic, nationwide trading to India and is now the country’s largest exchange by trading volume, publishing the NIFTY 50.',
    body: [
      'NSE was designed from the start as a screen-based, demutualised exchange: brokers anywhere in India could connect to one order book, and a separate clearing corporation guaranteed settlement. It overtook BSE in equity turnover within about a year of opening.',
      'NSE pioneered equity derivatives in India in 2000–01. By the early 2020s it had become the world’s largest derivatives exchange by number of contracts traded, mostly because of very high volumes in Nifty and Bank Nifty index options.',
      'Its group includes NSE Clearing, NSE Indices, a stake in NSDL, and NSE International Exchange at GIFT City. NSE’s governance came under scrutiny in the co-location case, and its own long-planned stock-market listing was delayed for years as a result.'
    ],
    tags: ['exchange', 'nse', 'nifty', 'derivatives'],
    related: ['nse-incorporated-1992', 'nse-screen-trading-1994', 'nse-clearing', 'nse-indices', 'nse-ix', 'nse-colocation-case', 'nsdl'],
    sources: [
      { t: 'National Stock Exchange of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Stock_Exchange_of_India', k: 'wiki' },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' }
    ]
  },
  {
    id: 'msei',
    title: 'Metropolitan Stock Exchange of India (MSEI)',
    type: 'exchange',
    founded: '2008',
    hq: 'Mumbai',
    website: 'https://www.msei.in/',
    summary: 'MSEI, originally MCX Stock Exchange (MCX-SX), began with currency derivatives in 2008, won approval to trade shares in 2012 and was renamed in 2015; it is India’s third national stock exchange but has had a very small share of trading.',
    body: 'MCX-SX was promoted by Jignesh Shah’s Financial Technologies group alongside MCX, and fought a long legal battle with SEBI over its approval to trade equities. After the NSEL crisis, the original promoters had to exit. Despite repeated capital-raising and revival plans, volumes have remained tiny compared with NSE and BSE.',
    tags: ['exchange', 'msei'],
    related: ['mcx', 'nsel-scam-2013'],
    sources: [
      { t: 'Metropolitan Stock Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Metropolitan_Stock_Exchange', k: 'wiki' },
      { t: 'MSEI — official site', u: 'https://www.msei.in/', k: 'official' }
    ]
  },
  {
    id: 'mcx',
    title: 'Multi Commodity Exchange of India (MCX)',
    type: 'exchange',
    founded: '2003',
    hq: 'Mumbai',
    website: 'https://www.mcxindia.com/',
    summary: 'MCX, which began trading in 2003, is India’s largest commodity derivatives exchange, dominant in futures and options on gold, silver, crude oil, natural gas and base metals.',
    body: 'MCX was founded by the Financial Technologies group and became, in 2012, the first Indian exchange to list its own shares. After the NSEL crisis the founders had to sell their stake, and Kotak Mahindra Bank became an anchor shareholder. Since 2015 MCX has been regulated by SEBI.',
    tags: ['exchange', 'commodities', 'derivatives'],
    related: ['commodity-exchanges-2003', 'ncdex', 'forward-markets-commission', 'msei'],
    sources: [
      { t: 'Multi Commodity Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Multi_Commodity_Exchange', k: 'wiki' },
      { t: 'MCX — official site', u: 'https://www.mcxindia.com/', k: 'official' }
    ]
  },
  {
    id: 'ncdex',
    title: 'National Commodity & Derivatives Exchange (NCDEX)',
    type: 'exchange',
    founded: '2003',
    hq: 'Mumbai',
    website: 'https://www.ncdex.com/',
    summary: 'NCDEX, promoted by institutions including LIC, NABARD and NSE and trading since 2003, is India’s main exchange for agricultural commodity derivatives such as guar, cotton seed, spices and pulses.',
    body: 'Farm futures are politically sensitive in India: regulators have suspended trading in several food commodities at times of high inflation. NCDEX has also worked on warehouse receipts and farmer-producer organisations to help farmers use the market.',
    tags: ['exchange', 'commodities', 'agriculture'],
    related: ['commodity-exchanges-2003', 'mcx'],
    sources: [
      { t: 'National Commodity and Derivatives Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Commodity_and_Derivatives_Exchange', k: 'wiki' },
      { t: 'NCDEX — official site', u: 'https://www.ncdex.com/', k: 'official' }
    ]
  },
  {
    id: 'india-inx',
    title: 'India International Exchange (India INX)',
    type: 'exchange',
    founded: '2017',
    hq: 'GIFT City, Gandhinagar (Gujarat)',
    website: 'https://www.indiainx.com/',
    summary: 'India INX, a BSE subsidiary, opened in January 2017 as India’s first international exchange, at GIFT City, trading derivatives and listing bonds in foreign currencies.',
    body: 'Trades on India INX are denominated mainly in US dollars and fall under the special rules of the International Financial Services Centre, regulated by IFSCA. It has become a venue for listing foreign-currency bonds by Indian companies.',
    tags: ['exchange', 'gift-city', 'ifsc'],
    related: ['bse', 'gift-city-exchanges-2017', 'ifsca', 'nse-ix'],
    sources: [
      { t: 'GIFT City — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_City', k: 'wiki' },
      { t: 'India INX — official site', u: 'https://www.indiainx.com/', k: 'official' }
    ]
  },
  {
    id: 'nse-ix',
    title: 'NSE International Exchange (NSE IX)',
    type: 'exchange',
    founded: '2017',
    hq: 'GIFT City, Gandhinagar (Gujarat)',
    website: 'https://www.nseix.com/',
    summary: 'NSE’s international exchange at GIFT City, launched in 2017 as NSE IFSC, is home to GIFT Nifty — the dollar-denominated Nifty futures that moved from Singapore in 2023.',
    body: 'Besides GIFT Nifty, NSE IX offers trading in some US stocks through depository receipts and other products for foreign and eligible Indian investors under IFSC rules.',
    tags: ['exchange', 'gift-city', 'gift-nifty'],
    related: ['nse', 'gift-nifty-2023', 'gift-city-exchanges-2017', 'ifsca'],
    sources: [
      { t: 'GIFT City — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_City', k: 'wiki' },
      { t: 'NSE International Exchange — official site', u: 'https://www.nseix.com/', k: 'official' }
    ]
  },
  {
    id: 'regional-stock-exchanges',
    title: 'Regional stock exchanges',
    type: 'exchange',
    summary: 'Before nationwide screen trading, India had around 20 regional stock exchanges — in Ahmedabad, Calcutta, Madras, Delhi, Bangalore and other cities — almost all of which have since closed or been derecognised.',
    body: [
      'Regional exchanges let local companies list and local investors trade without going through Bombay. Some, like Ahmedabad (1894) and Calcutta (1908), were old and important; most others were set up after independence.',
      'Once NSE and BSE offered terminals across the country, trading on regional exchanges dried up. Many tried to survive through subsidiaries that became brokers on NSE and BSE. In 2012 SEBI introduced an exit policy, and over the next few years almost all regional exchanges surrendered recognition or were derecognised; the Calcutta Stock Exchange was among the last to wind down.'
    ],
    tags: ['exchange', 'regional-exchange', 'history'],
    related: ['ahmedabad-exchange-1894', 'calcutta-exchange-1908', 'nse-screen-trading-1994'],
    sources: [
      { t: 'Calcutta Stock Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Calcutta_Stock_Exchange', k: 'wiki' },
      { t: 'List of stock exchanges in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/List_of_stock_exchanges_in_India', k: 'wiki' }
    ]
  },
  {
    id: 'sebi',
    title: 'Securities and Exchange Board of India (SEBI)',
    type: 'regulator',
    founded: '1988 (statutory since 1992)',
    hq: 'Mumbai (Bandra Kurla Complex)',
    website: 'https://www.sebi.gov.in/',
    summary: 'SEBI is India’s securities-market regulator: it writes and enforces the rules for exchanges, brokers, depositories, mutual funds, listed companies, research analysts and investment advisers, with a mandate to protect investors.',
    body: [
      'SEBI was created in 1988 without legal powers and became a statutory body under the SEBI Act of 1992. It is run by a board with a chairperson appointed by the central government, whole-time members and nominees from the Finance Ministry and the RBI.',
      'Its powers have grown over time: it can register and inspect intermediaries, investigate insider trading and manipulation, order disgorgement of illegal gains, impose penalties, bar people from the market and, since 2014, search premises and attach property. Its orders can be appealed to the Securities Appellate Tribunal and then the Supreme Court.',
      'Since 2015 SEBI has also regulated commodity derivatives. Beginners mostly meet SEBI through rules that protect them — KYC, risk disclosures, limits on leverage, mutual-fund categories and the SCORES grievance portal for complaints.'
    ],
    tags: ['regulator', 'sebi', 'regulation'],
    related: ['sebi-set-up-1988', 'sebi-act-1992', 'securities-laws-amendment-2014', 'sat', 'fmc-merger-2015', 'nism'],
    sources: [
      { t: 'SEBI — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_and_Exchange_Board_of_India', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' }
    ]
  },
  {
    id: 'rbi',
    title: 'Reserve Bank of India (RBI)',
    type: 'regulator',
    founded: '1935',
    hq: 'Mumbai',
    website: 'https://www.rbi.org.in/',
    summary: 'The RBI is India’s central bank: it sets interest rates, manages the rupee and foreign-exchange rules, regulates banks and NBFCs, and runs the government-bond market — all of which strongly influence share prices.',
    body: [
      'Changes in the RBI’s policy **repo rate** — the rate at which it lends to banks — affect borrowing costs across the economy and are closely watched by stock investors. Its foreign-exchange rules shape how foreigners invest in India and how Indians invest abroad (for example, the Liberalised Remittance Scheme).',
      'The RBI regulates government securities, money markets and currency derivatives, sometimes jointly with SEBI. Many market crises — the 1992 scam, CRB, IL&FS, DHFL and Yes Bank — involved banks or NBFCs under its supervision. Since 2021 its Retail Direct scheme lets individuals buy government bonds directly.'
    ],
    tags: ['regulator', 'central-bank', 'rbi', 'interest-rates'],
    related: ['rbi-founded-1935', 'securities-scam-1992', 'yes-bank-crisis-2020', 'dhfl-collapse-2019'],
    sources: [
      { t: 'Reserve Bank of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Reserve_Bank_of_India', k: 'wiki' },
      { t: 'Reserve Bank of India — official site', u: 'https://www.rbi.org.in/', k: 'official' }
    ]
  },
  {
    id: 'irdai',
    title: 'Insurance Regulatory and Development Authority of India (IRDAI)',
    type: 'regulator',
    founded: '1999 (Act); operational 2000',
    hq: 'Hyderabad',
    website: 'https://irdai.gov.in/',
    summary: 'IRDAI regulates insurance companies, including how they invest policyholders’ money in shares and bonds and how market-linked products like ULIPs are sold.',
    body: 'Insurers — LIC above all — are among the largest investors in Indian markets. In 2009–10 SEBI and IRDAI clashed publicly over who should regulate ULIPs (unit-linked insurance plans), which combine insurance with market investment; the government settled the dispute in IRDAI’s favour.',
    tags: ['regulator', 'insurance'],
    related: ['lic', 'sebi'],
    sources: [
      { t: 'Insurance Regulatory and Development Authority — Wikipedia', u: 'https://en.wikipedia.org/wiki/Insurance_Regulatory_and_Development_Authority', k: 'wiki' },
      { t: 'IRDAI — official site', u: 'https://irdai.gov.in/', k: 'official' }
    ]
  },
  {
    id: 'pfrda',
    title: 'Pension Fund Regulatory and Development Authority (PFRDA)',
    type: 'regulator',
    founded: '2003 (statutory since 2014)',
    hq: 'New Delhi',
    website: 'https://www.pfrda.org.in/',
    summary: 'PFRDA regulates the National Pension System (NPS) and Atal Pension Yojana; NPS money is managed by pension fund managers who invest part of it in shares, making NPS a steady source of long-term equity investment.',
    body: 'NPS started in 2004 for new central-government employees and was opened to all citizens in 2009. Subscribers choose how much goes to equities (subject to caps) and which fund manager handles it.',
    tags: ['regulator', 'pension', 'nps'],
    related: ['ministry-of-finance-dea'],
    sources: [
      { t: 'Pension Fund Regulatory and Development Authority — Wikipedia', u: 'https://en.wikipedia.org/wiki/Pension_Fund_Regulatory_and_Development_Authority', k: 'wiki' },
      { t: 'PFRDA — official site', u: 'https://www.pfrda.org.in/', k: 'official' }
    ]
  },
  {
    id: 'ifsca',
    title: 'International Financial Services Centres Authority (IFSCA)',
    type: 'regulator',
    founded: '2020',
    hq: 'GIFT City, Gandhinagar (Gujarat)',
    website: 'https://ifsca.gov.in/',
    summary: 'IFSCA, set up in 2020 under a 2019 Act, is the single regulator for banking, capital markets, insurance and funds in India’s International Financial Services Centres, currently GIFT City.',
    body: 'Before IFSCA, financial firms at GIFT City answered to the RBI, SEBI, IRDAI and PFRDA separately. A single regulator was meant to make GIFT City competitive with hubs like Singapore and Dubai. It oversees India INX and NSE IX and the trading of GIFT Nifty.',
    tags: ['regulator', 'gift-city', 'ifsc'],
    related: ['gift-city-exchanges-2017', 'india-inx', 'nse-ix', 'gift-nifty-2023'],
    sources: [
      { t: 'International Financial Services Centres Authority — Wikipedia', u: 'https://en.wikipedia.org/wiki/International_Financial_Services_Centres_Authority', k: 'wiki' },
      { t: 'IFSCA — official site', u: 'https://ifsca.gov.in/', k: 'official' }
    ]
  },
  {
    id: 'forward-markets-commission',
    title: 'Forward Markets Commission (FMC)',
    type: 'regulator',
    founded: '1953',
    hq: 'Mumbai',
    summary: 'The FMC regulated commodity futures under the Forward Contracts (Regulation) Act, 1952 for more than six decades, until it was merged into SEBI in September 2015.',
    body: 'The FMC sat under a ministry rather than being an independent regulator, and had limited powers. The NSEL crisis of 2013 — in a spot market that fell outside its direct remit — strengthened the case for moving commodity derivatives to SEBI.',
    tags: ['regulator', 'commodities', 'history'],
    related: ['fmc-merger-2015', 'nsel-scam-2013', 'mcx', 'ncdex'],
    sources: [
      { t: 'Forward Markets Commission — Wikipedia', u: 'https://en.wikipedia.org/wiki/Forward_Markets_Commission', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' }
    ]
  },
  {
    id: 'ministry-of-finance-dea',
    title: 'Ministry of Finance — Department of Economic Affairs',
    type: 'government',
    hq: 'New Delhi (North Block)',
    website: 'https://dea.gov.in/',
    summary: 'The Department of Economic Affairs in the Union Finance Ministry frames policy and laws for the capital markets, prepares the Union Budget (including tax on market gains) and works with SEBI, the RBI and other regulators.',
    body: 'Changes to securities laws such as the SCRA, the SEBI Act and the Depositories Act start here before going to Parliament, and the department also handles rules on foreign investment and the government’s own borrowing. Budget announcements on capital gains tax or the Securities Transaction Tax can move markets on the day.',
    tags: ['government', 'policy', 'budget', 'tax'],
    related: ['scra-1956', 'ltcg-tax-2018', 'sebi', 'controller-of-capital-issues'],
    sources: [
      { t: 'Ministry of Finance (India) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ministry_of_Finance_(India)', k: 'wiki' },
      { t: 'Department of Economic Affairs — official site', u: 'https://dea.gov.in/', k: 'gov' }
    ]
  },
  {
    id: 'sat',
    title: 'Securities Appellate Tribunal (SAT)',
    type: 'regulator',
    founded: '1995 (under SEBI Act amendments)',
    hq: 'Mumbai',
    summary: 'SAT is a specialised tribunal that hears appeals against orders of SEBI (and of the insurance and pension regulators); its decisions can be challenged only in the Supreme Court.',
    body: 'Anyone penalised or barred by SEBI — from a small trader to a stock exchange — can appeal to SAT. It has upheld many SEBI orders (such as in the Sahara case) and modified or overturned others (as in parts of the NSE co-location case), so it is an important check on the regulator.',
    tags: ['tribunal', 'appeals', 'regulation'],
    related: ['sebi', 'sahara-ofcd-case', 'nse-colocation-case'],
    sources: [
      { t: 'Securities Appellate Tribunal — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_Appellate_Tribunal', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' }
    ]
  }
);
