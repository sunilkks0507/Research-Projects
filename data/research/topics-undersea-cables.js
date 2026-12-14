/* data/research/topics-undersea-cables.js — collection: topics */
window.SITE.topics.push({
  id: 'undersea-cables',
  title: 'Undersea cables: the physical internet',
  area: 'tech',
  summary: 'Almost all data that crosses oceans — video calls, UPI-linked cloud services, stock trades, emails — travels not via satellites but through a few hundred fibre-optic cables lying on the seabed. This explainer covers how these cables work, who builds and owns them, why they break, and why India is racing to add more of them.',
  keyFacts: [
    'Submarine cables carry the **vast majority** of intercontinental internet and data traffic; satellites carry only a small share.',
    'Research firm TeleGeography counted about **570 submarine cable systems in service** and around 80 more planned in early 2025.',
    'A deep-sea cable is roughly the **width of a garden hose** — about 2 cm — while cables near shore are thicker and armoured with steel wire.',
    'Globally there are around **150–200 cable faults a year**; roughly 70–80% are caused accidentally by fishing gear and ship anchors rather than sabotage, according to the International Cable Protection Committee.',
    'The first transatlantic telegraph cable worked for only about three weeks in **1858**; a lasting link was laid in **1866** by the steamship *Great Eastern*.',
    'The first transatlantic **fibre-optic** cable, TAT-8, entered service in **1988**.',
    'Modern cables carry hundreds of terabits per second; Microsoft and Meta’s MAREA cable (2017) between the US and Spain was among the highest-capacity cables of its time.',
    'India’s international cable landings are concentrated in **Mumbai and Chennai**, with smaller numbers at Kochi, Thoothukudi and a few other sites.'
  ],
  sections: [
    {
      h: 'The internet is under the sea',
      p: [
        'It is easy to imagine the internet as something wireless or “in the cloud”. In reality, when you in Bengaluru watch a video hosted in the US, or a company in Pune backs up data to a server in Singapore, the bits travel as pulses of light through glass fibres — and between continents, those fibres lie on the ocean floor. Satellites carry only a small share of international traffic, mainly for remote places, ships and planes, because cables offer far more capacity at far lower cost and delay.',
        'A **submarine communications cable** is essentially a long bundle of optical fibres, each thinner than a human hair, protected by layers of plastic, steel and sometimes copper. Every 50–100 km or so, **repeaters** — powered amplifiers the size of a small car engine — boost the fading light signal. Electricity for the repeaters is fed through the cable’s copper layer from **cable landing stations** on shore, at voltages of up to around 10,000 volts or more.',
        'Over long distances the cable is laid directly on the seabed, sometimes at depths of 8,000 metres. Near the coast, where fishing and anchors are a threat, it is armoured and buried in a trench by underwater ploughs. At the **landing station** it connects to national fibre networks, data centres and internet exchanges.'
      ]
    },
    {
      h: 'From telegraph to terabits: a short history',
      p: [
        'The first undersea telegraph cable crossed the English Channel in 1850–51. In 1858 a transatlantic cable carried a message from Queen Victoria to US President Buchanan, but it failed within weeks, partly because operators applied too high a voltage. In 1866 the giant steamship *Great Eastern* laid a durable cable, and soon a web of British-dominated telegraph cables linked the empire — including India, connected to Britain by cable in 1870. Control of cables became a strategic asset: in the First World War Britain cut Germany’s cables within hours.',
        'Telephone cables followed in 1956 with TAT-1 across the Atlantic. The big leap came with **fibre optics**: TAT-8, which entered service in 1988, carried light instead of electrical signals. Through the 1990s and 2000s, consortia of telecom companies laid fibre around the world, including the SEA-ME-WE (South-East Asia–Middle East–Western Europe) series that connects India.',
        'Since the mid-2010s, the biggest investors have been technology giants. Google, Meta, Microsoft and Amazon now own or part-own a large and growing share of new capacity, building cables to link their own data centres. Meta’s **2Africa**, one of the longest cable systems ever planned at about 45,000 km, circles Africa and connects to Europe, the Middle East and India; its 2Africa Pearls branch was landed in Mumbai by Bharti Airtel in 2025.'
      ]
    },
    {
      h: 'How cables are built, laid and repaired',
      p: [
        'A new cable starts with a **marine survey** to map a route that avoids steep slopes, rocky ground, earthquake zones, shipping anchorages and protected areas. The cable is manufactured in long continuous lengths in a few specialised factories (in places such as France, the US and Japan) and loaded into huge rotating tanks on a **cable ship**, which then pays it out at a carefully controlled speed — often 100–200 km a day.',
        'When a cable breaks, a repair ship must sail to the site, use a grapnel or remotely operated vehicle to lift the cable ends from the seabed, splice in a new section on deck and lower it back. Repairs can take days to weeks, depending on ship availability, weather and permits. There are only a few dozen cable ships in the world, and many are ageing, so a cluster of faults can mean long waits.',
        'To cope with faults, operators design networks with **redundancy**: traffic is spread across multiple cables and automatically rerouted when one fails. Most users never notice a single cut. Problems arise when several cables along the same route break together, or when a country depends on just one or two.'
      ]
    },
    {
      h: 'Why cables break — and the sabotage question',
      p: [
        'Most faults are accidents: trawlers dragging nets and ships dropping or dragging anchors cause the majority, according to the International Cable Protection Committee. Natural hazards also play a role. An earthquake off Taiwan in December 2006 triggered undersea landslides that cut multiple cables and slowed internet access across East Asia. In January 2022 the Hunga Tonga volcanic eruption severed Tonga’s only international cable, cutting the country off for weeks.',
        'In February 2024 three cables in the **Red Sea** (AAE-1, Seacom and EIG) were cut, apparently by the dragging anchor of the cargo ship *Rubymar*, which had been struck by a Houthi missile and later sank. Because the Red Sea is a key corridor between Asia and Europe, traffic had to be rerouted. In the Baltic Sea, a series of cable and pipeline breaks in 2023–2025 involving ships dragging anchors led European governments to suspect deliberate sabotage and step up naval patrols.',
        'Under international law — the 1884 Convention for the Protection of Submarine Telegraph Cables and the 1982 **UN Convention on the Law of the Sea (UNCLOS)** — damaging cables is prohibited, but enforcement in international waters is weak and proving intent is hard. Cables are increasingly seen as critical infrastructure to be protected like power grids, and also as possible targets for espionage, since whoever controls landing stations can potentially access traffic.'
      ]
    },
    {
      h: 'India angle: landing stations, islands and new routes',
      p: [
        'India is connected to the world by a growing number of submarine cables, but they land at only a handful of places. **Mumbai** (around Versova and nearby sites) and **Chennai** host most of the landing stations, with others at Kochi, Thoothukudi and a few more locations. This concentration is a vulnerability: a natural disaster or attack at one hub could hit a large share of international capacity. Industry groups and the government have discussed incentives for new landing sites on the east and west coasts.',
        'Important systems include the SEA-ME-WE series, Bharti Airtel’s and Tata Communications’ investments in global consortia, Reliance Jio’s **India–Asia–Xpress (IAX)** and **India–Europe–Xpress (IEX)** cables, and Meta’s 2Africa Pearls extension. Tata Communications, through its 2002–2005 acquisitions of the former VSNL and Tyco Global Network, became one of the world’s largest owners of submarine cable capacity.',
        'Cables also connect India’s islands. The **Chennai–Andaman & Nicobar Islands** cable, about 2,300 km long, was inaugurated on 10 August 2020, bringing high-speed internet to Port Blair and other islands for the first time. The **Kochi–Lakshadweep Islands** cable followed, inaugurated in January 2024. Both were funded through the government’s Universal Service Obligation Fund (now Digital Bharat Nidhi) and built with BSNL.',
        'Operators have long complained that repairs in Indian waters can be slowed by permission requirements for foreign-flagged repair ships, and India has no domestic cable-repair ship. Proposals to build Indian repair capacity and to streamline approvals are part of the debate on making India a regional data hub as data centres multiply in Mumbai, Chennai and Hyderabad.'
      ]
    },
    {
      h: 'The future: more capacity, new routes, new rivalries',
      p: [
        'Demand keeps growing with video, cloud computing and now AI, which needs data centres in different regions to exchange vast amounts of data. New cables use **space-division multiplexing** — more fibre pairs per cable, each running at lower power — to reach hundreds of terabits per second. Research into new fibre types promises still more.',
        'Geopolitics is reshaping routes. The US has blocked some cables that would land in Hong Kong or involve Chinese suppliers, and Chinese firm HMN Technologies has faced pressure in international tenders. New routes are being planned to avoid chokepoints like the Red Sea and the Strait of Malacca, including cables via the Arctic and across Central Asia by land.',
        'Low-Earth-orbit satellite constellations such as Starlink are expanding fast and can be vital in disasters and remote areas, but their total capacity remains far below that of the cable network. For the foreseeable future, the internet will keep running on glass threads lying in the dark at the bottom of the sea.'
      ]
    }
  ],
  timeline: [
    { d: '1850–51', e: 'First successful undersea telegraph cable links England and France.' },
    { d: '1858', e: 'First transatlantic telegraph cable carries messages but fails after about three weeks.' },
    { d: '1866', e: 'The *Great Eastern* lays a lasting transatlantic telegraph cable.' },
    { d: '1870', e: 'Submarine telegraph cables link Britain and India via the Red Sea.' },
    { d: '1956', e: 'TAT-1, the first transatlantic telephone cable, enters service.' },
    { d: '1982', e: 'UN Convention on the Law of the Sea (UNCLOS) adopted, including provisions protecting submarine cables.' },
    { d: '1988', e: 'TAT-8, the first transatlantic fibre-optic cable, enters service.' },
    { d: '2006-12', e: 'An earthquake off southern Taiwan cuts multiple cables, disrupting internet across East Asia.' },
    { d: '2017', e: 'MAREA, built by Microsoft, Meta (then Facebook) and Telxius, links Virginia and Bilbao.' },
    { d: '2020-08', e: 'Chennai–Andaman & Nicobar Islands submarine cable inaugurated.' },
    { d: '2022-01', e: 'Hunga Tonga eruption severs Tonga’s only international cable.' },
    { d: '2024', e: 'Kochi–Lakshadweep cable inaugurated (January); three Red Sea cables cut (February).' }
  ],
  openQuestions: [
    'How can countries protect cables in international waters from sabotage when attribution is so difficult?',
    'Is it healthy that a few tech giants own a growing share of the world’s data-carrying capacity?',
    'Should India push for new cable landing hubs beyond Mumbai and Chennai, and build its own repair ships?',
    'Will satellite constellations ever meaningfully reduce dependence on undersea cables?',
    'How will US–China rivalry reshape cable routes, suppliers and landing rights in the Indian Ocean?'
  ],
  furtherReading: [
    { t: 'Submarine Cable Map — TeleGeography', u: 'https://www.submarinecablemap.com/', k: 'dataset' },
    { t: 'International Cable Protection Committee', u: 'https://www.iscpc.org/', k: 'official' },
    { t: 'Mother Earth Mother Board — Neal Stephenson, Wired (1996)', u: 'https://www.wired.com/1996/12/ffglass/', k: 'news' },
    { t: 'Transatlantic telegraph cable — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transatlantic_telegraph_cable', k: 'wiki' }
  ],
  sources: [
    { t: 'Submarine communications cable — Wikipedia', u: 'https://en.wikipedia.org/wiki/Submarine_communications_cable', k: 'wiki', unverified: true },
    { t: 'Transatlantic telegraph cable — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transatlantic_telegraph_cable', k: 'wiki', unverified: true },
    { t: 'TAT-8 — Wikipedia', u: 'https://en.wikipedia.org/wiki/TAT-8', k: 'wiki' },
    { t: 'Submarine Cable Map — TeleGeography', u: 'https://www.submarinecablemap.com/', k: 'dataset', unverified: true },
    { t: 'International Cable Protection Committee', u: 'https://www.iscpc.org/', k: 'official' },
    { t: 'Department of Telecommunications, Government of India', u: 'https://dot.gov.in/', k: 'gov', unverified: true },
    { t: 'How many submarine cables are there, anyway? — TeleGeography', u: 'https://blog.telegeography.com/how-many-submarine-cables-are-there-anyway', k: 'blog' },
    { t: 'Damage to submarine cables from dragged anchors — ICPC', u: 'https://iscpc.org/publications/icpc-viewpoints/damage-to-submarine-cables-from-dragged-anchors/', k: 'official' },
    { t: 'Submarine OFC connectivity to Andaman and Nicobar Islands — USOF', u: 'https://usof.gov.in/en/submarine-ofc-connectivity-to-andaman-and-nicobar-islands', k: 'gov' },
    { t: 'Transatlantic communications cable — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transatlantic_communications_cable', k: 'wiki' }
  ],
  tags: ['internet', 'infrastructure', 'telecom', 'geopolitics', 'fibre optics'],
  related: ['semiconductor-supply-chain', 'ransomware-economy'],
  updated: '2026-12',
  confidence: 'medium',
  checked: '2026-12'
});
