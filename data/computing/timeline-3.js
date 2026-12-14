/* data/computing/timeline-3.js — collection: timeline (2000 to 2023: big systems, mobile, cloud, India’s digital public infrastructure and AI) */
window.SITE.timeline.push(
  {
    id: 'it-act-india-2000',
    title: 'India passes the Information Technology Act',
    year: 2000,
    era: 'web',
    summary: 'The Information Technology Act, 2000 gave legal recognition to electronic records and digital signatures in India and defined cyber offences. It remains the country’s main cyber law.',
    body: [
      'The Act made e-contracts and digitally signed documents legally valid, set up a framework of Certifying Authorities for digital signature certificates, and listed offences such as hacking and tampering with computer source code.',
      'A major 2008 amendment added new offences (such as Section 66A on sending "offensive messages") and gave CERT-In a statutory role (Section 70B) as the national agency for responding to cyber incidents. Personal-data protection was later addressed by a separate law in 2023.'
    ],
    tags: ['india', 'law', 'security'],
    related: ['cert-in-2004', 'org-cert-in', 'dpdp-act-2023'],
    checked: '2026-12',
    sources: [
      { t: 'Information Technology Act, 2000 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Information_Technology_Act,_2000', k: 'wiki' },
      { t: 'Ministry of Electronics and Information Technology', u: 'https://www.meity.gov.in', k: 'gov', unverified: true },
      { t: 'Controller of Certifying Authorities — Acts, rules and notifications', u: 'https://www.cca.gov.in/acts_guidelines.html', k: 'gov' }
    ]
  },
  {
    id: 'wikipedia-2001',
    title: 'Wikipedia is launched',
    year: 2001,
    date: '2001-01-15',
    era: 'web',
    summary: 'Jimmy Wales and Larry Sanger launched Wikipedia on 15 January 2001 as a free encyclopedia anyone can edit. It became one of the most visited websites in the world.',
    body: [
      'Wikipedia runs on a **wiki** — software that lets readers edit pages directly, with every change saved in a history so mistakes and vandalism can be undone. Volunteer editors enforce policies such as citing reliable sources and writing from a neutral point of view.',
      'It is run by the non-profit Wikimedia Foundation and has editions in hundreds of languages, including Hindi, Tamil, Kannada, Bengali and many other Indian languages.'
    ],
    tags: ['web', 'open-content', 'collaboration'],
    related: [],
    checked: '2026-12',
    sources: [
      { t: 'Wikipedia — Wikipedia', u: 'https://en.wikipedia.org/wiki/Wikipedia', k: 'wiki', unverified: true },
      { t: 'History of Wikipedia — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Wikipedia', k: 'wiki' }
    ]
  },
  {
    id: 'gfs-mapreduce-papers-2004',
    title: 'Google publishes the GFS and MapReduce papers',
    year: 2004,
    era: 'web',
    summary: 'Google described its Google File System (2003) and MapReduce (2004), showing how to store and process enormous datasets on thousands of cheap, failure-prone machines. Open-source Hadoop copied the ideas.',
    body: [
      '**GFS** splits huge files into large chunks and keeps several copies of each on different machines, so a dead disk loses nothing. **MapReduce**, by Jeff Dean and Sanjay Ghemawat, lets a programmer write two small functions — *map* (process each record) and *reduce* (combine the results) — while the framework handles splitting the work, retrying failures and moving data.',
      'Doug Cutting and colleagues built open-source equivalents (HDFS and Hadoop MapReduce), heavily used at Yahoo and then across industry, launching the "big data" era. Newer engines later replaced MapReduce for many jobs.'
    ],
    tags: ['distributed-systems', 'big-data', 'papers'],
    related: ['jeff-dean-sanjay-ghemawat', 'org-google', 'bigtable-paper-2006', 'org-apache-software-foundation'],
    confidence: 'medium',
    checked: '2026-12',
    sources: [
      { t: 'MapReduce — Wikipedia', u: 'https://en.wikipedia.org/wiki/MapReduce', k: 'wiki', unverified: true },
      { t: 'Google File System — Wikipedia', u: 'https://en.wikipedia.org/wiki/Google_File_System', k: 'wiki', unverified: true },
      { t: 'The Google File System — Google Research', u: 'https://research.google/pubs/the-google-file-system/', k: 'paper' }
    ]
  },
  {
    id: 'cert-in-2004',
    title: 'CERT-In becomes operational as India’s cyber emergency team',
    year: 2004,
    era: 'web',
    summary: 'The Indian Computer Emergency Response Team (CERT-In), under the IT ministry, began operating in January 2004 as the national agency for responding to cyber-security incidents, issuing alerts and coordinating fixes.',
    body: [
      'CERT-In publishes vulnerability notes and advisories, helps organisations respond to attacks, and runs cyber-security drills. Its role was written into law by the 2008 amendment to the IT Act.',
      'In April 2022 it issued directions requiring many organisations to report certain cyber incidents to CERT-In within six hours of noticing them and to keep system logs for 180 days — rules that drew debate from industry and VPN providers.'
    ],
    tags: ['india', 'security', 'government'],
    related: ['org-cert-in', 'it-act-india-2000', 'morris-worm-1988'],
    checked: '2026-12',
    sources: [
      { t: 'Indian Computer Emergency Response Team — Wikipedia', u: 'https://en.wikipedia.org/wiki/Indian_Computer_Emergency_Response_Team', k: 'wiki' },
      { t: 'CERT-In — official site', u: 'https://www.cert-in.org.in', k: 'gov', unverified: true },
      { t: 'Indian Computer Emergency Response Team — Digital India', u: 'https://www.digitalindia.gov.in/di_ecosystem/indian-computer-emergency-response-team-icert/', k: 'gov' }
    ]
  },
  {
    id: 'git-2005',
    title: 'Linus Torvalds writes Git',
    year: 2005,
    date: '2005-04',
    era: 'web',
    summary: 'When the Linux kernel lost free use of its version-control tool, BitKeeper, Linus Torvalds wrote Git in a few weeks in April 2005. It became the standard way developers track and share code.',
    body: [
      'Git is **distributed**: every developer has the full history of the project on their own machine, can work offline, and can create branches cheaply. Changes are identified by cryptographic hashes, so history cannot be silently altered.',
      'Junio Hamano took over maintenance in mid-2005. Hosting sites such as GitHub (2008) and GitLab built social features on top, and today almost every software team — from Bengaluru start-ups to large banks — uses Git.'
    ],
    tags: ['tools', 'open-source', 'version-control'],
    related: ['linus-torvalds', 'linux-1991'],
    checked: '2026-12',
    sources: [
      { t: 'Git — Wikipedia', u: 'https://en.wikipedia.org/wiki/Git', k: 'wiki', unverified: true },
      { t: 'A Short History of Git — Pro Git book', u: 'https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git', k: 'docs' }
    ]
  },
  {
    id: 'aws-s3-ec2-2006',
    title: 'Amazon Web Services launches S3 and EC2',
    year: 2006,
    era: 'cloud',
    summary: 'Amazon launched S3 (storage) in March 2006 and EC2 (rentable virtual servers) in August 2006, letting anyone rent computing by the hour with a credit card — the start of the modern public cloud.',
    body: [
      'Before the cloud, a start-up had to buy servers, rent space in a data centre and guess how much capacity it would need. With **EC2** you could start a server in minutes and switch it off when done; with **S3** you could store any amount of data and pay per gigabyte.',
      'Microsoft Azure and Google Cloud followed. Cloud computing let small teams — including many Indian start-ups — build products that once needed large IT budgets. AWS later opened a region in Mumbai.'
    ],
    tags: ['cloud', 'aws', 'milestone'],
    related: ['org-aws', 'amazon-founded-1994', 'dynamo-paper-2007'],
    confidence: 'medium',
    checked: '2026-12',
    sources: [
      { t: 'Amazon Web Services — Wikipedia', u: 'https://en.wikipedia.org/wiki/Amazon_Web_Services', k: 'wiki', unverified: true },
      { t: 'Amazon S3 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Amazon_S3', k: 'wiki', unverified: true },
      { t: 'Amazon Elastic Compute Cloud — Wikipedia', u: 'https://en.wikipedia.org/wiki/Amazon_Elastic_Compute_Cloud', k: 'wiki', unverified: true },
      { t: 'Now Open – AWS Asia Pacific (Mumbai) Region — AWS News Blog', u: 'https://aws.amazon.com/blogs/aws/now-open-aws-asia-pacific-mumbai-region/', k: 'official' }
    ]
  },
  {
    id: 'bigtable-paper-2006',
    title: 'Google’s Bigtable paper describes a giant sorted table',
    year: 2006,
    era: 'cloud',
    summary: 'Google’s Bigtable paper described a distributed storage system that spreads one huge, sorted table across thousands of machines. It inspired HBase, Cassandra’s data model and much of the "NoSQL" movement.',
    body: [
      'Bigtable stores data as rows sorted by key, with flexible columns grouped into "column families", and automatically splits the table into pieces ("tablets") as it grows. Google used it for web indexing and many other products.',
      'The paper, presented at the OSDI 2006 conference, was written by Fay Chang, Jeff Dean, Sanjay Ghemawat and colleagues. Its ideas reappeared in Apache HBase and, combined with Amazon’s Dynamo design, in Apache Cassandra.'
    ],
    tags: ['databases', 'distributed-systems', 'nosql', 'papers'],
    related: ['jeff-dean-sanjay-ghemawat', 'gfs-mapreduce-papers-2004', 'dynamo-paper-2007'],
    confidence: 'medium',
    checked: '2026-12',
    sources: [
      { t: 'Bigtable — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bigtable', k: 'wiki', unverified: true },
      { t: 'Bigtable: A Distributed Storage System for Structured Data (OSDI 2006 paper)', u: 'https://research.google.com/archive/bigtable-osdi06.pdf', k: 'paper' }
    ]
  },
  {
    id: 'dynamo-paper-2007',
    title: 'Amazon’s Dynamo paper popularises "always writable" storage',
    year: 2007,
    date: '2007-10',
    era: 'cloud',
    summary: 'Amazon’s Dynamo paper described a key-value store built to keep shopping carts working even when servers or network links fail, accepting temporary inconsistency ("eventual consistency") to stay available.',
    body: [
      'Dynamo spreads data around a ring of servers using **consistent hashing**, keeps several replicas, and lets clients tune how many replicas must answer a read or write. If replicas disagree, the conflict is resolved later.',
      'It is a textbook example of the trade-off described by the CAP theorem. Open-source systems such as Cassandra and Riak borrowed its design, and Amazon later launched the managed DynamoDB service, which is related in name and ideas but a different system.'
    ],
    tags: ['databases', 'distributed-systems', 'nosql', 'papers'],
    related: ['org-aws', 'bigtable-paper-2006', 'eric-brewer'],
    confidence: 'medium',
    checked: '2026-12',
    sources: [
      { t: 'Dynamo (storage system) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dynamo_(storage_system)', k: 'wiki', unverified: true },
      { t: 'Eventual consistency — Wikipedia', u: 'https://en.wikipedia.org/wiki/Eventual_consistency', k: 'wiki', unverified: true },
      { t: 'Amazon’s Dynamo — All Things Distributed (Werner Vogels)', u: 'https://allthingsdistributed.com/2007/10/amazons_dynamo.html', k: 'blog' }
    ]
  },
  {
    id: 'iphone-2007',
    title: 'Apple unveils the iPhone',
    year: 2007,
    date: '2007-01-09',
    era: 'cloud',
    summary: 'Steve Jobs introduced the iPhone on 9 January 2007; it went on sale in the US that June. Its multi-touch screen and full web browser defined the modern smartphone, and the App Store followed in 2008.',
    body: [
      'Earlier "smart" phones had small screens and physical keyboards. The iPhone used the whole front as a touchscreen and ran a version of Apple’s Unix-based macOS.',
      'The 2008 App Store created a market for third-party apps, which — together with Android — moved most of the world’s Internet use onto phones. In India, most people’s first Internet connection was a smartphone rather than a PC.'
    ],
    tags: ['mobile', 'hardware'],
    related: ['android-2008'],
    checked: '2026-12',
    sources: [
      { t: 'iPhone (1st generation) — Wikipedia', u: 'https://en.wikipedia.org/wiki/IPhone_(1st_generation)', k: 'wiki' }
    ]
  },
  {
    id: 'bitcoin-whitepaper-2008',
    title: 'Satoshi Nakamoto publishes the Bitcoin white paper',
    year: 2008,
    date: '2008-10-31',
    era: 'cloud',
    summary: 'On 31 October 2008 someone using the name Satoshi Nakamoto shared "Bitcoin: A Peer-to-Peer Electronic Cash System". The network started in January 2009, introducing the blockchain.',
    body: [
      'Bitcoin solved a long-standing problem — how to stop digital money being spent twice without a bank keeping the ledger — by having many computers compete to add blocks of transactions to a shared chain, using **proof of work** that is costly to fake.',
      'Bitcoin and other cryptocurrencies remain controversial: prices are extremely volatile and proof of work uses a lot of electricity. In India, gains from crypto assets have been taxed at a flat 30% since 2022, though experts cautioned that taxing them does not make them legitimate currency.'
    ],
    tags: ['cryptography', 'blockchain', 'distributed-systems'],
    related: ['satoshi-nakamoto'],
    checked: '2026-12',
    sources: [
      { t: 'Bitcoin: A Peer-to-Peer Electronic Cash System (white paper)', u: 'https://bitcoin.org/bitcoin.pdf', k: 'paper', unverified: true },
      { t: 'Bitcoin — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bitcoin', k: 'wiki', unverified: true },
      { t: 'Bitcoin white paper turns 15 years old — Blockworks', u: 'https://blockworks.co/news/bitcoin-anniversary-satoshi-nakamoto', k: 'news' }
    ]
  },
  {
    id: 'android-2008',
    title: 'The first Android phone goes on sale',
    year: 2008,
    era: 'cloud',
    summary: 'The HTC Dream (sold as the T-Mobile G1) launched in late 2008 as the first phone running Google’s Android, a Linux-based, open-source mobile operating system. Android now runs most of the world’s smartphones.',
    body: [
      'Google bought the start-up Android Inc. in 2005 and announced the Open Handset Alliance of phone makers and carriers in November 2007. Because manufacturers could use Android without paying a licence fee, it spread across phones at every price.',
      'In India, inexpensive Android phones combined with cheap 4G data after 2016 brought hundreds of millions of people online for the first time.'
    ],
    tags: ['mobile', 'os', 'open-source'],
    related: ['org-google', 'iphone-2007', 'jio-2016', 'linux-1991'],
    checked: '2026-12',
    sources: [
      { t: 'Android (operating system) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Android_(operating_system)', k: 'wiki', unverified: true },
      { t: 'HTC Dream — Wikipedia', u: 'https://en.wikipedia.org/wiki/HTC_Dream', k: 'wiki' },
      { t: 'Open Handset Alliance — Wikipedia', u: 'https://en.wikipedia.org/wiki/Open_Handset_Alliance', k: 'wiki' }
    ]
  },
  {
    id: 'aadhaar-2010',
    title: 'The first Aadhaar numbers are issued',
    year: 2010,
    date: '2010-09-29',
    era: 'cloud',
    summary: 'The Unique Identification Authority of India (UIDAI), in a project led by Nandan Nilekani, issued the first 12-digit Aadhaar numbers on 29 September 2010 — a biometric digital ID that now covers most residents.',
    body: [
      'Aadhaar links a random 12-digit number to a person’s fingerprints, iris scans and basic details. Services can check "is this person who they claim to be?" online, without needing paper documents. The first numbers were issued in Tembhli village in Maharashtra’s Nandurbar district.',
      'It became the base layer of **India Stack** (eKYC, Aadhaar-enabled payments, DigiLocker). It has also raised serious privacy debates: in 2017 the Supreme Court declared privacy a fundamental right, and in 2018 it upheld Aadhaar but limited its compulsory use by private companies.'
    ],
    tags: ['india', 'digital-id', 'dpi'],
    related: ['nandan-nilekani', 'digital-india-stack-2015', 'upi-2016'],
    confidence: 'medium',
    checked: '2026-12',
    sources: [
      { t: 'Aadhaar — Wikipedia', u: 'https://en.wikipedia.org/wiki/Aadhaar', k: 'wiki', unverified: true },
      { t: 'Unique Identification Authority of India — official site', u: 'https://uidai.gov.in', k: 'gov' },
      { t: 'Tembhli — Wikipedia', u: 'https://en.wikipedia.org/wiki/Tembhli', k: 'wiki' }
    ]
  },
  {
    id: 'ipv6-launch-2012',
    title: 'World IPv6 Launch switches IPv6 on for good',
    year: 2012,
    date: '2012-06-06',
    era: 'cloud',
    summary: 'After the central pool of IPv4 addresses ran out in February 2011, major websites and networks permanently enabled IPv6 on 6 June 2012 ("World IPv6 Launch").',
    body: [
      'IANA handed out the last large IPv4 blocks to the regional registries in 2011; APNIC, which serves the Asia-Pacific including India, ran short of ordinary allocations within months. Since then, new networks have largely relied on sharing addresses or on IPv6.',
      'IPv6 use has grown steadily since. India has been among the countries with the highest IPv6 adoption, driven largely by mobile networks such as Jio that were built IPv6-first.'
    ],
    tags: ['ipv6', 'networking'],
    related: ['ipv6-spec-1998', 'org-apnic', 'org-iana', 'jio-2016'],
    checked: '2026-12',
    sources: [
      { t: 'World IPv6 Day and World IPv6 Launch Day — Wikipedia', u: 'https://en.wikipedia.org/wiki/World_IPv6_Day_and_World_IPv6_Launch_Day', k: 'wiki', unverified: true },
      { t: 'IPv4 address exhaustion — Wikipedia', u: 'https://en.wikipedia.org/wiki/IPv4_address_exhaustion', k: 'wiki' },
      { t: 'Reliance Jio boosts India past 20% IPv6 capability — APNIC Blog', u: 'https://blog.apnic.net/2017/02/07/reliance-jio-boosts-india-past-20-ipv6-capability/', k: 'blog' }
    ]
  },
  {
    id: 'kubernetes-2014',
    title: 'Google open-sources Kubernetes',
    year: 2014,
    date: '2014-06',
    era: 'cloud',
    summary: 'Google announced Kubernetes in June 2014, an open-source system for running and managing containers across many machines, based on lessons from its internal Borg system. It became the standard platform for cloud-native apps.',
    body: [
      'A **container** (popularised by Docker in 2013) packages an application with everything it needs, so it runs the same everywhere. Kubernetes decides which machine each container runs on, restarts it if it crashes, scales it up and down, and routes traffic to it.',
      'Version 1.0 arrived in July 2015 and Google donated the project to the new Cloud Native Computing Foundation. Every major cloud now offers managed Kubernetes.'
    ],
    tags: ['cloud', 'containers', 'open-source'],
    related: ['org-cncf', 'org-google', 'eric-brewer'],
    checked: '2026-12',
    sources: [
      { t: 'Kubernetes — Wikipedia', u: 'https://en.wikipedia.org/wiki/Kubernetes', k: 'wiki', unverified: true },
      { t: 'Kubernetes — official site', u: 'https://kubernetes.io', k: 'official' }
    ]
  },
  {
    id: 'digital-india-stack-2015',
    title: 'Digital India and the "India Stack" take shape',
    year: 2015,
    date: '2015-07',
    era: 'cloud',
    summary: 'The Digital India programme was launched in July 2015, and building blocks such as DigiLocker and eSign joined Aadhaar eKYC. Together with UPI (2016) they became known as the "India Stack" of open digital public infrastructure.',
    body: [
      'India Stack is usually described in layers: **identity** (Aadhaar and eKYC), **paperless** (eSign, DigiLocker for official documents), **cashless** (UPI) and **consent** (the Account Aggregator framework for sharing financial data with permission).',
      'The idea is that the government builds open, interoperable rails and private companies build apps on top. India has promoted this "digital public infrastructure" model internationally, including during its G20 presidency in 2023.'
    ],
    tags: ['india', 'dpi', 'government'],
    related: ['aadhaar-2010', 'upi-2016', 'nandan-nilekani', 'org-npci'],
    checked: '2026-12',
    sources: [
      { t: 'India Stack — Wikipedia', u: 'https://en.wikipedia.org/wiki/India_Stack', k: 'wiki', unverified: true },
      { t: 'Digital India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Digital_India', k: 'wiki' },
      { t: 'India Stack — official site', u: 'https://indiastack.org', k: 'official', unverified: true }
    ]
  },
  {
    id: 'lets-encrypt-2015',
    title: 'Let’s Encrypt starts issuing free HTTPS certificates',
    year: 2015,
    date: '2015-12',
    era: 'cloud',
    summary: 'Let’s Encrypt, run by the non-profit ISRG, issued its first certificate in September 2015 and opened a public beta that December, giving away free, automated TLS certificates. HTTPS soon became the norm.',
    body: [
      'Before this, certificates usually cost money and had to be renewed by hand, so many sites skipped encryption. Let’s Encrypt uses the **ACME** protocol (later standardised as RFC 8555) so a server can prove it controls a domain and renew certificates automatically.',
      'Combined with browsers labelling plain HTTP pages "Not secure", the share of web page loads over HTTPS rose from well under half in 2015 to the large majority within a few years. Let’s Encrypt is now one of the largest certificate authorities in the world.'
    ],
    tags: ['security', 'tls', 'web'],
    related: ['org-isrg', 'ssl-1995', 'tls-1-3-2018'],
    checked: '2026-12',
    sources: [
      { t: 'Let’s Encrypt — Wikipedia', u: 'https://en.wikipedia.org/wiki/Let%27s_Encrypt', k: 'wiki' },
      { t: 'Let’s Encrypt — official site', u: 'https://letsencrypt.org', k: 'official' }
    ]
  },
  {
    id: 'upi-2016',
    title: 'UPI launches instant mobile payments in India',
    year: 2016,
    date: '2016-04',
    era: 'cloud',
    summary: 'The National Payments Corporation of India launched the Unified Payments Interface (UPI) as a pilot in April 2016, with a wider rollout that August, letting anyone send money instantly between bank accounts using a phone and an address like name@bank. It became India’s most-used digital payment method.',
    body: [
      'UPI works across banks and apps: you can pay a shopkeeper’s QR code from one app and the money lands in an account at a different bank within seconds, typically with no fee for person-to-person or person-to-merchant payments. The 2016 demonetisation and the BHIM app (December 2016) accelerated adoption.',
      'By 2023 UPI was processing more than ten billion transactions a month, from chai stalls to electricity bills, and several other countries have linked to it or adopted similar systems.'
    ],
    tags: ['india', 'payments', 'dpi'],
    related: ['org-npci', 'digital-india-stack-2015', 'aadhaar-2010', 'jio-2016'],
    confidence: 'medium',
    checked: '2026-12',
    sources: [
      { t: 'Unified Payments Interface — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface', k: 'wiki', unverified: true },
      { t: 'NPCI — official site', u: 'https://www.npci.org.in', k: 'official', unverified: true },
      { t: 'UPI at 10: How India’s homegrown payment system transformed the way the country transacts — DD News', u: 'https://ddnews.gov.in/en/upi-at-10-how-indias-homegrown-payment-system-transformed-the-way-the-country-transacts/', k: 'news' }
    ]
  },
  {
    id: 'jio-2016',
    title: 'Jio’s launch makes mobile data cheap in India',
    year: 2016,
    date: '2016-09-05',
    era: 'cloud',
    summary: 'Reliance Jio launched its all-4G network in September 2016 with free data and calls until the end of 2016, then very low prices. Mobile data costs in India fell dramatically and data use soared.',
    body: [
      'Jio’s network was built for data from the start, carrying even voice calls as data (VoLTE). Rivals were forced to slash prices; several smaller operators merged or shut down, leaving the market to a few large players.',
      'Within a few years India went from a country of costly, limited mobile data to one of the cheapest places in the world for it, measured per gigabyte. Cheap data plus inexpensive Android phones fuelled UPI, video streaming and online services in small towns and villages.'
    ],
    tags: ['india', 'mobile', 'telecom'],
    related: ['android-2008', 'upi-2016', 'ipv6-launch-2012'],
    checked: '2026-12',
    sources: [
      { t: 'Jio — Wikipedia', u: 'https://en.wikipedia.org/wiki/Jio', k: 'wiki', unverified: true },
      { t: 'Telecom Regulatory Authority of India', u: 'https://www.trai.gov.in', k: 'gov', unverified: true },
      { t: 'Reliance Jio media release, 2 September 2016', u: 'https://www.ril.com/sites/default/files/2023-01/Media-Release-JIO-02092016.pdf', k: 'official' }
    ]
  },
  {
    id: 'transformer-paper-2017',
    title: '"Attention Is All You Need" introduces the Transformer',
    year: 2017,
    date: '2017-06',
    era: 'cloud',
    summary: 'A team at Google published the Transformer, a neural-network design that processes all the words in a passage in parallel using "attention". It became the foundation of today’s large language models.',
    body: [
      'Earlier language models read text one word at a time, which was slow to train. **Attention** lets the model weigh how relevant every word is to every other word at once, which suits GPUs and scales to huge datasets.',
      'GPT ("Generative Pre-trained Transformer"), BERT and later chatbots such as ChatGPT are all built on Transformers.'
    ],
    tags: ['ai', 'machine-learning', 'papers'],
    related: ['chatgpt-2022', 'org-google'],
    checked: '2026-12',
    sources: [
      { t: 'Attention Is All You Need — arXiv', u: 'https://arxiv.org/abs/1706.03762', k: 'paper' },
      { t: 'Attention Is All You Need — Wikipedia', u: 'https://en.wikipedia.org/wiki/Attention_Is_All_You_Need', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'gdpr-2018',
    title: 'Europe’s GDPR takes effect',
    year: 2018,
    date: '2018-05-25',
    era: 'cloud',
    summary: 'The EU’s General Data Protection Regulation began applying on 25 May 2018, giving people rights over their personal data and allowing fines of up to €20 million or 4% of a company’s worldwide annual turnover, whichever is higher.',
    body: [
      'GDPR requires a lawful basis (such as consent) to process personal data, lets people access, correct and delete their data, and requires many data breaches to be reported within 72 hours. It applies to companies anywhere — including Indian IT firms — that handle data of people in the EU.',
      'It influenced privacy laws worldwide, including India’s Digital Personal Data Protection Act of 2023.'
    ],
    tags: ['privacy', 'law', 'security'],
    related: ['dpdp-act-2023'],
    checked: '2026-12',
    sources: [
      { t: 'General Data Protection Regulation — Wikipedia', u: 'https://en.wikipedia.org/wiki/General_Data_Protection_Regulation', k: 'wiki', unverified: true },
      { t: 'GDPR text (gdpr-info.eu)', u: 'https://gdpr-info.eu', k: 'reference', unverified: true },
      { t: 'Enforcement and sanctions — European Commission', u: 'https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/enforcement-and-sanctions_en', k: 'gov' }
    ]
  },
  {
    id: 'tls-1-3-2018',
    title: 'TLS 1.3 is published',
    year: 2018,
    date: '2018-08',
    era: 'cloud',
    summary: 'The IETF published TLS 1.3 as RFC 8446 in August 2018. It makes secure connections faster (one round trip instead of two) and removes old, weak cryptography.',
    body: [
      'TLS 1.3 dropped insecure options such as RSA key exchange and old ciphers, and always uses **forward secrecy** — so if a server’s private key is stolen later, previously recorded traffic still cannot be decrypted.',
      'It went through many drafts (the last was draft 28), partly because some middleboxes (corporate firewalls and filters) broke when they saw an unfamiliar protocol; the final design disguises itself to look like TLS 1.2 on the wire.'
    ],
    tags: ['security', 'tls', 'protocols'],
    related: ['ssl-1995', 'lets-encrypt-2015', 'org-ietf'],
    checked: '2026-12',
    sources: [
      { t: 'RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3', u: 'https://www.rfc-editor.org/rfc/rfc8446', k: 'docs' },
      { t: 'Transport Layer Security — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transport_Layer_Security', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'covid-remote-shift-2020',
    title: 'COVID-19 moves work, school and shopping online',
    year: 2020,
    date: '2020-03',
    era: 'ai',
    summary: 'Lockdowns from March 2020 — including India’s nationwide lockdown from 25 March — pushed offices, classrooms, doctors’ consultations and payments onto the Internet almost overnight. Networks and cloud services largely held up.',
    body: [
      'Video-calling services saw usage multiply many times over within weeks, and Internet traffic jumped sharply as people worked and studied from home. Cloud providers and content-delivery networks scaled up capacity rapidly.',
      'In India, the crisis accelerated UPI payments, online classes, telemedicine and remote work in the IT industry, and the CoWIN platform was used to book and certify COVID-19 vaccinations. It also exposed the digital divide for families without devices or good connectivity.'
    ],
    tags: ['society', 'cloud', 'remote-work'],
    related: ['upi-2016', 'jio-2016'],
    checked: '2026-12',
    sources: [
      { t: 'Remote work — Wikipedia', u: 'https://en.wikipedia.org/wiki/Remote_work', k: 'wiki', unverified: true },
      { t: 'COVID-19 pandemic — Wikipedia', u: 'https://en.wikipedia.org/wiki/COVID-19_pandemic', k: 'wiki', unverified: true },
      { t: 'CoWIN — Wikipedia', u: 'https://en.wikipedia.org/wiki/CoWIN', k: 'wiki' }
    ]
  },
  {
    id: 'chatgpt-2022',
    title: 'ChatGPT brings large language models to the public',
    year: 2022,
    date: '2022-11-30',
    era: 'ai',
    summary: 'OpenAI released ChatGPT on 30 November 2022 as a free research preview. It reportedly reached about 100 million users within two months, making generative AI a mainstream technology.',
    body: [
      'ChatGPT is a **large language model** — a Transformer trained on vast amounts of text to predict the next word — further tuned with human feedback to follow instructions and hold a conversation.',
      'Its success triggered a race among tech companies to build and deploy AI models, a surge in demand for GPUs and data centres, and debates about accuracy ("hallucinations"), copyright, jobs and safety. Indian companies and government programmes have since begun building models for Indian languages.'
    ],
    tags: ['ai', 'machine-learning'],
    related: ['transformer-paper-2017'],
    checked: '2026-12',
    sources: [
      { t: 'ChatGPT — Wikipedia', u: 'https://en.wikipedia.org/wiki/ChatGPT', k: 'wiki', unverified: true },
      { t: 'OpenAI — official site', u: 'https://openai.com', k: 'official', unverified: true },
      { t: 'ChatGPT is released — HISTORY.com', u: 'https://www.history.com/this-day-in-history/november-30/chatgpt-released-openai', k: 'reference' }
    ]
  },
  {
    id: 'dpdp-act-2023',
    title: 'India passes the Digital Personal Data Protection Act',
    year: 2023,
    date: '2023-08',
    era: 'ai',
    summary: 'India’s Digital Personal Data Protection Act, 2023 was enacted on 11 August 2023, creating the country’s first dedicated law on how organisations collect and use personal data.',
    body: [
      'The Act requires organisations ("data fiduciaries") to process personal data for lawful purposes, generally with the person’s consent, gives individuals rights to access, correct and erase their data, and sets up a Data Protection Board with powers to impose large penalties (up to ₹250 crore for failing to keep data secure).',
      'It followed years of debate after the Supreme Court’s 2017 ruling that privacy is a fundamental right. The Digital Personal Data Protection Rules that put the Act into effect were notified in November 2025, with most obligations phased in over 18 months.'
    ],
    tags: ['india', 'privacy', 'law'],
    related: ['gdpr-2018', 'it-act-india-2000', 'aadhaar-2010'],
    checked: '2026-12',
    sources: [
      { t: 'Digital Personal Data Protection Act, 2023 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Digital_Personal_Data_Protection_Act,_2023', k: 'wiki', unverified: true },
      { t: 'Ministry of Electronics and Information Technology', u: 'https://www.meity.gov.in', k: 'gov', unverified: true },
      { t: 'Digital Personal Data Protection Rules, 2025 — PIB Backgrounder', u: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655', k: 'gov' }
    ]
  }
);
