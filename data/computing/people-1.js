/* data/computing/people-1.js — collection: people (theory pioneers, ARPANET and Internet builders, Unix, databases, Web, open source, cryptography) */
window.SITE.people.push(
  {
    id: 'alan-turing',
    checked: '2026-12',
    title: 'Alan Turing',
    role: 'Mathematician; founder of theoretical computer science and AI',
    born: '1912', died: '1954',
    summary: 'British mathematician who defined what it means for something to be computable, helped break German codes in the Second World War, and asked whether machines can think.',
    body: [
      'In 1936 Turing described the **Turing machine**, a simple abstract device that captures what any algorithm can do, and showed some problems (like deciding whether any program halts) can never be solved by computation. His "universal machine" is the theoretical blueprint of the stored-program computer.',
      'During the war he worked at Bletchley Park, where he led work on breaking the German Enigma cipher, including the design of the electromechanical "bombe". Afterwards he worked on early computers in Britain and proposed the **Turing test** (1950) for machine intelligence.',
      'In 1952 he was prosecuted for homosexuality, then a crime in Britain, and he died in 1954. The UK government apologised in 2009, he received a posthumous pardon in 2013, and he appears on the Bank of England polymer £50 note issued in 2021. The ACM’s highest award, the Turing Award, is named after him.'
    ],
    tags: ['theory', 'ai', 'cryptography'],
    related: ['turing-computable-numbers-1936', 'org-acm'],
    sources: [
      { t: 'Alan Turing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Alan_Turing', k: 'wiki' },
      { t: 'Turing machine — Wikipedia', u: 'https://en.wikipedia.org/wiki/Turing_machine', k: 'wiki', unverified: true },
      { t: 'Royal pardon for WW2 code-breaker Dr Alan Turing — GOV.UK', u: 'https://www.gov.uk/government/news/royal-pardon-for-ww2-code-breaker-dr-alan-turing', k: 'gov' },
      { t: 'The new £50 note unveiled — Bank of England', u: 'https://www.bankofengland.co.uk/news/2021/march/the-new-50-note-unveiled', k: 'official' }
    ]
  },
  {
    id: 'john-von-neumann',
    checked: '2026-12',
    title: 'John von Neumann',
    role: 'Mathematician who described the stored-program computer architecture',
    born: '1903', died: '1957',
    summary: 'Hungarian-American polymath whose 1945 EDVAC report described the computer design — processor plus one memory holding both program and data — that almost all computers still follow.',
    body: [
      'Von Neumann made major contributions to mathematics, quantum mechanics, game theory and the Manhattan Project. Consulting on ENIAC’s successor, he wrote the "First Draft of a Report on the EDVAC" (1945), which spread the stored-program idea worldwide.',
      'The phrase **von Neumann architecture** honours him, although ENIAC’s designers Eckert and Mauchly, and Turing’s earlier theory, deserve shared credit. He also led the IAS computer project at Princeton, whose design was copied by many early machines.'
    ],
    tags: ['hardware', 'architecture', 'theory'],
    related: ['edvac-report-1945', 'eniac-1946'],
    sources: [
      { t: 'John von Neumann — Wikipedia', u: 'https://en.wikipedia.org/wiki/John_von_Neumann', k: 'wiki', unverified: true },
      { t: 'Von Neumann architecture — Wikipedia', u: 'https://en.wikipedia.org/wiki/Von_Neumann_architecture', k: 'wiki', unverified: true },
      { t: 'IAS machine — Wikipedia', u: 'https://en.wikipedia.org/wiki/IAS_machine', k: 'wiki' },
      { t: 'John Louis von Neumann — IEEE Computer Society', u: 'https://history.computer.org/von-neumann.html', k: 'reference' }
    ]
  },
  {
    id: 'claude-shannon',
    confidence: 'medium', checked: '2026-12',
    title: 'Claude Shannon',
    role: 'Father of information theory',
    born: '1916', died: '2001',
    summary: 'American mathematician and engineer at Bell Labs and MIT who showed that switching circuits can do Boolean logic and founded information theory, the maths behind all digital communication.',
    body: [
      'His 1937 master’s thesis at MIT showed that relay circuits could implement Boolean algebra — the basis of digital circuit design. His 1948 paper "A Mathematical Theory of Communication" introduced the bit as a unit of information and the idea of channel capacity.',
      'Shannon was also famously playful: around 1950 he built Theseus, a relay-controlled mechanical mouse that learned its way through a maze.'
    ],
    tags: ['theory', 'information-theory'],
    related: ['shannon-information-theory-1948', 'org-bell-labs'],
    sources: [
      { t: 'Claude Shannon — Wikipedia', u: 'https://en.wikipedia.org/wiki/Claude_Shannon', k: 'wiki' },
      { t: 'Information theory — Wikipedia', u: 'https://en.wikipedia.org/wiki/Information_theory', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'grace-hopper',
    checked: '2026-12',
    title: 'Grace Hopper',
    role: 'Computer pioneer and US Navy rear admiral; compiler and COBOL pioneer',
    born: '1906', died: '1992',
    summary: 'Programmer of the Harvard Mark I who built one of the first compilers and pushed for English-like programming languages, strongly influencing COBOL.',
    body: [
      'Hopper joined the US Navy Reserve in the Second World War and programmed the Harvard Mark I. At Remington Rand (UNIVAC) she led the team that built the A-0 compiler (around 1952) and FLOW-MATIC, a language using English words for business data processing.',
      'FLOW-MATIC was a major input to **COBOL** (1959). She popularised the story of a moth found in a relay of the Harvard Mark II, taped into the logbook as the "first actual case of bug being found". She retired from the Navy in August 1986 as a rear admiral, then the oldest commissioned officer in the US Navy.'
    ],
    tags: ['programming', 'languages', 'compilers'],
    related: ['hopper-compiler-1952'],
    sources: [
      { t: 'Grace Hopper — Wikipedia', u: 'https://en.wikipedia.org/wiki/Grace_Hopper', k: 'wiki' },
      { t: 'COBOL — Wikipedia', u: 'https://en.wikipedia.org/wiki/COBOL', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'jcr-licklider',
    checked: '2026-12',
    title: 'J. C. R. Licklider',
    role: 'Psychologist and ARPA research director; visionary of interactive, networked computing',
    born: '1915', died: '1990',
    summary: 'Known as "Lick", he imagined computers as interactive partners linked in a global network and, as ARPA’s first IPTO director, funded the research community that built it.',
    body: [
      'Licklider’s 1960 essay "Man-Computer Symbiosis" and his 1962–63 memos on an "Intergalactic Computer Network" set out a vision of people working interactively with shared computers and information.',
      'As director of ARPA’s Information Processing Techniques Office from 1962, he funded time-sharing and interactive-computing research at universities and companies. The people and ideas he backed led directly to the ARPANET. With Bob Taylor he wrote "The Computer as a Communication Device" (1968).'
    ],
    tags: ['arpanet', 'vision', 'hci'],
    related: ['licklider-symbiosis-1960', 'licklider-ipto-1962', 'bob-taylor', 'org-darpa'],
    sources: [
      { t: 'J. C. R. Licklider — Wikipedia', u: 'https://en.wikipedia.org/wiki/J._C._R._Licklider', k: 'wiki' },
      { t: 'Information Processing Techniques Office — Wikipedia', u: 'https://en.wikipedia.org/wiki/Information_Processing_Techniques_Office', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'paul-baran',
    checked: '2026-12',
    title: 'Paul Baran',
    role: 'RAND engineer; co-inventor of packet switching',
    born: '1926', died: '2011',
    summary: 'Polish-born American engineer (born in Grodno, now in Belarus) who, at the RAND Corporation in the early 1960s, designed a survivable distributed network that broke messages into blocks — one of the two independent inventions of packet switching.',
    body: [
      'Baran’s 1964 series "On Distributed Communications" showed that a mesh of modestly reliable links, with messages split into small "message blocks" routed independently, could survive heavy damage far better than a centralised network.',
      'AT&T rejected the idea, but it informed ARPANET planners. Baran later founded several companies, including ones working on cable modems and wireless technology.'
    ],
    tags: ['packet-switching', 'networking'],
    related: ['baran-distributed-communications-1964', 'donald-davies'],
    sources: [
      { t: 'Paul Baran — Wikipedia', u: 'https://en.wikipedia.org/wiki/Paul_Baran', k: 'wiki' },
      { t: 'Packet switching — Wikipedia', u: 'https://en.wikipedia.org/wiki/Packet_switching', k: 'wiki' }
    ]
  },
  {
    id: 'donald-davies',
    checked: '2026-12',
    title: 'Donald Davies',
    role: 'NPL computer scientist who coined "packet switching"',
    born: '1924', died: '2000',
    summary: 'Welsh computer scientist at Britain’s National Physical Laboratory who independently invented packet switching in 1965, named the "packet", and built one of the first packet-switched networks.',
    body: [
      'Davies had earlier worked with Turing on the Pilot ACE computer. In 1965 he realised that chopping data into short packets would let bursty computer traffic share lines efficiently, proposed a national packet-switched data network in 1965–66, and presented the idea publicly in the late 1960s.',
      'His team’s local NPL network at Teddington became operational in early 1970 and pioneered ideas later used in the Internet. ARPANET designers adopted his term "packet".'
    ],
    tags: ['packet-switching', 'networking', 'uk'],
    related: ['davies-packet-switching-1965', 'paul-baran'],
    sources: [
      { t: 'Donald Davies — Wikipedia', u: 'https://en.wikipedia.org/wiki/Donald_Davies', k: 'wiki' },
      { t: 'NPL network — Wikipedia', u: 'https://en.wikipedia.org/wiki/NPL_network', k: 'wiki' }
    ]
  },
  {
    id: 'leonard-kleinrock',
    checked: '2026-12',
    title: 'Leonard Kleinrock',
    role: 'UCLA professor; queueing theory of networks; first ARPANET node',
    born: '1934',
    summary: 'American computer scientist whose mathematical work on queues helped show packet networks would perform well, and whose UCLA lab hosted the first ARPANET node and sent its first message in 1969.',
    body: [
      'Kleinrock’s early-1960s PhD work at MIT used **queueing theory** — the maths of waiting lines — to model how messages flow through a network of switches. It gave a theoretical basis for packet-switched network design.',
      'At UCLA his Network Measurement Center received the first IMP in 1969, and his student Charley Kline sent the first host-to-host message to SRI on 29 October 1969. He received the US National Medal of Science in 2007.'
    ],
    tags: ['arpanet', 'networking', 'theory'],
    related: ['arpanet-first-message-1969', 'larry-roberts'],
    sources: [
      { t: 'Leonard Kleinrock — Wikipedia', u: 'https://en.wikipedia.org/wiki/Leonard_Kleinrock', k: 'wiki' },
      { t: 'ARPANET — Wikipedia', u: 'https://en.wikipedia.org/wiki/ARPANET', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'larry-roberts',
    confidence: 'medium', checked: '2026-12',
    title: 'Larry Roberts',
    role: 'ARPANET program manager and chief architect',
    born: '1937', died: '2018',
    summary: 'MIT Lincoln Lab researcher recruited to ARPA in the mid-1960s, where he planned and managed the ARPANET, choosing packet switching and the IMP design built by BBN.',
    body: [
      'Lawrence G. Roberts had earlier worked, with ARPA support, on experiments in linking distant computers. At ARPA’s IPTO he wrote the ARPANET plan and requested bids; BBN won the contract to build the IMPs.',
      'He later led IPTO and, in 1973, left ARPA to found Telenet (as its founding president), one of the first commercial packet-switched networks. He is often listed with Kleinrock, Cerf and Kahn among the "fathers of the Internet".'
    ],
    tags: ['arpanet', 'networking'],
    related: ['arpanet-first-message-1969', 'licklider-ipto-1962', 'bob-taylor', 'org-bbn'],
    sources: [
      { t: 'ARPANET — Wikipedia', u: 'https://en.wikipedia.org/wiki/ARPANET', k: 'wiki', unverified: true },
      { t: 'Internet Hall of Fame', u: 'https://www.internethalloffame.org', k: 'reference', unverified: true },
      { t: 'Larry Roberts (computer scientist) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Larry_Roberts_(computer_scientist)', k: 'wiki' },
      { t: 'Larry Roberts — Computer History Museum', u: 'https://computerhistory.org/profile/larry-roberts/', k: 'reference' }
    ]
  },
  {
    id: 'vint-cerf',
    checked: '2026-12',
    title: 'Vint Cerf',
    role: 'Co-designer of TCP/IP; "a father of the Internet"',
    born: '1943',
    summary: 'American computer scientist who, with Bob Kahn, designed the TCP/IP protocols that tie the world’s networks into one Internet. He later spent about 21 years as Google’s "Chief Internet Evangelist", retiring in mid-2026.',
    body: [
      'As a UCLA graduate student Cerf worked on ARPANET host software. At Stanford and then DARPA he co-designed TCP with Bob Kahn (their 1974 paper) and led its development through the 1983 switchover.',
      'He later developed MCI Mail, one of the first commercial email services, was a founder and president of the Internet Society, chaired ICANN’s board, and joined Google in 2005, retiring from the company in mid-2026. Cerf and Kahn received the 2004 Turing Award and, in 2005, the US Presidential Medal of Freedom.'
    ],
    tags: ['tcp-ip', 'networking', 'internet'],
    related: ['bob-kahn', 'tcp-paper-1974', 'tcpip-flag-day-1983', 'org-isoc', 'org-icann'],
    sources: [
      { t: 'Vint Cerf — Wikipedia', u: 'https://en.wikipedia.org/wiki/Vint_Cerf', k: 'wiki' },
      { t: 'Internet protocol suite — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_protocol_suite', k: 'wiki', unverified: true },
      { t: 'Vinton G. Cerf and Robert E. Kahn — Presidential Medal of Freedom (White House archive)', u: 'https://georgewbush-whitehouse.archives.gov/government/text/cerf-kahn-bio.html', k: 'gov' },
      { t: 'The father of the internet is finally retiring — TechCrunch', u: 'https://techcrunch.com/2026/06/30/the-father-of-the-internet-is-finally-retiring/', k: 'news' }
    ]
  },
  {
    id: 'bob-kahn',
    checked: '2026-12',
    title: 'Bob Kahn',
    role: 'Co-designer of TCP/IP; ARPANET engineer',
    born: '1938',
    summary: 'American engineer who helped design the ARPANET’s IMPs at BBN and, at DARPA, co-invented TCP/IP with Vint Cerf so that radio, satellite and wired packet networks could interconnect.',
    body: [
      'At BBN Kahn worked on the IMP design and helped organise the 1972 public ARPANET demonstration that convinced many sceptics. Moving to DARPA in 1972, he started packet radio and satellite projects — which raised the question of how to join different networks.',
      'His answer, worked out with Cerf, was open-architecture internetworking: TCP/IP. In 1986 he founded the Corporation for National Research Initiatives (CNRI). He shared the 2004 Turing Award and the 2005 Presidential Medal of Freedom with Cerf.'
    ],
    tags: ['tcp-ip', 'networking', 'internet'],
    related: ['vint-cerf', 'tcp-paper-1974', 'org-bbn', 'org-darpa'],
    sources: [
      { t: 'Bob Kahn — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bob_Kahn', k: 'wiki' },
      { t: 'Transmission Control Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transmission_Control_Protocol', k: 'wiki', unverified: true },
      { t: 'TCP/IP — DARPA innovation timeline', u: 'https://www.darpa.mil/about/innovation-timeline/tcp-ip', k: 'gov' }
    ]
  },
  {
    id: 'bob-metcalfe',
    checked: '2026-12',
    title: 'Bob Metcalfe',
    role: 'Co-inventor of Ethernet; founder of 3Com',
    born: '1946',
    summary: 'American engineer who co-invented Ethernet at Xerox PARC in 1973, founded the networking company 3Com in 1979, and gave his name to "Metcalfe’s law" about the value of networks.',
    body: [
      'With David Boggs, Metcalfe built Ethernet to connect PARC’s Alto workstations and laser printers. He then persuaded Digital, Intel and Xerox to publish it as an open standard, which helped it beat rival office networks.',
      '**Metcalfe’s law** says a network’s value grows roughly with the square of the number of connected users — a rule of thumb rather than a precise law. He received the 2022 Turing Award (announced in March 2023).'
    ],
    tags: ['networking', 'ethernet', 'lan'],
    related: ['ethernet-1973', 'org-xerox-parc'],
    sources: [
      { t: 'Robert Metcalfe — Wikipedia', u: 'https://en.wikipedia.org/wiki/Robert_Metcalfe', k: 'wiki', unverified: true },
      { t: 'Ethernet — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ethernet', k: 'wiki', unverified: true },
      { t: 'ACM A.M. Turing Award honors Bob Metcalfe (2022 award)', u: 'https://awards.acm.org/about/2022-turing', k: 'official' }
    ]
  },
  {
    id: 'dennis-ritchie',
    confidence: 'medium', checked: '2026-12',
    title: 'Dennis Ritchie',
    role: 'Creator of C; co-creator of Unix',
    born: '1941', died: '2011',
    summary: 'Bell Labs computer scientist who created the C programming language and, with Ken Thompson, developed Unix — two foundations of nearly all modern software.',
    body: [
      'Ritchie designed C in the early 1970s and co-wrote the classic book *The C Programming Language* (1978) with Brian Kernighan. Rewriting Unix in C made the operating system portable across computers, a novel achievement at the time.',
      'He and Thompson received the 1983 Turing Award. Ritchie died in October 2011. Although he was never a household name, his work underpins far more of the digital world than most people realise.'
    ],
    tags: ['programming', 'unix', 'languages'],
    related: ['c-language-1972', 'unix-1969', 'ken-thompson', 'org-bell-labs'],
    sources: [
      { t: 'Dennis Ritchie — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dennis_Ritchie', k: 'wiki' },
      { t: 'C (programming language) — Wikipedia', u: 'https://en.wikipedia.org/wiki/C_(programming_language)', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'ken-thompson',
    confidence: 'medium', checked: '2026-12',
    title: 'Ken Thompson',
    role: 'Co-creator of Unix; co-designer of UTF-8 and Go',
    born: '1943',
    summary: 'American computer scientist who wrote the first version of Unix at Bell Labs in 1969 and later co-designed the UTF-8 text encoding (1992) and the Go programming language.',
    body: [
      'Thompson created Unix and the B language (C’s predecessor). With Rob Pike he designed **UTF-8** (1992), the encoding that lets the web represent Hindi, Tamil, emoji and every other script.',
      'At Google he co-designed the **Go** language with Rob Pike and Robert Griesemer. His Turing Award lecture (award 1983, published 1984), "Reflections on Trusting Trust", is a classic warning about hidden backdoors in compilers.'
    ],
    tags: ['os', 'unix', 'programming'],
    related: ['unix-1969', 'dennis-ritchie', 'org-bell-labs'],
    sources: [
      { t: 'Ken Thompson — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ken_Thompson', k: 'wiki' },
      { t: 'UTF-8 — Wikipedia', u: 'https://en.wikipedia.org/wiki/UTF-8', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'edgar-codd',
    checked: '2026-12',
    title: 'Edgar F. Codd',
    role: 'IBM researcher who invented the relational database model',
    born: '1923', died: '2003',
    summary: 'British-born IBM computer scientist whose 1970 relational model — data as tables queried by logic — became the basis of SQL databases.',
    body: [
      'Codd served as an RAF pilot (Coastal Command) in the Second World War, studied mathematics at Oxford and joined IBM. His 1970 paper argued that programs should not depend on how data is physically stored, and that tables plus mathematical operations (relational algebra) were enough to express queries.',
      'IBM initially protected its existing database products, and commercial relational systems came from Oracle (first product in the late 1970s) and others before IBM’s own DB2 shipped in 1983. Codd received the 1981 Turing Award.'
    ],
    tags: ['databases', 'sql'],
    related: ['codd-relational-model-1970', 'sequel-sql-1974', 'org-ibm'],
    sources: [
      { t: 'Edgar F. Codd — Wikipedia', u: 'https://en.wikipedia.org/wiki/Edgar_F._Codd', k: 'wiki' },
      { t: 'Relational model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Relational_model', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'tim-berners-lee',
    confidence: 'medium', checked: '2026-12',
    title: 'Tim Berners-Lee',
    role: 'Inventor of the World Wide Web; founder of W3C',
    born: '1955',
    summary: 'British computer scientist who invented the World Wide Web at CERN in 1989–90 — HTML, HTTP, URLs, the first server and browser — and insisted it be free for everyone.',
    body: [
      'Berners-Lee combined hypertext with the Internet: documents link to each other by URL, are fetched with HTTP and written in HTML. CERN made the technology available royalty-free in the early 1990s, which let the web spread without permission or fees.',
      'In 1994 he founded the World Wide Web Consortium (W3C) to develop web standards. He has campaigned for net neutrality and for people to control their own data (the Solid project). He was knighted in 2004 and received the 2016 Turing Award.'
    ],
    tags: ['web', 'standards'],
    related: ['www-proposal-1989', 'www-public-1991', 'org-cern', 'org-w3c'],
    sources: [
      { t: 'Tim Berners-Lee — Wikipedia', u: 'https://en.wikipedia.org/wiki/Tim_Berners-Lee', k: 'wiki' },
      { t: 'The birth of the Web — CERN', u: 'https://home.cern/science/computing/birth-web', k: 'official', unverified: true },
      { t: 'Tim Berners-Lee — W3C', u: 'https://www.w3.org/People/Berners-Lee/', k: 'official' },
      { t: 'Inventor of World Wide Web receives ACM A.M. Turing Award', u: 'https://awards.acm.org/about/2016-turing', k: 'official' }
    ]
  },
  {
    id: 'marc-andreessen',
    confidence: 'medium', checked: '2026-12',
    title: 'Marc Andreessen',
    role: 'Co-author of Mosaic; co-founder of Netscape; venture capitalist',
    born: '1971',
    summary: 'As a student at the University of Illinois’ NCSA he co-wrote the Mosaic browser (1993), then co-founded Netscape, whose browser and 1995 stock offering kicked off the commercial web boom.',
    body: [
      'Andreessen and Eric Bina built Mosaic to be easy to install and to show images inline. In 1994 he co-founded Netscape with Jim Clark; Netscape Navigator, released in December 1994, dominated the early web.',
      'He later co-founded Loudcloud/Opsware and, in 2009, the venture-capital firm Andreessen Horowitz, and is known for the phrase "software is eating the world" (from his 2011 *Wall Street Journal* essay).'
    ],
    tags: ['web', 'browsers', 'business'],
    related: ['mosaic-1993', 'netscape-1994'],
    sources: [
      { t: 'Marc Andreessen — Wikipedia', u: 'https://en.wikipedia.org/wiki/Marc_Andreessen', k: 'wiki' },
      { t: 'Mosaic (web browser) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mosaic_(web_browser)', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'linus-torvalds',
    confidence: 'medium', checked: '2026-12',
    title: 'Linus Torvalds',
    role: 'Creator of the Linux kernel and of Git',
    born: '1969',
    summary: 'Finnish-American software engineer who started the Linux kernel as a student in 1991 and still coordinates its development; in 2005 he also wrote Git.',
    body: [
      'Torvalds released Linux as a hobby project and soon afterwards licensed it under the GNU GPL. He remains the final authority on what goes into the mainline kernel, working with a hierarchy of trusted maintainers; his blunt email style has been famous, and in 2018 he took a short break from kernel work to address his behaviour.',
      'When the kernel lost access to the BitKeeper version-control tool in 2005 he wrote **Git**, now the most widely used version-control system in the world. He works under the Linux Foundation.'
    ],
    tags: ['os', 'open-source', 'linux'],
    related: ['linux-1991', 'git-2005', 'org-linux-foundation'],
    sources: [
      { t: 'Linus Torvalds — Wikipedia', u: 'https://en.wikipedia.org/wiki/Linus_Torvalds', k: 'wiki' },
      { t: 'History of Linux — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Linux', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'richard-stallman',
    checked: '2026-12',
    title: 'Richard Stallman',
    role: 'Founder of the GNU Project and the free-software movement',
    born: '1953',
    summary: 'American programmer who launched the GNU Project in 1983, founded the Free Software Foundation (1985) and wrote the GPL licence, arguing that users should be free to run, study, change and share software.',
    body: [
      'Stallman wrote the original Emacs editor, the GNU C Compiler (GCC) and the GNU debugger, among other tools. His "four freedoms" define free software, and the GPL’s copyleft rule keeps derived versions free.',
      'He is an influential and polarising figure: his views on software freedom shaped open source, while some of his personal statements led him to resign from MIT and from the FSF presidency in September 2019 (he returned to the FSF board in 2021).'
    ],
    tags: ['open-source', 'licensing'],
    related: ['gnu-project-1983', 'linux-1991'],
    sources: [
      { t: 'Richard Stallman — Wikipedia', u: 'https://en.wikipedia.org/wiki/Richard_Stallman', k: 'wiki' },
      { t: 'GNU Project — Wikipedia', u: 'https://en.wikipedia.org/wiki/GNU_Project', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'jon-postel',
    confidence: 'medium', checked: '2026-12',
    title: 'Jon Postel',
    role: 'RFC Editor and IANA administrator; steward of the early Internet',
    born: '1943', died: '1998',
    summary: 'American computer scientist at USC’s Information Sciences Institute who edited the RFC series for nearly 30 years and managed the Internet’s numbers and names (IANA) largely by himself.',
    body: [
      'Postel wrote or edited many core specifications, including IP, TCP, SMTP (email) and DNS-related RFCs. He is remembered for the **robustness principle**: "be conservative in what you do, be liberal in what you accept from others".',
      'For years he kept the registry of protocol numbers and IP address blocks, and oversaw the DNS root. He died in October 1998, aged 55, after heart surgery, while the transfer of these functions to a new non-profit body was being arranged.'
    ],
    tags: ['standards', 'dns', 'governance'],
    related: ['org-iana', 'icann-1998', 'dns-1983', 'paul-mockapetris'],
    sources: [
      { t: 'Jon Postel — Wikipedia', u: 'https://en.wikipedia.org/wiki/Jon_Postel', k: 'wiki' },
      { t: 'Internet Assigned Numbers Authority — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_Assigned_Numbers_Authority', k: 'wiki', unverified: true },
      { t: 'RFC 2468: I Remember IANA (Vint Cerf)', u: 'https://www.rfc-editor.org/rfc/rfc2468.html', k: 'docs' }
    ]
  },
  {
    id: 'paul-mockapetris',
    checked: '2026-12',
    title: 'Paul Mockapetris',
    role: 'Inventor of the Domain Name System (DNS)',
    born: '1948',
    summary: 'American computer scientist who designed DNS in 1983 at USC’s Information Sciences Institute, replacing a single hosts file with the distributed naming system the Internet still uses.',
    body: [
      'Asked by Jon Postel to find a scalable replacement for the shared `HOSTS.TXT` file, Mockapetris designed a hierarchical, distributed database with caching, published as RFCs 882 and 883 in 1983 and revised as RFCs 1034 and 1035 in 1987.',
      'Every time you type a web address or send an email, DNS translates names into IP addresses using his design. He was inducted into the Internet Hall of Fame in 2012.'
    ],
    tags: ['dns', 'networking'],
    related: ['dns-1983', 'jon-postel'],
    sources: [
      { t: 'Paul Mockapetris — Wikipedia', u: 'https://en.wikipedia.org/wiki/Paul_Mockapetris', k: 'wiki' },
      { t: 'Domain Name System — Wikipedia', u: 'https://en.wikipedia.org/wiki/Domain_Name_System', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'whitfield-diffie',
    checked: '2026-12',
    title: 'Whitfield Diffie',
    role: 'Co-inventor of public-key cryptography',
    born: '1944',
    summary: 'American cryptographer who, with Martin Hellman, published the idea of public-key cryptography and Diffie–Hellman key exchange in 1976.',
    body: [
      'Diffie was driven by the problem of how strangers on a network could communicate privately without first meeting to exchange a key. The 1976 paper "New Directions in Cryptography" answered it publicly for the first time.',
      'He was a prominent voice in the 1990s "crypto wars" against government limits on strong encryption, later worked as a vice president and chief security officer at Sun Microsystems, and shared the 2015 Turing Award with Hellman.'
    ],
    tags: ['security', 'cryptography'],
    related: ['martin-hellman', 'diffie-hellman-1976'],
    sources: [
      { t: 'Whitfield Diffie — Wikipedia', u: 'https://en.wikipedia.org/wiki/Whitfield_Diffie', k: 'wiki', unverified: true },
      { t: 'Whitfield Diffie — ACM A.M. Turing Award', u: 'https://amturing.acm.org/award_recipient/diffie_8371646', k: 'official' },
      { t: 'Cryptography pioneers receive ACM A.M. Turing Award (2015)', u: 'https://www.acm.org/media-center/2016/march/turing-award-2015', k: 'official' },
      { t: 'Diffie–Hellman key exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'martin-hellman',
    confidence: 'medium', checked: '2026-12',
    title: 'Martin Hellman',
    role: 'Stanford professor; co-inventor of public-key cryptography',
    born: '1945',
    summary: 'American cryptographer and Stanford professor who co-invented Diffie–Hellman key exchange, and later campaigned on reducing the risk of nuclear war.',
    body: [
      'Hellman, Diffie and Ralph Merkle (whose independent "puzzles" work is also credited) laid the foundations of public-key cryptography in the mid-1970s, at a time when cryptography research was dominated by secretive government agencies.',
      'He and Diffie also publicly criticised the short 56-bit key length of the US Data Encryption Standard (DES) from 1975. Hellman shared the 2015 Turing Award; as an emeritus professor at Stanford he has continued to work on reducing nuclear risk.'
    ],
    tags: ['security', 'cryptography'],
    related: ['whitfield-diffie', 'diffie-hellman-1976'],
    sources: [
      { t: 'Martin Hellman — Wikipedia', u: 'https://en.wikipedia.org/wiki/Martin_Hellman', k: 'wiki' },
      { t: 'Diffie–Hellman key exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'ron-rivest',
    checked: '2026-12',
    title: 'Ron Rivest',
    role: 'MIT cryptographer; the "R" in RSA',
    born: '1947',
    summary: 'American cryptographer at MIT who co-invented the RSA public-key system in 1977 and designed widely used algorithms such as the RC4 cipher and the MD5 hash.',
    body: [
      'Rivest worked with Adi Shamir and Leonard Adleman on RSA, which became the most widely deployed public-key system for decades. He also co-authored the standard algorithms textbook *Introduction to Algorithms* (often called "CLRS").',
      'Some of his older designs, such as MD5 and RC4, are now considered broken and should not be used for security — a reminder that cryptography ages as attacks improve. He shared the 2002 Turing Award.'
    ],
    tags: ['security', 'cryptography', 'algorithms'],
    related: ['rsa-1977', 'adi-shamir', 'leonard-adleman'],
    sources: [
      { t: 'Ron Rivest — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ron_Rivest', k: 'wiki' },
      { t: 'RSA (cryptosystem) — Wikipedia', u: 'https://en.wikipedia.org/wiki/RSA_(cryptosystem)', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'adi-shamir',
    checked: '2026-12',
    title: 'Adi Shamir',
    role: 'Israeli cryptographer; the "S" in RSA',
    born: '1952',
    summary: 'Israeli cryptographer at the Weizmann Institute who co-invented RSA and later developed secret sharing and (with Eli Biham) differential cryptanalysis, a key technique for attacking ciphers.',
    body: [
      'After RSA (1977), Shamir invented **Shamir’s secret sharing** (1979): a way to split a secret, such as a master key, into pieces so that any k of n pieces can rebuild it but fewer reveal nothing. It is used in key backup and cryptocurrency wallets.',
      'With Eli Biham he developed differential cryptanalysis in the late 1980s (published around 1990–91), which forced cipher designers to build in resistance to it. He shared the 2002 Turing Award with Rivest and Adleman.'
    ],
    tags: ['security', 'cryptography'],
    related: ['rsa-1977', 'ron-rivest', 'leonard-adleman'],
    sources: [
      { t: 'Adi Shamir — Wikipedia', u: 'https://en.wikipedia.org/wiki/Adi_Shamir', k: 'wiki' },
      { t: 'Shamir’s secret sharing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Shamir%27s_secret_sharing', k: 'wiki', unverified: true },
      { t: 'How to Share a Secret (Shamir, CACM 1979)', u: 'https://cs.tau.ac.il/~bchor/Shamir.html', k: 'paper' }
    ]
  }
);
