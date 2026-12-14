/* data/markets/concepts-1.js — collection: concepts (basics, market structure, instruments) */
window.SITE.concepts.push(
{
  id: 'what-is-a-share',
  title: 'What is a stock (share)?',
  category: 'basics',
  summary: 'A share is a small slice of ownership in a company. Owning it gives you a claim on the company’s future profits and, usually, a vote — not a guarantee of returns.',
  body: [
    'A company that needs money can borrow it (a loan or bond) or sell part-ownership. A **share** (also called a stock or equity) is one unit of that ownership. If a company has 1 crore shares and you own 1 lakh of them, you own 1% of the business.',
    'As an owner you share in the company’s fortunes. If profits grow, the company may pay you **dividends** and other investors will usually pay more for your shares, so the price rises. If the business struggles, the price can fall — in the worst case, to zero. Shareholders are paid last if a company is wound up, after lenders and other creditors.',
    'Most shares carry voting rights at general meetings (for example, on electing directors). Each share has a **face value** (often ₹1, ₹2, ₹5 or ₹10) printed in the company’s books; this has little to do with the **market price**, which is whatever buyers and sellers agree on at the exchange.',
    'Once listed, shares trade on stock exchanges such as the **NSE** and **BSE**. You need a trading account with a SEBI-registered broker and a demat account to hold them. The price you see moves second by second as buyers and sellers react to news, results, interest rates and sentiment.',
    'Key idea for beginners: in the short run, prices reflect opinions and emotions; over long periods, they tend to follow a company’s earnings and cash flows. That is why investors study the business, not just the chart.'
  ],
  formula: 'Your ownership % = shares you own ÷ total shares outstanding × 100',
  example: 'A company has 1,00,00,000 (1 crore) shares. You buy 100 shares at ₹250 each for ₹25,000. You now own 100 ÷ 1,00,00,000 = 0.001% of the company. If it declares a dividend of ₹5 per share, you receive ₹500 (before tax).',
  tags: ['equity', 'beginner'],
  related: ['how-an-ipo-works', 'market-capitalisation', 'demat-account-and-depositories', 'dividends-bonus-and-splits'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Stock — Wikipedia', u: 'https://en.wikipedia.org/wiki/Stock', k: 'wiki', unverified: true },
    { t: 'SEBI Investor Website', u: 'https://investor.sebi.gov.in/', k: 'official', unverified: true }
  ]
},
{
  id: 'how-an-ipo-works',
  title: 'IPO: how a company goes public',
  category: 'basics',
  summary: 'An initial public offering (IPO) is the first time a company sells its shares to the general public, after which they are listed and traded on a stock exchange.',
  body: [
    'Before an IPO a company is privately held by founders, employees and early investors. In an IPO it offers shares to the public — either **new shares** (a *fresh issue*, which brings money into the company) or **existing shares** sold by current owners (an *offer for sale*, where the money goes to the sellers, not the company). Many IPOs combine both.',
    'The company appoints merchant bankers, files a draft offer document (**DRHP**) with SEBI, and after SEBI’s observations publishes the final prospectus. Most Indian IPOs use **book building**: the company announces a *price band* (say ₹95–100) and a *lot size*, investors bid within the band over a few working days (usually three), and the final price is set based on demand.',
    'Investors are split into categories: qualified institutional buyers (QIBs), non-institutional investors (NIIs, or HNIs) and **retail individual investors**, who apply for up to ₹2 lakh. When retail demand is many times the shares available, allotment is by lottery so that as many applicants as possible get at least one lot.',
    'You apply through your bank’s net banking or your broker’s app using **ASBA** — the money stays in your account but is blocked until allotment. Since late 2023, shares must list within three working days of the issue closing (**T+3**). On listing day the price can jump (a “listing gain”) or fall below the issue price.',
    'Read the prospectus’s *Risk Factors* and *Objects of the Issue* sections. A hyped IPO is not automatically a good investment: the sellers usually know far more about the business than buyers, and they choose when to sell.'
  ],
  example: 'Price band ₹95–100, lot size 150 shares. One lot at the upper end costs ₹15,000. A retail investor can bid for up to 13 lots (13 × ₹15,000 = ₹1,95,000, just under the ₹2 lakh retail limit). If the retail portion is subscribed 50 times, most applicants get nothing; the lucky ones usually get one lot.',
  tags: ['ipo', 'primary-market', 'beginner'],
  related: ['primary-vs-secondary-market', 'asba-and-upi-mandate', 'what-is-a-share', 'kyc-basics'],
  checked: '2026-12',
  sources: [
    { t: 'IPOs to compulsorily have T+3 listing from today — Business Today', u: 'https://www.businesstoday.in/markets/ipo-corner/story/ipos-to-compulsorily-have-t3-listing-from-today-funds-to-unblocked-earlier-407856-2023-12-01', k: 'news' },
    { t: 'Initial public offering — Wikipedia', u: 'https://en.wikipedia.org/wiki/Initial_public_offering', k: 'wiki', unverified: true },
    { t: 'Initial Public Offering (IPO) — Investopedia', u: 'https://www.investopedia.com/terms/i/ipo.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'primary-vs-secondary-market',
  title: 'Primary vs secondary market',
  category: 'market-structure',
  summary: 'In the primary market, securities are sold for the first time and money goes to the issuer; in the secondary market, investors trade existing securities among themselves on an exchange.',
  body: [
    'The **primary market** is where new securities are created. When a company does an IPO, a follow-on public offer (FPO), a rights issue or a qualified institutional placement, investors pay money that goes to the company (or to selling shareholders). Government bonds sold in RBI auctions are also primary-market issues.',
    'The **secondary market** is the stock exchange as most people know it. When you buy 10 shares of a listed company on the NSE, you are buying from another investor, not from the company. The company receives nothing from that trade.',
    'The two are linked. Investors are willing to buy IPOs because they know they can later sell in a liquid secondary market. And secondary-market prices tell companies what their shares are worth, which affects how much money they can raise in future issues.',
    'In India the secondary market includes the **cash (equity) segment** for buying and selling shares, and the **derivatives (F&O) segment** for futures and options. Both are run by exchanges (NSE, BSE), settled through clearing corporations and regulated by SEBI.'
  ],
  example: 'A company raises ₹500 crore in an IPO at ₹100 a share — that is the primary market. A year later the share trades at ₹160 on the NSE. When you buy 50 shares for ₹8,000, the money goes to the seller, a fellow investor — that is the secondary market.',
  tags: ['market-structure', 'beginner'],
  related: ['how-an-ipo-works', 'order-book-and-matching', 'derivatives-and-f-and-o'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Primary market — Wikipedia', u: 'https://en.wikipedia.org/wiki/Primary_market', k: 'wiki', unverified: true },
    { t: 'Secondary market — Wikipedia', u: 'https://en.wikipedia.org/wiki/Secondary_market', k: 'wiki', unverified: true }
  ]
},
{
  id: 'demat-account-and-depositories',
  title: 'Demat accounts and depositories (NSDL, CDSL)',
  category: 'market-structure',
  summary: 'A demat account holds your shares electronically, the way a bank account holds money. The records are kept by India’s two depositories, NSDL and CDSL, through brokers and banks called depository participants.',
  body: [
    'Until the late 1990s, shares were paper certificates. They could be forged, stolen, lost in the post or delayed in transfer for months — problems exposed in the scams of the 1990s. The **Depositories Act, 1996** allowed shares to be held in electronic or **dematerialised (demat)** form.',
    'India has two depositories: **NSDL** (National Securities Depository Ltd, started 1996) and **CDSL** (Central Depository Services Ltd, started 1999). They are like central ledgers recording who owns which security. You do not deal with them directly; you open a demat account through a **depository participant (DP)** — usually your broker or bank.',
    'Your **trading account** is used to place buy and sell orders on the exchange; your **demat account** is where the shares actually sit. When you buy, shares are credited to your demat account after settlement; when you sell, they are debited. Mutual fund units, ETFs, bonds and government securities can also be held in demat.',
    'Safeguards matter: shares in your demat account are in your name, not your broker’s. Selling from demat requires an electronic authorisation (eDIS with a TPIN and OTP, or a power of attorney given to the broker), and depositories send you statements and alerts. Check your **CAS** (Consolidated Account Statement) regularly.'
  ],
  example: 'You buy 20 shares on Monday. On Tuesday (T+1), the clearing corporation delivers them and CDSL updates its records: your demat account shows +20 shares under your 16-digit beneficiary ID. When you later sell 5 of them, you authorise the debit with your TPIN and 5 shares leave your account.',
  tags: ['demat', 'depository', 'beginner'],
  related: ['settlement-cycle-explained', 'kyc-basics', 'what-is-a-share'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'National Securities Depository Limited — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Securities_Depository_Limited', k: 'wiki', unverified: true },
    { t: 'Central Depository Services — Wikipedia', u: 'https://en.wikipedia.org/wiki/Central_Depository_Services', k: 'wiki', unverified: true }
  ]
},
{
  id: 'order-book-and-matching',
  title: 'How an exchange matches orders (the order book)',
  category: 'market-structure',
  summary: 'Exchanges keep an electronic order book of buy (bid) and sell (ask) orders for each security and match them automatically, best price first and earliest order first.',
  body: [
    'Indian exchanges run a **continuous, anonymous, order-driven market**. Every buy order (a *bid*) and sell order (an *ask* or *offer*) goes into the **order book** for that security. You see a slice of it as “market depth”: the best five bids and asks with their quantities.',
    'The highest bid and lowest ask are the **best bid** and **best ask**; the gap between them is the **bid–ask spread**. Liquid stocks have spreads of a few paise; illiquid ones can have wide spreads, which is a hidden cost of trading them.',
    'The matching engine follows **price–time priority**: a better price always goes first, and at the same price the earlier order goes first. A trade happens when a new order “crosses” the spread — a buy at or above the best ask, or a sell at or below the best bid. If a large order exhausts the best level, it eats into the next levels, so its average price gets worse; this is called **slippage** or market impact.',
    'Orders that do not cross the spread rest in the book and add liquidity. Before the normal session, NSE and BSE run a short **pre-open call auction** (9:00–9:15 am) that collects orders and sets a single opening price where the most shares can trade.',
    'The exchange guarantees neither price nor profit, but the **clearing corporation** becomes the counterparty to both sides after a match, so you do not face the risk that the unknown seller fails to deliver.'
  ],
  example: 'Order book: bids — 500 shares at ₹100.00, 1,200 at ₹99.95; asks — 300 at ₹100.05, 800 at ₹100.10. You place a market buy for 500 shares. You get 300 at ₹100.05 and 200 at ₹100.10, an average of (30,015 + 20,020) ÷ 500 = ₹100.07. A limit buy at ₹100.00 would instead join the bid queue behind the existing 500 shares.',
  viz: 'order-book',
  tags: ['order-book', 'microstructure'],
  related: ['order-types', 'settlement-cycle-explained', 'circuit-breakers-and-price-bands'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'NSE — Equity market pre-open', u: 'https://www.nseindia.com/static/products-services/equity-market-pre-open', k: 'official' },
    { t: 'Order (exchange) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Order_(exchange)', k: 'wiki', unverified: true },
    { t: 'Order matching system — Wikipedia', u: 'https://en.wikipedia.org/wiki/Order_matching_system', k: 'wiki', unverified: true }
  ]
},
{
  id: 'order-types',
  title: 'Order types: market, limit and stop-loss',
  category: 'basics',
  summary: 'A market order trades immediately at the best available price; a limit order trades only at your price or better; a stop-loss order waits for a trigger price and then sends an order to limit losses.',
  body: [
    '**Market order**: “buy/sell now at whatever the best price is”. It almost always executes, but you do not control the price. In a fast or thin market you may get a much worse price than the last traded price. Many brokers convert market orders into limit orders with a protection band to reduce this risk.',
    '**Limit order**: “buy at ₹X or lower” or “sell at ₹X or higher”. You control the price but not whether it fills. If the market never reaches your limit, nothing happens. Limit orders are generally safer for beginners and essential in illiquid stocks and options.',
    '**Stop-loss order (SL)**: you set a **trigger price** and a **limit price**. The order sits dormant until the market trades at the trigger, then becomes a limit order. A **stop-loss market (SL-M)** becomes a market order at the trigger instead. Stops are used to exit a losing position automatically, or to enter on a breakout. Note that a stop does not guarantee your exit price: if the price gaps past your trigger, an SL limit may not fill and an SL-M may fill far away.',
    'Other variants: **validity** (DAY orders expire at the close; IOC — immediate-or-cancel — fills what it can at once and cancels the rest), **AMO** (after-market orders queued for the next session), **GTT** (good-till-triggered orders some brokers hold for up to a year and send when a price is hit), and **bracket/cover** orders that attach a stop and a target to an entry.',
    'Product type also matters: **CNC/delivery** (you take shares into demat), **MIS/intraday** (positions must be closed the same day, otherwise the broker squares them off), and **NRML** for carrying F&O positions overnight.'
  ],
  example: 'You bought at ₹500 and want to cap your loss near 4%. You place an SL sell with trigger ₹480 and limit ₹478. If the price trades at ₹480, a sell order at ₹478 or better goes to the exchange. If bad news makes the stock open at ₹460, your limit order will not fill until the price returns to ₹478 — an SL-M would have sold near ₹460 instead.',
  tags: ['orders', 'beginner'],
  related: ['order-book-and-matching', 'using-stop-losses', 'margin-and-leverage'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Order (exchange) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Order_(exchange)', k: 'wiki', unverified: true },
    { t: 'Stop-Loss Order — Investopedia', u: 'https://www.investopedia.com/terms/s/stop-lossorder.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'settlement-cycle-explained',
  title: 'Settlement: T+1 and how trades complete',
  category: 'market-structure',
  summary: 'Settlement is the actual exchange of shares and money after a trade. India settles equity trades on T+1 — one working day after the trade date — one of the fastest cycles among major markets.',
  body: [
    'When you click “buy”, the trade is matched instantly, but the shares and money change hands later, at **settlement**. “T” is the trade date; **T+1** means settlement on the next working day (weekends and exchange holidays do not count).',
    'Between the trade and settlement, the **clearing corporation** (such as NSE Clearing or Indian Clearing Corporation) steps in as the buyer to every seller and the seller to every buyer — this is called **novation**. It nets each broker’s obligations, collects funds and securities, and guarantees settlement from its settlement guarantee fund if a broker defaults.',
    'India has shortened the cycle steadily: from weekly “account period” settlement and the badla carry-forward system in the 1990s, to rolling T+5, T+3 (2002), T+2 (2003), and **T+1**, introduced in phases from February 2022 and completed by January 2023. In 2024 an optional **same-day (T+0)** settlement was launched for a limited set of stocks.',
    'Why it matters: faster settlement means less time during which a counterparty could fail, less capital tied up as margin, and quicker access to your sale proceeds. It also means the sale of shares you already hold must be backed by those shares being in your demat account (or blocked) — you cannot sell what you do not have except intraday.',
    'Corporate actions use settlement too: to receive a dividend you must hold the shares on the **record date**; under the T+1 cycle, the **ex-date** is generally the same day as the record date (check the exchange’s corporate-action notice), so you must have bought by the previous trading day.'
  ],
  example: 'You buy 100 shares on Friday. Saturday and Sunday are not working days, so T+1 is Monday: the shares are credited to your demat account on Monday. If you had sold shares on Friday instead, the sale proceeds would be credited to your broker on Monday and the broker then releases them to your bank as per its payout process.',
  viz: 't-plus-settlement',
  tags: ['settlement', 'clearing'],
  related: ['demat-account-and-depositories', 'order-book-and-matching', 'short-selling-and-slb'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'NSE — T+0 settlement cycle', u: 'https://www.nseindia.com/static/products-services/t0-settlement-cycle', k: 'official' },
    { t: 'Settlement (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Settlement_(finance)', k: 'wiki', unverified: true },
    { t: 'NSE — official website', u: 'https://www.nseindia.com/', k: 'official', unverified: true }
  ]
},
{
  id: 'stock-market-indices',
  title: 'Stock indices: Sensex, NIFTY and free-float weighting',
  category: 'basics',
  summary: 'An index tracks the combined price movement of a basket of stocks. The Sensex (30 stocks on BSE) and NIFTY 50 (50 stocks on NSE) are weighted by free-float market capitalisation.',
  body: [
    'A **stock index** is a single number that summarises how a group of shares is doing. When news says “the market rose 1%”, it usually means the **Sensex** or **NIFTY 50** rose 1%.',
    'The **S&P BSE Sensex** (now usually just “Sensex”) has 30 large, liquid companies; it was launched in 1986 with a base value of 100 in 1978–79. The **NIFTY 50** from NSE Indices has 50 companies across sectors; it was launched in 1995–96 with a base value of 1,000 (base date November 1995). There are also sector indices (NIFTY Bank, NIFTY IT), broader ones (NIFTY 500) and size-based ones (midcap, smallcap).',
    'Most indices are **free-float market-cap weighted**. Market cap is price × total shares. But promoters and governments often hold large stakes that are rarely traded, so the index counts only the **free float** — shares available to the public — using an *investable weight factor (IWF)*. A company with a huge promoter holding gets a smaller weight than its total market cap would suggest. Both Sensex and NIFTY moved to free-float weighting in the 2000s.',
    'Weights are also capped so that no single stock dominates, and index committees review the constituents periodically, adding or removing companies based on size and liquidity. These changes matter: index funds and ETFs must buy additions and sell deletions.',
    'Indices are the underlying for index funds, ETFs and the hugely traded index futures and options. They are a benchmark — a fund manager who cannot beat the NIFTY after fees is worth questioning.'
  ],
  formula: 'Free-float market cap = share price × total shares × IWF;  Stock weight = its free-float market cap ÷ sum of all constituents’ free-float market caps',
  example: 'Three-stock index: A has market cap ₹10 lakh crore with 50% free float → ₹5 lakh crore; B has ₹4 lakh crore with 100% free float → ₹4 lakh crore; C has ₹2 lakh crore with 50% free float → ₹1 lakh crore. Total ₹10 lakh crore, so weights are A 50%, B 40%, C 10%. If A rises 4% and the others are flat, the index rises about 0.50 × 4% = 2%.',
  viz: 'index-weights',
  tags: ['indices', 'sensex', 'nifty'],
  related: ['market-capitalisation', 'etfs-and-index-funds', 'circuit-breakers-and-price-bands'],
  checked: '2026-12',
  sources: [
    { t: 'BSE SENSEX — Wikipedia', u: 'https://en.wikipedia.org/wiki/BSE_SENSEX', k: 'wiki' },
    { t: 'NIFTY 50 — Wikipedia', u: 'https://en.wikipedia.org/wiki/NIFTY_50', k: 'wiki' }
  ]
},
{
  id: 'market-capitalisation',
  title: 'Market capitalisation (large, mid and small caps)',
  category: 'basics',
  summary: 'Market capitalisation is the total market value of a company’s shares — price times number of shares. In India, SEBI’s categories call the top 100 companies large caps, the next 150 mid caps and the rest small caps.',
  body: [
    '**Market cap** tells you how big a company is in the eyes of the market. A ₹2 lakh crore company is not “more expensive” than a ₹2,000 crore one per share — it is simply much bigger in total value.',
    'Share price alone says nothing about size or cheapness. A ₹50 share can belong to a larger company than a ₹5,000 share if it has many more shares outstanding.',
    'For mutual funds, SEBI defines size categories by rank of full market cap: **large caps** are companies ranked 1–100, **mid caps** 101–250, and **small caps** 251 onwards. AMFI publishes the list twice a year.',
    'Smaller companies can grow faster but are usually more volatile, less liquid and less researched. In bear markets they often fall more than large caps. Micro-caps and SME-platform stocks can be especially prone to manipulation.',
    'Market cap is not the same as **enterprise value (EV)**, which adds debt and subtracts cash — closer to what it would cost to buy the whole business.'
  ],
  formula: 'Market cap = share price × total shares outstanding;  Enterprise value ≈ market cap + debt − cash',
  example: 'A company has 50 crore shares trading at ₹400. Market cap = 50 crore × ₹400 = ₹20,000 crore. If it has ₹3,000 crore of debt and ₹1,000 crore of cash, EV ≈ ₹22,000 crore.',
  tags: ['valuation', 'beginner'],
  related: ['price-to-earnings-ratio', 'stock-market-indices', 'what-is-a-share'],
  checked: '2026-12',
  sources: [
    { t: 'AMFI — Categorization of stocks', u: 'https://amfiindia.com/research-information/other-data/categorization-of-stocks', k: 'official' },
    { t: 'Market capitalization — Wikipedia', u: 'https://en.wikipedia.org/wiki/Market_capitalization', k: 'wiki', unverified: true },
    { t: 'AMFI — official website', u: 'https://www.amfiindia.com/', k: 'official', unverified: true }
  ]
},
{
  id: 'price-to-earnings-ratio',
  title: 'P/E ratio (price-to-earnings)',
  category: 'basics',
  summary: 'The P/E ratio tells you how many rupees investors pay for each rupee of a company’s annual profit. A high P/E means high expectations, not necessarily overvaluation.',
  body: [
    '**Earnings per share (EPS)** is a company’s net profit divided by its number of shares. The **P/E ratio** is the share price divided by EPS. A P/E of 25 means investors pay ₹25 for every ₹1 of current annual profit.',
    'Why would anyone pay 25 years of profit? Because they expect profits to grow. Fast-growing, high-quality companies usually trade at higher P/Es; slow-growing, cyclical or risky ones at lower P/Es. A low P/E can signal a bargain — or a business in trouble (a “value trap”).',
    '**Trailing P/E** uses the last 12 months’ earnings; **forward P/E** uses analysts’ estimates for the next year. Index P/Es (the NIFTY’s P/E is published daily by NSE) are used to judge whether the market as a whole looks expensive relative to its own history.',
    'The inverse, **earnings yield** (EPS ÷ price), can be compared with bond yields: a P/E of 20 is an earnings yield of 5%.',
    'Limitations: P/E is meaningless when earnings are negative, distorted by one-off gains or losses, and not comparable across very different industries (banks vs software companies). Use it alongside other measures such as price-to-book, return on equity, debt and cash flow.'
  ],
  formula: 'P/E = share price ÷ EPS;  EPS = net profit ÷ shares outstanding;  Earnings yield = 1 ÷ P/E',
  example: 'A company earned ₹600 crore net profit with 20 crore shares, so EPS = ₹30. At a share price of ₹600, P/E = 600 ÷ 30 = 20 and the earnings yield is 5%. If profit grows 20% next year to EPS ₹36 and the price stays at ₹600, the P/E falls to about 16.7.',
  tags: ['valuation', 'fundamentals'],
  related: ['market-capitalisation', 'dividends-bonus-and-splits', 'what-is-a-share'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Price-to-Earnings (P/E) Ratio — Investopedia', u: 'https://www.investopedia.com/terms/p/price-earningsratio.asp', k: 'reference', unverified: true },
    { t: 'Earnings per share — Wikipedia', u: 'https://en.wikipedia.org/wiki/Earnings_per_share', k: 'wiki', unverified: true }
  ]
},
{
  id: 'dividends-bonus-and-splits',
  title: 'Dividends, bonus issues and stock splits',
  category: 'basics',
  summary: 'A dividend pays shareholders cash out of profits. A bonus issue gives free extra shares and a split divides each share into smaller ones — neither changes the total value you own on the day.',
  body: [
    '**Dividends** are cash payments from a company’s profits, decided by the board (interim) or shareholders at the AGM (final). They are declared per share — “₹8 per share” — or as a percentage of face value. To receive one you must hold the shares on the **record date**; the share usually trades lower by about the dividend amount on the **ex-date**. Since April 2020, dividends are taxed in shareholders’ hands at their income-tax slab rate.',
    'A **bonus issue** converts part of the company’s reserves into new shares given free to existing shareholders in a ratio such as 1:1 (one new share for each one held). You get more shares, but the price adjusts down so your total value stays the same. It signals confidence and improves liquidity, but creates no value by itself.',
    'A **stock split** reduces the face value of each share — for example from ₹10 to ₹2, turning one share into five. The price divides accordingly. Companies split when the share price is very high, to make it easier for small investors to buy.',
    'A **buyback** is the company purchasing its own shares, usually at a premium, which returns cash to selling shareholders and reduces the number of shares outstanding. A **rights issue** offers existing shareholders new shares, usually at a discount, to raise money.',
    'Watch out for the common beginner trap: a stock that “fell 50%” overnight may simply have done a 1:1 bonus. Always check corporate actions before reacting to a price change.'
  ],
  example: 'You hold 100 shares at ₹1,000 (₹1,00,000). After a 1:1 bonus you hold 200 shares at about ₹500 — still ₹1,00,000. After a split from face value ₹10 to ₹2 instead, you would hold 500 shares at about ₹200. If the company then pays a dividend of ₹4 per share on 500 shares, you receive ₹2,000 (taxable at your slab rate).',
  tags: ['corporate-actions', 'beginner'],
  related: ['what-is-a-share', 'price-to-earnings-ratio', 'settlement-cycle-explained'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Dividend distribution tax — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dividend_distribution_tax', k: 'wiki' },
    { t: 'Dividend — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dividend', k: 'wiki', unverified: true },
    { t: 'Stock split — Wikipedia', u: 'https://en.wikipedia.org/wiki/Stock_split', k: 'wiki', unverified: true }
  ]
},
{
  id: 'mutual-funds-and-sip',
  title: 'Mutual funds and SIPs',
  category: 'instruments',
  summary: 'A mutual fund pools money from many investors and invests it in stocks, bonds or both under a professional manager. A SIP (systematic investment plan) invests a fixed amount every month automatically.',
  body: [
    'A **mutual fund** collects money from thousands of investors and buys a diversified portfolio. You own **units** of the fund; the value of one unit, the **NAV (net asset value)**, is calculated once a day after markets close. Funds are run by asset management companies (AMCs) registered with SEBI, and the industry body is AMFI.',
    'Main types: **equity funds** (large-cap, mid-cap, flexi-cap, sectoral, ELSS tax-saving), **debt funds** (government bonds, corporate bonds, liquid funds), **hybrid funds** and **index funds**. Each scheme’s riskiness is shown on SEBI’s **riskometer**.',
    'You pay an annual **expense ratio**, deducted from the NAV. **Direct plans** (bought straight from the AMC or a platform without a distributor) have lower expense ratios than **regular plans**, which include distributor commission. Over decades, this difference compounds into a large amount.',
    'A **SIP** invests a fixed sum — say ₹5,000 — on a set date every month. This builds discipline and gives **rupee-cost averaging**: when prices are low you buy more units, when high you buy fewer. SIPs do not remove market risk, but they remove the temptation to time the market.',
    'Mutual funds are not guaranteed. Equity fund NAVs can fall sharply in bear markets; the benefit comes from staying invested over long periods.'
  ],
  formula: 'Future value of SIP ≈ P × [((1 + i)^n − 1) ÷ i] × (1 + i), where P = monthly amount, i = monthly return, n = number of months',
  example: 'A ₹5,000 monthly SIP for 15 years (180 months), assuming a 1% monthly return (about 12% a year), grows to roughly ₹25.2 lakh. You invested ₹9 lakh; about ₹16 lakh is growth. At 0.8% a month the same SIP would end near ₹20 lakh — small differences in return or cost matter a lot.',
  viz: 'compounding-sip',
  tags: ['mutual-funds', 'sip', 'beginner'],
  related: ['etfs-and-index-funds', 'compounding', 'diversification'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Mutual fund — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mutual_fund', k: 'wiki', unverified: true },
    { t: 'AMFI — official website', u: 'https://www.amfiindia.com/', k: 'official', unverified: true }
  ]
},
{
  id: 'etfs-and-index-funds',
  title: 'ETFs and index funds',
  category: 'instruments',
  summary: 'Index funds and exchange-traded funds (ETFs) simply copy an index such as the NIFTY 50 instead of trying to beat it, which keeps costs very low.',
  body: [
    'An **index fund** is a mutual fund that holds the same stocks as an index, in the same proportions. It does not try to pick winners, so it needs no expensive research team. You buy and redeem units from the AMC at the day’s NAV, often via SIP.',
    'An **ETF (exchange-traded fund)** does the same but its units are **listed on the stock exchange**. You buy and sell them through your broker during market hours like a share, at live prices, and hold them in your demat account. Gold ETFs, government bond ETFs and international ETFs also exist.',
    'Why passive investing has grown: most actively managed funds fail to beat their benchmark over long periods after fees. Index funds guarantee you the market return minus a small cost. **Tracking error** measures how closely the fund follows its index.',
    'ETF-specific points: check **liquidity** and the bid–ask spread; compare the market price with the **iNAV** (indicative NAV) — thinly traded ETFs can trade at a premium or discount to their real value.',
    'Passive does not mean safe: an index fund falls as much as the index in a crash. It removes manager risk, not market risk.'
  ],
  example: 'You invest ₹10 lakh for 20 years. Suppose the index grows 12% a year. A fund costing 0.05% a year nets about 11.95% and ends near ₹95.6 lakh; a fund costing 1.5% nets about 10.5% and ends near ₹73.7 lakh. The ₹22 lakh difference is purely the cost.',
  tags: ['etf', 'index-funds', 'passive'],
  related: ['mutual-funds-and-sip', 'stock-market-indices', 'compounding'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Exchange-traded fund — Wikipedia', u: 'https://en.wikipedia.org/wiki/Exchange-traded_fund', k: 'wiki', unverified: true },
    { t: 'Index fund — Wikipedia', u: 'https://en.wikipedia.org/wiki/Index_fund', k: 'wiki', unverified: true }
  ]
},
{
  id: 'bonds-and-yields',
  title: 'Bonds and yields: the basics',
  category: 'instruments',
  summary: 'A bond is a loan you give to a government or company in return for regular interest (the coupon) and your money back at maturity. When interest rates rise, existing bond prices fall, and vice versa.',
  body: [
    'When you buy a **bond** you lend money. The issuer promises to pay a fixed **coupon** (interest), usually half-yearly or yearly, and repay the **face value** on the **maturity date**. Government of India bonds (G-Secs) and treasury bills are considered free of default risk in rupee terms; corporate bonds carry **credit risk** and are rated by agencies such as CRISIL, ICRA and CARE.',
    'The **yield** is the return you actually earn, which depends on the price you pay. **Current yield** = annual coupon ÷ market price. **Yield to maturity (YTM)** also counts the gain or loss from buying above or below face value and holding to maturity.',
    'Prices and yields move in **opposite directions**. If new bonds pay 8% while yours pays 7%, nobody will pay full price for yours; its price drops until its yield matches. The longer a bond’s maturity, the more its price swings with rates — measured by **duration**.',
    'The RBI’s policy rate (the **repo rate**) strongly influences short-term yields; the **10-year G-Sec yield** is the benchmark for long-term rates in India. Bond yields matter for stock investors too: higher yields make bonds more attractive relative to shares and raise companies’ borrowing costs.',
    'Retail investors can buy G-Secs directly through **RBI Retail Direct**, or through stock exchanges, debt mutual funds and bond ETFs.'
  ],
  formula: 'Current yield = annual coupon ÷ market price × 100',
  example: 'A bond with face value ₹1,000 pays a 7% coupon (₹70 a year). If market rates rise and its price falls to ₹950, the current yield becomes 70 ÷ 950 ≈ 7.37%. If rates fall and the price rises to ₹1,050, the current yield drops to about 6.67%.',
  tags: ['bonds', 'fixed-income', 'rbi'],
  related: ['mutual-funds-and-sip', 'option-rho', 'compounding'],
  checked: '2026-12',
  sources: [
    { t: 'RBI — Retail Direct scheme press release', u: 'https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=51883', k: 'official' },
    { t: 'Bond (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bond_(finance)', k: 'wiki', unverified: true },
    { t: 'RBI Retail Direct', u: 'https://rbiretaildirect.org.in/', k: 'official', unverified: true }
  ]
},
{
  id: 'kyc-basics',
  title: 'KYC: know your customer',
  category: 'regulation',
  summary: 'Before you can invest, SEBI-registered intermediaries must verify who you are (KYC) using documents such as PAN and Aadhaar. KYC records are shared through KYC registration agencies so you do it once.',
  body: [
    '**KYC (Know Your Customer)** rules exist to prevent fraud, money laundering and the use of fake or borrowed (“benami”) accounts. They come from the Prevention of Money Laundering Act and SEBI regulations.',
    'For a trading and demat account you typically provide your **PAN** (mandatory for securities transactions), proof of address (often Aadhaar via e-KYC or DigiLocker), a photo, signature, bank details and, for F&O, proof of income. Many brokers complete **in-person verification** through a short video call.',
    'Your KYC is uploaded to a **KYC Registration Agency (KRA)** such as CVL (a CDSL company) or NDML (an NSDL company), and also to the government’s **CKYC** registry. Other intermediaries — a mutual fund, another broker — can then fetch your verified record, so you do not repeat the process.',
    'Keep KYC details current: SEBI requires a valid **nomination** (or an explicit opt-out), and accounts with incomplete details such as mobile number, email, or PAN–Aadhaar link may face restrictions. Also, never let anyone else trade in your account; “account renting” is illegal and you remain responsible.'
  ],
  example: 'To open an account with an online broker, you enter your PAN, authenticate Aadhaar with an OTP, link your bank account, upload a signature, do a 30-second video verification and e-sign the forms. The broker checks the KRA, and within a day or two your trading and demat accounts are active.',
  tags: ['kyc', 'regulation', 'beginner'],
  related: ['demat-account-and-depositories', 'asba-and-upi-mandate', 'how-an-ipo-works'],
  checked: '2026-12',
  sources: [
    { t: 'SEBI Investor — KYC', u: 'https://investor.sebi.gov.in/pdf/reference-material/ppt/PPT-22-KYC.pdf', k: 'official' },
    { t: 'Know your customer — Wikipedia', u: 'https://en.wikipedia.org/wiki/Know_your_customer', k: 'wiki', unverified: true },
    { t: 'SEBI Investor Website', u: 'https://investor.sebi.gov.in/', k: 'official', unverified: true }
  ]
},
{
  id: 'asba-and-upi-mandate',
  title: 'ASBA and UPI mandates',
  category: 'regulation',
  summary: 'ASBA (Application Supported by Blocked Amount) lets you apply for IPOs while your money stays in your own bank account, merely blocked; UPI mandates let retail investors do this from a phone.',
  body: [
    'Before ASBA, IPO applicants sent cheques and waited weeks for refunds if they were not allotted shares — while the company and bankers kept the money. **ASBA**, introduced by SEBI in the late 2000s and later made mandatory for public issues, changed this: your bank **blocks** the application amount in your account. It keeps earning interest and is only debited if you get an allotment; otherwise the block is released.',
    'From 2018–19 SEBI added **UPI** as a way to create the block: you apply in your broker’s app, enter your UPI ID, and approve a **mandate** request in your UPI app. Individual investors can use UPI for applications up to ₹5 lakh. The mandate must be approved before the bidding deadline, or the application is rejected.',
    'The same blocked-amount idea has since been extended to secondary-market trading (a UPI block facility, optional for investors since January 2024; from February 2025 larger brokers must offer it or a 3-in-1 account): instead of transferring money to your broker, funds can be blocked in your bank account and debited only on settlement, reducing the risk of a broker misusing client money.',
    'Practical tips: ensure the UPI ID belongs to the same person as the PAN on the application; one application per PAN per category; and check the bank-account block before the issue closes.'
  ],
  example: 'You bid for one lot of an IPO worth ₹14,800 using your UPI ID. Your bank blocks ₹14,800. The issue is oversubscribed and you are not allotted; the block is released after the basis of allotment is finalised — no money ever left your account. Had you been allotted, ₹14,800 would be debited and the shares credited to your demat before listing.',
  tags: ['ipo', 'regulation', 'upi'],
  related: ['how-an-ipo-works', 'kyc-basics', 'primary-vs-secondary-market'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'NPCI — IPO UPI FAQs', u: 'https://npci.org.in/what-we-do/ipo/faqs', k: 'official' },
    { t: 'NSE — UPI trading through block mechanism for secondary markets', u: 'https://www.nseindia.com/resources/nse-trading-through-block-mechanism-for-secondary-markets', k: 'official' },
    { t: 'Unified Payments Interface — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface', k: 'wiki', unverified: true },
    { t: 'SEBI — official website', u: 'https://www.sebi.gov.in/', k: 'official', unverified: true }
  ]
},
{
  id: 'circuit-breakers-and-price-bands',
  title: 'Circuit breakers and price bands',
  category: 'market-structure',
  summary: 'Indian exchanges halt the whole market if the Sensex or NIFTY moves 10%, 15% or 20% in a day, and limit how far individual stocks can move using price bands, to slow down panic and manipulation.',
  body: [
    '**Market-wide circuit breakers** are triggered when either the Sensex or the NIFTY 50 moves 10%, 15% or 20% from the previous close, up or down. Trading in all equity and equity-derivative contracts stops across exchanges for a period that depends on the level and the time of day: a 10% move before 1 pm halts trading for 45 minutes; a 15% move triggers a much longer halt; a 20% move closes the market for the day. A 10% move between 1 pm and 2:30 pm halts trading for only 15 minutes, and after 2:30 pm the market simply continues. Check NSE’s circuit-breaker page for the current table.',
    'These have been triggered rarely; the best-known recent case was the COVID-19 crash of March 2020 (for example 23 March 2020, when trading halted for 45 minutes after a 10% fall).',
    '**Stock price bands** limit how far an individual share can move in a day — typically 2%, 5%, 10% or 20% from the previous close, depending on the stock’s category and surveillance status. When a stock hits its **upper circuit**, there are only buyers; at the **lower circuit**, only sellers, and you may be unable to exit.',
    'Stocks that have futures and options do not have these fixed bands; instead they have wider **dynamic price bands** that the exchange can relax in steps if the price keeps approaching the limit.',
    'Exchanges also place stocks under surveillance frameworks such as **ASM** (Additional Surveillance Measure) and **GSM** (Graded Surveillance Measure), which can mean tighter bands, higher margins or trade-for-trade settlement. These are warning signs, not endorsements.'
  ],
  example: 'A stock in the 5% band closed yesterday at ₹200, so today it can trade only between ₹190 and ₹210. If good news pushes it to ₹210 with lakhs of buy orders and no sellers, it is “locked in upper circuit” — holders are happy, but buyers wait in a queue that may not fill.',
  tags: ['circuit-breaker', 'surveillance', 'market-structure'],
  related: ['order-book-and-matching', 'stock-market-indices', 'margin-and-leverage'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'NSE — Equity market circuit breakers', u: 'https://www.nseindia.com/static/products-services/equity-market-circuit-breakers', k: 'official' },
    { t: 'NSE — Equity market price bands', u: 'https://www.nseindia.com/static/products-services/equity-market-price-bands', k: 'official' },
    { t: 'Trading curb — Wikipedia', u: 'https://en.wikipedia.org/wiki/Trading_curb', k: 'wiki', unverified: true },
    { t: 'NSE — official website', u: 'https://www.nseindia.com/', k: 'official', unverified: true }
  ]
},
{
  id: 'compounding',
  title: 'Compounding: the eighth wonder',
  category: 'basics',
  summary: 'Compounding means earning returns on your past returns. Over long periods it makes time in the market far more powerful than the amount you start with.',
  body: [
    'With **simple interest**, ₹1 lakh at 10% earns ₹10,000 every year. With **compounding**, each year’s return is added to the base, so the next year’s return is earned on a larger amount. Growth becomes exponential: slow at first, then dramatic.',
    'Three levers drive compounding: the **amount** invested, the **rate** of return and — most powerfully — **time**. Starting ten years earlier often matters more than investing twice as much later.',
    'The **rule of 72** is a quick shortcut: divide 72 by the annual return to estimate how many years it takes to double. At 12%, money doubles in about 6 years; at 8%, about 9 years; at 6%, about 12.',
    'Compounding works against you too: on loans and credit cards, and through costs. A 1–2% annual fee or the drag of inflation (often 4–6% in India) compounds just as relentlessly. Real (inflation-adjusted) returns are what grow your purchasing power.',
    'And it requires avoiding big losses: a 50% loss needs a 100% gain to recover, which can wipe out years of compounding. That is why risk management is the partner of long-term investing.'
  ],
  formula: 'Future value A = P × (1 + r)^n;  years to double ≈ 72 ÷ (return in %)',
  example: '₹1 lakh invested at 12% a year grows to about ₹3.1 lakh in 10 years, ₹9.6 lakh in 20 years and about ₹30 lakh in 30 years. Over the last ten of those years it grows by more than ₹20 lakh — more than in the first twenty years combined.',
  viz: 'compounding-sip',
  tags: ['compounding', 'beginner', 'long-term'],
  related: ['mutual-funds-and-sip', 'drawdown-and-recovery', 'etfs-and-index-funds'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Compound interest — Wikipedia', u: 'https://en.wikipedia.org/wiki/Compound_interest', k: 'wiki', unverified: true },
    { t: 'Rule of 72 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Rule_of_72', k: 'wiki', unverified: true }
  ]
}
);
