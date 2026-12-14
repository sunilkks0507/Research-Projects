/* data/computing/people-2.js — collection: people (cryptography, distributed systems, databases, hardware pioneers, networking, and Indian computing leaders) */
window.SITE.people.push(
  {
    id: 'leonard-adleman',
    checked: '2026-12',
    title: 'Leonard Adleman',
    role: 'Co-inventor of RSA; pioneer of DNA computing',
    born: '1945',
    summary: 'American computer scientist, the "A" in RSA, who later showed that DNA molecules could be used to solve a computational problem.',
    body: [
      'Adleman’s role in RSA was often to try to break each scheme Rivest and Shamir proposed — until one survived. He later moved to the University of Southern California.',
      'In 1994 he used strands of DNA in a test tube to solve a small instance of a hard routing problem, launching the field of **DNA computing**. He also coined the term "computer virus" in the early 1980s, for his student Fred Cohen’s experiments. He shared the 2002 Turing Award.'
    ],
    tags: ['security', 'cryptography'],
    related: ['rsa-1977', 'ron-rivest', 'adi-shamir'],
    sources: [
      { t: 'Leonard Adleman — Wikipedia', u: 'https://en.wikipedia.org/wiki/Leonard_Adleman', k: 'wiki' },
      { t: 'RSA (cryptosystem) — Wikipedia', u: 'https://en.wikipedia.org/wiki/RSA_(cryptosystem)', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'leslie-lamport',
    checked: '2026-12',
    title: 'Leslie Lamport',
    role: 'Distributed-systems theorist; creator of Paxos and LaTeX',
    born: '1941',
    summary: 'American computer scientist whose work on logical clocks, consensus (Paxos) and Byzantine faults underpins modern distributed databases — and who also created the LaTeX document system.',
    body: [
      'Lamport’s 1978 paper on logical clocks explained how to order events without a shared clock. His **Paxos** algorithm (described in the late 1980s, published 1998) lets a group of servers agree on a value even if some crash; it and its cousin Raft sit inside systems like Google’s Chubby, etcd and many databases.',
      'With Robert Shostak and Marshall Pease he framed the **Byzantine generals problem** — reaching agreement when some participants lie. He also built LaTeX, used for most maths and computer-science papers, and the TLA+ specification language. He received the 2013 Turing Award.'
    ],
    tags: ['distributed-systems', 'theory'],
    related: ['lamport-clocks-1978'],
    sources: [
      { t: 'Leslie Lamport — Wikipedia', u: 'https://en.wikipedia.org/wiki/Leslie_Lamport', k: 'wiki' },
      { t: 'Paxos (computer science) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Paxos_(computer_science)', k: 'wiki' }
    ]
  },
  {
    id: 'edsger-dijkstra',
    checked: '2026-12',
    title: 'Edsger W. Dijkstra',
    role: 'Dutch computer scientist; shortest-path algorithm, structured programming, concurrency',
    born: '1930', died: '2002',
    summary: 'Pioneer of programming as a disciplined science, known for Dijkstra’s shortest-path algorithm, semaphores for concurrency, and the letter "Go To Statement Considered Harmful".',
    body: [
      '**Dijkstra’s algorithm** finds the shortest route in a network — the same family of ideas used by map apps and by link-state routing protocols such as OSPF. He also invented the **semaphore**, a basic tool to stop concurrent programs from corrupting shared data.',
      'His letter against the `goto` statement helped launch **structured programming**. He wrote thousands of hand-written notes ("EWDs") and received the 1972 Turing Award; he later taught at the University of Texas at Austin.'
    ],
    tags: ['algorithms', 'programming', 'concurrency'],
    related: [],
    sources: [
      { t: 'Edsger W. Dijkstra — Wikipedia', u: 'https://en.wikipedia.org/wiki/Edsger_W._Dijkstra', k: 'wiki' },
      { t: 'Dijkstra’s algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'donald-knuth',
    confidence: 'medium', checked: '2026-12',
    title: 'Donald Knuth',
    role: 'Author of The Art of Computer Programming; creator of TeX',
    born: '1938',
    summary: 'Stanford professor emeritus often called the father of the analysis of algorithms, author of the multi-volume The Art of Computer Programming and creator of the TeX typesetting system.',
    body: [
      'Knuth began *The Art of Computer Programming* in the 1960s (Volume 1 appeared in 1968) and is still writing it. It made the rigorous mathematical analysis of algorithms — how their running time grows — a core part of computer science, and he popularised big-O notation in the field.',
      'Unhappy with the typesetting of his books, he created **TeX** (from the late 1970s), still the standard for mathematical documents. He famously sends small cheques to readers who find errors in his books. He received the 1974 Turing Award.'
    ],
    tags: ['algorithms', 'theory', 'typesetting'],
    related: [],
    sources: [
      { t: 'Donald Knuth — Wikipedia', u: 'https://en.wikipedia.org/wiki/Donald_Knuth', k: 'wiki' },
      { t: 'Don Knuth’s home page — Stanford', u: 'https://www-cs-faculty.stanford.edu/~knuth/', k: 'official', unverified: true }
    ]
  },
  {
    id: 'barbara-liskov',
    checked: '2026-12',
    title: 'Barbara Liskov',
    role: 'MIT professor; data abstraction, Liskov substitution principle, fault-tolerant replication',
    born: '1939',
    summary: 'American computer scientist, one of the first women in the US to earn a PhD in computer science, whose work on data abstraction shaped object-oriented programming and whose replication protocols shaped fault-tolerant systems.',
    body: [
      'Her CLU language (1970s) introduced abstract data types and ideas later found in Java, C# and Python. The **Liskov substitution principle** says code written for a type should still work if handed any of its subtypes — one of the "SOLID" design principles taught in interviews.',
      'In distributed systems she co-developed Viewstamped Replication (1988) and, with Miguel Castro, Practical Byzantine Fault Tolerance (1999), influential in later consensus and blockchain systems. She received the 2008 Turing Award.'
    ],
    tags: ['programming', 'distributed-systems', 'oop'],
    related: ['leslie-lamport'],
    sources: [
      { t: 'Barbara Liskov — Wikipedia', u: 'https://en.wikipedia.org/wiki/Barbara_Liskov', k: 'wiki' },
      { t: 'Liskov substitution principle — Wikipedia', u: 'https://en.wikipedia.org/wiki/Liskov_substitution_principle', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'jim-gray',
    confidence: 'medium', checked: '2026-12',
    title: 'Jim Gray',
    role: 'Database and transaction-processing pioneer',
    born: '1944',
    summary: 'American computer scientist who worked out how databases keep data correct when many users update it at once and machines fail — the theory of transactions behind every bank transfer.',
    body: [
      'At IBM, Tandem, Digital and Microsoft Research, Gray developed techniques for **transactions**: groups of changes that either all happen or none do, even if the system crashes halfway. These properties were later summarised as **ACID** (atomicity, consistency, isolation, durability). His book with Andreas Reuter is a classic.',
      'He also pioneered large public scientific databases, such as the Sloan Digital Sky Survey’s. He received the 1998 Turing Award. In January 2007 he disappeared while sailing alone off San Francisco; despite a large search, including crowd-sourced analysis of satellite images, he was never found, and a court declared him legally dead in 2012.'
    ],
    tags: ['databases', 'transactions'],
    related: ['org-ibm', 'org-microsoft', 'michael-stonebraker'],
    sources: [
      { t: 'Jim Gray (computer scientist) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Jim_Gray_(computer_scientist)', k: 'wiki' },
      { t: 'ACID — Wikipedia', u: 'https://en.wikipedia.org/wiki/ACID', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'michael-stonebraker',
    confidence: 'medium', checked: '2026-12',
    title: 'Michael Stonebraker',
    role: 'Creator of Ingres and Postgres; database entrepreneur',
    born: '1943',
    summary: 'American database researcher at UC Berkeley and MIT whose Ingres and Postgres projects proved relational databases practical and led directly to PostgreSQL.',
    body: [
      'In the 1970s, Ingres at Berkeley (alongside IBM’s System R) showed that Codd’s relational model could be built efficiently. Its successor, **Postgres** (from the mid-1980s), added extensible data types and became the open-source PostgreSQL, now one of the most popular databases in the world.',
      'He has founded many companies, including column-store and in-memory databases (Vertica, VoltDB), and argued that "one size does not fit all" in databases. He received the 2014 Turing Award.'
    ],
    tags: ['databases', 'open-source'],
    related: ['edgar-codd', 'jim-gray', 'codd-relational-model-1970'],
    sources: [
      { t: 'Michael Stonebraker — Wikipedia', u: 'https://en.wikipedia.org/wiki/Michael_Stonebraker', k: 'wiki' },
      { t: 'PostgreSQL — Wikipedia', u: 'https://en.wikipedia.org/wiki/PostgreSQL', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'eric-brewer',
    confidence: 'medium', checked: '2026-12',
    title: 'Eric Brewer',
    role: 'Proposer of the CAP theorem; UC Berkeley professor and Google infrastructure leader',
    summary: 'American computer scientist who proposed the CAP conjecture in 2000 — that a distributed data store cannot guarantee consistency, availability and partition tolerance all at once — and later moved to Google to work on cloud infrastructure.',
    body: [
      'Brewer co-founded Inktomi in the mid-1990s, which built search and web-caching systems on clusters of cheap machines. His **CAP** conjecture, presented in a 2000 keynote and proved formally by Seth Gilbert and Nancy Lynch in 2002, became a standard way of explaining trade-offs in systems like Dynamo.',
      'He has also worked on technology for developing regions, including long-distance Wi-Fi links used for rural eye-care networks in southern India. These networks were built by his TIER research group at UC Berkeley.'
    ],
    tags: ['distributed-systems', 'cloud'],
    related: ['dynamo-paper-2007', 'kubernetes-2014'],
    sources: [
      { t: 'Eric Brewer (scientist) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Eric_Brewer_(scientist)', k: 'wiki', unverified: true },
      { t: 'CAP theorem — Wikipedia', u: 'https://en.wikipedia.org/wiki/CAP_theorem', k: 'wiki', unverified: true },
      { t: 'Gilbert & Lynch, Brewer’s conjecture and the feasibility of consistent, available, partition-tolerant web services (2002)', u: 'https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf', k: 'paper' },
      { t: 'UC Berkeley press release on rural eye-care WiFi network (2006)', u: 'https://www.berkeley.edu/news/media/releases/2006/06/06_telemedicine.shtml', k: 'news' }
    ]
  },
  {
    id: 'jeff-dean-sanjay-ghemawat',
    confidence: 'medium', checked: '2026-12',
    title: 'Jeff Dean and Sanjay Ghemawat',
    role: 'Google engineers behind MapReduce, Bigtable, Spanner and much of Google’s infrastructure',
    summary: 'A famously productive pair of Google engineers who, working side by side since joining in 1999, designed MapReduce, Bigtable and other systems that taught the industry how to compute at planet scale.',
    body: [
      'Dean and Ghemawat co-wrote the MapReduce paper (2004) and were co-authors of the Google File System (Ghemawat) and Bigtable papers, and later worked on Spanner, a globally distributed database. They are known for pair programming — writing code together at one screen.',
      'Dean went on to co-found the Google Brain deep-learning team and to lead work on TensorFlow and Google’s AI research. Together they received the 2012 ACM–Infosys Foundation Award in the Computing Sciences — a prize funded by the Indian IT company Infosys.'
    ],
    tags: ['distributed-systems', 'big-data', 'ai'],
    related: ['gfs-mapreduce-papers-2004', 'bigtable-paper-2006', 'org-google'],
    sources: [
      { t: 'Jeff Dean — Wikipedia', u: 'https://en.wikipedia.org/wiki/Jeff_Dean', k: 'wiki' },
      { t: 'Sanjay Ghemawat — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sanjay_Ghemawat', k: 'wiki' },
      { t: 'ACM, Infosys Foundation honor Google developers (2013 press release)', u: 'https://www.acm.org/media-center/2013/march/acm-infosys-foundation-honor-google-developers-for-innovations-that-boost-online-search-capabilities', k: 'official' }
    ]
  },
  {
    id: 'margaret-hamilton',
    checked: '2026-12',
    title: 'Margaret Hamilton',
    role: 'Led the Apollo on-board flight software team; software-engineering pioneer',
    born: '1936', died: '2026',
    summary: 'American computer scientist who led the MIT team that wrote the on-board flight software for NASA’s Apollo missions, and who championed the term "software engineering".',
    body: [
      'At the MIT Instrumentation Laboratory, Hamilton directed the software engineering division building the Apollo Guidance Computer’s programs. During the Apollo 11 landing in 1969 the computer raised "1202" and "1201" overload alarms; its priority-based design dropped low-priority work and kept the critical landing tasks running.',
      'She pushed for software to be treated as rigorous engineering, with careful error handling and testing. A famous photo shows her beside a stack of printed Apollo code as tall as she was. She received the US Presidential Medal of Freedom in 2016, and died in 2026, aged 90.'
    ],
    tags: ['software-engineering', 'space', 'reliability'],
    related: [],
    sources: [
      { t: 'Margaret Hamilton (software engineer) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)', k: 'wiki' },
      { t: 'Apollo Guidance Computer — Wikipedia', u: 'https://en.wikipedia.org/wiki/Apollo_Guidance_Computer', k: 'wiki', unverified: true },
      { t: 'Margaret Hamilton, who led a software team for NASA’s Apollo program, dies at 90 — AP via ABC News', u: 'https://abcnews.com/amp/Technology/wireStory/margaret-hamilton-led-software-team-nasas-apollo-program-137110168', k: 'news' }
    ]
  },
  {
    id: 'ada-lovelace',
    checked: '2026-12',
    title: 'Ada Lovelace',
    role: 'Mathematician; wrote the first published algorithm for a computing machine',
    born: '1815', died: '1852',
    summary: 'English mathematician, daughter of the poet Lord Byron, whose 1843 notes on Babbage’s Analytical Engine included a method for computing Bernoulli numbers and foresaw computers manipulating music and symbols.',
    body: [
      'Lovelace was taught mathematics from childhood and became a friend and correspondent of Charles Babbage. Translating an Italian engineer’s article about the Analytical Engine, she added long notes of her own, labelled A to G.',
      'Historians debate how much of the maths was hers versus Babbage’s, but her vision of a general-purpose machine was distinctive. The Ada programming language (1980) is named after her, and Ada Lovelace Day celebrates women in science and technology.'
    ],
    tags: ['programming', 'history', 'women-in-computing'],
    related: ['lovelace-notes-1843', 'charles-babbage'],
    sources: [
      { t: 'Ada Lovelace — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ada_Lovelace', k: 'wiki' }
    ]
  },
  {
    id: 'charles-babbage',
    confidence: 'medium', checked: '2026-12',
    title: 'Charles Babbage',
    role: 'Mathematician and inventor; designer of the Difference and Analytical Engines',
    born: '1791', died: '1871',
    summary: 'English mathematician who designed mechanical calculating engines in the 19th century, including the programmable Analytical Engine — the first design for a general-purpose computer.',
    body: [
      'Babbage was angered by errors in hand-calculated mathematical tables and designed the Difference Engine to compute them mechanically. He then designed the far more ambitious Analytical Engine, programmable with punched cards.',
      'Neither machine was completed in his lifetime. In 1991 London’s Science Museum built a Difference Engine No. 2 from his drawings, and it worked — showing his designs were sound.'
    ],
    tags: ['hardware', 'history'],
    related: ['babbage-analytical-engine-1837', 'ada-lovelace'],
    sources: [
      { t: 'Charles Babbage — Wikipedia', u: 'https://en.wikipedia.org/wiki/Charles_Babbage', k: 'wiki', unverified: true },
      { t: 'Difference engine — Wikipedia', u: 'https://en.wikipedia.org/wiki/Difference_engine', k: 'wiki', unverified: true },
      { t: 'Difference Engine No. 2 — Science Museum Group collection', u: 'https://collection.sciencemuseumgroup.org.uk/objects/co526657/difference-engine-no-2', k: 'official' }
    ]
  },
  {
    id: 'jack-kilby',
    checked: '2026-12',
    title: 'Jack Kilby',
    role: 'Texas Instruments engineer; co-inventor of the integrated circuit',
    born: '1923', died: '2005',
    summary: 'American electrical engineer who demonstrated the first integrated circuit at Texas Instruments in 1958 and won the 2000 Nobel Prize in Physics for it.',
    body: [
      'Newly hired at TI in 1958, Kilby used the quiet summer holiday period to show that all parts of a circuit could be made from one piece of semiconductor (germanium in his first device).',
      'He also co-invented the handheld electronic calculator at TI in the 1960s. Robert Noyce’s silicon version is generally credited as the practical form that went into mass production.'
    ],
    tags: ['hardware', 'semiconductors'],
    related: ['integrated-circuit-1958', 'robert-noyce'],
    sources: [
      { t: 'Jack Kilby — Wikipedia', u: 'https://en.wikipedia.org/wiki/Jack_Kilby', k: 'wiki' },
      { t: 'Invention of the integrated circuit — Wikipedia', u: 'https://en.wikipedia.org/wiki/Invention_of_the_integrated_circuit', k: 'wiki' }
    ]
  },
  {
    id: 'robert-noyce',
    checked: '2026-12',
    title: 'Robert Noyce',
    role: 'Co-inventor of the integrated circuit; co-founder of Fairchild Semiconductor and Intel',
    born: '1927', died: '1990',
    summary: 'American physicist nicknamed the "Mayor of Silicon Valley", who co-invented the silicon integrated circuit and co-founded Fairchild Semiconductor (1957) and Intel (1968).',
    body: [
      'Noyce was one of the "traitorous eight" engineers who left William Shockley’s company to found Fairchild Semiconductor. There, in 1959, he devised a planar integrated circuit in silicon that could be mass-produced.',
      'In 1968 he and Gordon Moore founded Intel. His informal, flat management style influenced Silicon Valley culture.'
    ],
    tags: ['hardware', 'semiconductors', 'business'],
    related: ['integrated-circuit-1958', 'gordon-moore', 'jack-kilby', 'org-intel'],
    sources: [
      { t: 'Robert Noyce — Wikipedia', u: 'https://en.wikipedia.org/wiki/Robert_Noyce', k: 'wiki' },
      { t: 'Fairchild Semiconductor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Fairchild_Semiconductor', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'gordon-moore',
    confidence: 'medium', checked: '2026-12',
    title: 'Gordon Moore',
    role: 'Co-founder of Intel; author of Moore’s law',
    born: '1929', died: '2023',
    summary: 'American chemist and engineer who co-founded Fairchild Semiconductor and Intel, and whose 1965 prediction about chip complexity became known as Moore’s law.',
    body: [
      'Moore’s 1965 article predicted that the number of components on a chip would keep doubling at a steady pace; a later revision to about every two years held remarkably well for decades and guided the industry’s plans.',
      'He became Intel’s president in 1975 and was its chief executive until 1987, and later created the Gordon and Betty Moore Foundation, a major funder of science and environmental conservation.'
    ],
    tags: ['hardware', 'semiconductors', 'business'],
    related: ['moores-law-1965', 'robert-noyce', 'org-intel'],
    sources: [
      { t: 'Gordon Moore — Wikipedia', u: 'https://en.wikipedia.org/wiki/Gordon_Moore', k: 'wiki' },
      { t: 'Moore’s law — Wikipedia', u: 'https://en.wikipedia.org/wiki/Moore%27s_law', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'bob-taylor',
    confidence: 'medium', checked: '2026-12',
    title: 'Bob Taylor',
    role: 'ARPA research director who launched the ARPANET; head of Xerox PARC’s Computer Science Lab',
    born: '1932', died: '2017',
    summary: 'American research manager who, as head of ARPA’s computing office, started the ARPANET project in 1966, then built the Xerox PARC lab that created the Alto personal computer and Ethernet.',
    body: [
      'Taylor, who directed ARPA’s Information Processing Techniques Office from 1966, persuaded his superiors to fund a network linking the computers of ARPA-funded research groups, and shepherded the ARPANET project until 1969.',
      'At Xerox PARC from 1970 he assembled a team that built the **Alto** (a personal computer with a mouse and graphical interface), Ethernet and the laser printer — ideas later popularised by Apple and Microsoft. In 1983 he founded Digital’s Systems Research Center, which he ran until 1996.'
    ],
    tags: ['arpanet', 'research-management', 'hci'],
    related: ['larry-roberts', 'jcr-licklider', 'licklider-ipto-1962', 'org-xerox-parc'],
    sources: [
      { t: 'Robert Taylor (computer scientist) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Robert_Taylor_(computer_scientist)', k: 'wiki' },
      { t: 'PARC (company) — Wikipedia', u: 'https://en.wikipedia.org/wiki/PARC_(company)', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'radia-perlman',
    checked: '2026-12',
    title: 'Radia Perlman',
    role: 'Network engineer; inventor of the Spanning Tree Protocol',
    born: '1951',
    summary: 'American network engineer who invented the Spanning Tree Protocol at Digital Equipment Corporation in the mid-1980s, letting Ethernet networks have backup links without packets looping forever.',
    body: [
      'If switches are connected in a loop, a broadcast can circle endlessly and melt the network. **Spanning Tree** has the switches agree on a loop-free tree of active links and switch on spare links only when needed. She summed it up in a short poem, "Algorhyme".',
      'She also made routing protocols robust (her work fed into IS-IS), and designed TRILL. She is often called the "Mother of the Internet", a label she has said she dislikes.'
    ],
    tags: ['networking', 'lan', 'routing', 'women-in-computing'],
    related: ['bob-metcalfe'],
    sources: [
      { t: 'Radia Perlman — Wikipedia', u: 'https://en.wikipedia.org/wiki/Radia_Perlman', k: 'wiki' },
      { t: 'Spanning Tree Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/Spanning_Tree_Protocol', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'van-jacobson',
    confidence: 'medium', checked: '2026-12',
    title: 'Van Jacobson',
    role: 'TCP congestion control designer; co-author of traceroute and tcpdump',
    born: '1950',
    summary: 'American network researcher whose 1988 congestion-control algorithms saved the Internet from gridlock, and who co-wrote everyday diagnostic tools such as traceroute and tcpdump.',
    body: [
      'At Lawrence Berkeley Laboratory, Jacobson diagnosed the Internet’s 1986 congestion collapses and added slow start and congestion avoidance to TCP. He also designed TCP/IP header compression for slow serial links (RFC 1144).',
      '`traceroute` shows the path packets take; `tcpdump` captures them for inspection — both still standard tools. He later worked on content-centric networking at PARC and contributed to Google’s BBR congestion-control algorithm.'
    ],
    tags: ['networking', 'tcp-ip', 'performance'],
    related: ['tcp-congestion-control-1988'],
    sources: [
      { t: 'Van Jacobson — Wikipedia', u: 'https://en.wikipedia.org/wiki/Van_Jacobson', k: 'wiki' },
      { t: 'TCP congestion control — Wikipedia', u: 'https://en.wikipedia.org/wiki/TCP_congestion_control', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'satoshi-nakamoto',
    confidence: 'medium', checked: '2026-12',
    title: 'Satoshi Nakamoto',
    role: 'Pseudonymous creator of Bitcoin (identity unknown)',
    summary: 'The name used by the unknown person or group who published the Bitcoin white paper in 2008, launched the network in 2009 and stepped away around 2010–11. Their real identity has never been established.',
    body: [
      'Satoshi wrote the original Bitcoin software, mined the first block (the "genesis block", January 2009) and discussed the design on mailing lists and forums. Around 2010–11 they handed control of the project to other developers and stopped communicating publicly.',
      'Many people have been named in the press as possible Satoshis, and some have claimed the title, but none has been proven; in March 2024 the High Court in London ruled that the most prominent claimant, Australian computer scientist Craig Wright, was not Satoshi. Coins believed to have been mined by Satoshi — often estimated at around a million bitcoins — have essentially never moved.'
    ],
    tags: ['blockchain', 'cryptography'],
    related: ['bitcoin-whitepaper-2008'],
    sources: [
      { t: 'Satoshi Nakamoto — Wikipedia', u: 'https://en.wikipedia.org/wiki/Satoshi_Nakamoto', k: 'wiki', unverified: true },
      { t: 'Bitcoin white paper', u: 'https://bitcoin.org/bitcoin.pdf', k: 'paper', unverified: true },
      { t: 'Bitcoin identity trial concludes Dr Craig Wright is not the creator of Bitcoin — Morgan Lewis', u: 'https://www.morganlewis.com/pubs/2024/05/bitcoin-identity-trial-concludes-dr-craig-wright-is-not-the-creator-of-bitcoin', k: 'news' },
      { t: 'The Bitcoin genesis block: how it all started — Decrypt', u: 'https://decrypt.co/resources/the-bitcoin-genesis-block-how-it-all-started', k: 'news' }
    ]
  },
  {
    id: 'nandan-nilekani',
    confidence: 'medium', checked: '2026-12',
    title: 'Nandan Nilekani',
    role: 'Infosys co-founder; founding chairman of UIDAI (Aadhaar); India Stack advocate',
    born: '1955',
    summary: 'Indian technology entrepreneur who co-founded Infosys, led the creation of Aadhaar as UIDAI’s first chairman (2009–2014), and became the best-known champion of India’s digital public infrastructure.',
    body: [
      'An IIT Bombay graduate, Nilekani was one of the seven founders of Infosys in 1981 and served as its CEO from 2002 to 2007. In 2009 the government appointed him to head the new Unique Identification Authority of India with cabinet rank, and by 2014 his team had enrolled about 600 million people in Aadhaar.',
      'He returned to Infosys as non-executive chairman in 2017. He has argued for open, interoperable "public digital rails" — Aadhaar, UPI, DigiLocker, Account Aggregators — on which private companies can build, and wrote the book *Imagining India*.'
    ],
    tags: ['india', 'dpi', 'business'],
    related: ['aadhaar-2010', 'digital-india-stack-2015', 'narayana-murthy'],
    sources: [
      { t: 'Nandan Nilekani — Wikipedia', u: 'https://en.wikipedia.org/wiki/Nandan_Nilekani', k: 'wiki' },
      { t: 'Aadhaar — Wikipedia', u: 'https://en.wikipedia.org/wiki/Aadhaar', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'vinod-dham',
    confidence: 'medium', checked: '2026-12',
    title: 'Vinod Dham',
    role: 'Engineer who led Intel’s Pentium processor development; venture investor',
    summary: 'Indian-American engineer often called the "Father of the Pentium" for leading the team that developed Intel’s Pentium processor in the early 1990s; he later became a venture capitalist investing in Indian start-ups.',
    body: [
      'Born in Pune, Dham took an engineering degree in India and moved to the US in the 1970s, earning a master’s at the University of Cincinnati. At Intel he rose to head the microprocessor group and led the development of the **Pentium**, the chip that powered a generation of Windows PCs.',
      'He then became chief operating officer of NexGen, whose technology AMD acquired and used in its K6 processor, and later led Silicon Spice (sold to Broadcom in 2000) before co-founding venture funds focused on India-linked technology companies.'
    ],
    tags: ['india', 'hardware', 'semiconductors'],
    related: ['org-intel'],
    sources: [
      { t: 'Vinod Dham — Wikipedia', u: 'https://en.wikipedia.org/wiki/Vinod_Dham', k: 'wiki' },
      { t: 'Pentium — Wikipedia', u: 'https://en.wikipedia.org/wiki/Pentium', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'raj-reddy',
    confidence: 'medium', checked: '2026-12',
    title: 'Raj Reddy',
    role: 'AI and robotics pioneer at Carnegie Mellon; Turing Award winner',
    born: '1937',
    summary: 'Indian-American computer scientist, born in Andhra Pradesh, who pioneered speech recognition and large AI systems at Carnegie Mellon University and became the first person of Asian origin to win the Turing Award (1994).',
    body: [
      'After engineering studies in India and doctoral work in the US, Reddy joined Carnegie Mellon, where his groups built early continuous-speech-recognition systems. He was the founding director of CMU’s Robotics Institute (1979) and dean of its School of Computer Science (1991–1999).',
      'He shared the 1994 Turing Award with Edward Feigenbaum. He has long worked on technology for people in developing countries and has been closely involved with Indian institutions such as IIIT Hyderabad and Rajiv Gandhi University of Knowledge Technologies.'
    ],
    tags: ['india', 'ai', 'robotics'],
    related: [],
    sources: [
      { t: 'Raj Reddy — Wikipedia', u: 'https://en.wikipedia.org/wiki/Raj_Reddy', k: 'wiki' },
      { t: 'A.M. Turing Award — ACM', u: 'https://amturing.acm.org', k: 'official' }
    ]
  },
  {
    id: 'fc-kohli',
    confidence: 'medium', checked: '2026-12',
    title: 'F. C. Kohli',
    role: 'First CEO of Tata Consultancy Services; "father of the Indian software industry"',
    born: '1924', died: '2020',
    summary: 'Faqir Chand Kohli led Tata Consultancy Services from its early years, built it into India’s first large software-services company, and is widely called the father of the Indian IT industry.',
    body: [
      'Born in Peshawar in 1924, Kohli trained as an electrical engineer and worked in the Tata group’s power business before joining the newly formed TCS in 1969 at the request of J. R. D. Tata.',
      'He pushed TCS to win overseas software contracts at a time when importing computers into India was difficult, and championed industry–academia links and computer-based adult literacy. He received the Padma Bhushan in 2002. TCS is today one of India’s most valuable companies.'
    ],
    tags: ['india', 'it-services', 'business'],
    related: ['narayana-murthy'],
    sources: [
      { t: 'F. C. Kohli — Wikipedia', u: 'https://en.wikipedia.org/wiki/F._C._Kohli', k: 'wiki' },
      { t: 'Tata Consultancy Services — Wikipedia', u: 'https://en.wikipedia.org/wiki/Tata_Consultancy_Services', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'narayana-murthy',
    confidence: 'medium', checked: '2026-12',
    title: 'N. R. Narayana Murthy',
    role: 'Co-founder of Infosys',
    born: '1946',
    summary: 'Indian entrepreneur who co-founded Infosys in 1981 with six colleagues and about ₹10,000 of seed money, and led it to become a global IT-services company that popularised the offshore delivery model.',
    body: [
      'Murthy, who took a master’s degree at IIT Kanpur, worked for other companies before starting Infosys; the company soon moved its base to Bangalore. He was CEO from 1981 until 2002, when Nandan Nilekani succeeded him, and later chairman.',
      'Infosys became one of the first Indian companies listed on the US NASDAQ exchange (1999) and was known for sharing wealth with employees through stock options and for corporate-governance standards. Its success helped make Bengaluru India’s IT capital.'
    ],
    tags: ['india', 'it-services', 'business'],
    related: ['nandan-nilekani', 'fc-kohli'],
    sources: [
      { t: 'N. R. Narayana Murthy — Wikipedia', u: 'https://en.wikipedia.org/wiki/N._R._Narayana_Murthy', k: 'wiki' },
      { t: 'Infosys — Wikipedia', u: 'https://en.wikipedia.org/wiki/Infosys', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'bk-syngal',
    checked: '2026-12',
    title: 'B. K. Syngal',
    role: 'Head of VSNL when it launched public Internet access in India (1995)',
    died: '2022',
    summary: 'Brijendra Kumar Syngal led the state-owned international telecom company VSNL from 1991 to 1998, when it launched India’s first public Internet service on 15 August 1995; he is often called a father of the Internet in India.',
    body: [
      'As chairman and managing director of Videsh Sanchar Nigam Limited, Syngal pushed for Internet access to be offered to ordinary Indians, not just research institutions. VSNL’s dial-up Gateway Internet Access Service (GIAS) started in five cities — Delhi, Bombay (Mumbai), Calcutta (Kolkata), Madras (Chennai) and Pune — and expanded from there.',
      'Early service was expensive and slow by today’s standards — Syngal’s own memoir, *The Telecom Man*, admits the launch was bumpy — but the 1995 launch is the starting point of the consumer Internet in India. He died in July 2022.'
    ],
    tags: ['india', 'internet', 'telecom'],
    related: ['vsnl-internet-india-1995'],
    sources: [
      { t: 'B. K. Syngal — Wikipedia', u: 'https://en.wikipedia.org/wiki/B._K._Syngal', k: 'wiki' },
      { t: 'Internet in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_in_India', k: 'wiki', unverified: true },
      { t: 'Tata Communications (formerly VSNL) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Tata_Communications', k: 'wiki' }
    ]
  }
);
