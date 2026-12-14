/* data/research/topics-semiconductor-supply-chain.js — collection: topics */
window.SITE.topics.push({
  id: 'semiconductor-supply-chain',
  title: 'The semiconductor supply chain and India’s chip push',
  area: 'tech',
  summary: 'Computer chips are made through one of the most complex and geographically concentrated supply chains on Earth, with key steps controlled by a handful of companies in Taiwan, the Netherlands, the US, South Korea and Japan. This explainer walks through how a chip is made, why that concentration worries governments, and what India’s semiconductor mission is trying to build.',
  keyFacts: [
    'Global semiconductor sales were roughly **US$630 billion in 2024** (US$627.6 billion, up 19.1%), according to the Semiconductor Industry Association, after about US$527 billion in 2023.',
    'Taiwan’s **TSMC**, founded in 1987 by Morris Chang, manufactures the large majority — commonly estimated at around 90% — of the world’s most advanced logic chips.',
    'The Dutch company **ASML** is the only maker of extreme-ultraviolet (EUV) lithography machines, each costing well over US$100 million; without them the most advanced chips cannot be made.',
    'A modern leading-edge fab (factory) costs **many billions of dollars — up to US$20 billion or more** — and takes several years to build.',
    'The US **CHIPS and Science Act** (signed 9 August 2022) set aside about US$52.7 billion for domestic chip manufacturing, research and workforce programmes.',
    'The **India Semiconductor Mission** was launched in December 2021 (programme notified on 21 December) with an outlay of ₹76,000 crore, offering fiscal support of up to about half of eligible project costs.',
    'India’s first approved commercial fab is a **Tata Electronics–PSMC** project in Dholera, Gujarat, with a stated investment of about ₹91,000 crore (approved February 2024; foundation stone March 2024).',
    'India hosts a large share of the world’s **chip-design engineers** — industry estimates often put it at around a fifth — through design centres of global firms in Bengaluru, Hyderabad, Noida and elsewhere.'
  ],
  sections: [
    {
      h: 'What a chip is and why it matters',
      p: [
        'A **semiconductor** is a material, usually silicon, whose ability to conduct electricity can be precisely controlled. Etch billions of tiny switches called **transistors** onto a sliver of silicon, wire them together, and you have an **integrated circuit** or chip. The processor in a phone, the memory in a laptop, the power controller in an electric scooter and the radar chip in a car are all chips, just designed for different jobs.',
        'Chips are everywhere: a modern car can contain more than a thousand of them. When the COVID-19 pandemic scrambled supply and demand in 2020–21, a global chip shortage idled car factories from Pune to Detroit and delayed everything from washing machines to game consoles. That shock, along with US–China tensions, pushed governments to treat chips as strategic infrastructure rather than just another traded good.',
        'Chips are also the engine of the AI boom: the GPUs that train large language models are among the most advanced and expensive chips ever made. Control over who can buy them has become a tool of foreign policy.'
      ]
    },
    {
      h: 'The supply chain, stage by stage',
      p: [
        '**1. Design.** Engineers specify what a chip does and lay out its circuits using **electronic design automation (EDA)** software, a market dominated by US firms Synopsys and Cadence (with Siemens). Many companies — Apple, Nvidia, Qualcomm, AMD — only design chips and outsource manufacturing; they are called **fabless** companies. Chip designs are built from reusable blocks of **intellectual property (IP)**, such as processor cores licensed from the UK’s Arm.',
        '**2. Materials and equipment.** Ultra-pure silicon wafers (Japan is a major supplier), specialty gases and chemicals, and hundreds of kinds of machines feed the factories. Equipment makers such as ASML (Netherlands), Applied Materials, Lam Research and KLA (US) and Tokyo Electron (Japan) are hard to replace.',
        '**3. Fabrication (“front end”).** In a **fab**, a wafer goes through hundreds to over a thousand steps over two to three months: depositing thin layers, printing patterns with light (**lithography**), etching, implanting atoms and polishing, repeated layer upon layer, all in clean rooms far cleaner than an operating theatre. Companies that manufacture chips for others are **foundries** (TSMC, Samsung, GlobalFoundries, UMC, SMIC); some firms like Intel and Samsung both design and make their own.',
        '**4. Assembly, testing and packaging (“back end”).** The finished wafer is cut into individual dies, which are tested, mounted, wired and sealed into the black packages you see on circuit boards. This is called **ATMP** or **OSAT** (outsourced semiconductor assembly and test). It needs less capital than a fab and is dominated by firms in Taiwan, China and South-East Asia. Advanced packaging — stacking and stitching several dies together — has become critical for AI chips.'
      ]
    },
    {
      h: 'Why the chain is so concentrated',
      p: [
        'Chip-making has enormous **economies of scale**: a leading-edge fab costs tens of billions of dollars and becomes obsolete within a few years, so only firms with huge volumes can keep up. Over decades this has whittled the number of companies able to make the most advanced logic chips to essentially three — TSMC, Samsung and Intel — and in practice TSMC leads.',
        'Each “node” (marketed as 7 nm, 5 nm, 3 nm, 2 nm — names that no longer correspond to any single physical measurement) requires new equipment and know-how. The hardest step is lithography: printing features tens of nanometres wide using EUV light with a wavelength of 13.5 nm, generated by blasting molten tin droplets with a laser. ASML spent roughly two decades and billions of euros developing EUV, and no competitor has a commercial alternative.',
        'The result is a chain with several **chokepoints**: EDA tools (US), EUV machines (Netherlands), advanced fabrication (Taiwan), memory chips (South Korea, also the US and China) and certain materials and chemicals (Japan). A crisis in any one place — an earthquake, a blockade of Taiwan, an export ban — can ripple through the global economy. Chris Miller’s 2022 book *Chip War* popularised this story for general readers.'
      ]
    },
    {
      h: 'Geopolitics: export controls and subsidy races',
      p: [
        'Since 2019 the United States has steadily tightened controls on selling advanced chips, chip-making tools and design software to China, with sweeping rules announced in October 2022 and expanded in later years. The Netherlands and Japan introduced their own restrictions on advanced equipment. China has responded with massive state investment in its own industry and its own export controls on minerals such as gallium and germanium used in electronics.',
        'At the same time, governments are paying to bring manufacturing home. The US CHIPS Act offers grants and tax credits that have drawn new fabs from TSMC (in Arizona), Samsung, Intel and Micron. The EU passed a European Chips Act in 2023; Japan is subsidising TSMC’s plant in Kumamoto and the new national champion Rapidus; South Korea and China continue large support programmes.',
        'This subsidy race is the context for India’s push: the aim is both to cut import dependence (India imports most of the chips it uses) and to become a trusted alternative location as companies seek to diversify away from concentration in East Asia — sometimes called a “China plus one” strategy.'
      ]
    },
    {
      h: 'India angle: the India Semiconductor Mission',
      p: [
        'India’s earlier attempts had a painful history. The state-run Semiconductor Complex Limited in Mohali, set up in 1976 and producing chips from 1984, was badly damaged by a fire on the night of 7 February 1989 just as it was catching up with global technology, and several later plans for private fabs in the 2000s and 2010s stalled. The facility continues today as the Semi-Conductor Laboratory (SCL), now under the Ministry of Electronics and IT, mainly making chips for strategic uses.',
        'In December 2021 the government announced a ₹76,000 crore programme and set up the **India Semiconductor Mission (ISM)** under the Ministry of Electronics and IT (MeitY). It offers fiscal support of roughly 50% of project cost from the Centre for fabs, display fabs and packaging units, with states such as Gujarat and Assam adding their own incentives, plus a **Design Linked Incentive (DLI)** scheme for chip-design startups.',
        'Key approved projects include: a **Micron** memory assembly-and-test plant in Sanand, Gujarat (approved June 2023, total investment about US$2.75 billion or ₹22,516 crore; inaugurated in February 2026); the **Tata Electronics–PSMC** fab in Dholera, Gujarat (about ₹91,000 crore, planned to make mature-node chips in the 28–110 nm range; 2026 reports said it may start at 90 nm, with commercial production pushed to around mid-2028); a **Tata** assembly-and-test unit in Jagiroad, Assam; and packaging units by **CG Power with Renesas** and by **Kaynes** in Sanand. Further approvals followed in 2025, including an HCL–Foxconn unit in Uttar Pradesh and projects in Odisha, Punjab and Andhra Pradesh, taking the total to ten approved projects (about ₹1.6 lakh crore across six states) by August 2025 and twelve by mid-2026.',
        'Early chips from pilot lines and packaging units were showcased at the Semicon India 2025 event in New Delhi, and the government has discussed a second phase of the mission. Realistically, India’s first fabs target **mature nodes** used in cars, power electronics, appliances and telecom — a large, steady market — rather than the cutting-edge chips made by TSMC.'
      ]
    },
    {
      h: 'Challenges for India',
      p: [
        '**Ecosystem, not just factories.** A fab needs a dense web of suppliers: ultra-pure water (millions of litres a day), uninterrupted power with no voltage dips, specialty gases and chemicals, equipment service engineers and spare parts. Much of this ecosystem does not yet exist in India and must be built in parallel.',
        '**Skills.** India has strong chip-design talent, but very few engineers with hands-on experience running a fab or packaging line. Training programmes with universities and foreign partners are under way, and experienced Indian engineers abroad are being recruited back.',
        '**Economics.** Mature-node fabs face fierce competition from China, which has been adding capacity rapidly with state support. Projects need long-term customers, and subsidies have to be sustained for years. Critics question whether the money would earn more if spent on design, packaging and electronics assembly, where India already has advantages; supporters argue that some domestic manufacturing is a strategic necessity.',
        '**Design and products.** Long-term value lies in owning designs and products, not just contract manufacturing. Indian fabless startups, government-backed processor projects (such as the Shakti and Vega RISC-V processors from IIT Madras and C-DAC) and the DLI scheme aim to grow Indian-owned chip IP.'
      ]
    }
  ],
  timeline: [
    { d: '1947-12', e: 'Bell Labs scientists demonstrate the first transistor.' },
    { d: '1958–59', e: 'Jack Kilby (Texas Instruments) and Robert Noyce (Fairchild) independently invent the integrated circuit.' },
    { d: '1965', e: 'Gordon Moore predicts the number of components on a chip will keep doubling regularly — “Moore’s law”.' },
    { d: '1971', e: 'Intel releases the 4004, the first commercial microprocessor.' },
    { d: '1987', e: 'Morris Chang founds TSMC in Taiwan, pioneering the pure-play foundry model.' },
    { d: '1989', e: 'Fire badly damages the Semiconductor Complex Limited in Mohali, setting back India’s chip ambitions.' },
    { d: '2019', e: 'ASML’s EUV machines enter high-volume production of leading-edge chips.' },
    { d: '2020–21', e: 'Pandemic-era chip shortage disrupts car and electronics production worldwide.' },
    { d: '2021-12', e: 'India approves a ₹76,000 crore programme and sets up the India Semiconductor Mission.' },
    { d: '2022-08', e: 'US CHIPS and Science Act signed into law; sweeping US export controls on China follow in October.' },
    { d: '2023-06', e: 'India approves Micron’s assembly-and-test plant in Sanand, Gujarat.' },
    { d: '2024-03', e: 'Foundation stones laid for the Tata–PSMC fab in Dholera and other approved projects.' }
  ],
  openQuestions: [
    'Can India’s first fabs become commercially viable without permanent subsidies, given Chinese competition in mature-node chips?',
    'Will India capture more value through chip design and Indian-owned products rather than manufacturing alone?',
    'How would a crisis over Taiwan affect India’s electronics, auto and telecom industries?',
    'Can India secure reliable supplies of water, power, gases and skilled technicians at fab scale?',
    'Will US–China export controls create two separate technology ecosystems, and where will India sit?'
  ],
  furtherReading: [
    { t: 'India Semiconductor Mission — official site', u: 'https://ism.gov.in/', k: 'gov' },
    { t: 'Semiconductor Industry Association', u: 'https://www.semiconductors.org/', k: 'official' },
    { t: 'Semiconductor device fabrication — Wikipedia', u: 'https://en.wikipedia.org/wiki/Semiconductor_device_fabrication', k: 'wiki' },
    { t: 'Extreme ultraviolet lithography — Wikipedia', u: 'https://en.wikipedia.org/wiki/Extreme_ultraviolet_lithography', k: 'wiki' }
  ],
  sources: [
    { t: 'Semiconductor industry — Wikipedia', u: 'https://en.wikipedia.org/wiki/Semiconductor_industry', k: 'wiki', unverified: true },
    { t: 'TSMC — Wikipedia', u: 'https://en.wikipedia.org/wiki/TSMC', k: 'wiki', unverified: true },
    { t: 'ASML Holding — Wikipedia', u: 'https://en.wikipedia.org/wiki/ASML_Holding', k: 'wiki', unverified: true },
    { t: 'CHIPS and Science Act — Wikipedia', u: 'https://en.wikipedia.org/wiki/CHIPS_and_Science_Act', k: 'wiki' },
    { t: 'India Semiconductor Mission — official site', u: 'https://ism.gov.in/', k: 'gov', unverified: true },
    { t: 'Ministry of Electronics and Information Technology', u: 'https://www.meity.gov.in/', k: 'gov', unverified: true },
    { t: 'Semiconductor Industry Association', u: 'https://www.semiconductors.org/', k: 'official' },
    { t: 'Global Semiconductor Sales Increase 19.1% in 2024 — SIA', u: 'https://www.semiconductors.org/global-semiconductor-sales-increase-19-1-in-2024/', k: 'official' },
    { t: 'PM inaugurates Micron Technology’s semiconductor ATMP facility in Sanand — PMO', u: 'https://www.pmindia.gov.in/en/news_updates/pm-inaugurates-micron-technologys-semiconductor-assembly-test-and-packaging-atmp-facility-in-sanandgujarat/', k: 'gov' },
    { t: 'Fact sheet: CHIPS and Science Act — The White House (2022)', u: 'https://www.whitehouse.gov/briefing-room/statements-releases/2022/08/09/fact-sheet-chips-and-science-act-will-lower-costs-create-jobs-strengthen-supply-chains-and-counter-china/', k: 'gov' }
  ],
  tags: ['semiconductors', 'chips', 'manufacturing', 'geopolitics', 'make in india'],
  related: ['large-language-models', 'undersea-cables'],
  updated: '2026-12',
  confidence: 'medium',
  checked: '2026-12'
});
