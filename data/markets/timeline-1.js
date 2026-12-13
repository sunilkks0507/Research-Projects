/* data/markets/timeline-1.js — collection: timeline (mid-1850s to 1991) */
window.SITE.timeline.push(
  {
    id: 'banyan-tree-brokers',
    title: 'Brokers gather under a banyan tree in Bombay',
    year: 1855,
    era: 'early',
    summary: 'By around the mid-1850s a handful of share brokers were meeting informally under banyan trees near Bombay’s Town Hall to buy and sell shares of the few joint-stock companies then in existence.',
    body: [
      'There was no building, no rulebook and no screen — just a group of brokers (traditionally described as a few Gujarati and Parsi traders) who met in the open to match buyers and sellers. Deals were sealed on trust and word of mouth.',
      'As the group grew, the brokers kept moving to find space, and by 1874 they had settled on what became known as **Dalal Street** ("dalal" means broker). The informal club is the ancestor of today’s BSE.'
    ],
    tags: ['bse', 'origins', 'mumbai'],
    related: ['bse-founded-1875', 'bse'],
    sources: [
      { t: 'BSE (formerly Bombay Stock Exchange) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki' },
      { t: 'Dalal Street — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dalal_Street', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'share-mania-1865',
    title: 'The Bombay "share mania" bursts',
    year: 1865,
    era: 'early',
    summary: 'A speculative boom in Bombay shares, fuelled by cotton profits during the American Civil War, collapsed when the war ended in 1865 — India’s first big market crash.',
    body: [
      'When the American Civil War (1861–65) cut off cotton from the US South, Indian cotton prices soared and Bombay merchants suddenly had huge profits to invest. Dozens of new banks, land-reclamation and financial companies were floated, and their shares were bid up wildly. The financier **Premchand Roychand** was the best-known figure of the boom.',
      'When the war ended, cotton prices fell, the cash dried up and share prices crashed. Many companies failed, including the original Bank of Bombay. The episode is an early Indian example of a bubble built on borrowed money and easy optimism.'
    ],
    tags: ['crash', 'bubble', '19th-century'],
    related: ['banyan-tree-brokers'],
    sources: [
      { t: 'Premchand Roychand — Wikipedia', u: 'https://en.wikipedia.org/wiki/Premchand_Roychand', k: 'wiki', unverified: true },
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki' },
      { t: 'How Abraham Lincoln triggered India’s first stock market crash — Business Standard', u: 'https://www.business-standard.com/article/beyond-business/150-years-later-115071001354_1.html', k: 'news' }
    ],
    checked: '2026-12'
  },
  {
    id: 'bse-founded-1875',
    title: 'Native Share & Stock Brokers’ Association founded',
    year: 1875,
    date: '1875-07-09',
    era: 'early',
    summary: 'Brokers in Bombay formally organised themselves as "The Native Share & Stock Brokers’ Association" in 1875 — the body that became the Bombay Stock Exchange, now BSE, usually called Asia’s oldest stock exchange.',
    body: [
      'Forming an association gave the brokers written rules, a membership fee and a way to settle disputes among members. It turned an open-air club into an institution.',
      'The association later became the Bombay Stock Exchange and, after corporatisation and demutualisation under a 2005 scheme, a company — today BSE Ltd. Its tower on Dalal Street is one of Mumbai’s best-known landmarks.'
    ],
    tags: ['bse', 'exchange', 'origins'],
    related: ['banyan-tree-brokers', 'bse', 'bse-recognised-1957'],
    sources: [
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki' },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' },
      { t: 'BSE — History and Milestones (official)', u: 'https://bseindia.com/static/about/History_Milestones.html', k: 'official' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'ahmedabad-exchange-1894',
    title: 'Ahmedabad brokers form a stock exchange',
    year: 1894,
    era: 'early',
    summary: 'The Ahmedabad Share and Stock Brokers’ Association was set up in 1894, largely to trade shares of the city’s booming textile mills.',
    body: 'Ahmedabad was India’s textile capital, and local investors wanted a place to trade shares in mill companies. Its exchange became one of the oldest of the many regional stock exchanges that existed before trading moved to nationwide screens in the 1990s.',
    tags: ['regional-exchange', 'textiles'],
    related: ['regional-stock-exchanges', 'calcutta-exchange-1908'],
    sources: [
      { t: 'Ahmedabad Stock Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ahmedabad_Stock_Exchange', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'calcutta-exchange-1908',
    title: 'Calcutta Stock Exchange Association formed',
    year: 1908,
    era: 'early',
    summary: 'Brokers in Calcutta (now Kolkata), who had traded informally for decades, formed the Calcutta Stock Exchange Association in 1908; for long periods it rivalled Bombay in importance.',
    body: 'Calcutta was the capital of British India until 1911 and the centre of jute-mill and plantation companies, so its exchange handled many of the era’s most important shares. Like most regional exchanges, it lost relevance once nationwide electronic trading arrived.',
    tags: ['regional-exchange', 'kolkata'],
    related: ['regional-stock-exchanges', 'ahmedabad-exchange-1894'],
    sources: [
      { t: 'Calcutta Stock Exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Calcutta_Stock_Exchange', k: 'wiki' }
    ],
    confidence: 'medium', checked: '2026-12'
  },
  {
    id: 'bombay-securities-act-1925',
    title: 'Bombay Securities Contracts Control Act',
    year: 1925,
    era: 'early',
    summary: 'The Bombay Securities Contracts Control Act of 1925 was one of the first laws in India aimed specifically at regulating stock exchange dealings, giving the provincial government a role in recognising exchanges.',
    body: 'Before this, exchanges were essentially private clubs that policed themselves. The Act was limited to the Bombay province, but it set the idea — later made national in 1956 — that a stock exchange needs government recognition to operate.',
    tags: ['regulation', 'law'],
    related: ['scra-1956'],
    sources: [
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki' },
      { t: 'Evolution of the Indian securities market regulator — The 1991 Project', u: 'https://www.the1991project.com/essays/evolution-indian-securities-market-regulator-0', k: 'reference' }
    ],
    checked: '2026-12'
  },
  {
    id: 'rbi-founded-1935',
    title: 'Reserve Bank of India begins operations',
    year: 1935,
    date: '1935-04-01',
    era: 'early',
    summary: 'The Reserve Bank of India, India’s central bank, began operations on 1 April 1935 under the RBI Act of 1934; it was nationalised in 1949.',
    body: 'The RBI issues currency, manages interest rates and regulates banks. For the stock market it matters because it controls money-market and government-bond markets, foreign exchange rules and the banks and NBFCs (non-banking finance companies) whose troubles have repeatedly spilled into share prices.',
    tags: ['rbi', 'central-bank', 'regulation'],
    related: ['rbi'],
    sources: [
      { t: 'Reserve Bank of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Reserve_Bank_of_India', k: 'wiki' },
      { t: 'Reserve Bank of India — official site', u: 'https://www.rbi.org.in/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'capital-issues-control-1947',
    title: 'Capital Issues (Control) Act and the CCI era',
    year: 1947,
    era: 'postindep',
    summary: 'The Capital Issues (Control) Act, 1947 required companies to get government permission — from the Controller of Capital Issues (CCI) — before raising money from the public, including approval of the price.',
    body: [
      'For more than four decades, a company wanting to sell shares had to ask the CCI how much it could raise and at what price. Prices were usually set by a formula well below what the market would pay, so new issues were often heavily oversubscribed.',
      'The system was meant to steer scarce capital to "priority" sectors, but it also made fund-raising slow and bureaucratic. It was swept away in 1992, when pricing was freed and SEBI took over the job of supervising public issues.'
    ],
    tags: ['regulation', 'ipo', 'licence-raj'],
    related: ['controller-of-capital-issues', 'cci-abolished-1992'],
    sources: [
      { t: 'Economic liberalisation in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Economic_liberalisation_in_India', k: 'wiki', unverified: true },
      { t: 'SEBI — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_and_Exchange_Board_of_India', k: 'wiki' },
      { t: 'Controller of Capital Issues, 1947 — ORF', u: 'https://www.orfonline.org/expert-speak/42915-controller-capital-issues-1947', k: 'reference' }
    ],
    checked: '2026-12'
  },
  {
    id: 'scra-1956',
    title: 'Securities Contracts (Regulation) Act, 1956',
    year: 1956,
    era: 'postindep',
    summary: 'The Securities Contracts (Regulation) Act (SCRA) of 1956 created a national framework under which stock exchanges must be recognised by the central government and follow its rules.',
    body: [
      'The SCRA defined what a "security" is, made exchange recognition compulsory and gave the government power to regulate trading, listing and the rules exchanges set for their members.',
      'It is still in force today, though most of the powers it gave the government were later delegated to SEBI. When you read that a company is "listed" or an exchange is "recognised", the legal roots go back to this Act.'
    ],
    tags: ['regulation', 'law', 'exchange'],
    related: ['bse-recognised-1957', 'bombay-securities-act-1925', 'ministry-of-finance-dea'],
    sources: [
      { t: 'Securities Contracts (Regulation) Act, 1956 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_Contracts_(Regulation)_Act,_1956', k: 'wiki' },
      { t: 'SEBI — Legal framework (official site)', u: 'https://www.sebi.gov.in/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'lic-formed-1956',
    title: 'Life insurance nationalised; LIC formed',
    year: 1956,
    era: 'postindep',
    summary: 'In 1956 the government nationalised more than 240 life insurers and provident societies and merged them into the Life Insurance Corporation of India (LIC), which became the country’s largest institutional investor in shares and bonds.',
    body: 'LIC’s huge pool of premiums meant that for decades it was often the biggest single buyer in the market, sometimes stepping in to support prices when markets fell. LIC itself listed on the exchanges through a large IPO in 2022.',
    tags: ['lic', 'insurance', 'institutional-investor'],
    related: ['lic'],
    sources: [
      { t: 'Life Insurance Corporation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Life_Insurance_Corporation', k: 'wiki' },
      { t: 'LIC of India — official site', u: 'https://licindia.in/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'bse-recognised-1957',
    title: 'BSE becomes the first exchange recognised under the SCRA',
    year: 1957,
    date: '1957-08-31',
    era: 'postindep',
    summary: 'On 31 August 1957 the Bombay Stock Exchange became the first stock exchange to receive permanent recognition from the Government of India under the new Securities Contracts (Regulation) Act.',
    tags: ['bse', 'regulation'],
    related: ['scra-1956', 'bse'],
    sources: [
      { t: 'BSE — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bombay_Stock_Exchange', k: 'wiki' },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'uti-founded-1963',
    title: 'Unit Trust of India Act passed',
    year: 1963,
    era: 'postindep',
    summary: 'Parliament passed the Unit Trust of India Act in 1963, creating UTI — India’s first mutual fund — to pool small savers’ money and invest it in shares and bonds.',
    body: 'UTI was set up at the initiative of the government and the RBI, which with other state-owned financial institutions supplied its initial capital; in 1978 IDBI took over the RBI’s role. For about 25 years it had a monopoly on mutual funds, and for millions of households a UTI unit was their first and only link to the stock market.',
    tags: ['uti', 'mutual-funds'],
    related: ['us64-launch-1964', 'uti'],
    sources: [
      { t: 'Unit Trust of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unit_Trust_of_India', k: 'wiki' },
      { t: 'UTI Mutual Fund — official site', u: 'https://www.utimf.com/', k: 'official', unverified: true },
      { t: 'History of Mutual Funds in India — AMFI', u: 'https://www.amfiindia.com/investor-corner/knowledge-center/history-of-MF-india.html', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'us64-launch-1964',
    title: 'UTI launches Unit Scheme 1964 (US-64)',
    year: 1964,
    era: 'postindep',
    summary: 'UTI began operations in 1964 with Unit Scheme 1964 (US-64), an open-ended scheme whose units could be bought and sold back to UTI at prices it announced, rather than at their true market value.',
    body: 'US-64 became hugely popular because it paid steady dividends and felt as safe as a bank deposit. That gap between the announced price and the value of the underlying investments would cause serious trouble decades later.',
    tags: ['uti', 'mutual-funds', 'us-64'],
    related: ['uti-founded-1963', 'us64-freeze-2001', 'us64-crisis-2001', 'uti'],
    sources: [
      { t: 'Unit Trust of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unit_Trust_of_India', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'bank-nationalisation-1969',
    title: '14 major banks nationalised',
    year: 1969,
    date: '1969-07-19',
    era: 'postindep',
    summary: 'On 19 July 1969 the government nationalised 14 of the largest commercial banks, bringing (together with the already state-owned SBI group) most of India’s bank deposits under state control.',
    body: 'Nationalisation (followed by a second round of six banks in 1980) shaped Indian finance for decades: savings flowed mostly into bank deposits and government-directed lending rather than into shares. Public-sector banks would later play big roles in market episodes, from the 1992 securities scam to the bond-market stresses of 2018–20.',
    tags: ['banking', 'policy'],
    related: ['rbi'],
    sources: [
      { t: 'Banking in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Banking_in_India', k: 'wiki', unverified: true },
      { t: 'Reserve Bank of India — official site', u: 'https://www.rbi.org.in/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'fera-1973',
    title: 'FERA pushes foreign companies to sell shares to Indians',
    year: 1973,
    era: 'postindep',
    summary: 'The Foreign Exchange Regulation Act (FERA) of 1973 generally limited foreign ownership of Indian companies to 40%, forcing many multinationals to offer shares to Indian investors in the years that followed.',
    body: 'Several well-known multinationals sold part of their Indian subsidiaries to the public at low, CCI-approved prices, which gave many middle-class families their first taste of share ownership. A few companies, such as Coca-Cola and IBM, chose to leave India instead in the late 1970s.',
    tags: ['policy', 'foreign-investment'],
    related: ['capital-issues-control-1947'],
    sources: [
      { t: 'Foreign Exchange Regulation Act — Wikipedia', u: 'https://en.wikipedia.org/wiki/Foreign_Exchange_Regulation_Act', k: 'wiki', unverified: true },
      { t: 'Foreign Exchange Regulation Act, 1973 — ORF', u: 'https://www.orfonline.org/expert-speak/43065-70-policies-foreign-exchange-regulation-act-1973', k: 'reference' }
    ],
    checked: '2026-12'
  },
  {
    id: 'reliance-ipo-1977',
    title: 'Reliance’s public issue and the "equity cult"',
    year: 1977,
    era: 'postindep',
    summary: 'Dhirubhai Ambani’s Reliance Textile Industries made its first public share offer in 1977, drawing tens of thousands of small investors and helping popularise share ownership among ordinary Indians.',
    body: 'Reliance cultivated small shareholders, held famously large annual general meetings and raised money repeatedly through shares and convertible debentures in the 1980s. The so-called "equity cult" of that decade brought millions of new investors to the market, well before liberalisation.',
    tags: ['ipo', 'retail-investors', 'reliance'],
    related: ['sensex-launch-1986'],
    sources: [
      { t: 'Reliance Industries — Wikipedia', u: 'https://en.wikipedia.org/wiki/Reliance_Industries', k: 'wiki', unverified: true },
      { t: 'Dhirubhai Ambani — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dhirubhai_Ambani', k: 'wiki', unverified: true },
      { t: 'The Reliance Story — RIL (official)', u: 'https://www.ril.com/TheRelianceStory.aspx', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'sensex-launch-1986',
    title: 'The Sensex is launched',
    year: 1986,
    date: '1986-01-01',
    era: 'postindep',
    summary: 'BSE launched the Sensex (Sensitive Index) on 1 January 1986: an index of 30 large, actively traded companies with a base value of 100 set for the year 1978–79.',
    body: [
      'An **index** is a single number that tracks the combined value of a basket of shares, so people can tell at a glance whether "the market" went up or down. Because the Sensex was back-calculated to 1978–79, its long history can be compared across decades.',
      'The Sensex originally weighted companies by their full market value; from 1 September 2003 it switched to **free-float** weighting, which counts only the shares actually available for trading (excluding, for example, promoter holdings).'
    ],
    tags: ['sensex', 'index', 'bse'],
    related: ['bse', 'asia-index', 'sensex-1000-1990', 'nifty-launch-1996'],
    sources: [
      { t: 'BSE SENSEX — Wikipedia', u: 'https://en.wikipedia.org/wiki/BSE_SENSEX', k: 'wiki' },
      { t: 'BSE India — official site', u: 'https://www.bseindia.com/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'bank-mutual-funds-1987',
    title: 'Public-sector banks and insurers launch mutual funds',
    year: 1987,
    era: 'postindep',
    summary: 'From 1987 the government allowed public-sector banks and insurers to set up mutual funds, ending UTI’s monopoly; SBI Mutual Fund was among the first.',
    body: 'Funds sponsored by SBI, Canara Bank, LIC, GIC and others followed over the next few years. Private-sector and foreign fund houses were allowed in only from 1993.',
    tags: ['mutual-funds', 'banks'],
    related: ['uti', 'private-mutual-funds-1993'],
    sources: [
      { t: 'Mutual funds in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mutual_funds_in_India', k: 'wiki', unverified: true },
      { t: 'AMFI — official site', u: 'https://www.amfiindia.com/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'sebi-set-up-1988',
    title: 'SEBI set up as a non-statutory body',
    year: 1988,
    date: '1988-04-12',
    era: 'postindep',
    summary: 'The Securities and Exchange Board of India (SEBI) was created in April 1988 by a government resolution, but at first it had no legal powers of its own.',
    body: 'In its early years SEBI could advise and persuade but not really enforce. Real teeth came only with the SEBI Act of 1992, in force from 30 January 1992; the Harshad Mehta scam that came to light a few months later, in April 1992, showed how weak market supervision still was.',
    tags: ['sebi', 'regulation'],
    related: ['sebi', 'sebi-act-1992'],
    sources: [
      { t: 'SEBI — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_and_Exchange_Board_of_India', k: 'wiki' },
      { t: 'SEBI — official site', u: 'https://www.sebi.gov.in/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'sensex-1000-1990',
    title: 'Sensex crosses 1,000',
    year: 1990,
    date: '1990-07-25',
    era: 'postindep',
    summary: 'The Sensex closed above 1,000 for the first time on 25 July 1990 — ten times its 1978–79 base value of 100.',
    tags: ['sensex', 'milestone'],
    related: ['sensex-launch-1986'],
    sources: [
      { t: 'BSE SENSEX — Wikipedia', u: 'https://en.wikipedia.org/wiki/BSE_SENSEX', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'liberalisation-1991',
    title: 'Balance-of-payments crisis and economic liberalisation',
    year: 1991,
    date: '1991-07',
    era: 'liberal',
    summary: 'Facing a severe foreign-exchange crisis, the government of P. V. Narasimha Rao, with Finance Minister Manmohan Singh, devalued the rupee and launched sweeping reforms in July 1991 that opened India’s economy and its capital markets.',
    body: [
      'By mid-1991 India had foreign-exchange reserves worth only a few weeks of imports and had to pledge gold to borrow abroad. The response was a package of reforms: the rupee was devalued, industrial licensing was largely scrapped, trade barriers were cut and foreign investment was welcomed.',
      'For the stock market, liberalisation led to a new regulator with real powers (SEBI, 1992), free pricing of share issues, entry of foreign institutional investors, and new electronic exchanges and depositories over the following five years.'
    ],
    tags: ['liberalisation', 'policy', 'reform'],
    related: ['sebi-act-1992', 'cci-abolished-1992', 'fii-entry-1992', 'nse-incorporated-1992'],
    sources: [
      { t: 'Economic liberalisation in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Economic_liberalisation_in_India', k: 'wiki', unverified: true },
      { t: '1991 Indian economic crisis — Wikipedia', u: 'https://en.wikipedia.org/wiki/1991_Indian_economic_crisis', k: 'wiki' }
    ],
    checked: '2026-12'
  }
);
