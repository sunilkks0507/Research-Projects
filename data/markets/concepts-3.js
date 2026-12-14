/* data/markets/concepts-3.js — collection: concepts (technical analysis, risk management, regulation) */
window.SITE.concepts.push(
{
  id: 'candlestick-charts',
  title: 'Candlestick charts: reading a candle',
  category: 'technical',
  summary: 'A candlestick shows four prices for a period — open, high, low and close. The thick body spans open to close; the thin wicks show the high and low.',
  body: [
    'Each candle covers one time period: a minute, an hour, a day or a week. It packs four numbers — **open, high, low, close (OHLC)** — into one shape.',
    'The **body** is the box between the open and close. If the close is above the open, the candle is bullish, usually drawn green (or hollow); if below, bearish, usually red (or filled). The **wicks** (or shadows) are the thin lines above and below the body, reaching to the period’s high and low.',
    'What the shape tells you: a long body means one side dominated the period; a small body with long wicks means a tug-of-war that ended near where it started. A long lower wick shows sellers pushed the price down but buyers drove it back up; a long upper wick shows the reverse.',
    'Candlesticks came from Japanese rice trading and were popularised in the West by Steve Nison in 1991. Every Indian trading app uses them by default.',
    'One candle in isolation tells you little. Context — the trend, nearby support or resistance, and volume — matters far more than any single shape.'
  ],
  formula: 'Body = |close − open|;  upper wick = high − max(open, close);  lower wick = min(open, close) − low;  range = high − low',
  example: 'A daily candle: open ₹500, high ₹520, low ₹495, close ₹515. It is green (close > open), the body is ₹15, the upper wick ₹5 (520 − 515) and the lower wick ₹5 (500 − 495). Buyers were in control most of the day and held most of the gains into the close.',
  viz: 'candlestick-anatomy',
  tags: ['candlesticks', 'charts', 'technical-analysis'],
  related: ['candlestick-patterns', 'support-and-resistance', 'volume-analysis'],
  sources: [
    { t: 'Candlestick chart — Wikipedia', u: 'https://en.wikipedia.org/wiki/Candlestick_chart', k: 'wiki' },
    { t: 'Candlestick — Investopedia', u: 'https://www.investopedia.com/terms/c/candlestick.asp', unverified: true, k: 'reference' }
  ],
  checked: '2026-12'
},
{
  id: 'candlestick-patterns',
  title: 'Common candlestick patterns',
  category: 'technical',
  summary: 'Candlestick patterns are recurring one-, two- or three-candle shapes — doji, hammer, shooting star, engulfing, morning and evening star — that traders read as hints of indecision or reversal.',
  body: [
    '## Single-candle patterns',
    '- **Doji**: open and close almost equal, so the body is a thin line. It signals indecision, and matters most after a strong trend.\n- **Hammer**: small body near the top and a long lower wick (at least twice the body) after a decline — sellers pushed down but buyers rejected lower prices. The same shape after a rally is called a **hanging man**.\n- **Shooting star**: small body near the bottom and a long upper wick after a rally — buyers failed to hold higher prices. After a decline it is an **inverted hammer**.\n- **Marubozu**: a long body with little or no wick, showing strong one-sided control.',
    '## Multi-candle patterns',
    '- **Bullish engulfing**: a small red candle followed by a larger green candle whose body completely covers the previous body. **Bearish engulfing** is the opposite.\n- **Harami**: a small candle contained inside the previous large body — momentum is slowing.\n- **Morning star**: a long red candle, a small-bodied candle (often gapping down), then a strong green candle closing well into the first candle’s body — a potential bottom. **Evening star** is the top version.',
    'Treat patterns as **questions, not answers**. Studies of candlestick patterns give mixed results; their reliability improves when they appear at a meaningful support or resistance level, on higher volume, and in line with the larger trend. Always define where you would be wrong (a stop-loss) before acting on one.'
  ],
  example: 'A stock falls from ₹600 to ₹520 over two weeks, close to a previous support around ₹515. One day it opens at ₹522, drops to ₹505 and closes at ₹524 — a hammer. A trader might buy above that day’s high (about ₹526) with a stop below the low (₹505), risking about ₹21 per share, rather than buying blindly on the pattern.',
  viz: 'candlestick-anatomy',
  tags: ['candlesticks', 'patterns', 'technical-analysis'],
  related: ['candlestick-charts', 'support-and-resistance', 'using-stop-losses'],
  sources: [
    { t: 'Candlestick pattern — Wikipedia', u: 'https://en.wikipedia.org/wiki/Candlestick_pattern', k: 'wiki' },
    { t: 'Zerodha Varsity — Technical Analysis', u: 'https://zerodha.com/varsity/module/technical-analysis/', unverified: true, k: 'course' }
  ],
  checked: '2026-12'
},
{
  id: 'support-and-resistance',
  title: 'Support and resistance',
  category: 'technical',
  summary: 'Support is a price zone where buying has repeatedly stopped declines; resistance is a zone where selling has repeatedly capped rallies. They reflect the memory and orders of market participants.',
  body: [
    '**Support** is an area below the current price where demand has previously been strong enough to halt a fall. **Resistance** is an area above where supply has previously halted a rise. They are zones, not exact lines.',
    'Why they work (when they do): traders remember past turning points. People who bought at ₹1,200 and saw the price fall may sell to “get out at cost” when it returns there, creating resistance. Buyers who missed a bounce from ₹1,000 may wait to buy there again, creating support. Large pending orders and round numbers (₹1,000, NIFTY 25,000) add to this.',
    'When resistance is decisively broken, it often becomes support (and vice versa) — the **role reversal** principle. A **breakout** is more convincing with a close beyond the level and higher-than-usual volume; failed breakouts that quickly reverse are common traps.',
    'How to find levels: previous swing highs and lows, areas where price spent a lot of time (consolidations), gaps, round numbers and, for some traders, moving averages or high open-interest option strikes.',
    'The more times a level is tested, the more traders watch it — but repeated tests can also weaken it as orders are absorbed. Use levels to plan entries and stops, not as guarantees.'
  ],
  example: 'A stock bounced from about ₹1,200 in March, June and September, and has failed three times near ₹1,350. A trader might buy near ₹1,210 with a stop at ₹1,175 (below support) and a target near ₹1,340 — risking ₹35 to aim for ₹130. If the stock later closes at ₹1,380 on heavy volume, ₹1,350 may act as the new support.',
  tags: ['technical-analysis', 'price-action'],
  related: ['trends-and-moving-averages', 'candlestick-patterns', 'volume-analysis', 'using-stop-losses'],
  sources: [
    { t: 'Support and resistance — Wikipedia', u: 'https://en.wikipedia.org/wiki/Support_and_resistance', k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'trends-and-moving-averages',
  title: 'Trends and moving averages',
  category: 'technical',
  summary: 'A trend is the general direction of prices — higher highs and higher lows in an uptrend, lower highs and lower lows in a downtrend. Moving averages smooth out noise to make the trend easier to see.',
  body: [
    'An **uptrend** is a series of higher highs and higher lows; a **downtrend** is lower highs and lower lows; a **sideways** market moves within a range. Dow theory distinguishes long primary trends from shorter secondary reactions.',
    'A **simple moving average (SMA)** is the average closing price over the last *n* periods; each day the oldest price drops out and the newest is added. An **exponential moving average (EMA)** gives more weight to recent prices, so it reacts faster.',
    'Common uses: price above a rising 200-day average is broadly treated as a long-term uptrend; the 50-day and 20-day averages are used for medium and short trends. A **golden cross** is the 50-day crossing above the 200-day; a **death cross** is the reverse. Moving averages can also act as dynamic support or resistance.',
    'Moving averages **lag** by design: they confirm a trend after it has started. In choppy, sideways markets they give many false signals (“whipsaws”). They work best as a filter — for example, only taking long trades when price is above the 200-day average.',
    'Related indicators built on averages include MACD (difference between two EMAs) and Bollinger Bands (a moving average with bands two standard deviations away).'
  ],
  formula: 'SMA(n) = (sum of last n closes) ÷ n;  EMA today = price × k + EMA yesterday × (1 − k), where k = 2 ÷ (n + 1)',
  example: 'Five closing prices: ₹100, ₹102, ₹101, ₹105, ₹107. The 5-day SMA = 515 ÷ 5 = ₹103. Tomorrow’s close is ₹110: the ₹100 drops out and the new SMA = (102 + 101 + 105 + 107 + 110) ÷ 5 = ₹105. Price at ₹110 is above a rising average — a short-term uptrend.',
  tags: ['technical-analysis', 'trend', 'indicators'],
  related: ['support-and-resistance', 'volume-analysis', 'wyckoff-method'],
  sources: [
    { t: 'Moving average — Wikipedia', u: 'https://en.wikipedia.org/wiki/Moving_average', k: 'wiki' },
    { t: 'Dow theory — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dow_theory', k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'volume-analysis',
  title: 'Volume: confirming price moves',
  category: 'technical',
  summary: 'Volume is the number of shares or contracts traded in a period. Price moves on high volume are generally considered more significant than moves on thin volume.',
  body: [
    '**Volume** measures participation. A rise on heavy volume suggests many buyers were willing to pay higher prices; a rise on light volume suggests the move may lack conviction.',
    'Common interpretations: **breakouts** above resistance are more credible on volume well above average; **climaxes** — huge volume after an extended move — can mark exhaustion; and a pull-back on falling volume within an uptrend is often seen as healthy.',
    'In India, also watch **delivery percentage** — the share of traded volume that resulted in actual delivery rather than intraday squaring off. A rise with high delivery volume suggests investors are taking shares home, not just traders flipping them. NSE and BSE publish delivery data daily.',
    'Indicators such as **On-Balance Volume (OBV)** and **VWAP** (volume-weighted average price, widely used intraday by institutions) build on volume. The Wyckoff method relies heavily on the relationship between “effort” (volume) and “result” (price movement).',
    'Caution: in small, illiquid stocks, volume can be manufactured by circular trading. Unusual volume in an obscure stock promoted on social media is a red flag, not a signal.'
  ],
  formula: 'VWAP = Σ(price × volume) ÷ Σ(volume);  Delivery % = delivered quantity ÷ traded quantity × 100',
  example: 'A stock’s 20-day average volume is 10 lakh shares. It breaks above resistance at ₹450 on 30 lakh shares (3× average) with 55% delivery — a strong confirmation. A week later it breaks a different level on 6 lakh shares with 15% delivery — a weaker signal.',
  tags: ['technical-analysis', 'volume'],
  related: ['wyckoff-method', 'support-and-resistance', 'candlestick-charts'],
  sources: [
    { t: 'Volume (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Volume_(finance)', k: 'wiki' },
    { t: 'Volume-weighted average price — Wikipedia', u: 'https://en.wikipedia.org/wiki/Volume-weighted_average_price', k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'wyckoff-method',
  title: 'The Wyckoff method: accumulation and distribution',
  category: 'technical',
  summary: 'Developed by Richard Wyckoff in the early 1900s, this method reads price and volume to spot when large, informed players are quietly accumulating shares in a range before a markup, or distributing them before a markdown.',
  body: [
    'Wyckoff imagined a **“Composite Man”** — the combined behaviour of big, informed money — and argued that the market cycle has four stages: **accumulation** (buying in a range at low prices), **markup** (uptrend), **distribution** (selling in a range at high prices) and **markdown** (downtrend).',
    'Three laws underpin the method: **supply and demand** (prices rise when demand exceeds supply); **cause and effect** (the longer and wider a trading range, the bigger the move that follows); and **effort versus result** (volume is effort, price movement is result — large volume with little price progress signals absorption).',
    'A typical **accumulation** schematic has phases A–E: Phase A stops the downtrend (*preliminary support*, a *selling climax* on huge volume, an *automatic rally* and a *secondary test*); Phase B builds the cause through range trading; Phase C often features a **spring** — a brief drop below the range that traps late sellers and quickly reverses; Phase D shows a *sign of strength* and *last point of support*; Phase E is the markup.',
    '**Distribution** is the mirror image: a *buying climax*, range trading, an **upthrust after distribution (UTAD)** above the range that traps buyers, a *sign of weakness* and *last point of supply*, then markdown.',
    'Wyckoff analysis is interpretive — two analysts may label the same chart differently, and labels are often clear only in hindsight. It is best used to frame scenarios and define risk (e.g. a stop below the spring low), not to predict with certainty.'
  ],
  example: 'A stock falls from ₹800 to ₹500 and then trades between ₹500 and ₹580 for four months. One day it drops to ₹485 on heavy volume but closes back at ₹505 — a possible spring. Over the next weeks it rallies to ₹590 on rising volume (sign of strength) and pulls back to ₹560 on light volume (last point of support). A Wyckoff trader might buy near ₹560 with a stop below ₹485.',
  viz: 'wyckoff-schematic',
  tags: ['wyckoff', 'technical-analysis', 'volume'],
  related: ['volume-analysis', 'support-and-resistance', 'trends-and-moving-averages'],
  sources: [
    { t: 'Richard Wyckoff — Wikipedia', u: 'https://en.wikipedia.org/wiki/Richard_Wyckoff', k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'position-sizing',
  title: 'Position sizing',
  category: 'risk',
  summary: 'Position sizing decides how many shares or lots to buy so that, if your stop-loss is hit, you lose only a small, pre-decided fraction of your capital — commonly 0.5% to 2%.',
  body: [
    'Most traders obsess over **what** to buy and ignore **how much**. Yet position size decides whether a run of losses is an annoyance or a disaster.',
    'The **fixed-fractional** method is simple: (1) decide the maximum you will risk per trade as a percentage of capital, (2) find the distance between entry and stop-loss, (3) divide. The position size falls out of the risk, not the other way round.',
    'With wide stops you buy fewer shares; with tight stops you can buy more — but the rupee risk stays the same. This keeps every trade equally important to your account.',
    'Also cap the **total position value** (so one stock is not half your portfolio) and the **total open risk** across all trades (portfolio heat). For F&O, remember that one lot may already exceed a sensible risk for a small account — the honest answer is sometimes “this trade is too big for me”.',
    'More advanced approaches include volatility-based sizing (using ATR) and the **Kelly criterion**, which calculates the growth-maximising bet size from your edge; most practitioners use a fraction of Kelly because estimates of edge are uncertain.'
  ],
  formula: 'Quantity = (capital × risk %) ÷ (entry price − stop-loss price)',
  example: 'Capital ₹5,00,000, risk 1% = ₹5,000 per trade. Entry ₹400, stop ₹380, so risk per share is ₹20. Quantity = 5,000 ÷ 20 = 250 shares, a position of ₹1,00,000. If the stop were ₹390 (₹10 risk), you could buy 500 shares (₹2,00,000) for the same ₹5,000 risk.',
  viz: 'position-sizing',
  tags: ['risk-management', 'position-sizing'],
  related: ['risk-per-trade-and-r-multiples', 'using-stop-losses', 'risk-of-ruin-and-expectancy', 'margin-and-leverage'],
  sources: [
    { t: 'Kelly criterion — Wikipedia', u: 'https://en.wikipedia.org/wiki/Kelly_criterion', unverified: true, k: 'wiki' },
    { t: 'Position Sizing — Investopedia', u: 'https://www.investopedia.com/terms/p/positionsizing.asp', unverified: true, k: 'reference' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'risk-per-trade-and-r-multiples',
  title: 'Risk per trade and R-multiples',
  category: 'risk',
  summary: 'An R-multiple measures a trade’s result in units of the amount you risked (R). Thinking in R makes trades comparable and makes your edge measurable.',
  body: [
    'Define **1R** as the amount you planned to lose if your stop-loss is hit. A trade that makes twice that is **+2R**; one that hits the stop is **−1R**; one that gaps through the stop might be −1.5R.',
    'Measuring in R removes the distraction of rupee amounts and position sizes. A ₹2,000 profit on a ₹1,000 risk (+2R) is a better trade than a ₹5,000 profit on a ₹10,000 risk (+0.5R).',
    'Track R for every trade and you can compute your **expectancy** — the average R per trade. A positive expectancy means the system makes money over many trades even if most trades lose.',
    'Many traders plan trades with a **reward-to-risk ratio** of at least 2:1 (target at least 2R away). Combined with win rate, this determines profitability: at 2:1, you break even winning about one trade in three (before costs).',
    'Keep a trading journal with entry, stop, exit and R. Patterns in your mistakes — moving stops, exiting winners early — become obvious.'
  ],
  formula: 'R-multiple = (exit price − entry price) ÷ (entry price − stop price) for a long trade;  Expectancy (R) = average of all R-multiples',
  example: 'Entry ₹400, stop ₹380, so 1R = ₹20 per share (₹5,000 on 250 shares). Exit at ₹440 → (440 − 400) ÷ 20 = +2R (₹10,000). Exit at ₹390 → −0.5R. Ten trades with results +2, −1, −1, +3, −1, −1, +2, −1, −0.5, −1 sum to +0.5R, an expectancy of +0.05R per trade — barely positive before costs.',
  viz: 'position-sizing',
  tags: ['risk-management', 'journal'],
  related: ['position-sizing', 'risk-of-ruin-and-expectancy', 'using-stop-losses'],
  sources: [
    { t: 'Expected value — Wikipedia', u: 'https://en.wikipedia.org/wiki/Expected_value', unverified: true, k: 'wiki' },
    { t: 'Risk/Reward Ratio — Investopedia', u: 'https://www.investopedia.com/terms/r/riskrewardratio.asp', unverified: true, k: 'reference' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'using-stop-losses',
  title: 'Stop-losses: deciding where you are wrong',
  category: 'risk',
  summary: 'A stop-loss is the price at which you accept that a trade idea is wrong and exit. Placing it at a logical level — not an arbitrary amount — and honouring it is the core of loss control.',
  body: [
    'A **stop-loss** answers the question “at what price is my reason for this trade no longer valid?” For a breakout trade, that might be back inside the old range; for a support bounce, a close below support.',
    'Common methods: **structure-based** (just beyond a swing low, support or pattern), **volatility-based** (a multiple of the Average True Range, ATR, so normal noise does not stop you out), **percentage-based** (e.g. 8% below entry — simple, but ignores the chart) and **time-based** (exit if the trade has not worked within N days).',
    'A **trailing stop** moves up as the price rises (for longs), locking in gains while giving the trend room. It never moves against you.',
    'Limitations: stops do not guarantee price. Overnight gaps can open far beyond your stop, especially around results. Stops placed at very obvious levels can be hit by brief spikes. For options, stops on the premium can be triggered by volatility rather than direction.',
    'The biggest failure is psychological: moving the stop further away when price approaches it, or removing it “just this once”. Decide the stop before entry, size the position from it, and let it work.'
  ],
  formula: 'ATR stop (long) = entry − (multiple × ATR);  Trailing stop = highest price since entry − trail distance',
  example: 'You buy at ₹600. The 14-day ATR is ₹15, so a 2-ATR stop is ₹600 − 30 = ₹570. The stock rises to ₹660; with a 2-ATR trailing stop based on the highest close, your stop moves to ₹630, locking in a ₹30 gain per share even if the stock reverses.',
  tags: ['risk-management', 'stop-loss'],
  related: ['order-types', 'position-sizing', 'risk-per-trade-and-r-multiples', 'support-and-resistance'],
  sources: [
    { t: 'Order (exchange) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Order_(exchange)', unverified: true, k: 'wiki' },
    { t: 'Average true range — Wikipedia', u: 'https://en.wikipedia.org/wiki/Average_true_range', unverified: true, k: 'wiki' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'drawdown-and-recovery',
  title: 'Drawdown and the maths of recovery',
  category: 'risk',
  summary: 'A drawdown is the fall from a portfolio’s peak to its subsequent low. Losses and gains are asymmetric: a 50% drawdown needs a 100% gain just to get back to where you started.',
  body: [
    '**Drawdown** measures pain: how far your account (or a fund, or an index) has fallen from its highest value. **Maximum drawdown** is the worst such fall over a period.',
    'Recovery is harder than the loss because the gain is earned on a smaller base. Lose 10% and you need 11.1% to recover; 20% needs 25%; 30% needs 42.9%; 50% needs 100%; 75% needs 300%; 90% needs 900%.',
    'Indian indices have seen deep drawdowns: the Sensex fell by more than half (over 60% from its January 2008 peak) during the 2008 global financial crisis, and the NIFTY fell about 38% from its February 2020 high within weeks to 23 March 2020. Mid- and small-cap indices have often fallen much more. Individual stocks can lose 80–100%.',
    'Drawdowns also test behaviour. Many investors abandon good strategies at the bottom of a drawdown, locking in losses. Knowing a strategy’s historical maximum drawdown — and whether you could sit through it — matters as much as its average return.',
    'Controls: position sizing, diversification, stop-losses, and reducing size during losing streaks. The goal is to keep drawdowns shallow enough to recover from, both financially and emotionally.'
  ],
  formula: 'Drawdown = (peak value − current value) ÷ peak value;  Gain needed to recover = D ÷ (1 − D)',
  example: 'Your portfolio peaks at ₹10 lakh and falls to ₹6 lakh: a 40% drawdown. To get back to ₹10 lakh you need a gain of ₹4 lakh on ₹6 lakh = 66.7%. At 12% a year that takes about 4.5 years.',
  viz: 'drawdown-recovery',
  tags: ['risk-management', 'drawdown'],
  related: ['risk-of-ruin-and-expectancy', 'position-sizing', 'diversification', 'compounding'],
  sources: [
    { t: 'Drawdown (economics) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Drawdown_(economics)', k: 'wiki' },
    { t: 'Drawdown — Investopedia', u: 'https://www.investopedia.com/terms/d/drawdown.asp', unverified: true, k: 'reference' }
  ],
  checked: '2026-12'
},
{
  id: 'risk-of-ruin-and-expectancy',
  title: 'Expectancy and risk of ruin',
  category: 'risk',
  summary: 'Expectancy is the average amount a strategy wins or loses per trade. Risk of ruin is the probability of losing so much capital that you cannot continue. Even a winning strategy can go broke if bets are too large.',
  body: [
    '**Expectancy** combines win rate and payoff: (win % × average win) − (loss % × average loss). A strategy that wins only 40% of the time can be excellent if its winners are much larger than its losers; one that wins 80% can be terrible if the occasional loss is huge (as with naked option selling).',
    '**Risk of ruin** is the chance that a streak of losses drains your account to the point where you must stop. It depends on your edge and, crucially, on how much you risk per trade.',
    'Losing streaks are more common than intuition suggests. With a 50% win rate, a run of 7 or more losses somewhere in 200 trades is quite likely. If each loss costs 10% of capital, such a streak is devastating; at 1% per trade it is a bruise.',
    'The practical lessons: first make sure your expectancy is positive after costs (brokerage, STT, slippage); then risk small enough that a long losing streak cannot knock you out. Over-betting a real edge is one of the classic ways skilled traders fail.'
  ],
  formula: 'Expectancy = (W × average win) − (L × average loss), with W + L = 1;  Simple risk of ruin for even-money bets with win probability p > 0.5 and N betting units: RoR ≈ ((1 − p) ÷ p)^N',
  example: 'A system wins 40% of trades with an average win of 2.5R and loses 60% with an average loss of 1R. Expectancy = 0.4 × 2.5 − 0.6 × 1 = +0.4R per trade. In a simpler coin-flip game with a 55% win rate: risking 10% of capital per bet (N = 10 units) gives a risk of ruin of about (0.45 ÷ 0.55)^10 ≈ 13%; risking 2% per bet (N = 50) cuts it to well under 0.01%.',
  viz: 'risk-of-ruin',
  tags: ['risk-management', 'probability'],
  related: ['risk-per-trade-and-r-multiples', 'position-sizing', 'drawdown-and-recovery', 'margin-and-leverage'],
  sources: [
    { t: 'Risk of ruin — Wikipedia', u: 'https://en.wikipedia.org/wiki/Risk_of_ruin', unverified: true, k: 'wiki' },
    { t: 'Expected value — Wikipedia', u: 'https://en.wikipedia.org/wiki/Expected_value', unverified: true, k: 'wiki' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'diversification',
  title: 'Diversification',
  category: 'risk',
  summary: 'Diversification spreads money across many holdings and asset types so that no single failure can sink your portfolio. It reduces company-specific risk, but not the risk of the whole market falling.',
  body: [
    'Owning one stock exposes you to everything that can go wrong with that company — a fraud, a lost licence, a bad acquisition. Owning 20–30 stocks across different sectors makes any single disaster survivable. This **company-specific (unsystematic) risk** can be largely diversified away.',
    '**Market (systematic) risk** — recessions, interest-rate shocks, global crises — affects nearly all shares together and cannot be removed by owning more shares. It can be reduced by holding different **asset classes** that do not move in lockstep: equity, bonds, gold, cash, real estate.',
    'What matters is **correlation**: ten IT stocks are not really ten bets. Diversify across sectors, company sizes, asset classes and, if appropriate, geographies.',
    'Mutual funds and index funds give instant diversification to small investors. But over-diversification has costs too — owning 15 overlapping funds adds complexity without reducing risk much.',
    'Periodic **rebalancing** — selling some of what has grown and adding to what has lagged, back to target weights — keeps risk at the level you chose.'
  ],
  example: 'You invest ₹5 lakh: ₹25,000 in each of 20 stocks across sectors. If one company collapses to zero, you lose ₹25,000, or 5% of the portfolio. Put the whole ₹5 lakh in that one stock and you lose everything. A 60:30:10 split between equity, bonds and gold would have fallen far less than an all-equity portfolio in the 2008 crash.',
  tags: ['risk-management', 'portfolio'],
  related: ['mutual-funds-and-sip', 'etfs-and-index-funds', 'drawdown-and-recovery', 'position-sizing'],
  sources: [
    { t: 'Diversification (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Diversification_(finance)', k: 'wiki' },
    { t: 'Modern portfolio theory — Wikipedia', u: 'https://en.wikipedia.org/wiki/Modern_portfolio_theory', k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'insider-trading-and-pit-rules',
  title: 'Insider trading and SEBI’s PIT regulations',
  category: 'regulation',
  summary: 'Insider trading means trading while in possession of unpublished price-sensitive information (UPSI). SEBI’s Prohibition of Insider Trading (PIT) Regulations, 2015, ban it and impose disclosure and trading-window rules on insiders.',
  body: [
    '**Unpublished price-sensitive information (UPSI)** is information about a company that is not public and would likely affect its share price if known — quarterly results before release, dividends, mergers, fund-raising, major contracts, changes in key management.',
    'Under the **SEBI (Prohibition of Insider Trading) Regulations, 2015**, an **insider** — a connected person such as a director, employee, auditor or adviser, or anyone who has UPSI — must not trade while holding it, and must not pass it on (“tip”) except for legitimate purposes. The rules apply to relatives and friends who receive the information too.',
    'Companies must close the **trading window** for designated persons, typically from the end of a quarter until 48 hours after results are published; keep a **structured digital database** of who received UPSI; and require pre-clearance and disclosures of trades by insiders. Designated persons may not do a **contra trade** (opposite trade) within six months. Insiders who need to trade regularly can use pre-disclosed **trading plans**.',
    'Penalties can be severe: under the SEBI Act, monetary penalties for insider trading can run to ₹25 crore or three times the profit made, whichever is higher (check Section 15G for the exact range), plus disgorgement, market bans and criminal prosecution.',
    'For ordinary investors: trading on a “tip” from someone inside a company, or on information circulating in private chat groups before an announcement, can expose you to SEBI action. Front-running (trading ahead of a client’s or fund’s large order) is a related, separately prohibited fraud.'
  ],
  example: 'A company’s finance manager learns on 5 April that quarterly profit has collapsed; results will be announced on 25 April. Her brother sells his shares at ₹900 on 10 April. After the announcement the stock falls to ₹700. SEBI’s surveillance spots the well-timed trade, links the brother to the employee through call records, and can order disgorgement of the ₹200 per share loss avoided, plus penalties.',
  tags: ['regulation', 'sebi', 'insider-trading'],
  related: ['kyc-basics', 'trading-costs-and-taxes', 'short-selling-and-slb'],
  sources: [
    { t: 'Insider trading — Wikipedia', u: 'https://en.wikipedia.org/wiki/Insider_trading', unverified: true, k: 'wiki' },
    { t: 'SEBI — official website', u: 'https://www.sebi.gov.in/', k: 'official' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'short-selling-and-slb',
  title: 'Short selling and securities lending (SLB)',
  category: 'market-structure',
  summary: 'Short selling is selling shares you do not own, hoping to buy them back cheaper. In India’s cash market it is mostly done intraday; carrying a short overnight requires borrowing shares through the Securities Lending and Borrowing (SLB) mechanism.',
  body: [
    'To **short**, you sell first and buy later. If the price falls you profit from the difference; if it rises, you lose — and since prices can rise without limit, so can losses.',
    'Because Indian equity trades settle on T+1, a seller must deliver shares. Intraday short sellers avoid this by buying back before the close. If a short seller fails to deliver, the exchange holds an **auction** to buy the shares, and the defaulter pays the auction price plus penalties, which can be costly.',
    'To hold a short position overnight in the cash market, you can **borrow shares through SLB**, a facility on the exchanges since 2008 where long-term holders lend shares for a fee and borrowers return them later. Alternatively, traders short via **stock or index futures** or buy **put options**, which are the more common routes in India.',
    'SEBI’s framework allows retail and institutional investors to short sell, but **naked short selling** (selling without the ability to deliver) is not permitted, and institutions must disclose upfront that an order is a short sale.',
    'Short selling helps price discovery and liquidity and can expose overvalued or fraudulent companies, but it is also blamed for accelerating falls, and regulators sometimes restrict it in crises.'
  ],
  example: 'Intraday: you sell 100 shares at ₹800 at 10 am and buy them back at ₹770 at 2 pm, making (800 − 770) × 100 = ₹3,000 before costs. Had the price risen to ₹830 you would have lost ₹3,000. Through SLB, you might borrow 100 shares for a month at a fee of, say, ₹4 per share (₹400) to hold the short longer.',
  tags: ['short-selling', 'slb', 'market-structure'],
  related: ['settlement-cycle-explained', 'futures-contracts', 'options-basics', 'margin-and-leverage'],
  sources: [
    { t: 'Short (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Short_(finance)', unverified: true, k: 'wiki' },
    { t: 'NSE — official website', u: 'https://www.nseindia.com/', unverified: true, k: 'official' },
    { t: 'NSE — Securities Lending and Borrowing features', u: 'https://www.nseindia.com/static/products-services/slbs-features', k: 'official' }
  ],
  checked: '2026-12'
},
{
  id: 'trading-costs-and-taxes',
  title: 'Trading costs and taxes (STT, capital gains)',
  category: 'regulation',
  summary: 'Every trade carries costs — brokerage, Securities Transaction Tax (STT), exchange charges, SEBI fees, stamp duty and GST — and profits are taxed as capital gains or business income. Rates change often, so always check the latest budget.',
  body: [
    'Costs per trade in India include: **brokerage** (flat or percentage, set by your broker); **Securities Transaction Tax (STT)**, introduced in 2004 and charged on exchange trades; **exchange transaction charges**; a small **SEBI turnover fee** (₹10 per crore); **stamp duty** on the buy side (uniform across states since 2020); and **18% GST** on brokerage and exchange charges. For frequent traders these add up and can turn a small gross profit into a net loss.',
    'STT rates differ by segment. Equity delivery is 0.1% on both buy and sell, and intraday equity 0.025% on the sell side. Derivative STT was raised in the Union Budget 2026–27, effective 1 April 2026: futures went from 0.02% to 0.05% on the sell side, and options from 0.1% to 0.15% of the premium on the sell side (and 0.15% on the settlement value when an in-the-money option is exercised). Treat these as illustrative and check current rates.',
    '**Capital gains on listed shares and equity funds** (rates from the July 2024 budget, effective 23 July 2024): **short-term** (held 12 months or less) taxed at 20%; **long-term** (held over 12 months) taxed at 12.5% on gains above ₹1.25 lakh a year. Cess is added on top. Earlier rates (15% and 10% above ₹1 lakh) applied before 23 July 2024.',
    '**Intraday equity** profits are treated as *speculative business income*, and **F&O** profits as *non-speculative business income*, taxed at your slab rate; F&O traders may need to maintain books and get a tax audit above certain thresholds. Losses can be set off and carried forward under specific rules.',
    'This is a simplified overview, not tax advice. Rules change in almost every Union Budget; consult the Income Tax Department’s guidance or a chartered accountant.'
  ],
  example: 'You sell shares bought 8 months ago for a ₹50,000 gain: short-term gain, tax at 20% = ₹10,000 plus cess. If you had held for 14 months and made ₹2,00,000, only ₹75,000 is taxable after the ₹1.25 lakh exemption: 12.5% × ₹75,000 = ₹9,375 plus cess. STT on a ₹1 lakh delivery sale at 0.1% is ₹100.',
  tags: ['tax', 'stt', 'costs'],
  related: ['derivatives-and-f-and-o', 'risk-of-ruin-and-expectancy', 'insider-trading-and-pit-rules'],
  sources: [
    { t: 'Securities Transaction Tax — Wikipedia', u: 'https://en.wikipedia.org/wiki/Securities_Transaction_Tax', k: 'wiki' },
    { t: 'Income Tax Department — official website', u: 'https://www.incometax.gov.in/', unverified: true, k: 'gov' },
    { t: 'NSE — SEBI turnover fees, STT and other levies', u: 'https://www.nseindia.com/static/invest/first-time-investor-sebi-turnover-fees-stt-other-levies', k: 'official' }
  ],
  confidence: 'medium',
  checked: '2026-12'
}
);
