/* data/research/topics-crypto-regulation-india.js — collection: topics */
window.SITE.topics.push({
  id: 'crypto-regulation-india',
  title: 'Crypto assets and their regulation in India',
  area: 'finance',
  confidence: 'medium',
  checked: '2026-12',
  summary: 'India has never banned owning crypto assets, but it has never fully legalised or regulated them either: instead it taxes them heavily, brings exchanges under anti-money-laundering law and leaves the bigger policy question open. This explainer traces the path from the RBI’s 2018 banking ban and the Supreme Court’s 2020 reversal to the 30% tax and 1% TDS of 2022, and compares India with the EU, US and China.',
  keyFacts: [
    'Bitcoin was described in a white paper published under the pseudonym Satoshi Nakamoto in October 2008; its network launched in January 2009.',
    'In April 2018 the RBI barred banks and other regulated entities from providing services to people or firms dealing in virtual currencies.',
    'On 4 March 2020 the Supreme Court set aside that RBI circular as disproportionate (Internet and Mobile Association of India v. Reserve Bank of India).',
    'From 1 April 2022, income from transferring “virtual digital assets” (VDAs) is taxed at a flat 30% (plus surcharge and cess), with no deduction except cost of acquisition and no set-off of losses.',
    'From 1 July 2022, a 1% tax deducted at source (TDS) applies to most transfers of VDAs above small thresholds.',
    'In March 2023 VDA service providers were brought under the Prevention of Money Laundering Act, 2002, and must register with the Financial Intelligence Unit–India (FIU-IND).',
    'In December 2023 FIU-IND issued notices to nine offshore exchanges, including Binance, for operating without registration; their websites were blocked and apps removed in India in January 2024.',
    'On 18 July 2024 the Indian exchange WazirX lost roughly $230 million worth of crypto in a hack later attributed to North Korean hackers.',
    'The EU’s Markets in Crypto-Assets Regulation (MiCA) entered into force in 2023 and became fully applicable at the end of 2024.'
  ],
  sections: [
    {
      h: 'What are crypto assets?',
      p: [
        'A **crypto asset** is a digital token recorded on a **blockchain** — a shared ledger copied across thousands of computers, where new entries are added by consensus and are very hard to alter afterwards. **Bitcoin**, launched in 2009, was the first; it has a fixed maximum supply of 21 million coins and no central issuer. **Ethereum** (2015) added “smart contracts”, programs that run on the blockchain, which enabled decentralised finance (DeFi), non-fungible tokens (NFTs) and thousands of other tokens.',
        'There are several broad types. *Native cryptocurrencies* like bitcoin and ether; **stablecoins** such as USDT (Tether) and USDC, which aim to stay worth one US dollar by holding reserves; *utility* and *governance* tokens of particular projects; and NFTs, which represent unique items. Indian tax law groups almost all of these under the label **virtual digital asset (VDA)**.',
        'In India, most people buy crypto through a **centralised exchange** — an app that takes rupees by bank transfer or UPI, matches buyers and sellers, and usually keeps customers’ coins in its own wallets (**custody**). That convenience carries a risk often misunderstood by beginners: if coins sit on an exchange, you are trusting that exchange as you would a bank, but without deposit insurance or the capital and segregation rules that apply to banks and SEBI-registered brokers. The alternative is **self-custody**, holding coins in your own wallet secured by a private key — safer from exchange failure but unforgiving, because a lost key or a mistaken transfer usually cannot be reversed. Much of the regulatory debate is really about these intermediaries rather than about the underlying technology.',
        'Crypto assets are volatile: bitcoin has fallen by more than 70% from a peak several times. They are used for speculation, for moving money across borders, for payments in some places, and — because pseudonymous transfers are possible — for fraud, ransomware and evading capital controls. Regulators worldwide struggle with how to treat something that is part commodity, part currency, part security and part software.'
      ]
    },
    {
      h: 'From warnings to a banking ban (2013–2020)',
      p: [
        'The RBI first warned the public about the risks of virtual currencies in **December 2013**, and repeated those warnings in February and December 2017 as bitcoin’s price soared and Indian exchanges such as Zebpay, Unocoin, Coinsecure and later WazirX attracted millions of users. The government said crypto was not legal tender and called it akin to a Ponzi scheme.',
        'On **6 April 2018** the RBI issued a circular directing all banks and regulated entities to stop providing services to anyone dealing in virtual currencies within three months. Without bank accounts, exchanges could not easily take rupees in or pay them out, and many shut down or switched to peer-to-peer models. In July 2019 an inter-ministerial committee headed by Economic Affairs Secretary **Subhash Chandra Garg** went further, recommending a ban on private cryptocurrencies with penalties — set out in a draft *Banning of Cryptocurrency and Regulation of Official Digital Currency Bill, 2019* — while suggesting the government could later consider an official digital currency.',
        'The Internet and Mobile Association of India challenged the circular. On **4 March 2020** the **Supreme Court** set it aside. The Court accepted that the RBI had the power to regulate in this area, but held that the outright banking ban was **disproportionate** because the RBI had not shown actual harm to regulated entities and had not considered less drastic measures. Banking channels reopened, and Indian crypto trading boomed during the 2020–2021 global bull market, with exchanges advertising heavily, including during cricket broadcasts.'
      ]
    },
    {
      h: 'Regulate by taxing: the 2022 regime',
      p: [
        'A *Cryptocurrency and Regulation of Official Digital Currency Bill, 2021* was listed for Parliament in late 2021, apparently aiming to ban most private cryptocurrencies, but it was never introduced. Instead, the **Union Budget of February 2022** took a different route: without saying whether crypto was legal, it created one of the world’s harshest tax regimes for it.',
        'The Finance Act 2022 defined **virtual digital assets** (in section 2(47A) of the Income-tax Act) and inserted **section 115BBH**: from 1 April 2022, gains from transferring VDAs are taxed at a flat **30%**, plus surcharge and cess, regardless of how long the asset was held or the investor’s income slab. Only the cost of acquisition can be deducted — not other expenses — and **losses cannot be set off** against any other income or even against gains on other VDAs, nor carried forward. Gifts of VDAs are taxable in the recipient’s hands.',
        'A new **section 194S** added a **1% TDS** on the transfer consideration of VDAs from 1 July 2022, above modest annual thresholds. The stated aim was to create a trail of transactions. Because active traders pay 1% on every sale regardless of profit, the TDS hit trading volumes on Indian exchanges hard; studies by industry and think tanks estimated that a large share of Indian trading moved to offshore exchanges and peer-to-peer platforms that did not deduct TDS. Separately, **GST** applies at 18% on the fees charged by exchanges.',
        'A simple example: you buy bitcoin for ₹1,00,000 and sell it for ₹1,20,000. The exchange deducts 1% TDS (₹1,200), which you can claim back against your final tax. Your gain of ₹20,000 is taxed at 30% (₹6,000 plus cess). If, separately, you lost ₹20,000 on another token, that loss cannot reduce your ₹20,000 bitcoin gain at all.'
      ]
    },
    {
      h: 'Anti-money-laundering rules and the crackdown on offshore exchanges',
      p: [
        'On **7 March 2023** the Finance Ministry notified (S.O. 1072(E)) that businesses exchanging, transferring, safekeeping or administering VDAs on behalf of others are “reporting entities” under the **Prevention of Money Laundering Act (PMLA)**. They must register with **FIU-IND**, verify customers’ identity (KYC), keep records and report suspicious transactions — the same duties banks and brokers have. This applied to foreign exchanges serving Indian users too.',
        'In **December 2023** FIU-IND issued show-cause notices to nine offshore exchanges — Binance, KuCoin, Huobi (HTX), Kraken, Gate.io, Bittrex, Bitstamp, MEXC Global and Bitfinex — for operating in India without registering, and asked the IT Ministry to block their websites; access was blocked and their apps removed from app stores in January 2024. Some, including Binance, later registered with FIU-IND: Binance registered in May 2024 and in June 2024 was fined ₹18.82 crore (about US$2.25 million) for its earlier non-compliance.',
        'Indian exchanges themselves suffered blows. On **18 July 2024**, hackers drained about **$230 million** in crypto from a WazirX multi-signature wallet — later linked by investigators to North Korea’s Lazarus Group — freezing users’ funds and leading to a long restructuring process in the Singapore High Court (WazirX’s parent, Zettai, is based in Singapore), which sanctioned a revised creditor-approved scheme in October 2025. The episode highlighted the absence of investor-protection rules: Indian law did not set custody, capital or segregation requirements for exchanges the way SEBI does for stockbrokers.'
      ]
    },
    {
      h: 'The unresolved question: ban, regulate or ignore?',
      p: [
        'The **RBI** has consistently argued for a ban, warning that crypto assets have no underlying value, could undermine monetary sovereignty and capital controls, and could lead to “dollarisation” through dollar stablecoins. Former Governor Shaktikanta Das repeatedly said crypto posed a major threat to financial stability. The **government** has kept its options open, taxing and policing crypto while saying a final policy needs international coordination. Officials have repeatedly indicated that a discussion paper setting out India’s approach would be published, but a comprehensive law had not been passed as of the mid-2020s.',
        'During **India’s G20 presidency in 2023**, India pushed for a coordinated global framework. At the presidency’s request the Financial Stability Board (FSB) and the IMF produced a joint synthesis paper on crypto policies setting a minimum baseline for regulation; the New Delhi Leaders’ Declaration of September 2023 endorsed the FSB’s recommendations, and G20 finance ministers adopted the resulting FSB–IMF roadmap in Marrakesh in October 2023. The approach favoured comprehensive regulation over blanket bans for most countries while allowing stricter measures where needed.',
        'Arguments on each side are familiar. Supporters of regulation say Indian users already hold crypto — surveys and blockchain analytics firms such as Chainalysis have ranked India at or near the top of global crypto adoption — so clear rules for exchanges, custody and disclosures would protect them better than a grey zone that pushes activity offshore. Opponents say legitimising crypto would draw in vulnerable retail investors and create systemic risks, and that the e-rupee and UPI already provide the useful parts of digital money.'
      ]
    },
    {
      h: 'How other countries handle crypto',
      p: [
        '**European Union.** The *Markets in Crypto-Assets* Regulation (**MiCA**) created a single licensing regime for crypto-asset service providers and strict rules for stablecoin issuers. It entered into force in 2023; stablecoin rules applied from mid-2024 and the full regime from the end of 2024.',
        '**United States.** Regulation has been fragmented between the Securities and Exchange Commission, the Commodity Futures Trading Commission and state regulators, with years of enforcement cases. The SEC approved **spot bitcoin ETFs** in January 2024, and in July 2025 the US enacted the **GENIUS Act**, a federal framework for dollar stablecoins, as the new administration took a far friendlier stance.',
        '**China** banned crypto trading and mining outright in 2021, while promoting its own e-CNY. **El Salvador** made bitcoin legal tender in September 2021, the first country to do so, but later scaled back its bitcoin law as part of an IMF loan agreement. **Singapore, Hong Kong, Dubai and Japan** have built licensing regimes aimed at attracting regulated crypto businesses. India’s mix — heavy tax plus anti-money-laundering registration, but no licensing or investor-protection law — sits somewhere between these models.'
      ]
    }
  ],
  timeline: [
    { d: '2008-10', e: 'The Bitcoin white paper is published under the name Satoshi Nakamoto.' },
    { d: '2013-12', e: 'The RBI issues its first public caution on virtual currencies.' },
    { d: '2018-04', e: 'The RBI bars regulated entities from dealing with virtual-currency businesses.' },
    { d: '2019-07', e: 'The Subhash Chandra Garg committee recommends banning private cryptocurrencies.' },
    { d: '2020-03', e: 'The Supreme Court strikes down the RBI’s banking ban as disproportionate.' },
    { d: '2021-09', e: 'El Salvador makes bitcoin legal tender; China bans crypto trading the same month.' },
    { d: '2022-04', e: 'India’s 30% tax on gains from virtual digital assets takes effect.' },
    { d: '2022-07', e: 'The 1% TDS on transfers of virtual digital assets takes effect.' },
    { d: '2023-03', e: 'VDA service providers are brought under the Prevention of Money Laundering Act.' },
    { d: '2023-09', e: 'The G20 New Delhi Leaders’ Declaration endorses the FSB’s crypto-asset recommendations; G20 finance ministers adopt the FSB–IMF roadmap in October 2023.' },
    { d: '2024-01', e: 'Websites of offshore exchanges that had not registered with FIU-IND are blocked in India.' },
    { d: '2024-06', e: 'FIU-IND fines Binance ₹18.82 crore after it registers as a reporting entity.' },
    { d: '2024-07', e: 'WazirX suffers a hack of roughly $230 million.' }
  ],
  openQuestions: [
    'Will India pass a comprehensive crypto law, and will it lean towards licensing (like the EU) or prohibition (like China)?',
    'Should the 1% TDS be cut to bring trading back from offshore platforms, or does it serve its tracking purpose?',
    'Which regulator — SEBI, the RBI or a new body — should oversee crypto exchanges and custody in India?',
    'How should India treat dollar stablecoins, which may compete with the rupee and the e-rupee?',
    'Can investor-protection rules such as segregated customer assets and proof of reserves be imposed without a full legal framework?'
  ],
  furtherReading: [
    { t: 'Cryptocurrency in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cryptocurrency_in_India', k: 'wiki' },
    { t: 'Markets in Crypto-Assets — Wikipedia', u: 'https://en.wikipedia.org/wiki/Markets_in_Crypto-Assets', k: 'wiki' },
    { t: 'Financial Stability Board — crypto-assets work', u: 'https://www.fsb.org/', k: 'official' },
    { t: 'Bitcoin — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bitcoin', k: 'wiki' }
  ],
  sources: [
    { t: 'Cryptocurrency in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cryptocurrency_in_India', k: 'wiki', unverified: true },
    { t: 'Reserve Bank of India', u: 'https://www.rbi.org.in/', k: 'official' },
    { t: 'Income Tax Department, Government of India', u: 'https://www.incometax.gov.in/', k: 'gov', unverified: true },
    { t: 'Financial Intelligence Unit — India', u: 'https://fiuindia.gov.in/', k: 'gov', unverified: true },
    { t: 'Markets in Crypto-Assets — Wikipedia', u: 'https://en.wikipedia.org/wiki/Markets_in_Crypto-Assets', k: 'wiki', unverified: true },
    { t: 'Bitcoin — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bitcoin', k: 'wiki', unverified: true },
    { t: 'Press Information Bureau, Government of India', u: 'https://pib.gov.in/', k: 'gov' },
    { t: 'Taxation of Virtual Digital Asset (VDA) — Income Tax Department', u: 'https://incometaxindia.gov.in/w/taxation-of-virtual-digital-asset-vda-', k: 'gov' },
    { t: 'FIU IND issues show cause notices to nine offshore VDA service providers — PIB', u: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1991372', k: 'gov' },
    { t: 'RBI cautions users of Virtual Currencies against Risks (2013) — RBI', u: 'https://rbi.org.in/commonman/english/Scripts/PressReleases.aspx?Id=2522', k: 'official' },
    { t: '2024 WazirX hack — Wikipedia', u: 'https://en.wikipedia.org/wiki/2024_WazirX_hack', k: 'wiki' }
  ],
  tags: ['crypto', 'bitcoin', 'taxation', 'PMLA', 'RBI', 'regulation'],
  related: ['cbdc-e-rupee'],
  updated: '2026-12'
});
