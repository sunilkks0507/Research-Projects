/* data/computing/timeline-2.js — collection: timeline (1977 to 1998: personal computers, the Internet and the early Web) */
window.SITE.timeline.push(
  {
    id: 'rsa-1977',
    title: 'Rivest, Shamir and Adleman invent RSA',
    year: 1977,
    era: 'arpanet',
    summary: 'Three MIT researchers created RSA, a public-key system that can both encrypt messages and create digital signatures. Its security rests on how hard it is to factor the product of two huge prime numbers.',
    body: [
      'With RSA, anyone can lock a message with your **public key**, but only your **private key** can unlock it. Reversed, you can sign something with your private key and anyone can check the signature with your public key.',
      'RSA was published, patented in the US (granted 1983; released into the public domain in September 2000, just before it expired) and became central to secure email, SSL/TLS certificates and software signing. Clifford Cocks at GCHQ had found an equivalent method in 1973, kept secret until 1997. The trio won the 2002 Turing Award.'
    ],
    tags: ['security', 'cryptography'],
    related: ['ron-rivest', 'adi-shamir', 'leonard-adleman', 'diffie-hellman-1976'],
    sources: [
      { t: 'RSA (cryptosystem) — Wikipedia', u: 'https://en.wikipedia.org/wiki/RSA_(cryptosystem)', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'apple-ii-1977',
    title: 'The Apple II brings personal computing to homes and offices',
    year: 1977,
    era: 'arpanet',
    summary: 'Apple’s ready-made Apple II, with colour graphics and a keyboard in a plastic case, became one of the first mass-market personal computers — helped hugely by the VisiCalc spreadsheet in 1979.',
    body: [
      'Earlier hobby computers often came as kits that buyers soldered together. The Apple II, designed mainly by Steve Wozniak, could be plugged in and used. 1977 also saw the Commodore PET and Tandy TRS-80, together often called the "1977 trinity".',
      'VisiCalc gave businesses a reason to buy a computer: a sheet of numbers that recalculated itself instantly. It is often called the first "killer app" — software so useful that people bought the hardware to run it.'
    ],
    tags: ['hardware', 'personal-computers'],
    related: ['ibm-pc-1981'],
    sources: [
      { t: 'Apple II — Wikipedia', u: 'https://en.wikipedia.org/wiki/Apple_II', k: 'wiki' },
      { t: 'VisiCalc — Wikipedia', u: 'https://en.wikipedia.org/wiki/VisiCalc', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'lamport-clocks-1978',
    title: 'Lamport explains time and ordering in distributed systems',
    year: 1978,
    date: '1978-07',
    era: 'arpanet',
    summary: 'Leslie Lamport’s paper "Time, Clocks, and the Ordering of Events in a Distributed System" showed how computers without a shared clock can still agree on a consistent order of events.',
    body: [
      'In a network, each machine’s clock drifts and messages take unpredictable time, so "which happened first?" is surprisingly hard. Lamport defined a **happened-before** relation and simple logical clocks — counters attached to messages — that respect cause and effect.',
      'It became one of the most influential papers in computer science (winning the PODC Influential Paper Award in 2000) and the starting point for replicated databases, version vectors and consensus algorithms such as his later **Paxos**.'
    ],
    tags: ['distributed-systems', 'theory'],
    related: ['leslie-lamport'],
    sources: [
      { t: 'Lamport timestamp — Wikipedia', u: 'https://en.wikipedia.org/wiki/Lamport_timestamp', k: 'wiki', unverified: true },
      { t: 'Leslie Lamport — Wikipedia', u: 'https://en.wikipedia.org/wiki/Leslie_Lamport', k: 'wiki', unverified: true },
      { t: 'Time, Clocks and the Ordering of Events in a Distributed System — Microsoft Research', u: 'https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system', k: 'paper' }
    ],
    checked: '2026-12'
  },
  {
    id: 'ibm-pc-1981',
    title: 'IBM launches the IBM Personal Computer',
    year: 1981,
    date: '1981-08-12',
    era: 'arpanet',
    summary: 'IBM’s Personal Computer, built from off-the-shelf parts with an Intel 8088 processor and Microsoft’s DOS, made the PC a business standard — and because its design was easy to copy, launched a huge "IBM-compatible" industry.',
    body: [
      'IBM licensed the operating system (PC DOS / MS-DOS) from a young Microsoft instead of buying it outright, letting Microsoft sell it to rival manufacturers. Companies like Compaq soon made compatible "clones".',
      'Within a decade the "Wintel" pairing — Microsoft Windows on Intel-compatible processors — dominated desktops worldwide, including the computers that spread through Indian offices, banks and cyber cafés in the 1990s.'
    ],
    tags: ['hardware', 'personal-computers'],
    related: ['org-ibm', 'org-microsoft', 'org-intel', 'apple-ii-1977'],
    sources: [
      { t: 'IBM Personal Computer — Wikipedia', u: 'https://en.wikipedia.org/wiki/IBM_Personal_Computer', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'tcpip-flag-day-1983',
    title: 'Flag day: the ARPANET switches to TCP/IP',
    year: 1983,
    date: '1983-01-01',
    era: 'internet',
    summary: 'On 1 January 1983 the ARPANET retired its old host protocol (NCP) and required every connected computer to use TCP/IP — often called the birth of the Internet as we know it.',
    body: [
      'TCP and IP had been published as standards in September 1981 (RFC 793 and RFC 791). The switchover was planned in RFC 801 (November 1981). Hosts could move over gradually during 1982, but after the deadline NCP was switched off, and sites that had not upgraded lost access (a few got short exceptions).',
      'Because TCP/IP was designed to join different networks, from that day new networks could plug in as peers. The same protocols, extended over the years, still carry almost all Internet traffic.'
    ],
    tags: ['tcp-ip', 'arpanet', 'milestone'],
    related: ['tcp-paper-1974', 'vint-cerf', 'bob-kahn'],
    sources: [
      { t: 'RFC 801 — NCP/TCP Transition Plan', u: 'https://www.rfc-editor.org/rfc/rfc801', k: 'docs', unverified: true },
      { t: 'RFC 791 — Internet Protocol', u: 'https://www.rfc-editor.org/rfc/rfc791', k: 'docs', unverified: true },
      { t: 'ARPANET — Wikipedia', u: 'https://en.wikipedia.org/wiki/ARPANET', k: 'wiki', unverified: true },
      { t: 'Final report on TCP/IP migration in 1983 — Internet Society', u: 'https://www.internetsociety.org/blog/2016/09/final-report-on-tcpip-migration-in-1983/', k: 'blog' }
    ],
    checked: '2026-12'
  },
  {
    id: 'dns-1983',
    title: 'The Domain Name System is designed',
    year: 1983,
    date: '1983-11',
    era: 'internet',
    summary: 'Paul Mockapetris, working with Jon Postel, published the first DNS specifications (RFCs 882 and 883) in November 1983, replacing a single shared "hosts" file with a distributed, hierarchical directory of names.',
    body: [
      'Before DNS, every computer kept a copy of one file listing every host name and address, downloaded from a central office. As the network grew this could not keep up. DNS splits the name space into a tree — `.` (root), then `in`, then `gov.in`, and so on — with each level run by different organisations.',
      'Domains such as `.com`, `.org` and `.edu` came into use in the mid-1980s, and country codes such as India’s `.in` followed. The current core specifications are RFC 1034 and RFC 1035 (1987).'
    ],
    tags: ['dns', 'networking', 'protocols'],
    related: ['paul-mockapetris', 'jon-postel', 'org-iana', 'org-icann'],
    sources: [
      { t: 'Domain Name System — Wikipedia', u: 'https://en.wikipedia.org/wiki/Domain_Name_System', k: 'wiki', unverified: true },
      { t: 'RFC 1034 — Domain Names: Concepts and Facilities', u: 'https://www.rfc-editor.org/rfc/rfc1034', k: 'docs', unverified: true },
      { t: 'RFC 882 — Domain names: Concepts and facilities', u: 'https://www.rfc-editor.org/rfc/rfc882', k: 'docs' },
      { t: 'Paul Mockapetris — Wikipedia', u: 'https://en.wikipedia.org/wiki/Paul_Mockapetris', k: 'wiki' }
    ],
    confidence: 'medium',
    checked: '2026-12'
  },
  {
    id: 'gnu-project-1983',
    title: 'Richard Stallman announces the GNU Project',
    year: 1983,
    date: '1983-09',
    era: 'internet',
    summary: 'Richard Stallman announced GNU ("GNU’s Not Unix"), a plan to write a complete, freely shareable Unix-like operating system. It launched the free-software movement.',
    body: [
      'Stallman, then at MIT, objected to software becoming proprietary and secret. He founded the Free Software Foundation in 1985 and wrote the **GNU General Public License** (GPL), a "copyleft" licence: you may use, change and share the code, but versions you distribute must stay free too.',
      'GNU produced the compiler (GCC), editors, shell tools and libraries but not a finished kernel. When Linus Torvalds’s Linux kernel arrived in 1991, the combination gave the world a complete free operating system.'
    ],
    tags: ['open-source', 'os', 'licensing'],
    related: ['richard-stallman', 'linux-1991'],
    sources: [
      { t: 'GNU Project — Wikipedia', u: 'https://en.wikipedia.org/wiki/GNU_Project', k: 'wiki' },
      { t: 'GNU Project — official site', u: 'https://www.gnu.org', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'nsfnet-1986',
    title: 'NSFNET backbone links US universities',
    year: 1986,
    era: 'internet',
    summary: 'The US National Science Foundation built NSFNET, a TCP/IP backbone connecting its supercomputer centres and regional university networks. It soon became the main backbone of the growing Internet.',
    body: [
      'The first backbone ran at 56 kilobits per second; it was upgraded to T1 (about 1.5 Mbit/s) in 1988 and T3 (about 45 Mbit/s) around 1991 as traffic exploded.',
      'NSFNET’s policies at first barred purely commercial use. As commercial Internet providers grew, NSF stepped back, and NSFNET was retired in 1995 — the moment the Internet’s core passed into private hands.'
    ],
    tags: ['networking', 'backbone', 'internet'],
    related: ['org-nsf', 'arpanet-first-message-1969'],
    sources: [
      { t: 'National Science Foundation Network — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Science_Foundation_Network', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'ietf-first-meeting-1986',
    title: 'The IETF holds its first meeting',
    year: 1986,
    date: '1986-01',
    era: 'internet',
    summary: 'The Internet Engineering Task Force met for the first time in January 1986 in San Diego with only about 21 people. It grew into the open body that writes most Internet protocol standards.',
    body: [
      'The IETF has no formal membership: anyone can join its mailing lists and working groups. Decisions are reached by rough consensus rather than by formal voting.',
      'Its standards are published as numbered **RFCs** ("Requests for Comments") — HTTP, TLS, DNS updates, email formats and IPv6 are all IETF work. It still holds regular in-person meetings around the world.'
    ],
    tags: ['standards', 'ietf'],
    related: ['org-ietf', 'org-iab'],
    sources: [
      { t: 'Internet Engineering Task Force — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_Engineering_Task_Force', k: 'wiki', unverified: true },
      { t: 'IETF — official site', u: 'https://www.ietf.org', k: 'official' },
      { t: '30 years of engineering the Internet — IETF blog', u: 'https://www.ietf.org/blog/30-years-engineering-internet/', k: 'blog' }
    ],
    confidence: 'medium',
    checked: '2026-12'
  },
  {
    id: 'ernet-1986',
    title: 'ERNET begins networking India’s research institutions',
    year: 1986,
    era: 'internet',
    summary: 'India’s Department of Electronics, with support from the United Nations Development Programme, started the Education and Research Network (ERNET) project, linking IITs, IISc and other institutes — India’s first academic network.',
    body: [
      'ERNET began with email and file exchange between a handful of institutions, often over dial-up and leased lines, and later provided full TCP/IP Internet access to academia — before ordinary Indians could get online.',
      'Many Indian engineers and scientists had their first email address on ERNET. It became an autonomous society, ERNET India, in 1998 and today serves more than 1,300 educational and research institutions.'
    ],
    tags: ['india', 'networking', 'academia'],
    related: ['org-ernet', 'vsnl-internet-india-1995'],
    sources: [
      { t: 'ERNET — Wikipedia', u: 'https://en.wikipedia.org/wiki/ERNET', k: 'wiki' },
      { t: 'ERNET India — official site', u: 'https://www.ernet.in', k: 'gov' }
    ],
    checked: '2026-12'
  },
  {
    id: 'morris-worm-1988',
    title: 'The Morris worm slows the Internet',
    year: 1988,
    date: '1988-11-02',
    era: 'internet',
    summary: 'A self-copying program released by Cornell graduate student Robert Tappan Morris spread across Unix machines on the Internet, infecting thousands and making many unusable — the first Internet incident to make global headlines.',
    body: [
      'A **worm** spreads by itself from computer to computer. Morris’s worm exploited weak passwords and bugs in common programs (sendmail and fingerd). A flaw in its design made it re-infect machines repeatedly, slowing them to a crawl. Estimates suggest around 6,000 machines — roughly a tenth of the Internet at the time — were hit.',
      'Morris was the first person convicted under the US Computer Fraud and Abuse Act. The incident led DARPA to fund the CERT Coordination Center at Carnegie Mellon, the model for national computer emergency response teams such as India’s CERT-In.'
    ],
    tags: ['security', 'malware', 'incident'],
    related: ['cert-in-2004', 'org-cert-in'],
    sources: [
      { t: 'Morris worm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Morris_worm', k: 'wiki' },
      { t: 'CERT Coordination Center — Wikipedia', u: 'https://en.wikipedia.org/wiki/CERT_Coordination_Center', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'tcp-congestion-control-1988',
    title: 'Van Jacobson rescues TCP from congestion collapse',
    year: 1988,
    era: 'internet',
    summary: 'After the Internet suffered "congestion collapses" in 1986, Van Jacobson added slow start and congestion-avoidance algorithms to TCP, letting senders back off when the network is overloaded.',
    body: [
      'During the collapses, so many computers kept re-sending lost packets that the network spent its capacity on retransmissions; throughput on one path, between Lawrence Berkeley Laboratory and UC Berkeley, fell from 32 kbit/s to 40 bit/s — a drop of about a thousand times.',
      'Jacobson’s idea: treat lost packets as a sign of congestion, slow down sharply, then speed up gradually. His 1988 paper "Congestion Avoidance and Control" shaped every TCP implementation since; newer algorithms such as CUBIC and Google’s BBR refine the same idea.'
    ],
    tags: ['tcp-ip', 'networking', 'performance'],
    related: ['van-jacobson'],
    sources: [
      { t: 'TCP congestion control — Wikipedia', u: 'https://en.wikipedia.org/wiki/TCP_congestion_control', k: 'wiki', unverified: true },
      { t: 'Van Jacobson — Wikipedia', u: 'https://en.wikipedia.org/wiki/Van_Jacobson', k: 'wiki', unverified: true },
      { t: 'Congestion Avoidance and Control (SIGCOMM 1988) — paper PDF', u: 'https://people.eecs.berkeley.edu/~sylvia/cs268/papers/congavoid.pdf', k: 'paper' }
    ],
    checked: '2026-12'
  },
  {
    id: 'www-proposal-1989',
    title: 'Tim Berners-Lee proposes the World Wide Web at CERN',
    year: 1989,
    date: '1989-03',
    era: 'internet',
    summary: 'In March 1989 Tim Berners-Lee wrote "Information Management: A Proposal" at CERN, describing a system of linked hypertext documents across computers. His boss famously noted it was "vague but exciting".',
    body: [
      'CERN’s thousands of physicists used many incompatible computers, and information got lost. Berners-Lee proposed linking documents with **hypertext** so any page could point to any other, wherever it was stored.',
      'By the end of 1990, working with Robert Cailliau, he had built the three pieces the web still runs on: **HTML** (the page format), **HTTP** (the protocol to fetch pages) and **URLs** (addresses), plus the first web server and browser on a NeXT computer.'
    ],
    tags: ['web', 'hypertext', 'milestone'],
    related: ['tim-berners-lee', 'org-cern', 'www-public-1991'],
    sources: [
      { t: 'The birth of the Web — CERN', u: 'https://home.cern/science/computing/birth-web', k: 'official', unverified: true },
      { t: 'History of the World Wide Web — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_the_World_Wide_Web', k: 'wiki', unverified: true },
      { t: 'Information Management: A Proposal (1989) — W3C', u: 'https://www.w3.org/History/1989/proposal.html', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'www-public-1991',
    title: 'The World Wide Web opens to the public',
    year: 1991,
    date: '1991-08',
    era: 'internet',
    summary: 'On 6 August 1991 Berners-Lee posted a summary of the WorldWideWeb project to Internet newsgroups and invited anyone to use it. In April 1993 CERN put the web software into the public domain.',
    body: [
      'The first website, at `info.cern.ch`, explained what the web was and how to set up a server. The number of servers stayed small at first, but grew rapidly once graphical browsers appeared.',
      'CERN’s 1993 decision to release the technology royalty-free was crucial: anyone could build browsers and servers without paying or asking permission.'
    ],
    tags: ['web', 'milestone', 'open-standards'],
    related: ['tim-berners-lee', 'org-cern', 'www-proposal-1989', 'mosaic-1993'],
    sources: [
      { t: 'World Wide Web — Wikipedia', u: 'https://en.wikipedia.org/wiki/World_Wide_Web', k: 'wiki', unverified: true },
      { t: 'info.cern.ch — the first website', u: 'https://info.cern.ch', k: 'official' },
      { t: 'Licensing the Web — CERN', u: 'https://home.cern/science/computing/the-birth-of-the-web/licensing-web/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'linux-1991',
    title: 'Linus Torvalds announces Linux',
    year: 1991,
    date: '1991-08-25',
    era: 'internet',
    summary: 'A 21-year-old Finnish student, Linus Torvalds, posted that he was writing a free operating system kernel "just a hobby, won’t be big and professional". Linux now runs a large share of web servers, every one of the world’s 500 fastest supercomputers (since 2017) and every Android phone.',
    body: [
      'A **kernel** is the core of an operating system that manages memory, processes and hardware. Torvalds combined his kernel with GNU tools and, from 1992, released it under the GPL, so anyone could study and improve it.',
      'Thousands of developers and companies now contribute. "Distributions" such as Debian, Ubuntu, Red Hat Enterprise Linux and Fedora package Linux with other software. Many cloud servers — including those behind Indian apps and government portals — run Linux.'
    ],
    tags: ['os', 'open-source', 'linux'],
    related: ['linus-torvalds', 'gnu-project-1983', 'org-linux-foundation', 'git-2005'],
    sources: [
      { t: 'Linux — Wikipedia', u: 'https://en.wikipedia.org/wiki/Linux', k: 'wiki' },
      { t: 'History of Linux — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Linux', k: 'wiki' }
    ],
    confidence: 'medium',
    checked: '2026-12'
  },
  {
    id: 'mosaic-1993',
    title: 'NCSA Mosaic makes the web graphical',
    year: 1993,
    era: 'internet',
    summary: 'Mosaic, built at the US National Center for Supercomputing Applications by Marc Andreessen, Eric Bina and colleagues, showed images inline with text and ran on ordinary Windows and Mac PCs. Web use exploded.',
    body: [
      'Earlier browsers were mostly text-only or ran on specialist machines. Mosaic was easy to install and displayed pictures right inside the page — the web started to look like a magazine.',
      'Andreessen left to co-found Netscape in 1994. NCSA licensed Mosaic’s commercial rights to a company called Spyglass, which wrote its own browser; Microsoft licensed Spyglass Mosaic in 1995 as the basis of the first Internet Explorer, whose About box long said “Based on NCSA Mosaic”.'
    ],
    tags: ['web', 'browsers'],
    related: ['marc-andreessen', 'netscape-1994', 'www-public-1991'],
    sources: [
      { t: 'Mosaic (web browser) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mosaic_(web_browser)', k: 'wiki' },
      { t: 'National Center for Supercomputing Applications — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Center_for_Supercomputing_Applications', k: 'wiki', unverified: true },
      { t: 'NCSA Mosaic — NCSA', u: 'https://ncsa.illinois.edu/research/project-highlights/ncsa-mosaic/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'netscape-1994',
    title: 'Netscape Navigator launches the commercial web',
    year: 1994,
    date: '1994-12',
    era: 'internet',
    summary: 'Netscape Navigator 1.0 shipped in December 1994 and quickly became the most popular browser. Netscape’s 1995 stock-market debut is often seen as the start of the dot-com boom.',
    body: [
      'Netscape added features that made online business possible: **SSL** for encrypted connections, cookies to remember users, and soon afterwards **JavaScript** for interactive pages.',
      'Microsoft responded by bundling Internet Explorer free with Windows, triggering the "browser wars" and a US antitrust case. Netscape lost, but released its code in 1998 as the Mozilla project, which later produced Firefox.'
    ],
    tags: ['web', 'browsers', 'business'],
    related: ['marc-andreessen', 'mosaic-1993', 'ssl-1995', 'org-mozilla'],
    sources: [
      { t: 'Netscape Navigator — Wikipedia', u: 'https://en.wikipedia.org/wiki/Netscape_Navigator', k: 'wiki' },
      { t: 'Netscape — Wikipedia', u: 'https://en.wikipedia.org/wiki/Netscape', k: 'wiki' }
    ],
    confidence: 'medium',
    checked: '2026-12'
  },
  {
    id: 'amazon-founded-1994',
    title: 'Jeff Bezos founds Amazon as an online bookstore',
    year: 1994,
    date: '1994-07',
    era: 'internet',
    summary: 'Jeff Bezos founded the company that became Amazon in July 1994 near Seattle; its website opened in 1995 selling books. It grew into one of the world’s largest retailers — and, through AWS, one of the biggest cloud providers.',
    body: [
      'Books were a good first product: millions of titles, too many for any physical store, and easy to describe in a catalogue. Amazon invested heavily in its own computing systems to cope with huge traffic spikes at holiday time.',
      'Running that infrastructure at scale gave Amazon the skills to rent computing to others — the origin of Amazon Web Services in 2006. Amazon entered India with Amazon.in in 2013.'
    ],
    tags: ['e-commerce', 'business'],
    related: ['org-aws', 'aws-s3-ec2-2006'],
    sources: [
      { t: 'Amazon (company) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Amazon_(company)', k: 'wiki', unverified: true },
      { t: '10 years of Amazon in India — About Amazon India', u: 'https://www.aboutamazon.in/10-years-of-amazon', k: 'official' }
    ],
    confidence: 'medium',
    checked: '2026-12'
  },
  {
    id: 'ssl-1995',
    title: 'Netscape releases SSL, the forerunner of TLS',
    year: 1995,
    era: 'web',
    summary: 'Netscape shipped SSL 2.0 in 1995 and the redesigned SSL 3.0 in 1996 to encrypt web traffic. The IETF standardised its successor as TLS 1.0 in 1999 — the "S" in HTTPS.',
    body: [
      'SSL (Secure Sockets Layer) wraps an ordinary connection in encryption and uses certificates so your browser can check it is really talking to your bank and not an impostor. Without it, card numbers would cross the network as readable text.',
      'Every SSL version, and TLS 1.0 and 1.1, has since been retired because of weaknesses. Today’s browsers use TLS 1.2 or TLS 1.3, though people still casually say "SSL certificate".'
    ],
    tags: ['security', 'tls', 'web'],
    related: ['netscape-1994', 'tls-1-3-2018', 'lets-encrypt-2015'],
    sources: [
      { t: 'Transport Layer Security — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transport_Layer_Security', k: 'wiki' },
      { t: 'RFC 2246 — The TLS Protocol Version 1.0', u: 'https://www.rfc-editor.org/rfc/rfc2246', k: 'docs' }
    ],
    checked: '2026-12'
  },
  {
    id: 'vsnl-internet-india-1995',
    title: 'VSNL launches public Internet access in India',
    year: 1995,
    date: '1995-08-15',
    era: 'web',
    summary: 'On 15 August 1995, India’s Independence Day, the state-owned Videsh Sanchar Nigam Limited (VSNL) launched dial-up Internet access for the public, starting in a few big cities.',
    body: [
      'Before this, Internet access in India was mostly limited to research and academic networks such as ERNET. VSNL’s Gateway Internet Access Service started with the major metros, including Mumbai, Delhi, Kolkata and Chennai, and spread to other cities.',
      'Early access was slow (dial-up over phone lines, measured in kilobits per second) and costly — accounts cost thousands of rupees a year, often for a limited number of hours. Private Internet service providers were allowed later in the decade, and prices began to fall. The government sold control of VSNL to the Tata group in February 2002; it is now Tata Communications.'
    ],
    tags: ['india', 'internet', 'milestone'],
    related: ['bk-syngal', 'ernet-1986', 'org-ernet'],
    sources: [
      { t: 'Internet in India — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_in_India', k: 'wiki', unverified: true },
      { t: 'Tata Communications — Wikipedia', u: 'https://en.wikipedia.org/wiki/Tata_Communications', k: 'wiki' }
    ],
    confidence: 'medium',
    checked: '2026-12'
  },
  {
    id: 'google-founded-1998',
    title: 'Google is founded',
    year: 1998,
    date: '1998-09',
    era: 'web',
    summary: 'Stanford PhD students Larry Page and Sergey Brin incorporated Google in September 1998. Its PageRank method ranked pages by the links pointing to them, giving far better search results than rivals.',
    body: [
      'PageRank treats a link as a vote, and votes from important pages count more — a bit like judging a research paper by who cites it. The project began around 1996 at Stanford under the name BackRub.',
      'To index the whole web cheaply, Google built huge clusters of ordinary PCs and wrote software that tolerated constant hardware failure. The papers describing that software (GFS, MapReduce, Bigtable) reshaped how the industry builds large systems.'
    ],
    tags: ['search', 'web', 'business'],
    related: ['org-google', 'gfs-mapreduce-papers-2004', 'jeff-dean-sanjay-ghemawat'],
    sources: [
      { t: 'History of Google — Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Google', k: 'wiki' },
      { t: 'PageRank — Wikipedia', u: 'https://en.wikipedia.org/wiki/PageRank', k: 'wiki', unverified: true }
    ],
    checked: '2026-12'
  },
  {
    id: 'icann-1998',
    title: 'ICANN is created to coordinate names and numbers',
    year: 1998,
    era: 'web',
    summary: 'The Internet Corporation for Assigned Names and Numbers (ICANN), a non-profit public-benefit corporation, was set up in 1998 to take over coordination of domain names and IP addresses from the US government-funded IANA work led by Jon Postel.',
    body: [
      'Someone has to make sure that every domain name and IP address is unique and that the DNS root is consistent worldwide. Postel had done much of this personally for decades; he died on 16 October 1998, just as ICANN was being set up.',
      'For years the US Commerce Department kept an oversight role. In October 2016 that role ended and the IANA functions passed to a global multi-stakeholder community (governments, companies, engineers and civil society).'
    ],
    tags: ['governance', 'dns'],
    related: ['org-icann', 'org-iana', 'jon-postel', 'dns-1983'],
    sources: [
      { t: 'ICANN — Wikipedia', u: 'https://en.wikipedia.org/wiki/ICANN', k: 'wiki' },
      { t: 'ICANN — official site', u: 'https://www.icann.org', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'ipv6-spec-1998',
    title: 'IPv6 is specified to replace IPv4 addresses',
    year: 1998,
    date: '1998-12',
    era: 'web',
    summary: 'RFC 2460 (December 1998) specified IPv6, which uses 128-bit addresses instead of IPv4’s 32 bits, because the roughly 4.3 billion IPv4 addresses were clearly going to run out.',
    body: [
      'An IPv4 address looks like `203.0.113.7`; an IPv6 address looks like `2001:db8::1`. IPv6 has so many addresses (about 3.4 × 10^38) that every device can have its own globally reachable address.',
      'Adoption was slow because IPv4 and IPv6 cannot talk to each other directly, and tricks like NAT (many devices sharing one address) stretched IPv4. The standard was updated as RFC 8200 in 2017.'
    ],
    tags: ['ipv6', 'networking', 'protocols'],
    related: ['ipv6-launch-2012', 'org-ietf'],
    sources: [
      { t: 'IPv6 — Wikipedia', u: 'https://en.wikipedia.org/wiki/IPv6', k: 'wiki', unverified: true },
      { t: 'RFC 8200 — Internet Protocol, Version 6 (IPv6) Specification', u: 'https://www.rfc-editor.org/rfc/rfc8200', k: 'docs' }
    ],
    checked: '2026-12'
  }
);
