/* data/markets/concepts-2.js — collection: concepts (derivatives, option Greeks, margin) */
window.SITE.concepts.push(
{
  id: 'derivatives-and-f-and-o',
  checked: '2026-12',
  title: 'Derivatives and F&O: an overview',
  category: 'derivatives',
  summary: 'A derivative is a contract whose value depends on (is “derived from”) something else, such as a share or an index. In India, “F&O” means exchange-traded futures and options.',
  body: [
    'A **derivative** has no value of its own; it is a contract linked to an **underlying** asset — a stock, an index like the NIFTY, a currency, a commodity or an interest rate. If the underlying moves, the contract’s value moves.',
    'India’s main equity derivatives are **futures** and **options**, together called **F&O**. NSE introduced index futures in 2000, index and stock options in 2001 and stock futures later in 2001. Today NSE is among the world’s largest derivatives exchanges by number of contracts traded, driven mainly by **index options**.',
    'Derivatives have legitimate uses. **Hedgers** use them to protect a portfolio (a fund buying NIFTY puts before an uncertain event). **Arbitrageurs** profit from small mispricings between cash and futures, which keeps prices aligned. **Speculators** use them to bet on direction or volatility with **leverage** — a small margin controls a large exposure.',
    'That leverage is why F&O is risky. A SEBI study found that about 93% of individual F&O traders lost money between FY22 and FY24, with aggregate losses of over ₹1.8 lakh crore (about 91% lost money in FY24 alone). In response SEBI raised minimum contract sizes, cut the number of weekly expiries and tightened margin rules from late 2024.',
    'Contracts are standardised: fixed **lot sizes**, fixed **expiry dates**, exchange-set strike prices and cash settlement for indices (physical delivery for stock F&O held to expiry). The clearing corporation guarantees every trade and collects **margins** daily.'
  ],
  example: 'A mutual fund holds ₹500 crore of large-cap shares and fears a sharp fall around an election result. Rather than selling everything (costly, taxable), it buys NIFTY put options. If the market falls, gains on the puts offset part of the portfolio loss; if it rises, it loses only the premium paid.',
  tags: ['derivatives', 'f-and-o', 'beginner'],
  related: ['futures-contracts', 'options-basics', 'margin-and-leverage', 'span-exposure-and-peak-margin'],
  sources: [
    { t: 'Derivative (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Derivative_(finance)', k: 'wiki' },
    { t: 'SEBI — official website', u: 'https://www.sebi.gov.in/', k: 'official', unverified: true },
    { t: 'SEBI — study on F&O losses of individual traders (FY22–FY24)', u: 'https://www.sebi.gov.in/media-and-notifications/press-releases/sep-2024/updated-sebi-study-reveals-93-of-individual-traders-incurred-losses-in-equity-fando-between-fy22-and-fy24-aggregate-losses-exceed-1-8-lakh-crores-over-three-years_86906.html', k: 'official' }
  ]
},
{
  id: 'futures-contracts',
  confidence: 'medium', checked: '2026-12',
  title: 'Futures contracts',
  category: 'derivatives',
  summary: 'A futures contract is an agreement to buy or sell an asset at a fixed price on a future date. Both sides are obliged to settle, and gains and losses are paid daily through mark-to-market.',
  body: [
    'A **futures contract** locks in a price today for a transaction on the **expiry date**. The buyer (**long**) profits if the price rises; the seller (**short**) profits if it falls. Unlike options, both sides have an **obligation**, so losses are theoretically unlimited for both.',
    'You do not pay the full contract value. You deposit an **initial margin** — typically around 10–20% of the contract value for index futures, more for volatile stocks. This creates leverage: a 2% move in the index can be a 15–20% move on your margin.',
    'Every day the clearing corporation **marks to market**: if your position lost value, the loss is debited from your margin that day; if it gained, the profit is credited. If your margin falls too low, your broker asks for more money (a **margin call**) or squares off your position.',
    'A future normally trades at a small **premium** to the spot price, reflecting the interest you save by not paying for the shares today, minus any expected dividends. This difference (the **basis**) shrinks to zero at expiry. Traders **roll over** positions by closing the expiring contract and opening the next month’s.',
    'Index futures are **cash-settled** at expiry. Stock futures held into expiry are **physically settled** — a long position means you must take delivery and pay the full value — so most traders close or roll before expiry.'
  ],
  formula: 'Fair futures price ≈ Spot × (1 + r × t) − expected dividends   (t in years; continuous version: Spot × e^(r·t));  P&L = (exit price − entry price) × lot size × (+1 long / −1 short)',
  example: 'NIFTY spot is 24,000, interest rate 7%, 30 days to expiry. Fair value ≈ 24,000 × (1 + 0.07 × 30/365) ≈ 24,138. Suppose the lot size is 75: one lot is worth about ₹18 lakh, and margin might be about ₹2–2.5 lakh. If you buy at 24,140 and the future rises to 24,340, you gain 200 × 75 = ₹15,000; if it falls 200 points you lose ₹15,000. (Lot sizes and margins change — NSE cut NIFTY’s lot from 75 to 65 from late December 2025 — so check the exchange.)',
  tags: ['futures', 'derivatives', 'leverage'],
  related: ['derivatives-and-f-and-o', 'margin-and-leverage', 'options-basics', 'put-call-parity'],
  sources: [
    { t: 'Futures contract — Wikipedia', u: 'https://en.wikipedia.org/wiki/Futures_contract', k: 'wiki', unverified: true },
    { t: 'NSE — official website', u: 'https://www.nseindia.com/', k: 'official', unverified: true }
  ]
},
{
  id: 'options-basics',
  confidence: 'medium', checked: '2026-12',
  title: 'Options basics: calls, puts, strike, premium, expiry, lot size',
  category: 'derivatives',
  summary: 'An option gives the buyer the right, but not the obligation, to buy (call) or sell (put) an asset at a fixed price (strike) until expiry. The buyer pays a premium; the seller collects it and takes on the obligation.',
  body: [
    'A **call option** gives the right to **buy** the underlying at the **strike price**. Buyers profit if the price rises well above the strike. A **put option** gives the right to **sell** at the strike; buyers profit if the price falls well below it.',
    'The **premium** is the price of the option, quoted per unit of the underlying. Total cost = premium × **lot size** (the fixed number of units in one contract, set by the exchange). The option buyer’s maximum loss is the premium paid.',
    'The **option seller (writer)** receives the premium and must fulfil the contract if the buyer exercises. A seller’s profit is capped at the premium, but losses can be very large — so sellers must post substantial margin.',
    'Every option has an **expiry**. Indian index options are **European-style** (exercised only at expiry) and **cash-settled**; stock options in India are also European and are physically settled if held in the money at expiry. Expiry days and the number of weekly expiries have been changed several times by SEBI and the exchanges — check the current calendar.',
    'An option premium has two parts: **intrinsic value** (how much it is worth if exercised now) and **time value** (the extra for the chance of moving further in your favour before expiry). Time value decays to zero at expiry — which is why most out-of-the-money options bought by retail traders expire worthless.'
  ],
  formula: 'Call intrinsic value = max(S − K, 0);  Put intrinsic value = max(K − S, 0);  Premium = intrinsic value + time value',
  example: 'NIFTY is at 24,000. You buy one 24,000 call at ₹150 with a lot size of 75, paying ₹11,250. At expiry: if NIFTY is 24,400, the call is worth 400, so profit = (400 − 150) × 75 = ₹18,750. If NIFTY is 24,100, it is worth 100 → loss of ₹3,750. If NIFTY is below 24,000, it expires worthless → loss of ₹11,250. Break-even is 24,150. (Lot size 75 is illustrative; NSE has since revised NIFTY’s lot size, so check the current one.)',
  tags: ['options', 'derivatives', 'beginner'],
  related: ['option-payoff-diagrams', 'option-moneyness', 'black-scholes-intuition', 'futures-contracts'],
  sources: [
    { t: 'Option (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Option_(finance)', k: 'wiki', unverified: true },
    { t: 'Options Industry Council — options education', u: 'https://www.optionseducation.org/', k: 'course', unverified: true }
  ]
},
{
  id: 'option-payoff-diagrams',
  checked: '2026-12',
  title: 'Option payoff diagrams',
  category: 'derivatives',
  summary: 'A payoff diagram plots profit or loss at expiry against the underlying price. It shows at a glance an option’s maximum loss, maximum profit and break-even point.',
  body: [
    'Draw the underlying price at expiry on the horizontal axis and your profit or loss on the vertical axis. For a single option, the line is a “hockey stick”: flat on one side (the premium lost), sloping on the other.',
    '**Long call**: loss limited to the premium; profit rises one-for-one above the break-even (strike + premium). **Long put**: loss limited to the premium; profit rises as price falls below break-even (strike − premium).',
    '**Short call** and **short put** are mirror images: the seller’s maximum profit is the premium, while the loss grows as the price moves against them — without limit for a short call.',
    'Diagrams for **strategies** are made by adding the lines of each leg. This makes it easy to see, for example, that a bull call spread has a capped profit and a capped loss, or that a straddle profits from a big move in either direction.',
    'Remember that payoff diagrams show the value **at expiry**. Before expiry, option prices also include time value and depend on volatility, so your live P&L curve is smoother and lies between today’s position and the expiry “hockey stick”.'
  ],
  formula: 'Long call P&L = max(S − K, 0) − premium;  Long put P&L = max(K − S, 0) − premium;  Short positions = negative of these',
  example: 'You buy a 24,000 put for ₹120 (lot 75). At expiry NIFTY is 23,700: put value 300, profit (300 − 120) × 75 = ₹13,500. At 23,880: value 120, P&L zero (break-even). At 24,000 or above: loss ₹9,000. The seller of the same put has exactly the opposite outcomes. (Lot size 75 is illustrative; NSE has since revised NIFTY’s lot size, so check the current one.)',
  viz: 'option-payoff',
  tags: ['options', 'payoff'],
  related: ['options-basics', 'covered-call-and-protective-put', 'straddles-and-strangles', 'option-spreads-and-iron-condor'],
  sources: [
    { t: 'Option (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Option_(finance)', k: 'wiki', unverified: true },
    { t: 'Zerodha Varsity — Option Theory for Professional Trading', u: 'https://zerodha.com/varsity/module/option-theory/', k: 'course' }
  ]
},
{
  id: 'option-moneyness',
  confidence: 'medium', checked: '2026-12',
  title: 'Moneyness: ITM, ATM and OTM',
  category: 'derivatives',
  summary: 'Moneyness describes where the strike is relative to the current price: in the money (has intrinsic value), at the money (strike ≈ price) or out of the money (no intrinsic value).',
  body: [
    'An option is **in the money (ITM)** if exercising it now would be worth something. A call is ITM when the underlying price is above the strike; a put is ITM when the price is below the strike.',
    '**At the money (ATM)** options have a strike equal or closest to the current price. They have the most time value and their delta is about 0.5.',
    '**Out of the money (OTM)** options have no intrinsic value — a call with a strike above the price, or a put with a strike below it. Their premium is all time value. They are cheap, which attracts beginners, but most expire worthless because the underlying never moves far enough in time.',
    '“Deep” ITM options behave much like the underlying (delta near 1 for calls); deep OTM options behave like lottery tickets (delta near 0).',
    'Moneyness changes continuously as the price moves: today’s OTM call can become ITM tomorrow. Option chains on NSE shade ITM strikes to make this visible.'
  ],
  example: 'NIFTY at 24,000. The 23,800 call is ITM with intrinsic value 200; the 24,000 call is ATM; the 24,200 call is OTM. For puts it flips: the 24,200 put is ITM (intrinsic 200), the 23,800 put is OTM. If the 24,200 call trades at ₹60, all ₹60 is time value.',
  tags: ['options', 'moneyness'],
  related: ['options-basics', 'option-delta', 'option-theta'],
  sources: [
    { t: 'Moneyness — Wikipedia', u: 'https://en.wikipedia.org/wiki/Moneyness', k: 'wiki', unverified: true }
  ]
},
{
  id: 'black-scholes-intuition',
  checked: '2026-12',
  title: 'Black–Scholes: the intuition behind option prices',
  category: 'derivatives',
  summary: 'The Black–Scholes model (1973) prices a European option from five inputs: underlying price, strike, time to expiry, interest rate and volatility. Its big insight is that an option can be replicated by continuously hedging with the underlying.',
  body: [
    'Before 1973, traders priced options by gut feel. **Fischer Black** and **Myron Scholes**, with **Robert Merton**, showed that if you hold the right, constantly adjusted amount of the underlying against an option, the combined position is risk-free — and so must earn the risk-free rate. That pins down a unique fair price.',
    'The five inputs are: **S** (spot price), **K** (strike), **T** (time to expiry), **r** (risk-free interest rate) and **σ** (volatility — how much the price is expected to fluctuate). Four are observable; volatility is not, which is why traders work backwards from market prices to get **implied volatility**.',
    'Intuitively: a call is worth more when the price is higher relative to the strike, when there is more time, and when volatility is higher (a bigger chance of a large favourable move, while the loss is capped at the premium). In the formula, N(d₂) is roughly the risk-neutral probability that the call ends in the money.',
    'The model assumes constant volatility, continuous trading, no jumps and normally distributed log returns. Real markets break these assumptions — crashes are more frequent than the model predicts, and implied volatility differs across strikes (the **volatility smile/skew**). Traders treat it as a common language and adjust, rather than as truth.',
    'The **Greeks** — delta, gamma, theta, vega, rho — are the sensitivities of the Black–Scholes price to each input.'
  ],
  formula: 'Call C = S·N(d₁) − K·e^(−rT)·N(d₂);  Put P = K·e^(−rT)·N(−d₂) − S·N(−d₁);  d₁ = [ln(S/K) + (r + σ²/2)T] ÷ (σ√T);  d₂ = d₁ − σ√T',
  example: 'A stock at ₹100, strike ₹100, one year to expiry, interest 5%, volatility 20%: d₁ = 0.35, d₂ = 0.15, giving a call value of about ₹10.45 and a put value of about ₹5.57. Raise volatility to 30% and the call rises to about ₹14.2 — the same option is worth more when the future is more uncertain.',
  tags: ['options', 'pricing', 'theory'],
  related: ['implied-volatility-and-india-vix', 'option-delta', 'option-vega', 'put-call-parity'],
  sources: [
    { t: 'Black–Scholes model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model', k: 'wiki' },
    { t: 'Black-Scholes Model — Investopedia', u: 'https://www.investopedia.com/terms/b/blackscholes.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'option-delta',
  checked: '2026-12',
  title: 'Delta: how much an option moves with the underlying',
  category: 'greeks',
  summary: 'Delta estimates how much an option’s price changes for a ₹1 (or 1-point) move in the underlying. Call deltas range from 0 to 1, put deltas from −1 to 0.',
  body: [
    '**Delta (Δ)** is the first and most important Greek. A call with a delta of 0.5 gains about ₹0.50 for every ₹1 rise in the underlying. A put with delta −0.4 gains about ₹0.40 for every ₹1 *fall*.',
    'Delta depends on moneyness: **ATM** options have deltas near ±0.5, **deep ITM** near ±1 (they move almost like the underlying), and **far OTM** near 0 (they barely react).',
    'Delta is also used as a rough guide to the probability that an option expires in the money — a 0.20-delta call has very roughly a 20% chance.',
    'Traders add up the deltas of all positions to get **portfolio delta**, the equivalent exposure in units of the underlying. A **delta-neutral** position (total delta near zero) is not hurt by small moves — this is how market makers hedge.',
    'Delta is not constant: it changes as the price, time and volatility change. The rate at which delta changes with price is **gamma**.'
  ],
  formula: 'Δ ≈ change in option price ÷ change in underlying price;  Black–Scholes: Δ(call) = N(d₁), Δ(put) = N(d₁) − 1',
  example: 'You hold one lot (75) of a NIFTY 24,000 call priced at ₹150 with delta 0.5. NIFTY rises 100 points: the premium rises by roughly 0.5 × 100 = 50 points, to about ₹200, a gain of about 50 × 75 = ₹3,750. Your position behaves like being long about 0.5 × 75 = 37.5 units of NIFTY. (Lot size 75 is illustrative; NSE has since revised NIFTY’s lot size, so check the current one.)',
  viz: 'greeks-curves',
  tags: ['greeks', 'options'],
  related: ['option-gamma', 'option-theta', 'option-vega', 'option-moneyness'],
  sources: [
    { t: 'Greeks (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Greeks_(finance)', k: 'wiki' },
    { t: 'Delta — Investopedia', u: 'https://www.investopedia.com/terms/d/delta.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'option-gamma',
  checked: '2026-12',
  title: 'Gamma: how fast delta changes',
  category: 'greeks',
  summary: 'Gamma measures how much delta changes for a 1-point move in the underlying. It is highest for at-the-money options close to expiry, which is why expiry-day option prices can explode or collapse.',
  body: [
    '**Gamma (Γ)** is the “acceleration” of an option. If delta is speed, gamma is how quickly speed changes. Long options (calls and puts) have **positive gamma**: as the market moves in your favour, your delta grows, so gains accelerate; as it moves against you, delta shrinks, so losses slow down.',
    'Option sellers have **negative gamma**: moves against them accelerate losses. This is the main risk of selling options, especially near expiry.',
    'Gamma is largest for **ATM** options and rises sharply as expiry approaches. On expiry day an ATM option’s delta can swing from 0.2 to 0.8 within a modest index move, so premiums can multiply or vanish within minutes — a phenomenon traders call “gamma risk”.',
    'Market makers who are short gamma must buy as the market rises and sell as it falls to stay hedged, which can amplify intraday moves.'
  ],
  formula: 'Γ ≈ change in delta ÷ change in underlying price;  Black–Scholes: Γ = N′(d₁) ÷ (S·σ·√T)',
  example: 'An ATM NIFTY call has delta 0.50 and gamma 0.0006 per point. After a 100-point rise, delta becomes about 0.50 + 0.0006 × 100 = 0.56. The next 100 points therefore add about 56 points to the premium rather than 50. Near expiry the same option’s gamma might be several times larger.',
  viz: 'greeks-curves',
  tags: ['greeks', 'options'],
  related: ['option-delta', 'option-theta', 'straddles-and-strangles'],
  sources: [
    { t: 'Greeks (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Greeks_(finance)', k: 'wiki' },
    { t: 'Gamma — Investopedia', u: 'https://www.investopedia.com/terms/g/gamma.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'option-theta',
  checked: '2026-12',
  title: 'Theta: time decay',
  category: 'greeks',
  summary: 'Theta is how much an option’s price falls each day just because time passes, all else equal. It hurts option buyers and helps option sellers, and it speeds up as expiry nears.',
  body: [
    'Every option has an expiry, and the time value in its premium melts away as that date approaches. **Theta (Θ)** measures the daily loss: a theta of −12 means the option loses about ₹12 per day if nothing else changes.',
    'Decay is not linear. For ATM options it is slow when expiry is months away and accelerates sharply in the final days and hours. Deep ITM and far OTM options have smaller theta in absolute terms because they have less time value.',
    'Theta is the reason option sellers can win most of the time with small gains — and the reason buyers need the underlying to move **enough and soon enough**. Being right on direction but too slow can still lose money.',
    'Theta and gamma are two sides of one coin: long options have positive gamma and negative theta (you pay rent for the chance of big moves); short options have the reverse.'
  ],
  formula: 'Θ ≈ change in option price per day, all else constant (usually negative for long options)',
  example: 'A NIFTY ATM call priced ₹150 has theta −12 with 10 days to expiry. If NIFTY and volatility stay unchanged for 5 days, the premium falls to roughly ₹85–95, not ₹90 exactly, because decay speeds up each day. For a lot of 75, that is a loss of about ₹4,000–5,000 without the market moving at all. (Lot size 75 is illustrative; NSE has since revised NIFTY’s lot size, so check the current one.)',
  viz: 'greeks-curves',
  tags: ['greeks', 'options', 'time-decay'],
  related: ['option-gamma', 'option-vega', 'options-basics'],
  sources: [
    { t: 'Greeks (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Greeks_(finance)', k: 'wiki' },
    { t: 'Theta — Investopedia', u: 'https://www.investopedia.com/terms/t/theta.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'option-vega',
  checked: '2026-12',
  title: 'Vega: sensitivity to volatility',
  category: 'greeks',
  summary: 'Vega is how much an option’s price changes for a 1 percentage-point change in implied volatility. Long options gain when volatility rises; short options gain when it falls.',
  body: [
    '**Vega** measures exposure to **implied volatility (IV)**. A vega of 8 means the option gains about ₹8 if IV rises from 15% to 16%, and loses ₹8 if IV falls to 14%.',
    'Vega is highest for ATM options with plenty of time to expiry, and shrinks as expiry approaches.',
    'Vega explains the classic **“IV crush”**: before a big event (results, an election, a budget), IV rises and options become expensive. Once the event passes, IV drops sharply, and option buyers can lose money even if the price moves in their direction.',
    'Strategies are often described as **long vega** (straddles, strangles — profit from rising volatility) or **short vega** (iron condors, short straddles — profit from falling or stable volatility).'
  ],
  formula: 'Vega ≈ change in option price ÷ change in implied volatility (per 1 percentage point)',
  example: 'Before an election result, a NIFTY ATM call trades at ₹300 with IV 20% and vega 15. The result comes in close to expectations, NIFTY moves up 50 points (delta 0.5 adds about ₹25) but IV collapses to 14% (6 points × 15 = −₹90). Net, the call is worth about ₹235 — a loss despite the favourable move.',
  viz: 'greeks-curves',
  tags: ['greeks', 'options', 'volatility'],
  related: ['implied-volatility-and-india-vix', 'option-theta', 'straddles-and-strangles'],
  sources: [
    { t: 'Greeks (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Greeks_(finance)', k: 'wiki' },
    { t: 'Vega — Investopedia', u: 'https://www.investopedia.com/terms/v/vega.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'option-rho',
  checked: '2026-12',
  title: 'Rho: sensitivity to interest rates',
  category: 'greeks',
  summary: 'Rho is how much an option’s price changes for a 1 percentage-point change in interest rates. For short-dated index options it is usually tiny; it matters more for long-dated options.',
  body: [
    '**Rho (ρ)** measures exposure to the risk-free interest rate. Higher rates make **calls slightly more valuable** (buying the underlying later via a call saves financing cost) and **puts slightly less valuable**.',
    'For the weekly and monthly options that dominate Indian trading, rho is small compared with delta, theta and vega, because rate changes over a few days have little effect.',
    'Rho becomes noticeable for long-dated options (a year or more) and for large portfolios. It is also why futures trade at a premium to spot: the cost of carry depends on interest rates.'
  ],
  formula: 'ρ ≈ change in option price ÷ change in interest rate (per 1 percentage point);  Black–Scholes: ρ(call) = K·T·e^(−rT)·N(d₂)',
  example: 'A one-year NIFTY call has rho of about 100 (per 1 percentage point). If the RBI’s actions lift rates by 0.25 percentage points, the call’s value rises by roughly 25 points. A one-week option on the same strike might have rho under 2, so the same rate change barely moves it.',
  tags: ['greeks', 'options', 'interest-rates'],
  related: ['option-delta', 'bonds-and-yields', 'put-call-parity'],
  sources: [
    { t: 'Greeks (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Greeks_(finance)', k: 'wiki' },
    { t: 'Rho — Investopedia', u: 'https://www.investopedia.com/terms/r/rho.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'implied-volatility-and-india-vix',
  checked: '2026-12',
  title: 'Implied volatility and India VIX',
  category: 'derivatives',
  summary: 'Implied volatility (IV) is the volatility that, plugged into an option-pricing model, gives the option’s market price — the market’s forecast of future price swings. India VIX turns NIFTY option prices into a single “fear gauge”.',
  body: [
    '**Historical volatility** measures how much prices actually moved in the past. **Implied volatility** is forward-looking: it is backed out of current option premiums. High IV means options are expensive because traders expect big moves; low IV means they are cheap.',
    'IV is quoted as an annualised percentage. A NIFTY IV of 15% roughly means the market expects one-standard-deviation moves of about ±15% over a year. To scale to shorter periods, divide by the square root of time: about ±4.3% for a month (15 ÷ √12) and about ±0.95% for a day (15 ÷ √252).',
    '**India VIX**, published by NSE since 2008, applies a method adapted from the Cboe VIX to near- and next-month NIFTY option prices. It tends to rise sharply when markets fall or uncertainty spikes (elections, global shocks) and drift lower in calm, rising markets. It reached its highest levels in recent years during the March 2020 COVID crash.',
    'IV is not the same across strikes: in equity indices, OTM puts usually trade at higher IV than OTM calls, because investors pay up for crash protection. This pattern is called the **volatility skew**.',
    'Practical use: compare an option’s IV with its own history (IV rank or percentile) before buying or selling, and expect IV to fall after scheduled events.'
  ],
  formula: 'Expected 1-σ move ≈ price × IV × √(days ÷ 365) (or √(trading days ÷ 252))',
  example: 'NIFTY is at 24,000 and India VIX is 15. Expected one-standard-deviation move over the next month ≈ 24,000 × 15% ÷ √12 ≈ 1,040 points, so the market is roughly pricing a 68% chance that NIFTY stays between about 22,960 and 25,040. Over one day the 1-σ move is about 24,000 × 0.95% ≈ 227 points.',
  viz: 'iv-price',
  tags: ['volatility', 'options', 'india-vix'],
  related: ['option-vega', 'black-scholes-intuition', 'straddles-and-strangles'],
  sources: [
    { t: 'Implied volatility — Wikipedia', u: 'https://en.wikipedia.org/wiki/Implied_volatility', k: 'wiki', unverified: true },
    { t: 'VIX — Wikipedia', u: 'https://en.wikipedia.org/wiki/VIX', k: 'wiki', unverified: true },
    { t: 'NSE — India VIX index', u: 'https://nseindia.com/products/content/equities/indices/india_vix.htm', k: 'official' }
  ]
},
{
  id: 'put-call-parity',
  checked: '2026-12',
  title: 'Put–call parity',
  category: 'derivatives',
  summary: 'Put–call parity is a no-arbitrage relationship linking the prices of a European call and put with the same strike and expiry to the price of the underlying and the interest rate.',
  body: [
    'Consider two portfolios: (1) one call plus cash equal to the present value of the strike, and (2) one put plus the underlying. At expiry both are worth exactly max(S, K). If two portfolios always end with the same value, they must cost the same today — otherwise traders could buy the cheap one, sell the expensive one and lock in a risk-free profit.',
    'That gives **C − P = S − PV(K)**, where PV(K) = K × e^(−rT). For an ATM option, the call should therefore be slightly more expensive than the put by about the interest cost of the strike over the option’s life (less any dividends).',
    'In practice, arbitrageurs keep parity close by trading **conversions** and **reversals**. Deviations are usually tiny and disappear after costs.',
    'Parity is useful for understanding: a long call is economically similar to long underlying plus a long put; a long futures position equals a long call plus a short put at the same strike (a “synthetic future”).'
  ],
  formula: 'C − P = S − K·e^(−rT)   (European options, no dividends; with futures: C − P = (F − K)·e^(−rT))',
  example: 'NIFTY at 24,000, strike 24,000, 30 days, rate 7%. PV(K) = 24,000 × e^(−0.07 × 30/365) ≈ 23,862. So C − P ≈ 24,000 − 23,862 ≈ 138. If the call trades at ₹300, the put should be near ₹162 (before dividend and cost adjustments).',
  tags: ['options', 'arbitrage', 'theory'],
  related: ['black-scholes-intuition', 'futures-contracts', 'option-rho'],
  sources: [
    { t: 'Put–call parity — Wikipedia', u: 'https://en.wikipedia.org/wiki/Put%E2%80%93call_parity', k: 'wiki' },
    { t: 'Put-Call Parity — Investopedia', u: 'https://www.investopedia.com/terms/p/putcallparity.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'open-interest-and-pcr',
  confidence: 'medium', checked: '2026-12',
  title: 'Open interest and the put–call ratio (PCR)',
  category: 'derivatives',
  summary: 'Open interest is the number of derivative contracts still open (not yet closed or expired). The put–call ratio compares put open interest with call open interest and is watched as a sentiment indicator.',
  body: [
    '**Volume** counts contracts traded during a day; **open interest (OI)** counts contracts outstanding at the end of the day. When a new buyer and a new seller open a position, OI rises by one; when both close, it falls by one; when one side hands its position to another, OI is unchanged.',
    'Reading OI with price: rising price with rising OI suggests fresh long positions (“long build-up”); falling price with rising OI suggests fresh shorts (“short build-up”); rising price with falling OI suggests **short covering**; falling price with falling OI suggests **long unwinding**.',
    'In option chains, strikes with very high **call OI** are often treated as resistance and high **put OI** as support, on the idea that option sellers will defend those levels. Treat this as a rough guide, not a rule.',
    'The **put–call ratio (PCR)** = total put OI ÷ total call OI. A high PCR (well above 1) means many puts are open — often read as either hedging or, by contrarians, as excessive pessimism; a very low PCR may suggest complacency. Because many puts are written (sold) rather than bought, interpretations differ, and PCR works best compared with its own history.'
  ],
  formula: 'PCR (OI) = total put open interest ÷ total call open interest',
  example: 'On a given day, NIFTY options show put OI of 60 lakh contracts and call OI of 50 lakh. PCR = 60 ÷ 50 = 1.2. The 24,500 call strike has the highest call OI and the 23,500 put strike the highest put OI, so many traders watch 23,500–24,500 as the expected range for that expiry.',
  tags: ['open-interest', 'sentiment', 'options'],
  related: ['options-basics', 'futures-contracts', 'implied-volatility-and-india-vix'],
  sources: [
    { t: 'Open interest — Wikipedia', u: 'https://en.wikipedia.org/wiki/Open_interest', k: 'wiki', unverified: true },
    { t: 'Open Interest — Investopedia', u: 'https://www.investopedia.com/terms/o/openinterest.asp', k: 'reference', unverified: true }
  ]
},
{
  id: 'covered-call-and-protective-put',
  confidence: 'medium', checked: '2026-12',
  title: 'Covered calls and protective puts',
  category: 'derivatives',
  summary: 'A covered call sells a call against shares you own to earn premium, capping your upside. A protective put buys a put on shares you own, like insurance, limiting your downside.',
  body: [
    '**Covered call**: you own the shares and **sell** an OTM call. You collect premium, which adds income or cushions small falls. In exchange, you give up gains above the strike — if the stock rallies, your shares are effectively sold at the strike. It suits flat-to-mildly-bullish views.',
    '**Protective put**: you own the shares and **buy** a put. If the price falls below the strike, the put gains, offsetting losses. Your maximum loss is fixed (purchase price − strike + premium), but the insurance costs money and the premium is lost if nothing happens.',
    'Combine the two and you get a **collar**: sell a call to pay for a put, locking the position between two prices.',
    'Note that in India, stock options are physically settled; if your covered call is ITM at expiry, your shares can be delivered. Also, selling calls requires margin unless your broker accepts the pledged shares as collateral.'
  ],
  example: 'You own 500 shares at ₹1,000. Covered call: sell the 1,050 call for ₹20, collecting ₹10,000. At expiry ₹1,100 → gain capped at (50 + 20) × 500 = ₹35,000; at ₹980 → the ₹10,000 stock loss is fully offset by the premium. Protective put instead: buy the 950 put for ₹15 (₹7,500). Whatever happens, your loss is at most (1,000 − 950 + 15) × 500 = ₹32,500.',
  viz: 'option-payoff',
  tags: ['strategies', 'options', 'hedging'],
  related: ['option-payoff-diagrams', 'option-spreads-and-iron-condor', 'options-basics'],
  sources: [
    { t: 'Covered call — Wikipedia', u: 'https://en.wikipedia.org/wiki/Covered_call', k: 'wiki', unverified: true },
    { t: 'Protective put — Wikipedia', u: 'https://en.wikipedia.org/wiki/Protective_put', k: 'wiki', unverified: true }
  ]
},
{
  id: 'straddles-and-strangles',
  checked: '2026-12',
  title: 'Straddles and strangles',
  category: 'derivatives',
  summary: 'A long straddle buys a call and a put at the same strike; a long strangle buys an OTM call and an OTM put. Both profit from a big move in either direction and lose if the market stays still.',
  body: [
    'A **long straddle** buys an ATM call and an ATM put with the same strike and expiry. You do not care which way the market moves, only that it moves more than the combined premium. Maximum loss is the total premium, if the price ends exactly at the strike.',
    'A **long strangle** uses an OTM call and an OTM put (e.g. 24,300 call and 23,700 put). It is cheaper, but needs a bigger move to profit.',
    'Both are **long vega** and **long gamma** but suffer heavy **theta** decay. They are popular before events, but IV is usually high before events — so the move must beat what the market already expects.',
    '**Short** straddles and strangles reverse this: you collect premium and profit if the market stays in a range, but face large, theoretically unlimited losses on a big move. Many retail losses come from selling strangles without hedges.'
  ],
  formula: 'Long straddle break-evens = strike ± (call premium + put premium);  Long strangle break-evens = call strike + total premium and put strike − total premium',
  example: 'NIFTY at 24,000. Straddle: buy the 24,000 call at ₹200 and the 24,000 put at ₹180 = 380 points. Break-evens are 23,620 and 24,380; at 24,000 at expiry you lose 380 × 75 = ₹28,500. Strangle: buy the 24,300 call at ₹80 and the 23,700 put at ₹70 = 150 points; break-evens are 23,550 and 24,450. (Lot size 75 is illustrative; NSE has since revised NIFTY’s lot size, so check the current one.)',
  viz: 'option-payoff',
  tags: ['strategies', 'options', 'volatility'],
  related: ['option-vega', 'option-gamma', 'option-spreads-and-iron-condor', 'implied-volatility-and-india-vix'],
  sources: [
    { t: 'Straddle — Wikipedia', u: 'https://en.wikipedia.org/wiki/Straddle', k: 'wiki', unverified: true },
    { t: 'Strangle (options) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Strangle_(options)', k: 'wiki', unverified: true },
    { t: 'Zerodha Varsity — Option Strategies', u: 'https://zerodha.com/varsity/module/option-strategies', k: 'course' }
  ]
},
{
  id: 'option-spreads-and-iron-condor',
  checked: '2026-12',
  title: 'Spreads and the iron condor',
  category: 'derivatives',
  summary: 'A spread buys one option and sells another to limit both risk and reward. An iron condor combines a bull put spread and a bear call spread to profit if the market stays within a range.',
  body: [
    'A **vertical spread** uses options of the same type and expiry but different strikes. A **bull call spread** buys a lower-strike call and sells a higher-strike call: cheaper than a plain call, with capped profit. A **bear put spread** does the opposite with puts. **Credit spreads** (e.g. bull put spread) collect premium upfront, with a capped loss.',
    'Spreads reduce the effect of theta and vega because you are long one option and short another. They are also much cheaper on margin than naked short options, because the bought leg caps the worst case.',
    'An **iron condor** sells an OTM put and an OTM call, and buys further-OTM put and call “wings” as protection. You collect a net credit and keep it if the underlying stays between the short strikes at expiry. Maximum loss is the width of one wing minus the credit.',
    'Iron condors are short-vega, range-bound strategies. They win often but lose more when they lose, so position sizing and exits matter. Calendar spreads (different expiries) and butterflies are related structures.'
  ],
  formula: 'Bull call spread: max profit = strike difference − net debit; max loss = net debit.  Iron condor: max profit = net credit; max loss = wing width − net credit',
  example: 'Bull call spread: buy 24,000 call at ₹200, sell 24,200 call at ₹110 → net debit 90. Max profit 200 − 90 = 110 points (₹8,250 for lot 75); max loss 90 points (₹6,750); break-even 24,090. Iron condor: sell 23,700 put ₹60, buy 23,500 put ₹30, sell 24,300 call ₹55, buy 24,500 call ₹25 → credit 60 points. Profit zone 23,640–24,360; max loss 200 − 60 = 140 points (₹10,500). (Lot size 75 is illustrative; NSE has since revised NIFTY’s lot size, so check the current one.)',
  viz: 'option-payoff',
  tags: ['strategies', 'options', 'spreads'],
  related: ['straddles-and-strangles', 'covered-call-and-protective-put', 'option-payoff-diagrams', 'span-exposure-and-peak-margin'],
  sources: [
    { t: 'Iron condor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Iron_condor', k: 'wiki', unverified: true },
    { t: 'Vertical spread — Wikipedia', u: 'https://en.wikipedia.org/wiki/Vertical_spread', k: 'wiki', unverified: true },
    { t: 'Zerodha Varsity — Option Strategies', u: 'https://zerodha.com/varsity/module/option-strategies', k: 'course' }
  ]
},
{
  id: 'margin-and-leverage',
  confidence: 'medium', checked: '2026-12',
  title: 'Margin and leverage',
  category: 'risk',
  summary: 'Margin is the money you must deposit to take a position larger than your cash; leverage is the ratio of position size to that margin. Leverage magnifies gains and losses equally.',
  body: [
    'With **leverage**, you control a large position with a small deposit. If ₹1 lakh of margin controls a ₹5 lakh position, leverage is 5×: a 4% move in the position becomes a 20% gain or loss on your capital.',
    'Sources of leverage in India include **futures** and **short options** (where you post margin rather than the full value), **intraday (MIS)** positions in equity, and the **Margin Trading Facility (MTF)**, where a broker lends you part of the purchase price for delivery trades and charges interest.',
    'If losses eat into your margin, you get a **margin call**: add funds or the broker will **square off** (close) your position, often at the worst moment. Losses can exceed your deposit in a gap move, leaving you owing money to the broker.',
    'SEBI’s **peak margin** rules (fully in force from September 2021) require upfront collection of margin, which in practice caps intraday leverage in equity at roughly 5× (about 20% margin) for most liquid stocks; the exact figure varies by stock and broker. Rules on client collateral also require brokers to keep client funds and securities separate.',
    'Leverage does not change the odds of being right — it only changes how much each outcome matters. A strategy that survives at 1× can be wiped out at 10×.'
  ],
  formula: 'Leverage = position value ÷ margin;  % return on margin ≈ % move in underlying × leverage',
  example: 'You have ₹2 lakh. Without leverage you buy ₹2 lakh of shares; a 10% fall costs ₹20,000 (10%). With 5× intraday leverage you buy ₹10 lakh of shares; the same 10% fall costs ₹1 lakh — half your capital — and the broker would likely have squared you off well before that.',
  viz: 'margin-leverage',
  tags: ['margin', 'leverage', 'risk'],
  related: ['span-exposure-and-peak-margin', 'futures-contracts', 'position-sizing', 'risk-of-ruin-and-expectancy'],
  sources: [
    { t: 'Margin (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Margin_(finance)', k: 'wiki', unverified: true },
    { t: 'Leverage (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Leverage_(finance)', k: 'wiki', unverified: true },
    { t: 'Peak Margin Explained — Groww', u: 'https://groww.in/blog/peak-margin', k: 'reference' }
  ]
},
{
  id: 'span-exposure-and-peak-margin',
  confidence: 'medium', checked: '2026-12',
  title: 'SPAN, exposure margin and peak margin',
  category: 'regulation',
  summary: 'For F&O, Indian clearing corporations charge SPAN margin (a worst-case one-day loss estimate) plus exposure margin (an extra buffer). Peak-margin rules require this margin to be available at all times during the day, not just at the close.',
  body: [
    '**SPAN** (Standard Portfolio Analysis of Risk), a system developed by the Chicago Mercantile Exchange, estimates the largest likely one-day loss on a portfolio by testing it against a set of scenarios — the underlying moving up or down by various amounts, combined with volatility rising or falling. The worst scenario sets the **SPAN margin**. Because it looks at the whole portfolio, hedged positions (like spreads) need less margin than naked ones.',
    '**Exposure margin** is an additional percentage of the contract value charged on top of SPAN to cover risks the scenarios may miss. SPAN + exposure = **initial margin**, which must be paid upfront before you take a position.',
    'Positions are also subject to daily **mark-to-market** settlement. Extra margins can be levied in volatile periods, and options buyers pay the full premium upfront.',
    'Before 2020, brokers often collected margin only at the end of the day, allowing very high intraday leverage. SEBI’s **peak margin** framework (phased in from December 2020 to September 2021) requires brokers to collect the required margin based on the highest requirement during the day, measured by the clearing corporation taking at least four random snapshots. Shortfalls attract penalties.',
    'Practical point: hedging first (buying the protective leg before selling) can reduce your margin, and brokers’ margin calculators show the requirement before you trade.'
  ],
  formula: 'Initial margin = SPAN margin + exposure margin',
  example: 'Illustration: a NIFTY futures lot worth about ₹18 lakh might need SPAN of around ₹1.6 lakh plus exposure margin of around ₹0.4 lakh — about ₹2 lakh in all, roughly 11% of contract value. Selling a naked NIFTY call could need a similar amount, but a bear call spread (sell one call, buy a higher one) might need only a fraction of it because the worst case is capped. Actual figures change daily.',
  viz: 'margin-leverage',
  tags: ['margin', 'regulation', 'f-and-o'],
  related: ['margin-and-leverage', 'futures-contracts', 'option-spreads-and-iron-condor', 'derivatives-and-f-and-o'],
  sources: [
    { t: 'Margin (finance) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Margin_(finance)', k: 'wiki', unverified: true },
    { t: 'NSE — official website', u: 'https://www.nseindia.com/', k: 'official', unverified: true },
    { t: 'CME SPAN — Wikipedia', u: 'https://en.wikipedia.org/wiki/CME_SPAN', k: 'wiki' }
  ]
}
);
