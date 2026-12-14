/* data/computing/timeline-1.js — collection: timeline (1830s to 1976: foundations and the ARPANET era) */
window.SITE.timeline.push(
  {
    id: 'babbage-analytical-engine-1837',
    checked: '2026-12',
    title: 'Charles Babbage designs the Analytical Engine',
    year: 1837,
    era: 'foundations',
    summary: 'From the mid-1830s Charles Babbage worked out the design of a steam-age, gear-driven machine that could be programmed with punched cards — the first design for a general-purpose computer.',
    body: [
      'Babbage had earlier designed a **Difference Engine** that could only calculate tables of numbers. His **Analytical Engine** went much further: it had a "store" (memory) and a "mill" (a processor), took instructions from punched cards borrowed from the Jacquard loom, and could in principle branch and loop.',
      'It was never fully built — the precision engineering and money were beyond what Victorian Britain would provide — but its separation of memory, processing and program is recognisably the shape of every computer since.'
    ],
    tags: ['hardware', 'history', '19th-century'],
    related: ['charles-babbage', 'lovelace-notes-1843', 'ada-lovelace'],
    sources: [
      { t: 'Analytical engine — Wikipedia', u: 'https://en.wikipedia.org/wiki/Analytical_engine', k: 'wiki' },
      { t: 'Charles Babbage — Wikipedia', u: 'https://en.wikipedia.org/wiki/Charles_Babbage', k: 'wiki', unverified: true },
      { t: 'The Engines — Computer History Museum', u: 'https://www.computerhistory.org/babbage/engines/', k: 'reference' }
    ]
  },
  {
    id: 'lovelace-notes-1843',
    checked: '2026-12',
    title: 'Ada Lovelace publishes her Notes on the Analytical Engine',
    year: 1843,
    era: 'foundations',
    summary: 'Ada Lovelace translated a paper about Babbage’s Analytical Engine and added long notes, including a step-by-step method for computing Bernoulli numbers — often called the first published computer program.',
    body: [
      'Her notes (labelled A to G) were about three times longer than the paper she translated. **Note G** laid out, as a table of operations, how the engine could calculate a sequence of Bernoulli numbers.',
      'More striking was her insight that such a machine could manipulate any symbols — for example musical notes — not just numbers. That idea, that a computer is a general symbol-processor, is the heart of modern computing.'
    ],
    tags: ['programming', 'history', '19th-century'],
    related: ['ada-lovelace', 'charles-babbage', 'babbage-analytical-engine-1837'],
    sources: [
      { t: 'Ada Lovelace — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ada_Lovelace', k: 'wiki', unverified: true },
      { t: 'Analytical engine — Wikipedia', u: 'https://en.wikipedia.org/wiki/Analytical_engine', k: 'wiki' },
      { t: 'Ada Lovelace’s 180-year-old notes previewed the future of computers — Scientific American', u: 'https://www.scientificamerican.com/article/ada-lovelaces-180-year-old-notes-previewed-the-future-of-computers/', k: 'news' }
    ]
  },
  {
    id: 'turing-computable-numbers-1936',
    checked: '2026-12',
    title: 'Alan Turing defines what a computer can compute',
    year: 1936,
    era: 'foundations',
    summary: 'In his paper "On Computable Numbers", Alan Turing described an imaginary machine — now called a Turing machine — and used it to show that some problems can never be solved by any mechanical procedure.',
    body: [
      'A Turing machine is a very simple device: a tape of symbols, a head that reads and writes one symbol at a time, and a small table of rules. Turing argued that anything a human clerk could compute by following rules, this machine could compute too.',
      'He also described a **universal** machine that reads another machine’s rules from its tape and imitates it — the idea of a stored-program computer that can run any software. He proved that some questions about machines cannot be settled by any machine; these results were later restated as the "halting problem" (no program can decide, for every program, whether it will eventually stop).'
    ],
    tags: ['theory', 'computability'],
    related: ['alan-turing'],
    sources: [
      { t: 'Turing machine — Wikipedia', u: 'https://en.wikipedia.org/wiki/Turing_machine', k: 'wiki' },
      { t: 'Alan Turing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Alan_Turing', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'edvac-report-1945',
    checked: '2026-12',
    title: 'Von Neumann’s EDVAC report describes the stored-program computer',
    year: 1945,
    date: '1945-06',
    era: 'foundations',
    summary: 'John von Neumann’s "First Draft of a Report on the EDVAC" described a computer that keeps its program in the same memory as its data — the layout still called the von Neumann architecture.',
    body: [
      'The report summarised ideas from the team building ENIAC and its planned successor, EDVAC, at the University of Pennsylvania. Because only von Neumann’s name was on it and it circulated widely, he received most of the credit, which upset ENIAC’s designers J. Presper Eckert and John Mauchly.',
      'Its key idea — a central processor, a single memory holding both instructions and data, and input/output — is how nearly every computer, from a laptop to a phone, is organised today.'
    ],
    tags: ['hardware', 'architecture'],
    related: ['john-von-neumann', 'eniac-1946'],
    sources: [
      { t: 'First Draft of a Report on the EDVAC — Wikipedia', u: 'https://en.wikipedia.org/wiki/First_Draft_of_a_Report_on_the_EDVAC', k: 'wiki' },
      { t: 'Von Neumann architecture — Wikipedia', u: 'https://en.wikipedia.org/wiki/Von_Neumann_architecture', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'eniac-1946',
    checked: '2026-12',
    title: 'ENIAC is unveiled to the public',
    year: 1946,
    date: '1946-02',
    era: 'foundations',
    summary: 'ENIAC, an electronic computer built at the University of Pennsylvania for US Army artillery calculations, was publicly announced in February 1946 — one of the first general-purpose electronic computers.',
    body: [
      'ENIAC used about 18,000 vacuum tubes, filled a large room and weighed about 30 short tons (some 27 tonnes). It could do thousands of additions per second — enormously fast for its day.',
      'It was "programmed" by rewiring cables and setting switches, which could take days. The six women who did much of this programming were largely uncredited for decades. The pain of rewiring pushed designers toward storing programs in memory instead.'
    ],
    tags: ['hardware', 'history'],
    related: ['edvac-report-1945', 'john-von-neumann'],
    sources: [
      { t: 'ENIAC — Wikipedia', u: 'https://en.wikipedia.org/wiki/ENIAC', k: 'wiki' },
      { t: 'Celebrating Penn Engineering History: ENIAC', u: 'https://www.seas.upenn.edu/about/history-heritage/eniac/', k: 'official' }
    ]
  },
  {
    id: 'transistor-1947',
    checked: '2026-12',
    title: 'The transistor is invented at Bell Labs',
    year: 1947,
    date: '1947-12',
    era: 'foundations',
    summary: 'John Bardeen and Walter Brattain, working in William Shockley’s group at Bell Labs, demonstrated the first transistor in December 1947 — a tiny solid switch that replaced bulky, hot vacuum tubes.',
    body: [
      'A transistor lets a small current control a larger one, so it can act as an amplifier or an on/off switch. Computers are built from billions of such switches; a modern phone chip holds many billions of transistors.',
      'Bardeen, Brattain and Shockley shared the 1956 Nobel Prize in Physics. Shockley later moved to California to start a company, and the engineers who left him founded Fairchild Semiconductor — a seed of Silicon Valley.'
    ],
    tags: ['hardware', 'semiconductors'],
    related: ['org-bell-labs', 'integrated-circuit-1958'],
    sources: [
      { t: 'Transistor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transistor', k: 'wiki', unverified: true },
      { t: 'History of the transistor — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_the_transistor', k: 'wiki', unverified: true },
      { t: '1947: Invention of the Point-Contact Transistor — Computer History Museum', u: 'https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/', k: 'reference' }
    ]
  },
  {
    id: 'shannon-information-theory-1948',
    checked: '2026-12',
    title: 'Claude Shannon founds information theory',
    year: 1948,
    era: 'foundations',
    summary: 'Claude Shannon’s paper "A Mathematical Theory of Communication" showed how to measure information in bits and proved how fast data can be sent reliably over a noisy channel.',
    body: [
      'Shannon defined the **bit** as the basic unit of information and showed that every channel — a phone line, a radio link, a Wi-Fi signal — has a maximum rate (its *capacity*) at which data can be sent with as few errors as you like, if you encode it cleverly.',
      'This idea underlies data compression (ZIP, MP3, JPEG), error-correcting codes in mobile networks and storage, and the way engineers think about bandwidth. Earlier, his 1937 master’s thesis had shown that Boolean logic could be built from electrical switches.'
    ],
    tags: ['theory', 'information-theory', 'networking'],
    related: ['claude-shannon', 'org-bell-labs'],
    sources: [
      { t: 'A Mathematical Theory of Communication — Wikipedia', u: 'https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication', k: 'wiki' },
      { t: 'Information theory — Wikipedia', u: 'https://en.wikipedia.org/wiki/Information_theory', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'hopper-compiler-1952',
    checked: '2026-12',
    title: 'Grace Hopper’s team builds an early compiler',
    year: 1952,
    era: 'foundations',
    summary: 'Around 1952 Grace Hopper and her team at Remington Rand created the A-0 system, an early compiler that turned higher-level instructions into machine code — paving the way for programming languages like COBOL.',
    body: [
      'A **compiler** is a program that translates code people can read into the raw instructions a processor executes. At the time, many experts doubted computers could write programs at all.',
      'Hopper went on to champion English-like business languages; her FLOW-MATIC strongly influenced **COBOL** (1959), which still runs a great deal of banking and government software today.'
    ],
    tags: ['programming', 'compilers'],
    related: ['grace-hopper'],
    sources: [
      { t: 'A-0 System — Wikipedia', u: 'https://en.wikipedia.org/wiki/A-0_System', k: 'wiki' },
      { t: 'Grace Hopper — Wikipedia', u: 'https://en.wikipedia.org/wiki/Grace_Hopper', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'integrated-circuit-1958',
    checked: '2026-12',
    title: 'The integrated circuit is invented',
    year: 1958,
    date: '1958-09',
    era: 'foundations',
    summary: 'Jack Kilby at Texas Instruments demonstrated the first integrated circuit in September 1958, and Robert Noyce at Fairchild independently devised a practical silicon version in 1959 — putting many transistors on one chip.',
    body: [
      'Before ICs, circuits were built from separate transistors, resistors and wires soldered together, which limited how big and reliable they could be. An IC makes all of them together on a single piece of semiconductor.',
      'Noyce’s "planar" silicon process turned out to be the one that scaled to mass production. Kilby received the Nobel Prize in Physics in 2000; Noyce had died in 1990.'
    ],
    tags: ['hardware', 'semiconductors'],
    related: ['jack-kilby', 'robert-noyce', 'transistor-1947', 'moores-law-1965'],
    sources: [
      { t: 'Invention of the integrated circuit — Wikipedia', u: 'https://en.wikipedia.org/wiki/Invention_of_the_integrated_circuit', k: 'wiki' },
      { t: 'Integrated circuit — Wikipedia', u: 'https://en.wikipedia.org/wiki/Integrated_circuit', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'licklider-symbiosis-1960',
    checked: '2026-12',
    title: 'Licklider imagines "man-computer symbiosis"',
    year: 1960,
    era: 'foundations',
    summary: 'J. C. R. Licklider’s 1960 essay "Man-Computer Symbiosis" argued that computers should work interactively alongside people rather than crunch batch jobs — a vision that shaped interactive computing and networking.',
    body: [
      'At the time you handed in a stack of punched cards and came back hours later for the result. Licklider pictured people and computers thinking together in real time, sharing information over networks.',
      'Two years later he got the chance to fund that vision at ARPA, and the researchers he backed built time-sharing systems, graphical interfaces and eventually the ARPANET.'
    ],
    tags: ['hci', 'vision'],
    related: ['jcr-licklider', 'licklider-ipto-1962'],
    sources: [
      { t: 'J. C. R. Licklider — Wikipedia', u: 'https://en.wikipedia.org/wiki/J._C._R._Licklider', k: 'wiki' }
    ]
  },
  {
    id: 'licklider-ipto-1962',
    checked: '2026-12',
    title: 'Licklider heads ARPA’s computing office',
    year: 1962,
    date: '1962-10',
    era: 'arpanet',
    summary: 'J. C. R. Licklider became the first director of ARPA’s Information Processing Techniques Office (IPTO), funding university computing research and writing memos about an "Intergalactic Computer Network".',
    body: [
      'ARPA (later DARPA) was the US defence research agency created in 1958 after the Soviet Sputnik launch. Under Licklider, IPTO funded research groups at places like MIT, Stanford, UCLA and Berkeley.',
      'His memos, half-joking in name, described a world where all these computers and their users were linked. His successors at IPTO — Ivan Sutherland, Bob Taylor and Larry Roberts — turned that idea into the ARPANET.'
    ],
    tags: ['arpanet', 'funding'],
    related: ['jcr-licklider', 'org-darpa', 'bob-taylor', 'larry-roberts'],
    sources: [
      { t: 'Information Processing Techniques Office — Wikipedia', u: 'https://en.wikipedia.org/wiki/Information_Processing_Techniques_Office', k: 'wiki' },
      { t: 'Intergalactic Computer Network — Wikipedia', u: 'https://en.wikipedia.org/wiki/Intergalactic_Computer_Network', k: 'wiki' }
    ]
  },
  {
    id: 'baran-distributed-communications-1964',
    checked: '2026-12',
    title: 'Paul Baran proposes a distributed, message-block network',
    year: 1964,
    era: 'arpanet',
    summary: 'At the RAND Corporation, Paul Baran published "On Distributed Communications", proposing a mesh network that chops messages into small blocks and routes them around damage — an early form of packet switching.',
    body: [
      'Baran’s question was military: how could a communications network survive a nuclear attack? A telephone network with central exchanges could be cut by destroying a few hubs. His answer was a **distributed** mesh, where every node connects to several others and each message block finds its own path.',
      'The US telephone monopoly AT&T was sceptical and his design was not built at the time, but the ideas fed into ARPANET planning a few years later.'
    ],
    tags: ['packet-switching', 'networking'],
    related: ['paul-baran', 'davies-packet-switching-1965'],
    sources: [
      { t: 'Paul Baran — Wikipedia', u: 'https://en.wikipedia.org/wiki/Paul_Baran', k: 'wiki' },
      { t: 'Packet switching — Wikipedia', u: 'https://en.wikipedia.org/wiki/Packet_switching', k: 'wiki', unverified: true },
      { t: 'Paul Baran and the Origins of the Internet — RAND', u: 'https://www.rand.org/about/history/baran.html', k: 'official' }
    ]
  },
  {
    id: 'davies-packet-switching-1965',
    checked: '2026-12',
    title: 'Donald Davies independently invents "packet switching"',
    year: 1965,
    era: 'arpanet',
    summary: 'At Britain’s National Physical Laboratory (NPL), Donald Davies independently came up with the idea of splitting data into short "packets" — and coined the word — to share lines efficiently between computers.',
    body: [
      'Davies’s motivation was efficiency rather than survival: computer traffic comes in bursts, so dedicating a whole phone circuit to one conversation wastes most of its capacity. Sending short packets lets many conversations share the same line, like many cars sharing a road.',
      'His team built a local packet-switched network at NPL, which came into use between about 1969 and 1971. His colleague Roger Scantlebury presented the NPL work at a 1967 conference in Gatlinburg, Tennessee, where it influenced the ARPANET designers, who adopted the word "packet".'
    ],
    tags: ['packet-switching', 'networking', 'uk'],
    related: ['donald-davies', 'baran-distributed-communications-1964', 'arpanet-first-message-1969'],
    sources: [
      { t: 'Donald Davies — Wikipedia', u: 'https://en.wikipedia.org/wiki/Donald_Davies', k: 'wiki' },
      { t: 'NPL network — Wikipedia', u: 'https://en.wikipedia.org/wiki/NPL_network', k: 'wiki' }
    ]
  },
  {
    id: 'moores-law-1965',
    checked: '2026-12',
    title: 'Gordon Moore predicts the doubling of chip complexity',
    year: 1965,
    date: '1965-04',
    era: 'arpanet',
    summary: 'In a 1965 magazine article Gordon Moore observed that the number of components on a chip was doubling roughly every year; in 1975 he revised it to about every two years. The trend became known as Moore’s law.',
    body: [
      'Moore’s law is an observation about engineering and economics, not a law of physics. For decades the industry treated it as a target, and it delivered cheaper, faster computers year after year.',
      'Since the 2010s the pace has slowed as transistors approach atomic sizes and costs per new factory have soared, so gains increasingly come from specialised chips (like GPUs) and packaging many chips together.'
    ],
    tags: ['hardware', 'semiconductors'],
    related: ['gordon-moore', 'integrated-circuit-1958', 'org-intel'],
    sources: [
      { t: 'Moore’s law — Wikipedia', u: 'https://en.wikipedia.org/wiki/Moore%27s_law', k: 'wiki' },
      { t: 'Gordon Moore — Wikipedia', u: 'https://en.wikipedia.org/wiki/Gordon_Moore', k: 'wiki', unverified: true },
      { t: 'Moore\'s Law — Intel', u: 'https://www.intel.com/content/www/us/en/history/virtual-vault/articles/moores-law.html', k: 'official' }
    ]
  },
  {
    id: 'arpanet-first-message-1969',
    confidence: 'medium',
    checked: '2026-12',
    title: 'First ARPANET message: "LO" from UCLA to SRI',
    year: 1969,
    date: '1969-10-29',
    era: 'arpanet',
    summary: 'On 29 October 1969 a student programmer at UCLA tried to log in to a computer at the Stanford Research Institute over the new ARPANET. The system crashed after two letters, so the first message was "LO".',
    body: [
      'The ARPANET connected computers through small dedicated machines called **IMPs** (Interface Message Processors), built by the firm BBN. The first IMP was installed in Leonard Kleinrock’s lab at UCLA in late summer 1969, the second at SRI shortly after.',
      'Charley Kline at UCLA typed "L" and "O" of "LOGIN" before SRI’s system crashed; the full login worked about an hour later. By the end of 1969 four sites were connected: UCLA, SRI, UC Santa Barbara and the University of Utah.'
    ],
    tags: ['arpanet', 'networking', 'milestone'],
    related: ['leonard-kleinrock', 'larry-roberts', 'org-bbn', 'org-darpa'],
    sources: [
      { t: 'ARPANET — Wikipedia', u: 'https://en.wikipedia.org/wiki/ARPANET', k: 'wiki' },
      { t: 'Interface Message Processor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Interface_Message_Processor', k: 'wiki', unverified: true },
      { t: 'The first message transmission — ICANN blog (Leonard Kleinrock)', u: 'https://www.icann.org/en/blogs/details/the-first-message-transmission-29-10-2019-en', k: 'blog' }
    ]
  },
  {
    id: 'unix-1969',
    confidence: 'medium',
    checked: '2026-12',
    title: 'Unix is born at Bell Labs',
    year: 1969,
    era: 'arpanet',
    summary: 'Ken Thompson, soon joined by Dennis Ritchie, began writing a small operating system on a spare PDP-7 minicomputer at Bell Labs. It became Unix, the ancestor of Linux, macOS, Android and iOS internals.',
    body: [
      'Bell Labs had just pulled out of Multics, an ambitious time-sharing project. Thompson and Ritchie wanted a simpler, pleasant system to work on. Unix introduced ideas that still feel modern: a hierarchical file system, "everything is a file", and small programs that can be chained with **pipes** (for example `ls | sort`).',
      'In 1973 Unix was rewritten in the new C language, which made it portable to other machines. Because of a 1956 antitrust consent decree, AT&T did not sell Unix as a product but licensed it to outside users, including universities, and a generation of students learned on it.'
    ],
    tags: ['os', 'unix'],
    related: ['ken-thompson', 'dennis-ritchie', 'c-language-1972', 'org-bell-labs'],
    sources: [
      { t: 'Unix — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unix', k: 'wiki' },
      { t: 'History of Unix — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Unix', k: 'wiki' }
    ]
  },
  {
    id: 'codd-relational-model-1970',
    checked: '2026-12',
    title: 'Edgar Codd proposes the relational model of data',
    year: 1970,
    date: '1970-06',
    era: 'arpanet',
    summary: 'IBM researcher Edgar F. Codd published "A Relational Model of Data for Large Shared Data Banks", proposing that data be stored as simple tables and queried by what you want rather than how to fetch it.',
    body: [
      'Databases of the time made programmers navigate pointers and record layouts by hand; changing the storage broke the programs. Codd’s idea was to present data as **relations** (tables of rows and columns) and to let users ask declarative questions, leaving the system to work out how to answer them.',
      'IBM was slow to commercialise it, but research projects such as IBM’s System R and Berkeley’s Ingres proved it could be fast. Almost every bank, railway booking or e-commerce system today sits on a relational database.'
    ],
    tags: ['databases', 'sql'],
    related: ['edgar-codd', 'sequel-sql-1974', 'org-ibm'],
    sources: [
      { t: 'Relational model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Relational_model', k: 'wiki', unverified: true },
      { t: 'Edgar F. Codd — Wikipedia', u: 'https://en.wikipedia.org/wiki/Edgar_F._Codd', k: 'wiki', unverified: true },
      { t: 'The relational database — IBM history', u: 'https://www.ibm.com/history/relational-database', k: 'official' }
    ]
  },
  {
    id: 'email-1971',
    checked: '2026-12',
    title: 'Ray Tomlinson sends network email and picks the @ sign',
    year: 1971,
    era: 'arpanet',
    summary: 'In late 1971 Ray Tomlinson, an engineer at BBN, sent the first email between two different computers on the ARPANET and chose the @ symbol to separate the user’s name from the host machine.',
    body: [
      'People could already leave messages for other users of the same time-sharing computer. Tomlinson combined a local mail program with a file-transfer program so messages could travel to another machine — the two computers were sitting side by side.',
      'Email soon became one of the ARPANET’s most popular uses, alongside the remote computing it was built for. The `user@host` format he chose is still how every email address works.'
    ],
    tags: ['email', 'arpanet', 'applications'],
    related: ['org-bbn', 'arpanet-first-message-1969'],
    sources: [
      { t: 'Ray Tomlinson — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ray_Tomlinson', k: 'wiki', unverified: true },
      { t: 'History of email — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_email', k: 'wiki', unverified: true },
      { t: 'Ray Tomlinson, inventor of modern email, has died — NPR', u: 'https://www.npr.org/2016/03/06/469428062/ray-tomlinson-inventor-of-modern-email-has-died', k: 'news' }
    ]
  },
  {
    id: 'c-language-1972',
    checked: '2026-12',
    title: 'Dennis Ritchie creates the C programming language',
    year: 1972,
    era: 'arpanet',
    summary: 'At Bell Labs, Dennis Ritchie developed C as a language for writing Unix. It was close enough to the hardware to be fast, yet portable across machines — and it became one of the most influential languages ever.',
    body: [
      'C grew out of Thompson’s language B. In 1973 most of the Unix kernel was rewritten in C, an unusual choice when operating systems were normally written in assembly language specific to one processor.',
      'The 1978 book *The C Programming Language* by Brian Kernighan and Ritchie ("K&R") spread it worldwide. Operating systems, databases, network stacks and the interpreters of languages like Python are still largely written in C or its descendant C++.'
    ],
    tags: ['programming', 'languages', 'unix'],
    related: ['dennis-ritchie', 'unix-1969', 'org-bell-labs'],
    sources: [
      { t: 'C (programming language) — Wikipedia', u: 'https://en.wikipedia.org/wiki/C_(programming_language)', k: 'wiki' },
      { t: 'Dennis Ritchie — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dennis_Ritchie', k: 'wiki', unverified: true },
      { t: 'The Development of the C Language — Dennis Ritchie (Nokia Bell Labs)', u: 'https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html', k: 'docs' }
    ]
  },
  {
    id: 'ethernet-1973',
    checked: '2026-12',
    title: 'Bob Metcalfe sketches Ethernet at Xerox PARC',
    year: 1973,
    date: '1973-05',
    era: 'arpanet',
    summary: 'In a May 1973 memo at Xerox PARC, Bob Metcalfe described Ethernet, a way for many computers in a building to share one cable. With David Boggs he built it to link PARC’s Alto workstations and laser printers.',
    body: [
      'Ethernet borrowed from ALOHAnet, a radio network in Hawaii: any computer may transmit, and if two collide they each wait a random time and retry. The first, experimental version ran at 2.94 megabits per second.',
      'Metcalfe left to found 3Com in 1979, and Ethernet became an open standard (IEEE 802.3, first published in 1985). Today’s office and data-centre networks still use Ethernet framing, now at speeds of hundreds of gigabits per second over switches rather than a shared cable.'
    ],
    tags: ['networking', 'lan', 'ethernet'],
    related: ['bob-metcalfe', 'org-xerox-parc', 'org-ieee'],
    sources: [
      { t: 'Ethernet — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ethernet', k: 'wiki' },
      { t: 'Robert Metcalfe — Wikipedia', u: 'https://en.wikipedia.org/wiki/Robert_Metcalfe', k: 'wiki', unverified: true },
      { t: 'Ethernet is still going strong after 50 years — IEEE Spectrum', u: 'https://spectrum.ieee.org/ethernet-ieee-milestone', k: 'news' }
    ]
  },
  {
    id: 'tcp-paper-1974',
    checked: '2026-12',
    title: 'Cerf and Kahn publish the TCP design for an "internetwork"',
    year: 1974,
    date: '1974-05',
    era: 'arpanet',
    summary: 'Vint Cerf and Bob Kahn’s paper "A Protocol for Packet Network Intercommunication" described how different networks — wired, radio, satellite — could be joined into one network of networks.',
    body: [
      'By the early 1970s there were several packet networks that could not talk to each other. Cerf and Kahn proposed **gateways** (today’s routers) between networks and an end-to-end protocol in the host computers that would handle lost or out-of-order packets itself, so the networks in between could stay simple.',
      'Their single protocol was later split into two layers: **IP**, which moves packets between networks, and **TCP**, which provides reliable, ordered delivery on top. A December 1974 specification, RFC 675 ("Specification of Internet Transmission Control Program"), already carried the word "internet" in its title.'
    ],
    tags: ['tcp-ip', 'networking', 'protocols'],
    related: ['vint-cerf', 'bob-kahn', 'tcpip-flag-day-1983'],
    sources: [
      { t: 'Internet protocol suite — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_protocol_suite', k: 'wiki', unverified: true },
      { t: 'Transmission Control Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transmission_Control_Protocol', k: 'wiki', unverified: true },
      { t: 'RFC 675 — Specification of Internet Transmission Control Program', u: 'https://www.rfc-editor.org/rfc/rfc675', k: 'docs' }
    ]
  },
  {
    id: 'sequel-sql-1974',
    checked: '2026-12',
    title: 'IBM researchers design SEQUEL, later SQL',
    year: 1974,
    era: 'arpanet',
    summary: 'Donald Chamberlin and Raymond Boyce at IBM designed SEQUEL, an English-like query language for Codd’s relational model. Renamed SQL, it became the standard language of databases.',
    body: [
      'SQL lets you say what you want — `SELECT name FROM customers WHERE city = \'Pune\'` — instead of writing loops to find it. It was developed inside IBM’s System R research project.',
      'The first commercial SQL database to reach the market was from a small company, Relational Software (later **Oracle**), around 1979. SQL was standardised by ANSI in 1986 and by ISO in 1987, and is still one of the most widely used computer languages.'
    ],
    tags: ['databases', 'sql', 'languages'],
    related: ['codd-relational-model-1970', 'edgar-codd', 'org-ibm'],
    sources: [
      { t: 'SQL — Wikipedia', u: 'https://en.wikipedia.org/wiki/SQL', k: 'wiki' },
      { t: 'IBM System R — Wikipedia', u: 'https://en.wikipedia.org/wiki/IBM_System_R', k: 'wiki', unverified: true }
    ]
  },
  {
    id: 'diffie-hellman-1976',
    checked: '2026-12',
    title: 'Diffie and Hellman publish "New Directions in Cryptography"',
    year: 1976,
    date: '1976-11',
    era: 'arpanet',
    summary: 'Whitfield Diffie and Martin Hellman showed publicly how two strangers can agree on a secret key over an open channel — the start of public-key cryptography, which today secures every HTTPS connection.',
    body: [
      'Before this, two parties had to share a secret key in advance, for example by courier. Diffie–Hellman key exchange uses maths that is easy to do one way but very hard to reverse, so an eavesdropper who sees all the messages still cannot work out the shared secret.',
      'It later emerged that researchers at Britain’s GCHQ had found similar ideas a few years earlier but kept them classified. Diffie and Hellman received the 2015 Turing Award.'
    ],
    tags: ['security', 'cryptography'],
    related: ['whitfield-diffie', 'martin-hellman', 'rsa-1977'],
    sources: [
      { t: 'Diffie–Hellman key exchange — Wikipedia', u: 'https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange', k: 'wiki', unverified: true },
      { t: 'Whitfield Diffie — Wikipedia', u: 'https://en.wikipedia.org/wiki/Whitfield_Diffie', k: 'wiki', unverified: true },
      { t: 'Cryptography pioneers receive ACM A.M. Turing Award — ACM', u: 'https://www.acm.org/media-center/2016/march/turing-award-2015', k: 'official' }
    ]
  }
);
