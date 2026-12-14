/* data/computing/orgs-1.js — collection: orgs (Internet governance and standards bodies, professional societies, research labs and open-source foundations) */
window.SITE.orgs.push(
  {
    id: 'org-ietf',
    title: 'Internet Engineering Task Force (IETF)',
    type: 'standards',
    founded: '1986',
    website: 'https://www.ietf.org',
    summary: 'The open, volunteer-driven body that develops most of the Internet’s technical standards — TCP/IP updates, HTTP, TLS, DNS extensions, email formats — and publishes them as RFCs.',
    body: [
      'Anyone can take part: there is no formal membership, just people participating through mailing lists and regular in-person meetings. Work is organised into working groups by area (routing, security, transport and so on), and decisions are made by "rough consensus and running code".',
      'Specifications become numbered **RFCs**, published by the RFC Editor. Not every RFC is a standard — some are informational or experimental (and a few are April Fools’ jokes). The IETF works under the oversight of the IAB and has administrative support from the Internet Society.'
    ],
    tags: ['standards', 'governance', 'protocols'],
    related: ['org-iab', 'org-isoc', 'ietf-first-meeting-1986'],
    sources: [
      { t: 'IETF — official site', u: 'https://www.ietf.org', k: 'official' },
      { t: 'Internet Engineering Task Force — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_Engineering_Task_Force', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-iab',
    title: 'Internet Architecture Board (IAB)',
    type: 'standards',
    founded: '1984 (from earlier ARPA advisory boards)',
    website: 'https://www.iab.org',
    summary: 'A small committee that looks after the long-term architecture of the Internet, oversees the RFC series and IETF processes, and liaises with other standards bodies.',
    body: [
      'The IAB grew out of the Internet Configuration Control Board, set up in 1979 to advise Vint Cerf, then running the Internet programme at DARPA; it became the Internet Advisory Board in 1984 and took the name Internet Architecture Board in 1992, when it came under the Internet Society.',
      'It writes architecture documents on topics such as privacy and the end-to-end principle, and oversees the IETF’s external relationships, including its relations with the RFC Editor and the IANA protocol registries.'
    ],
    tags: ['standards', 'governance'],
    related: ['org-ietf', 'org-isoc', 'org-iana'],
    sources: [
      { t: 'IAB — official site', u: 'https://www.iab.org', k: 'official' },
      { t: 'Internet Architecture Board — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_Architecture_Board', k: 'wiki' },
      { t: 'IAB history', u: 'https://www.iab.org/about/history/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-icann',
    title: 'ICANN (Internet Corporation for Assigned Names and Numbers)',
    type: 'nonprofit',
    founded: '1998',
    hq: 'Los Angeles, USA',
    website: 'https://www.icann.org',
    summary: 'The non-profit that coordinates the Internet’s unique identifiers — domain names, IP address pools and protocol numbers — so that every name and address on the Internet is unique.',
    body: [
      'ICANN accredits domain-name registrars, approves new top-level domains (such as `.app` or `.bharat`-style internationalised names), and sets policy through a "multi-stakeholder" model in which governments, businesses, technical experts and civil-society groups all take part. Governments, including India’s, advise through its Governmental Advisory Committee.',
      'It does not control what is on websites or who connects to the Internet. Until 2016 the US government kept a formal oversight role over its IANA functions; that oversight ended in October 2016.'
    ],
    tags: ['governance', 'dns'],
    related: ['org-iana', 'icann-1998', 'jon-postel', 'dns-1983'],
    sources: [
      { t: 'ICANN — official site', u: 'https://www.icann.org', k: 'official' },
      { t: 'ICANN — Wikipedia', u: 'https://en.wikipedia.org/wiki/ICANN', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-iana',
    title: 'IANA (Internet Assigned Numbers Authority)',
    type: 'nonprofit',
    founded: 'Role from the 1970s; named IANA around 1988',
    website: 'https://www.iana.org',
    summary: 'The function that keeps the Internet’s master lists: the DNS root zone, the top-level pools of IP addresses handed to regional registries, and the registries of protocol numbers and port numbers.',
    body: [
      'For decades this work was done largely by Jon Postel, mostly at the University of Southern California’s Information Sciences Institute; the name IANA first appeared in the RFC series in December 1988. Today it is performed by Public Technical Identifiers (PTI), an affiliate of ICANN.',
      'IANA does not hand out IP addresses to end users: it allocates large blocks to the five **Regional Internet Registries** — for India that is APNIC — which then allocate to ISPs and organisations. It also maintains lists such as "port 443 = HTTPS".'
    ],
    tags: ['governance', 'dns', 'ip-addresses'],
    related: ['org-icann', 'org-apnic', 'org-ripe-ncc', 'jon-postel'],
    sources: [
      { t: 'IANA — official site', u: 'https://www.iana.org', k: 'official' },
      { t: 'Internet Assigned Numbers Authority — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_Assigned_Numbers_Authority', k: 'wiki', unverified: true },
      { t: 'About the IANA stewardship transition — IANA', u: 'https://www.iana.org/help/pti-transition', k: 'official' },
      { t: 'The IANA timeline — Internet Society', u: 'https://www.internetsociety.org/ianatimeline/', k: 'reference' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-w3c',
    title: 'World Wide Web Consortium (W3C)',
    type: 'standards',
    founded: '1994',
    website: 'https://www.w3.org',
    summary: 'The standards body for the web, founded by Tim Berners-Lee, which develops specifications such as CSS, accessibility guidelines (WCAG) and many web APIs.',
    body: [
      'W3C was founded at MIT in 1994, with host institutions in Europe and Asia added later; in 2023 it became an independent public-interest non-profit. Members include browser makers, tech companies, universities and governments.',
      'HTML itself is now maintained mainly by WHATWG as a "living standard", while W3C focuses on CSS, accessibility, privacy and other web technologies. Its **WCAG** accessibility guidelines are widely referenced in laws and government procurement rules.'
    ],
    tags: ['standards', 'web'],
    related: ['tim-berners-lee', 'www-public-1991'],
    sources: [
      { t: 'W3C — official site', u: 'https://www.w3.org', k: 'official' },
      { t: 'World Wide Web Consortium — Wikipedia', u: 'https://en.wikipedia.org/wiki/World_Wide_Web_Consortium', k: 'wiki' },
      { t: 'W3C re-launched as a public-interest non-profit organization (2023)', u: 'https://www.w3.org/press-releases/2023/w3c-le-launched', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-isoc',
    title: 'Internet Society (ISOC)',
    type: 'nonprofit',
    founded: '1992',
    hq: 'Reston, Virginia, USA and Geneva, Switzerland',
    website: 'https://www.internetsociety.org',
    summary: 'A global non-profit, co-founded by Vint Cerf and others, that promotes an open and secure Internet, supports the IETF, and has local chapters around the world including in India.',
    body: [
      'ISOC provides the organisational home and funding support for the IETF and IAB. It campaigns on issues such as Internet shutdowns, encryption and community networks in unconnected areas.',
      'Much of its funding comes from the Public Interest Registry, which ISOC set up in 2002 to run the `.org` domain.'
    ],
    tags: ['governance', 'nonprofit'],
    related: ['org-ietf', 'org-iab', 'vint-cerf'],
    sources: [
      { t: 'Internet Society — official site', u: 'https://www.internetsociety.org', k: 'official' },
      { t: 'Internet Society — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_Society', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-ieee',
    title: 'IEEE',
    type: 'standards',
    founded: '1963',
    hq: 'New York and Piscataway, New Jersey, USA',
    website: 'https://www.ieee.org',
    summary: 'The world’s largest technical professional organisation for electrical and electronics engineering, and the standards body behind Ethernet (802.3), Wi-Fi (802.11) and floating-point arithmetic (754).',
    body: [
      'IEEE (originally the Institute of Electrical and Electronics Engineers) was formed in 1963 by merging the American Institute of Electrical Engineers and the Institute of Radio Engineers. It publishes many journals and runs conferences, and has large student and professional sections in India.',
      'Its **802** committee standardises local-area networks: 802.3 is Ethernet, 802.11 is Wi-Fi, 802.1Q defines VLANs. Wi-Fi brand names like "Wi-Fi 6" refer to versions of 802.11.'
    ],
    tags: ['standards', 'professional-society', 'networking'],
    related: ['ethernet-1973', 'org-acm'],
    sources: [
      { t: 'IEEE — official site', u: 'https://www.ieee.org', k: 'official' },
      { t: 'IEEE — Wikipedia', u: 'https://en.wikipedia.org/wiki/IEEE', k: 'wiki' },
      { t: 'IEEE History — Engineering and Technology History Wiki', u: 'https://ethw.org/IEEE_History', k: 'reference' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-acm',
    title: 'Association for Computing Machinery (ACM)',
    type: 'nonprofit',
    founded: '1947',
    hq: 'New York, USA',
    website: 'https://www.acm.org',
    summary: 'The largest scientific and educational society for computing, which publishes major journals and conferences and gives the A. M. Turing Award, often called the "Nobel Prize of computing".',
    body: [
      'ACM runs special interest groups (SIGs) such as SIGCOMM (networking), SIGMOD (databases) and SIGOPS (operating systems), whose conferences publish many landmark papers. Its Digital Library holds decades of computing research.',
      'The Turing Award has been given since 1966, when Alan Perlis was its first recipient. ACM also has an India council, and for four decades it ran the ICPC programming contest (now run by the independent ICPC Foundation), in which Indian university teams compete regularly.'
    ],
    tags: ['professional-society', 'research'],
    related: ['alan-turing', 'org-ieee'],
    sources: [
      { t: 'ACM — official site', u: 'https://www.acm.org', k: 'official' },
      { t: 'Association for Computing Machinery — Wikipedia', u: 'https://en.wikipedia.org/wiki/Association_for_Computing_Machinery', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-darpa',
    title: 'DARPA (Defense Advanced Research Projects Agency)',
    type: 'government',
    founded: '1958 (as ARPA)',
    hq: 'Arlington, Virginia, USA',
    website: 'https://www.darpa.mil',
    summary: 'The US Defense Department’s research agency, created after Sputnik, which funded the ARPANET, TCP/IP and much early computer-science research.',
    body: [
      'Founded as ARPA in February 1958 and renamed DARPA in 1972 (briefly ARPA again from 1993 to 1996), it funds high-risk, high-reward research through short-term programme managers rather than its own labs.',
      'Its Information Processing Techniques Office, led by Licklider, Taylor, Roberts and others, paid for the ARPANET, time-sharing, early AI and graphics research. Later DARPA projects contributed to GPS receivers, self-driving car challenges and voice assistants.'
    ],
    tags: ['government', 'funding', 'arpanet'],
    related: ['licklider-ipto-1962', 'arpanet-first-message-1969', 'jcr-licklider', 'bob-kahn'],
    sources: [
      { t: 'DARPA — official site', u: 'https://www.darpa.mil', k: 'gov' },
      { t: 'DARPA — Wikipedia', u: 'https://en.wikipedia.org/wiki/DARPA', k: 'wiki' },
      { t: 'ARPA renamed DARPA again — DARPA innovation timeline', u: 'https://www.darpa.mil/about/innovation-timeline/arpa-renamed-darpa-again', k: 'gov' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-bbn',
    title: 'BBN (Bolt Beranek and Newman)',
    type: 'company',
    founded: '1948',
    hq: 'Cambridge, Massachusetts, USA',
    summary: 'An acoustics consulting firm turned computing pioneer that built the ARPANET’s packet switches (IMPs) and was where Ray Tomlinson sent the first network email.',
    body: [
      'BBN won the 1968 ARPA contract to build the Interface Message Processors — the routers of the ARPANET — with a team led by Frank Heart that included Bob Kahn, who later moved to DARPA.',
      'Ray Tomlinson wrote the first network email program there in 1971. GTE bought BBN in 1997; after GTE merged with Bell Atlantic to form Verizon in 2000, the Internet-service arm was spun off as Genuity while BBN Technologies stayed with Verizon until a management buyout. It became part of the defence company Raytheon in 2009 (today RTX).'
    ],
    tags: ['company', 'arpanet', 'networking'],
    related: ['arpanet-first-message-1969', 'email-1971', 'bob-kahn', 'larry-roberts'],
    sources: [
      { t: 'BBN Technologies — Wikipedia', u: 'https://en.wikipedia.org/wiki/BBN_Technologies', k: 'wiki' },
      { t: 'Interface Message Processor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Interface_Message_Processor', k: 'wiki', unverified: true },
      { t: 'RTX BBN Technologies — Wikipedia', u: 'https://en.wikipedia.org/wiki/RTX_BBN_Technologies', k: 'wiki' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-xerox-parc',
    title: 'Xerox PARC',
    type: 'lab',
    founded: '1970',
    hq: 'Palo Alto, California, USA',
    summary: 'Xerox’s Palo Alto Research Center, where in the 1970s researchers invented Ethernet, the laser printer, the graphical user interface on the Alto computer and much of object-oriented programming (Smalltalk).',
    body: [
      'Under managers such as Bob Taylor, PARC gathered a remarkable team and built the **Alto** (1973), a personal computer with a bitmap screen, mouse, windows and networked printing — years before the Apple Macintosh (1984) or Microsoft Windows.',
      'Xerox famously did not commercialise most of these ideas; Apple and Microsoft did. PARC continued as a research company and was donated to the non-profit SRI International in 2023.'
    ],
    tags: ['lab', 'research', 'hci', 'networking'],
    related: ['ethernet-1973', 'bob-metcalfe', 'bob-taylor'],
    sources: [
      { t: 'PARC (company) — Wikipedia', u: 'https://en.wikipedia.org/wiki/PARC_(company)', k: 'wiki' },
      { t: 'Xerox Alto — Wikipedia', u: 'https://en.wikipedia.org/wiki/Xerox_Alto', k: 'wiki', unverified: true },
      { t: 'Xerox PARC — Computer History Museum', u: 'https://www.computerhistory.org/revolution/input-output/14/348', k: 'reference' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-bell-labs',
    title: 'Bell Labs',
    type: 'lab',
    founded: '1925',
    hq: 'Murray Hill, New Jersey, USA',
    website: 'https://www.bell-labs.com',
    summary: 'The research arm of the old US telephone monopoly AT&T, birthplace of the transistor, information theory, Unix and the C language; now part of Nokia.',
    body: [
      'Funded by AT&T’s steady telephone revenues, Bell Labs could pursue long-term research. Its scientists won multiple Nobel Prizes, and its inventions include the transistor (1947), Shannon’s information theory (1948), the solar cell, the laser’s groundwork, Unix (1969), C (1972) and C++.',
      'The labs stayed with AT&T after its 1984 break-up, passed to Lucent in 1996 and Alcatel-Lucent in 2006, and since Nokia bought Alcatel-Lucent in 2016 have been **Nokia Bell Labs**.'
    ],
    tags: ['lab', 'research'],
    related: ['transistor-1947', 'shannon-information-theory-1948', 'unix-1969', 'c-language-1972', 'dennis-ritchie', 'ken-thompson'],
    sources: [
      { t: 'Nokia Bell Labs — official site', u: 'https://www.bell-labs.com', k: 'official' },
      { t: 'Bell Labs — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bell_Labs', k: 'wiki' },
      { t: 'Bell Labs history — Nokia', u: 'https://www.nokia.com/bell-labs/about/history/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-cern',
    title: 'CERN',
    type: 'lab',
    founded: '1954',
    hq: 'Geneva, Switzerland',
    website: 'https://home.cern',
    summary: 'The European particle-physics laboratory, home of the Large Hadron Collider, where Tim Berners-Lee invented the World Wide Web to help physicists share information.',
    body: [
      'CERN’s huge experiments involve thousands of scientists worldwide, so it has always pushed computing: the web (1989–91), large-scale grid computing for analysing collider data, and open-source tools.',
      'In 1993 CERN released the web software into the public domain. India has collaborated with CERN for decades and became an Associate Member State in January 2017.'
    ],
    tags: ['lab', 'research', 'web'],
    related: ['tim-berners-lee', 'www-proposal-1989', 'www-public-1991'],
    sources: [
      { t: 'CERN — official site', u: 'https://home.cern', k: 'official' },
      { t: 'CERN — Wikipedia', u: 'https://en.wikipedia.org/wiki/CERN', k: 'wiki' },
      { t: 'India becomes Associate Member State of CERN', u: 'https://home.cern/india-becomes-associate-member-state-cern/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-nsf',
    title: 'National Science Foundation (NSF)',
    type: 'government',
    founded: '1950',
    hq: 'Alexandria, Virginia, USA',
    website: 'https://www.nsf.gov',
    summary: 'The US federal agency that funds basic research and education; it built NSFNET, the backbone that carried the Internet from a research network to a public one.',
    body: [
      'In the 1980s NSF funded supercomputer centres and the NSFNET backbone (from 1986) linking regional networks of universities. From 1981 it also funded CSNET for computer-science departments not on the ARPANET.',
      'The NSFNET backbone was retired in April 1995 and commercial providers took over its traffic, marking the Internet’s transition to private operation.'
    ],
    tags: ['government', 'funding', 'internet'],
    related: ['nsfnet-1986'],
    sources: [
      { t: 'NSF — official site', u: 'https://www.nsf.gov', k: 'gov' },
      { t: 'National Science Foundation — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Science_Foundation', k: 'wiki', unverified: true },
      { t: 'NSF shapes the Internet’s evolution — NSF Stories', u: 'https://www.nsf.gov/news/nsf-shapes-internets-evolution', k: 'gov' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-mozilla',
    title: 'Mozilla',
    type: 'nonprofit',
    founded: '1998 (project); 2003 (foundation)',
    hq: 'San Francisco, USA',
    website: 'https://www.mozilla.org',
    summary: 'The open-source community and non-profit foundation behind the Firefox browser and MDN Web Docs, born when Netscape released its browser code in 1998.',
    body: [
      'Firefox 1.0 (2004) broke Internet Explorer’s near-monopoly and pushed browsers toward open web standards, tabs and extensions. The Mozilla Foundation owns the for-profit Mozilla Corporation (created in 2005), which earns most of its revenue from search-engine deals, mainly with Google.',
      '**MDN Web Docs** is one of the best free references for HTML, CSS and JavaScript. Mozilla also incubated the Rust programming language and was a founding sponsor of Let’s Encrypt.'
    ],
    tags: ['open-source', 'web', 'browsers'],
    related: ['netscape-1994', 'org-isrg'],
    sources: [
      { t: 'Mozilla — official site', u: 'https://www.mozilla.org', k: 'official' },
      { t: 'Mozilla — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mozilla', k: 'wiki' },
      { t: 'History of the Mozilla Project', u: 'https://www.mozilla.org/about/history/', k: 'official' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-linux-foundation',
    title: 'Linux Foundation',
    type: 'nonprofit',
    founded: '2007',
    hq: 'San Francisco, USA',
    website: 'https://www.linuxfoundation.org',
    summary: 'A non-profit consortium that employs Linus Torvalds and hosts hundreds of open-source projects, including the Linux kernel’s infrastructure, Kubernetes (via CNCF), Node.js and many others.',
    body: [
      'It was formed in 2007 by merging the Open Source Development Labs and the Free Standards Group. Companies pay membership fees, and the foundation provides neutral governance, legal support, events and training (including Linux and Kubernetes certifications popular with Indian engineers).',
      'Its sub-foundations include the Cloud Native Computing Foundation, the OpenSSF (open-source security) and others.'
    ],
    tags: ['open-source', 'nonprofit'],
    related: ['linus-torvalds', 'linux-1991', 'org-cncf'],
    sources: [
      { t: 'Linux Foundation — official site', u: 'https://www.linuxfoundation.org', k: 'official' },
      { t: 'Linux Foundation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Linux_Foundation', k: 'wiki' },
      { t: 'OSDL, FSG merge to create Linux Foundation — eWeek', u: 'https://www.eweek.com/servers/osdl-fsg-merge-to-create-linux-foundation/', k: 'news' }
    ],
    checked: '2026-12'
  },
  {
    id: 'org-apache-software-foundation',
    title: 'Apache Software Foundation (ASF)',
    type: 'nonprofit',
    founded: '1999',
    website: 'https://www.apache.org',
    summary: 'A volunteer-run non-profit that hosts hundreds of open-source projects, starting with the Apache HTTP Server and including Hadoop, Kafka, Spark, Cassandra and Tomcat.',
    body: [
      'The Apache web server (from 1995) was for many years the most widely used web server. The foundation was created in 1999 to give the project a legal home, and grew into an umbrella for many others.',
      'Projects follow "the Apache Way": open, meritocratic decision-making on public mailing lists and releases under the permissive Apache License 2.0. Many of the big-data tools that Indian tech companies run — Kafka, Spark, Hadoop — are Apache projects.'
    ],
    tags: ['open-source', 'nonprofit', 'big-data'],
    related: ['gfs-mapreduce-papers-2004', 'bigtable-paper-2006'],
    sources: [
      { t: 'Apache Software Foundation — official site', u: 'https://www.apache.org', k: 'official' },
      { t: 'The Apache Software Foundation — Wikipedia', u: 'https://en.wikipedia.org/wiki/The_Apache_Software_Foundation', k: 'wiki' },
      { t: 'ASF history', u: 'https://www.apache.org/history', k: 'official' }
    ],
    checked: '2026-12'
  }
);
