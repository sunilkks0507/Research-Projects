/* data/markets/institutions-1.js — collection: institutions (exchanges, regulators, government) */
window.SITE.institutions.push(
  {
    id: 'bse',
    title: 'BSE (Bombay Stock Exchange)',
    type: 'exchange',
    founded: '1875',
    hq: 'Mumbai',
    website: 'https://www.bseindia.com/',
    summary: 'BSE, formerly the Bombay Stock Exchange, traces its roots to 1875 and is usually described as Asia’s oldest stock exchange; it publishes the Sensex.',
    body: [
      'BSE began as an association of brokers who once met under banyan trees and became the centre of Indian share trading for more than a century. It traded by open outcry on a crowded floor until 1995, when it switched to its electronic BOLT (BSE On-Line Trading) system, by then facing competition from the newly founded NSE.',
      'Under a corporatisation and demutualisation scheme notified in 2005, it separated broker members from ownership (the change was completed by 2007), and on 3 February 2017 it became India’s first listed stock exchange. Its group companies include the Indian Clearing Corporation, India INX at GIFT City and BSE StAR MF, the leading exchange-based mutual-fund order platform.',
      'For years NSE dominated derivatives trading, but after BSE relaunched Sensex and Bankex derivatives in May 2023 its share of equity-derivatives turnover rose quickly, passing about a fifth by 2024.'
    ],
    tags: ['exchange', 'bse', 'sensex'],
    related: ['bse-founded-1875', 'sensex-launch-1986', 'bse-bolt-1995', 'bse-listing-2017', 'iccl', 'asia-index', 'india-inx', 'cdsl'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki', unverified: true },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' },
      { t: 'BSE Group Companies', u: 'https://bseindia.com/static/about/group_companies.html', k: 'official' },
      { t: 'Banyan tree to BOLT: 140 years of BSE — Business Standard', u: 'https://www.business-standard.com/article/markets/banyan-tree-to-bolt-140-years-of-bse-115070900801_1.html', k: 'news' },
      { t: 'BSE now corners a fifth of derivatives market share — Business Standard', u: 'https://www.business-standard.com/amp/markets/news/bse-now-corners-a-fifth-of-derivatives-market-share-amid-wider-acceptance-124050100832_1.html', k: 'news' }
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
      'NSE was designed from the start as a screen-based, demutualised exchange: brokers anywhere in India could connect to one order book, and a separate clearing corporation guaranteed settlement. It soon overtook BSE in equity turnover.',
      'NSE launched index futures on 12 June 2000, starting equity derivatives trading in India along with BSE. The Futures Industry Association’s survey has ranked it the world’s largest derivatives exchange by number of contracts traded, mostly because of very high volumes in Nifty and Bank Nifty index options.',
      'Its group includes NSE Clearing and NSE International Exchange at GIFT City. NSE first sought approval for its own stock-market listing in 2016, but the co-location case and governance concerns held it up for years; SEBI issued its no-objection only in January 2026.'
    ],
    tags: ['exchange', 'nse', 'nifty', 'derivatives'],
    related: ['nse-incorporated-1992', 'nse-screen-trading-1994', 'nse-clearing', 'nse-indices', 'nse-ix', 'nse-colocation-case', 'nsdl'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'National Stock Exchange of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Stock_Exchange_of_India', k: 'wiki', unverified: true },
      { t: 'NSE India — official site', u: 'https://www.nseindia.com/', k: 'official' },
      { t: 'NSE — History & Milestones', u: 'https://www.nseindia.com/national-stock-exchange/history-milestones', k: 'official' },
      { t: 'Markets regulator SEBI clears NSE IPO after years of delays — Business Today', u: 'https://www.businesstoday.in/markets/ipo-corner/story/nse-ipo-markets-regulator-sebi-clears-nse-ipo-after-years-of-delays-listing-process-set-in-motion-513748-2026-01-30', k: 'news' }
    ]
  },
  {
    id: 'msei',
    title: 'Metropolitan Stock Exchange of India (MSEI)',
    type: 'exchange',
    founded: '2008',
    hq: 'Mumbai',
    website: 'https://www.msei.in/',
    summary: 'MSEI, originally MCX Stock Exchange (MCX-SX), began with currency derivatives in October 2008, won SEBI approval to trade shares and equity derivatives in July 2012 and took its present name in 2014–15; it is a national stock exchange but has had a very small share of trading.',
    body: 'MCX-SX was set up as a subsidiary of MCX within Jignesh Shah’s Financial Technologies group, and had to struggle for years to win approval to trade equities. After the NSEL crisis, the original promoters had to step back, and the renaming to Metropolitan Stock Exchange (approved by SEBI in September 2014 and effective in March 2015) was part of that clean-up. Despite revival plans, volumes have remained tiny compared with NSE and BSE.',
    tags: ['exchange', 'msei'],
    related: ['mcx', 'nsel-scam-2013'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Metropolitan Stock Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Metropolitan_Stock_Exchange', k: 'wiki', unverified: true },
      { t: 'MSEI — official site', u: 'https://www.msei.in/', k: 'official' },
      { t: 'MCX-SX renamed Metropolitan Stock Exchange — Business Standard', u: 'https://www.business-standard.com/article/markets/mcx-sx-renamed-metropolitan-stock-exchange-114092300974_1.html', k: 'news' }
    ]
  },
  {
    id: 'mcx',
    title: 'Multi Commodity Exchange of India (MCX)',
    type: 'exchange',
    founded: '2003',
    hq: 'Mumbai',
    website: 'https://www.mcxindia.com/',
    summary: 'MCX, which began trading in November 2003, is India’s main exchange for non-farm commodity derivatives such as futures and options on gold, silver, crude oil, natural gas and base metals.',
    body: 'MCX was founded by the Financial Technologies group and became, with its IPO in February 2012, the first Indian exchange to list its own shares. After the NSEL crisis the regulator declared the founders not “fit and proper”, and in 2014 Financial Technologies sold its last 15% stake to Kotak Mahindra Bank for about ₹459 crore. Since 2015, when the Forward Markets Commission merged into SEBI, MCX has been regulated by SEBI.',
    tags: ['exchange', 'commodities', 'derivatives'],
    related: ['commodity-exchanges-2003', 'ncdex', 'forward-markets-commission', 'msei'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Multi Commodity Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Multi_Commodity_Exchange', k: 'wiki' },
      { t: 'MCX — official site', u: 'https://www.mcxindia.com/', k: 'official', unverified: true },
      { t: 'Kotak to buy 15% stake in MCX for Rs 459 cr — Business Standard', u: 'https://www.business-standard.com/article/companies/kotak-to-buy-15-stake-in-mcx-for-rs-459-cr-114072100046_1.html', k: 'news' }
    ]
  },
  {
    id: 'ncdex',
    title: 'National Commodity & Derivatives Exchange (NCDEX)',
    type: 'exchange',
    founded: '2003',
    hq: 'Mumbai',
    website: 'https://www.ncdex.com/',
    summary: 'NCDEX, promoted by institutions including LIC, NABARD, NSE and ICICI Bank and trading since December 2003, is India’s main exchange for agricultural commodity derivatives.',
    body: 'Farm futures are politically sensitive in India: in 2021, to fight high food inflation, SEBI suspended futures trading in seven farm commodities — including wheat, chana, mustard, soybean, crude palm oil, paddy and moong — and kept extending the ban for years. Those products had made up more than 70% of agri-futures volumes, so the suspension hit NCDEX hard. NCDEX has also tried to help farmers and farmer-producer organisations use the market.',
    tags: ['exchange', 'commodities', 'agriculture'],
    related: ['commodity-exchanges-2003', 'mcx'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'National Commodity and Derivatives Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Commodity_and_Derivatives_Exchange', k: 'wiki' },
      { t: 'NCDEX — official site', u: 'https://www.ncdex.com/', k: 'official', unverified: true },
      { t: 'NCDEX suffers major losses as suspension of futures gets extended — Business Standard', u: 'https://www.business-standard.com/amp/economy/news/ncdex-suffers-major-losses-as-suspension-of-futures-gets-extended-123102900745_1.html', k: 'news' }
    ]
  },
  {
    id: 'india-inx',
    title: 'India International Exchange (India INX)',
    type: 'exchange',
    founded: '2017',
    hq: 'GIFT City, Gandhinagar (Gujarat)',
    website: 'https://www.indiainx.com/',
    summary: 'India INX, a wholly owned BSE subsidiary, was inaugurated on 9 January 2017 as India’s first international exchange, at GIFT City, trading in foreign currencies.',
    body: 'Trades on India INX are denominated mainly in US dollars and fall under the special rules of the International Financial Services Centre, regulated by IFSCA. It is cleared by its sister company India International Clearing Corporation (India ICC).',
    tags: ['exchange', 'gift-city', 'ifsc'],
    related: ['bse', 'gift-city-exchanges-2017', 'ifsca', 'nse-ix'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'GIFT City — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_City', k: 'wiki', unverified: true },
      { t: 'India INX — official site', u: 'https://www.indiainx.com/', k: 'official', unverified: true },
      { t: 'India International Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/India_International_Exchange', k: 'wiki' }
    ]
  },
  {
    id: 'nse-ix',
    title: 'NSE International Exchange (NSE IX)',
    type: 'exchange',
    founded: '2017',
    hq: 'GIFT City, Gandhinagar (Gujarat)',
    website: 'https://www.nseix.com/',
    summary: 'NSE’s international exchange at GIFT City, which began trading in June 2017 as NSE IFSC, is home to GIFT Nifty — the dollar-denominated Nifty futures that moved from Singapore (where they traded as SGX Nifty) on 3 July 2023.',
    body: 'GIFT Nifty trades for about 21 hours a day and is open to foreign investors and other eligible participants under IFSC rules, not to ordinary Indian retail traders. NSE IX also offers other products for foreign and eligible Indian investors.',
    tags: ['exchange', 'gift-city', 'gift-nifty'],
    related: ['nse', 'gift-nifty-2023', 'gift-city-exchanges-2017', 'ifsca'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'GIFT City — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_City', k: 'wiki', unverified: true },
      { t: 'NSE International Exchange — official site', u: 'https://www.nseix.com/', k: 'official', unverified: true },
      { t: 'NSE International Exchange — Milestones', u: 'https://www.nseindia.com/nse-international-exchange/milestones', k: 'official' },
      { t: 'GIFT Nifty — Wikipedia', u: 'https://en.wikipedia.org/wiki/GIFT_Nifty', k: 'wiki' }
    ]
  },
  {
    id: 'regional-stock-exchanges',
    title: 'Regional stock exchanges',
    type: 'exchange',
    summary: 'Before nationwide screen trading, India had many regional stock exchanges — in Ahmedabad, Calcutta, Madras, Delhi, Bangalore and other cities — almost all of which have since closed or been derecognised.',
    body: [
      'Regional exchanges let local companies list and local investors trade without going through Bombay. Some, like Ahmedabad (1894) and Calcutta (1908), were old and important; most others were set up after independence.',
      'Once NSE and BSE offered terminals across the country, trading on regional exchanges dried up. Many tried to survive through subsidiaries that became brokers on NSE and BSE. In May 2012 SEBI set an exit policy (exchanges without ₹1,000 crore of annual turnover were given two years to exit), and between 2013 and 2015 most regional exchanges surrendered recognition or were derecognised. The Calcutta Stock Exchange did not apply to exit and fought SEBI in the Calcutta High Court, which backed the regulator.'
    ],
    tags: ['exchange', 'regional-exchange', 'history'],
    related: ['ahmedabad-exchange-1894', 'calcutta-exchange-1908', 'nse-screen-trading-1994'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Calcutta Stock Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Calcutta_Stock_Exchange', k: 'wiki' },
      { t: 'List of stock exchanges in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/List_of_stock_exchanges_in_India', k: 'wiki', unverified: true },
      { t: 'Ahmedabad Stock Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ahmedabad_Stock_Exchange', k: 'wiki' },
      { t: 'SEBI circular — Exit policy for de-recognized/non-operational stock exchanges (May 2012)', u: 'https://www.sebi.gov.in/legal/circulars/may-2012/exit-policy-for-de-recognized-non-operational-stock-exchanges_22825.html', k: 'gov' },
      { t: 'Sebi spells out exit route for regional exchanges — Business Standard', u: 'https://www.business-standard.com/article/markets/sebi-spells-out-exit-route-for-regional-exchanges-112040300006_1.html', k: 'news' }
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
      'Its powers have grown over time: it can register and inspect intermediaries, investigate insider trading and manipulation, order disgorgement of illegal gains, impose penalties, bar people from the market and, since 2014, search premises (with a court’s approval) and attach property. Its orders can be appealed to the Securities Appellate Tribunal and then the Supreme Court.',
      'Since 2015 SEBI has also regulated commodity derivatives. Beginners mostly meet SEBI through rules that protect them — KYC, risk disclosures, limits on leverage, mutual-fund categories and the SCORES grievance portal for complaints.'
    ],
    tags: ['regulator', 'sebi', 'regulation'],
    related: ['sebi-set-up-1988', 'sebi-act-1992', 'securities-laws-amendment-2014', 'sat', 'fmc-merger-2015', 'nism'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'SEBI — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_and_Exchange_Board_of_India', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'About SEBI', u: 'https://www.sebi.gov.in/about-sebi.html', k: 'official' },
      { t: 'Securities Laws (Amendment) Act, 2014 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_Laws_(Amendment)_Act,_2014', k: 'wiki' }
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
      'The RBI regulates government securities, money markets and currency derivatives, sometimes jointly with SEBI. Many market crises — the 1992 scam, CRB, IL&FS, DHFL and Yes Bank — involved banks or NBFCs under its supervision. Since November 2021 its Retail Direct scheme lets individuals open a gilt account with the RBI and buy government bonds directly.'
    ],
    tags: ['regulator', 'central-bank', 'rbi', 'interest-rates'],
    related: ['rbi-founded-1935', 'securities-scam-1992', 'yes-bank-crisis-2020', 'dhfl-collapse-2019'],
    checked: '2026-12',
    sources: [
      { t: 'Reserve Bank of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Reserve_Bank_of_India', k: 'wiki' },
      { t: 'Reserve Bank of India — official site', u: 'https://www.rbi.org.in/', k: 'official' },
      { t: 'Retail Direct Scheme: allowing retail investors to open gilt accounts with RBI — RBI press release', u: 'https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=51883', k: 'official' }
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
    body: 'Insurers — LIC above all — are among the largest investors in Indian markets. In 2010 SEBI and IRDAI clashed publicly over who should regulate ULIPs (unit-linked insurance plans), which combine insurance with market investment: in April 2010 SEBI barred 14 insurers from selling them, and in June 2010 a government ordinance — later passed by Parliament — settled the dispute in IRDAI’s favour.',
    tags: ['regulator', 'insurance'],
    related: ['lic', 'sebi'],
    checked: '2026-12',
    sources: [
      { t: 'Insurance Regulatory and Development Authority — Wikipedia', u: 'https://en.wikipedia.org/wiki/Insurance_Regulatory_and_Development_Authority', k: 'wiki' },
      { t: 'IRDAI — official site', u: 'https://irdai.gov.in/', k: 'official', unverified: true },
      { t: 'IRDA wins Ulip battle — Business Standard', u: 'https://www.business-standard.com/article/finance/irda-wins-ulip-battle-110062000012_1.html', k: 'news' }
    ]
  },
  {
    id: 'pfrda',
    title: 'Pension Fund Regulatory and Development Authority (PFRDA)',
    type: 'regulator',
    founded: '2003 (interim); statutory since 2014',
    hq: 'New Delhi',
    website: 'https://www.pfrda.org.in/',
    summary: 'PFRDA regulates the National Pension System (NPS) and Atal Pension Yojana; NPS money is managed by pension fund managers who invest part of it in shares, making NPS a steady source of long-term equity investment.',
    body: 'NPS started on 1 January 2004 for new central-government employees and was opened to all citizens on 1 May 2009. PFRDA itself began as an interim body in 2003 and became statutory when the PFRDA Act, 2013 came into force on 1 February 2014. Subscribers choose how much goes to equities (subject to caps) and which fund manager handles it.',
    tags: ['regulator', 'pension', 'nps'],
    related: ['ministry-of-finance-dea'],
    checked: '2026-12',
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
    summary: 'IFSCA, set up on 27 April 2020 under the International Financial Services Centres Authority Act, 2019, is the single regulator for banking, capital markets, insurance and funds in India’s International Financial Services Centres, currently GIFT City.',
    body: 'Before IFSCA, financial firms at GIFT City answered to the RBI, SEBI, IRDAI and PFRDA separately. A single regulator was meant to make GIFT City competitive with hubs like Singapore and Dubai. It oversees India INX and NSE IX and the trading of GIFT Nifty.',
    tags: ['regulator', 'gift-city', 'ifsc'],
    related: ['gift-city-exchanges-2017', 'india-inx', 'nse-ix', 'gift-nifty-2023'],
    checked: '2026-12',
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
    summary: 'The FMC regulated commodity futures under the Forward Contracts (Regulation) Act, 1952 for more than six decades, until it was merged into SEBI on 28 September 2015.',
    body: 'The FMC sat under a ministry (Consumer Affairs, and from 2013 Finance) rather than being an independent regulator, and had limited powers. The 2015–16 Union Budget announced the merger, and the 1952 Act was repealed with effect from 29 September 2015. The NSEL crisis of 2013 — in a spot market that fell outside its direct remit — strengthened the case for moving commodity derivatives to SEBI.',
    tags: ['regulator', 'commodities', 'history'],
    related: ['fmc-merger-2015', 'nsel-scam-2013', 'mcx', 'ncdex'],
    checked: '2026-12',
    sources: [
      { t: 'Forward Markets Commission — Wikipedia', u: 'https://en.wikipedia.org/wiki/Forward_Markets_Commission', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'Finance Minister unveils merger of FMC with SEBI — SEBI press release', u: 'https://www.sebi.gov.in/media/press-releases/sep-2015/finance-minister-unveils-merger-of-fmc-with-sebi_30729.html', k: 'official' }
    ]
  },
  {
    id: 'ministry-of-finance-dea',
    title: 'Ministry of Finance — Department of Economic Affairs',
    type: 'government',
    hq: 'New Delhi (North Block; general postal address now Kartavya Bhawan-1)',
    website: 'https://dea.gov.in/',
    summary: 'The Department of Economic Affairs in the Union Finance Ministry frames policy and laws for the capital markets, prepares the Union Budget (including tax on market gains) and works with SEBI, the RBI and other regulators.',
    body: 'Its Financial Markets Division handles policy for the primary and secondary securities markets, external markets and commodity derivatives, so proposed changes to securities laws such as the SCRA, the SEBI Act and the Depositories Act are usually prepared here before going to Parliament; the DEA Secretary is also a government nominee on SEBI’s board. The department also deals with foreign investment and the government’s own borrowing. Budget announcements on capital gains tax or the Securities Transaction Tax can move markets on the day.',
    tags: ['government', 'policy', 'budget', 'tax'],
    related: ['scra-1956', 'ltcg-tax-2018', 'sebi', 'controller-of-capital-issues'],
    checked: '2026-12',
    sources: [
      { t: 'Ministry of Finance (India) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ministry_of_Finance_(India)', k: 'wiki' },
      { t: 'Department of Economic Affairs — official site', u: 'https://dea.gov.in/', k: 'gov' },
      { t: 'Financial Markets Division — Department of Economic Affairs', u: 'https://dea.gov.in/our-organizations/financial-markets-division', k: 'gov' }
    ]
  },
  {
    id: 'sat',
    title: 'Securities Appellate Tribunal (SAT)',
    type: 'regulator',
    founded: '1995 (under Section 15K of the SEBI Act)',
    hq: 'Mumbai',
    summary: 'SAT is a specialised tribunal, with a single bench in Mumbai, that hears appeals against orders of SEBI and of some other financial regulators such as IRDAI; further appeals against its decisions go to the Supreme Court.',
    body: 'Anyone penalised or barred by SEBI — from a small trader to a stock exchange — can appeal to SAT. It has upheld many SEBI orders (such as the order for a Sahara company to refund about ₹14,106 crore raised through OFCDs) and modified or overturned others — in January 2023 it set aside SEBI’s roughly ₹625 crore disgorgement order against NSE in the co-location case, while directing NSE to pay ₹100 crore for lapses — so it is an important check on the regulator.',
    tags: ['tribunal', 'appeals', 'regulation'],
    related: ['sebi', 'sahara-ofcd-case', 'nse-colocation-case'],
    confidence: 'medium', checked: '2026-12',
    sources: [
      { t: 'Securities Appellate Tribunal — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_Appellate_Tribunal', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' },
      { t: 'NSE co-location scam: SAT sets aside SEBI order for disgorgement — Bar & Bench', u: 'https://www.barandbench.com/news/nse-co-location-scam-sat-sets-aside-sebi-order-disgorgement-amounts-nse-chitra-ramkrishna-ravi-narain', k: 'news' }
    ]
  }
);
