/* data/computing/orgs-2.js — collection: orgs (cloud-native foundations, tech companies, Indian Internet and digital-infrastructure bodies, regional Internet registries) */
window.SITE.orgs.push(
  {
    id: 'org-cncf',
    title: 'Cloud Native Computing Foundation (CNCF)',
    type: 'nonprofit',
    founded: '2015',
    hq: 'San Francisco, USA',
    website: 'https://www.cncf.io',
    checked: '2026-12',
    summary: 'A Linux Foundation sub-foundation that hosts Kubernetes and many other "cloud-native" open-source projects, such as Prometheus (monitoring), Envoy (proxy) and etcd (configuration store).',
    body: [
      'Google donated Kubernetes to the newly created CNCF in 2015. Projects move through maturity levels — sandbox, incubating, graduated — so users can judge how production-ready they are.',
      'CNCF runs the KubeCon + CloudNativeCon conferences (including events in India) and the Certified Kubernetes Administrator (CKA) and related exams, which many Indian DevOps engineers take.'
    ],
    tags: ['open-source', 'cloud', 'containers'],
    related: ['kubernetes-2014', 'org-linux-foundation', 'org-google'],
    sources: [
      { t: 'CNCF — official site', u: 'https://www.cncf.io', k: 'official' },
      { t: 'Cloud Native Computing Foundation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cloud_Native_Computing_Foundation', k: 'wiki' }
    ]
  },
  {
    id: 'org-isrg',
    title: 'Internet Security Research Group (ISRG) / Let’s Encrypt',
    type: 'nonprofit',
    founded: '2013',
    hq: 'San Francisco, USA',
    website: 'https://www.abetterinternet.org',
    checked: '2026-12',
    summary: 'The non-profit that runs Let’s Encrypt, a free, automated certificate authority that has issued certificates for hundreds of millions of websites and helped make HTTPS the default.',
    body: [
      'ISRG’s founding sponsors included Mozilla, the Electronic Frontier Foundation, the University of Michigan, Cisco and Akamai. Let’s Encrypt began issuing certificates in 2015 using the ACME protocol, which lets software prove control of a domain and renew certificates without human involvement.',
      'Let’s Encrypt certificates are short-lived, which encourages automation. ISRG has also funded memory-safe rewrites of core Internet software (the Prossimo project).'
    ],
    tags: ['security', 'tls', 'nonprofit'],
    related: ['lets-encrypt-2015', 'org-mozilla', 'tls-1-3-2018'],
    sources: [
      { t: 'Let’s Encrypt — official site', u: 'https://letsencrypt.org', k: 'official' },
      { t: 'Internet Security Research Group — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_Security_Research_Group', k: 'wiki' }
    ]
  },
  {
    id: 'org-cloudflare',
    title: 'Cloudflare',
    type: 'company',
    founded: '2009',
    hq: 'San Francisco, USA',
    website: 'https://www.cloudflare.com',
    checked: '2026-12',
    summary: 'A large content-delivery network (CDN) and security company that sits in front of millions of websites, caching content close to users and absorbing attacks — a good example of how CDNs work.',
    body: [
      'A **CDN** stores copies of a site’s files in data centres around the world (including several Indian cities), so a user in Chennai gets them from nearby rather than from a server in the US. Cloudflare also filters malicious traffic such as DDoS (distributed denial-of-service) floods.',
      'It runs the public DNS resolver **1.1.1.1** (launched 2018) and has been an early adopter of new protocols such as TLS 1.3 and HTTP/3. Its outages — rare but visible — show how much of the web depends on a few providers.'
    ],
    tags: ['company', 'cdn', 'security', 'networking'],
    related: ['tls-1-3-2018'],
    sources: [
      { t: 'Cloudflare — official site', u: 'https://www.cloudflare.com', k: 'official' },
      { t: 'Cloudflare — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cloudflare', k: 'wiki' }
    ]
  },
  {
    id: 'org-aws',
    title: 'Amazon Web Services (AWS)',
    type: 'company',
    founded: '2006',
    hq: 'Seattle, USA',
    website: 'https://aws.amazon.com',
    checked: '2026-12',
    summary: 'Amazon’s cloud-computing business, which pioneered renting servers and storage by the hour with S3 and EC2 in 2006 and is one of the largest public cloud providers.',
    body: [
      'AWS offers hundreds of services — virtual machines (EC2), object storage (S3), managed databases (RDS, DynamoDB), serverless functions (Lambda) and more — billed on a pay-as-you-go basis.',
      'It has data-centre regions in Mumbai (opened 2016) and Hyderabad (2022), used by Indian start-ups, banks and government projects that need data stored in India. Competitors include Microsoft Azure and Google Cloud.'
    ],
    tags: ['company', 'cloud'],
    related: ['aws-s3-ec2-2006', 'dynamo-paper-2007', 'amazon-founded-1994'],
    sources: [
      { t: 'AWS — official site', u: 'https://aws.amazon.com', k: 'official' },
      { t: 'Amazon Web Services — Wikipedia', u: 'https://en.wikipedia.org/wiki/Amazon_Web_Services', k: 'wiki', unverified: true },
      { t: 'Now Open – AWS Asia Pacific (Mumbai) Region — AWS News Blog', u: 'https://aws.amazon.com/blogs/aws/now-open-aws-asia-pacific-mumbai-region/', k: 'official' }
    ]
  },
  {
    id: 'org-google',
    title: 'Google',
    type: 'company',
    founded: '1998',
    hq: 'Mountain View, California, USA',
    website: 'https://about.google',
    checked: '2026-12',
    summary: 'The search company, now part of Alphabet, whose infrastructure research (GFS, MapReduce, Bigtable, Spanner, Kubernetes) and products (Search, Android, Chrome, Google Cloud) shaped modern computing.',
    body: [
      'Google pioneered building huge, reliable systems from cheap commodity machines and publishing papers about them, which inspired open-source projects like Hadoop. It also created Android, the Chrome browser, the Go language and the Transformer neural-network design.',
      'Google reorganised under the parent company Alphabet in 2015; its CEO since 2015, Sundar Pichai, grew up in Chennai and studied at IIT Kharagpur. Google runs large engineering offices in Bengaluru and Hyderabad.'
    ],
    tags: ['company', 'search', 'cloud'],
    related: ['google-founded-1998', 'gfs-mapreduce-papers-2004', 'kubernetes-2014', 'android-2008', 'jeff-dean-sanjay-ghemawat'],
    sources: [
      { t: 'About Google — official site', u: 'https://about.google', k: 'official', unverified: true },
      { t: 'Google — Wikipedia', u: 'https://en.wikipedia.org/wiki/Google', k: 'wiki' }
    ]
  },
  {
    id: 'org-microsoft',
    title: 'Microsoft',
    type: 'company',
    founded: '1975',
    hq: 'Redmond, Washington, USA',
    website: 'https://www.microsoft.com',
    checked: '2026-12',
    summary: 'Founded by Bill Gates and Paul Allen, Microsoft dominated PC software with MS-DOS, Windows and Office, and is now one of the largest cloud providers through Azure.',
    body: [
      'Its 1980 deal to supply the operating system for the IBM PC, while keeping the right to license it to others, made Microsoft the centre of the PC industry. Windows and Office became standard in offices worldwide, including in India.',
      'Under CEO Satya Nadella (since 2014), who grew up in Hyderabad, Microsoft shifted its focus to the Azure cloud, bought GitHub (2018), embraced open source and Linux, and invested heavily in AI through its partnership with OpenAI.'
    ],
    tags: ['company', 'os', 'cloud'],
    related: ['ibm-pc-1981', 'org-ibm', 'chatgpt-2022'],
    sources: [
      { t: 'Microsoft — official site', u: 'https://www.microsoft.com', k: 'official', unverified: true },
      { t: 'Microsoft — Wikipedia', u: 'https://en.wikipedia.org/wiki/Microsoft', k: 'wiki' }
    ]
  },
  {
    id: 'org-ibm',
    title: 'IBM',
    type: 'company',
    founded: '1911 (as CTR; named IBM in 1924)',
    hq: 'New York State, USA',
    website: 'https://www.ibm.com',
    confidence: 'medium',
    checked: '2026-12',
    summary: 'The company that dominated mainframe computing for decades and whose researchers invented the relational database, SQL and many storage technologies; it also launched the IBM PC in 1981.',
    body: [
      'IBM’s System/360 (1964) introduced a family of compatible computers, so software could move from a small model to a large one — an enormously influential idea. Its research labs produced Codd’s relational model, System R and SQL, the hard disk drive, and much else.',
      'IBM left India in 1978 after a dispute over foreign-ownership rules (the same period when Coca-Cola left), and returned in the early 1990s. Today it is one of the largest technology employers in India, and its mainframes still process many banking transactions.'
    ],
    tags: ['company', 'hardware', 'databases'],
    related: ['codd-relational-model-1970', 'sequel-sql-1974', 'ibm-pc-1981', 'edgar-codd', 'jim-gray'],
    sources: [
      { t: 'IBM — official site', u: 'https://www.ibm.com', k: 'official' },
      { t: 'IBM — Wikipedia', u: 'https://en.wikipedia.org/wiki/IBM', k: 'wiki' }
    ]
  },
  {
    id: 'org-intel',
    title: 'Intel',
    type: 'company',
    founded: '1968',
    hq: 'Santa Clara, California, USA',
    website: 'https://www.intel.com',
    checked: '2026-12',
    summary: 'The chipmaker founded by Robert Noyce and Gordon Moore that created the first commercial microprocessor (the 4004, 1971) and the x86 processor family inside most PCs and servers.',
    body: [
      'Intel began by making memory chips; the 4004, built for a Japanese calculator company, put a whole processor on one chip. The x86 line, starting with the 8086 (1978) and used in the IBM PC (via the 8088), became the dominant PC architecture.',
      'Intel has a large design centre in Bengaluru, where significant parts of several processors have been designed. In recent years it has faced strong competition from AMD, from ARM-based chips and from contract manufacturers such as TSMC.'
    ],
    tags: ['company', 'hardware', 'semiconductors'],
    related: ['robert-noyce', 'gordon-moore', 'moores-law-1965', 'vinod-dham', 'ibm-pc-1981'],
    sources: [
      { t: 'Intel — official site', u: 'https://www.intel.com', k: 'official' },
      { t: 'Intel — Wikipedia', u: 'https://en.wikipedia.org/wiki/Intel', k: 'wiki', unverified: true },
      { t: 'The Intel 8086 and the IBM PC — Intel', u: 'https://www.intel.com/content/www/us/en/history/virtual-vault/articles/the-8086-and-the-ibm-pc.html', k: 'official' }
    ]
  },
  {
    id: 'org-cisco',
    title: 'Cisco',
    type: 'company',
    founded: '1984',
    hq: 'San Jose, California, USA',
    website: 'https://www.cisco.com',
    checked: '2026-12',
    summary: 'The networking company, founded by Stanford staff Leonard Bosack and Sandy Lerner, whose routers and switches carried much of the Internet’s growth and whose certifications (CCNA, CCNP) are a standard career path for network engineers.',
    body: [
      'Cisco’s multi-protocol routers let organisations connect different kinds of networks over TCP/IP at the moment the Internet was commercialising. Briefly, in 2000, it was among the world’s most valuable companies.',
      'Cisco has one of its largest campuses outside the US in Bengaluru. Its CCNA certification is a common first credential for networking jobs in India.'
    ],
    tags: ['company', 'networking', 'routing'],
    related: ['tcpip-flag-day-1983'],
    sources: [
      { t: 'Cisco — official site', u: 'https://www.cisco.com', k: 'official' },
      { t: 'Cisco — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cisco', k: 'wiki' }
    ]
  },
  {
    id: 'org-nixi',
    title: 'NIXI (National Internet Exchange of India)',
    type: 'nonprofit',
    founded: '2003',
    hq: 'New Delhi, India',
    website: 'https://nixi.in',
    checked: '2026-12',
    summary: 'A not-for-profit company under India’s IT ministry that runs Internet exchange points where Indian networks swap traffic locally, operates the .in domain registry, and runs IRINN, India’s registry for IP addresses.',
    body: [
      'An **Internet exchange point (IXP)** is a place where ISPs connect directly to exchange traffic. Without one, an email between two Indian ISPs might travel abroad and back, adding delay and cost. NIXI was set up so domestic traffic stays in India; it now runs exchange points in many cities.',
      'NIXI manages the **.in** country-code domain (and Indian-language domains such as .भारत) and runs **IRINN** (Indian Registry for Internet Names and Numbers), a National Internet Registry that works under APNIC to allocate IP addresses and AS numbers to Indian organisations.'
    ],
    tags: ['india', 'dns', 'networking', 'governance'],
    related: ['org-apnic', 'org-icann'],
    sources: [
      { t: 'NIXI — official site', u: 'https://nixi.in', k: 'gov' },
      { t: 'National Internet Exchange of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Internet_Exchange_of_India', k: 'wiki' }
    ]
  },
  {
    id: 'org-cert-in',
    title: 'CERT-In (Indian Computer Emergency Response Team)',
    type: 'government',
    founded: '2004',
    hq: 'New Delhi, India',
    website: 'https://www.cert-in.org.in',
    checked: '2026-12',
    summary: 'India’s national agency for cyber-security incident response, under the Ministry of Electronics and Information Technology, with statutory powers under Section 70B of the IT Act.',
    body: [
      'CERT-In issues vulnerability notes and advisories, coordinates the response to major attacks, runs drills and audits, and empanels security auditors. Organisations can report incidents to it, and since 2022 many are required to do so within six hours.',
      'Critical sectors such as power and banking are also covered by a separate agency, the National Critical Information Infrastructure Protection Centre (NCIIPC).'
    ],
    tags: ['india', 'security', 'government'],
    related: ['cert-in-2004', 'it-act-india-2000', 'morris-worm-1988'],
    sources: [
      { t: 'CERT-In — official site', u: 'https://www.cert-in.org.in', k: 'gov', unverified: true },
      { t: 'Indian Computer Emergency Response Team — Wikipedia', u: 'https://en.wikipedia.org/wiki/Indian_Computer_Emergency_Response_Team', k: 'wiki' }
    ]
  },
  {
    id: 'org-cdac',
    title: 'C-DAC (Centre for Development of Advanced Computing)',
    type: 'lab',
    founded: '1988',
    hq: 'Pune, India',
    website: 'https://www.cdac.in',
    checked: '2026-12',
    summary: 'India’s government R&D organisation for advanced computing, created after the US restricted supercomputer exports; it built the PARAM supercomputer series and works on Indian-language computing and cyber-security.',
    body: [
      'In the late 1980s India was refused permission to buy a Cray supercomputer. The government set up C-DAC in Pune, which delivered the **PARAM 8000** around 1991 using many processors working in parallel — a major achievement at the time.',
      'C-DAC is a key implementer of the National Supercomputing Mission, develops Indian-language software tools (such as GIST), runs training courses (its PG diplomas are a common route into IT jobs) and works on health informatics and cyber-security.'
    ],
    tags: ['india', 'hpc', 'research'],
    related: ['org-ernet'],
    sources: [
      { t: 'C-DAC — official site', u: 'https://www.cdac.in', k: 'gov' },
      { t: 'Centre for Development of Advanced Computing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Centre_for_Development_of_Advanced_Computing', k: 'wiki' }
    ]
  },
  {
    id: 'org-npci',
    title: 'NPCI (National Payments Corporation of India)',
    type: 'nonprofit',
    founded: '2008',
    hq: 'Mumbai, India',
    website: 'https://www.npci.org.in',
    checked: '2026-12',
    summary: 'A not-for-profit company promoted by the Reserve Bank of India and the Indian Banks’ Association that runs India’s retail payment rails, including UPI, IMPS, RuPay cards, FASTag tolls and Aadhaar-enabled payments.',
    body: [
      'NPCI builds shared infrastructure that all banks and payment apps plug into, rather than each building its own. **IMPS** (2010) enabled 24×7 instant bank transfers; **RuPay** (2012) is a domestic card network; **UPI** (2016) brought instant payments to phone apps.',
      'Its international arm, NPCI International, works with other countries to accept UPI or build similar systems.'
    ],
    tags: ['india', 'payments', 'dpi'],
    related: ['upi-2016', 'digital-india-stack-2015'],
    sources: [
      { t: 'NPCI — official site', u: 'https://www.npci.org.in', k: 'official' },
      { t: 'National Payments Corporation of India — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Payments_Corporation_of_India', k: 'wiki' }
    ]
  },
  {
    id: 'org-ernet',
    title: 'ERNET India',
    type: 'government',
    founded: '1986 (project); 1998 (society)',
    hq: 'Delhi, India',
    website: 'https://www.ernet.in',
    checked: '2026-12',
    summary: 'India’s education and research network, which started in 1986 as the country’s first academic computer network and still connects universities and runs the .ac.in and .edu.in domains.',
    body: [
      'ERNET began as a project of the Department of Electronics, supported by the UNDP, linking institutions such as the IITs and IISc. It brought email and then Internet access to Indian researchers years before public Internet service arrived in 1995.',
      'It became an autonomous scientific society under the IT ministry in 1998. It provides connectivity and campus networks for educational institutions.'
    ],
    tags: ['india', 'networking', 'academia'],
    related: ['ernet-1986', 'vsnl-internet-india-1995'],
    sources: [
      { t: 'ERNET India — official site', u: 'https://www.ernet.in', k: 'gov' },
      { t: 'ERNET — Wikipedia', u: 'https://en.wikipedia.org/wiki/ERNET', k: 'wiki' }
    ]
  },
  {
    id: 'org-ripe-ncc',
    title: 'RIPE NCC',
    type: 'nonprofit',
    founded: '1992',
    hq: 'Amsterdam, Netherlands',
    website: 'https://www.ripe.net',
    checked: '2026-12',
    summary: 'The Regional Internet Registry for Europe, the Middle East and parts of Central Asia — one of five RIRs that allocate IP addresses and autonomous-system numbers to networks in their region.',
    body: [
      'The five **RIRs** are AFRINIC (Africa), APNIC (Asia-Pacific), ARIN (North America), LACNIC (Latin America and Caribbean) and RIPE NCC. They receive large address blocks from IANA and allocate them to members such as ISPs, following policies set by their regional communities.',
      'RIPE NCC also runs RIPE Atlas, a global network of small measurement probes, and one of the 13 DNS root server identities (K-root).'
    ],
    tags: ['governance', 'ip-addresses', 'networking'],
    related: ['org-iana', 'org-apnic'],
    sources: [
      { t: 'RIPE NCC — official site', u: 'https://www.ripe.net', k: 'official' },
      { t: 'Regional Internet registry — Wikipedia', u: 'https://en.wikipedia.org/wiki/Regional_Internet_registry', k: 'wiki', unverified: true },
      { t: '25 Years of the RIPE NCC: The First Hours — RIPE Labs', u: 'https://labs.ripe.net/author/dfk/25-years-of-the-ripe-ncc-the-first-hours', k: 'official' }
    ]
  },
  {
    id: 'org-apnic',
    title: 'APNIC (Asia-Pacific Network Information Centre)',
    type: 'nonprofit',
    founded: '1993',
    hq: 'Brisbane, Australia',
    website: 'https://www.apnic.net',
    checked: '2026-12',
    summary: 'The Regional Internet Registry for the Asia-Pacific region, including India, which allocates IPv4 and IPv6 addresses and AS numbers to ISPs and organisations directly or through national registries such as India’s IRINN.',
    body: [
      'APNIC was the first RIR to run short of ordinary IPv4 allocations, in April 2011, because of the region’s fast Internet growth. Since then it hands out only small amounts of IPv4 under strict rules, and encourages IPv6.',
      'APNIC also publishes widely used measurements of IPv6 adoption by country, in which India has ranked among the leaders.'
    ],
    tags: ['governance', 'ip-addresses', 'ipv6'],
    related: ['org-iana', 'org-ripe-ncc', 'org-nixi', 'ipv6-launch-2012'],
    sources: [
      { t: 'APNIC — official site', u: 'https://www.apnic.net', k: 'official' },
      { t: 'Asia-Pacific Network Information Centre — Wikipedia', u: 'https://en.wikipedia.org/wiki/Asia-Pacific_Network_Information_Centre', k: 'wiki' }
    ]
  }
);
