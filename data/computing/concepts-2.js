/* data/computing/concepts-2.js — collection: concepts (networking and the web) */
window.SITE.concepts.push(
{
  id: 'osi-and-tcp-ip-layers',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Network layers: the OSI and TCP/IP models',
  category: 'networking',
  summary: 'Networking is split into layers, each solving one problem and relying on the layer below — from signals on a wire, up through addressing and reliable delivery, to applications like the web.',
  body: [
    'Sending a gift by courier involves many separate jobs: you wrap it and write a note (application), the courier puts it in a labelled packet (transport), sorting centres decide the route city by city (network), and trucks and planes physically carry it between hubs (link and physical). Nobody needs to understand everyone else’s job. Network **layers** divide the work the same way.',
    'The **OSI model** (published by ISO around 1984) has seven layers: 1 *Physical* (bits as signals on copper, fibre or radio), 2 *Data link* (frames between neighbouring devices, e.g. Ethernet, Wi-Fi, MAC addresses), 3 *Network* (addressing and routing across networks — IP), 4 *Transport* (end-to-end delivery between programs — TCP, UDP), 5 *Session*, 6 *Presentation*, and 7 *Application* (HTTP, DNS, SMTP).',
    'The internet actually runs on the simpler **TCP/IP model** (also called the internet protocol suite), usually drawn as four layers: **Link**, **Internet** (IP), **Transport** (TCP/UDP) and **Application**. OSI’s session and presentation jobs (like encryption with TLS) are folded into the application side. People still use OSI numbers as shorthand — a “Layer 7 load balancer” understands HTTP, while a “Layer 4” one only sees IP addresses and ports.',
    'Each layer wraps the data from the layer above with its own **header** — this is **encapsulation**. A web request becomes HTTP data, inside a TCP segment, inside an IP packet, inside an Ethernet or Wi-Fi frame. Each router unwraps only as far as the IP header to decide where to send it, then re-wraps it for the next link; only the destination unwraps all the way up.',
    'Why it matters: layering is why the same web browser works over Wi-Fi, 4G or fibre, and why new link technologies can be added without changing applications. When troubleshooting, engineers work up the layers: is the cable/Wi-Fi up? Do I have an IP address? Can I reach the server’s port? Does the application respond?'
  ],
  example: 'Loading a web page over home Wi-Fi: the browser creates an HTTP request (application), TCP adds port numbers and sequence numbers (transport), IP adds source and destination addresses (internet), and Wi-Fi adds MAC addresses for the hop to your router (link), which converts it to signals on the radio (physical).',
  tags: ['networking', 'osi', 'beginner'],
  related: ['packets-and-packet-switching', 'ip-addresses-and-subnets', 'tcp-handshake-and-reliability', 'http-and-https'],
  sources: [
    { t: 'OSI model — Wikipedia', u: 'https://en.wikipedia.org/wiki/OSI_model', k: 'wiki', unverified: true },
    { t: 'Internet protocol suite — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_protocol_suite', k: 'wiki', unverified: true },
    { t: 'RFC 1122: Requirements for Internet Hosts — Communication Layers', u: 'https://www.rfc-editor.org/rfc/rfc1122', k: 'reference', unverified: true }
  ]
},
{
  id: 'packets-and-packet-switching',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Packets and packet switching',
  category: 'networking',
  summary: 'The internet chops data into small packets that travel independently, sharing links with everyone else’s packets, and are reassembled at the destination. This is packet switching — the core idea behind ARPANET and the internet.',
  body: [
    'Imagine moving house using the postal system instead of one truck. You pack everything into numbered boxes, address each one, and post them. They may take different routes and arrive out of order, but you can reassemble the house using the numbers. Meanwhile the postal vans carry other people’s boxes too. That is **packet switching**.',
    'The older telephone network used **circuit switching**: a call reserved a dedicated path end to end for its whole duration, even during silences. **Packet switching**, developed independently by Paul Baran (RAND) and Donald Davies (UK National Physical Laboratory) in the 1960s and first deployed at scale in ARPANET, instead breaks messages into **packets**. Each carries a **header** (source and destination address, length, and other control data) and a **payload** (a slice of the actual data).',
    '**Routers** receive packets, look at the destination address, consult a **routing table** and forward each packet to the next hop — a method called **store-and-forward**. Links are shared by everyone, so capacity is used efficiently. If a link fails, later packets simply take another route. On Ethernet, a typical maximum packet size (**MTU**) is about 1,500 bytes, so a 1 MB photo becomes roughly 700 packets.',
    'The cost of sharing is unpredictability. When many packets arrive at a busy router, they wait in **queues** (adding delay that varies, called **jitter**), and if the queue is full some are **dropped**. IP itself is “best effort”: it does not promise delivery or order. Protocols above it — chiefly **TCP** — add retransmission and ordering where needed.',
    'Why it matters: packet switching made the internet cheap, resilient and able to carry any kind of data. It also explains everyday experiences: video calls stuttering on congested Wi-Fi, a download that slows when others start streaming, and the way the internet routes around failures.'
  ],
  example: 'Running `traceroute` (or `tracert` on Windows) to a website lists the routers your packets pass through — often 10–20 hops from Bengaluru to a server abroad — along with the delay to each, showing store-and-forward in action.',
  viz: 'packet-routing',
  tags: ['networking', 'packets', 'history'],
  related: ['osi-and-tcp-ip-layers', 'routing-and-bgp', 'tcp-handshake-and-reliability', 'congestion-control'],
  sources: [
    { t: 'Packet switching — Wikipedia', u: 'https://en.wikipedia.org/wiki/Packet_switching', k: 'wiki', unverified: true },
    { t: 'Network packet — Wikipedia', u: 'https://en.wikipedia.org/wiki/Network_packet', k: 'wiki', unverified: true }
  ]
},
{
  id: 'ip-addresses-and-subnets',
  confidence: 'medium',
  checked: '2026-12',
  title: 'IP addresses, subnets and CIDR',
  category: 'networking',
  summary: 'Every device on an IP network needs an address. An IPv4 address is 32 bits written as four numbers; a subnet groups addresses that share a prefix, written in CIDR notation like 192.168.1.0/24.',
  body: [
    'A postal address has a part that says which area (city and PIN code) and a part that says which house. An **IP address** works similarly: the first bits identify the **network**, the remaining bits identify the **host** (device) on that network. Routers only need to know how to reach networks, not every single device.',
    'An **IPv4** address is 32 bits, written as four decimal numbers from 0–255 separated by dots, like `203.0.113.25`. That allows about 4.3 billion addresses — not enough for today’s devices, which is why **NAT** and **IPv6** exist. Some ranges are reserved as **private** (RFC 1918): `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`, used inside homes and offices and not routed on the public internet. `127.0.0.1` is **localhost**, always meaning “this machine”.',
    'A **subnet** is a block of addresses that share the same leading bits. **CIDR notation** (Classless Inter-Domain Routing, introduced in 1993) writes the block as an address plus a **prefix length**: `192.168.1.0/24` means the first 24 bits are the network part, leaving 8 bits (256 addresses) for hosts. The same thing can be written as a **subnet mask**, `255.255.255.0`. In each subnet the first address names the network and the last is the **broadcast** address, so a /24 has 254 usable host addresses.',
    'When your device sends a packet, it checks whether the destination is in its own subnet. If yes, it delivers directly on the local network (finding the device’s hardware address with **ARP**); if not, it sends the packet to its **default gateway** — usually your home router — which forwards it onward. Addresses are usually handed out automatically by **DHCP** when you join a network.',
    'Why it matters: subnetting is how networks are organised and secured (separate subnets for office PCs, servers and guest Wi-Fi), how cloud networks (VPCs) are laid out, and how the global routing table stays manageable. CIDR blocks also show up in firewall rules and allow-lists.'
  ],
  formula: 'Addresses in a /p block = 2^(32 − p)  ·  usable hosts (IPv4, p ≤ 30) = 2^(32 − p) − 2',
  example: 'A cloud VPC uses `10.0.0.0/16` (65,536 addresses) and splits it into subnets: `10.0.1.0/24` for web servers and `10.0.2.0/24` for databases, each with 254 usable hosts. A laptop at `10.0.1.15` sending to `10.0.2.8` sees a different subnet and hands the packet to its gateway.',
  tags: ['networking', 'ip', 'subnetting'],
  related: ['bits-and-bytes', 'nat', 'ipv6', 'routing-and-bgp', 'osi-and-tcp-ip-layers'],
  sources: [
    { t: 'IP address — Wikipedia', u: 'https://en.wikipedia.org/wiki/IP_address', k: 'wiki', unverified: true },
    { t: 'Classless Inter-Domain Routing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing', k: 'wiki', unverified: true },
    { t: 'RFC 1918: Address Allocation for Private Internets', u: 'https://www.rfc-editor.org/rfc/rfc1918', k: 'reference', unverified: true }
  ]
},
{
  id: 'routing-and-bgp',
  checked: '2026-12',
  title: 'Routing and BGP: how the internet finds paths',
  category: 'networking',
  summary: 'Routers forward each packet one hop closer to its destination using routing tables. Inside a network, protocols like OSPF compute shortest paths; between the tens of thousands of networks that make up the internet, BGP exchanges reachability and policy.',
  body: [
    'A long road trip is a series of local decisions: at each junction a signboard says which way to the next town. No single sign knows the whole route. Routers work the same way: each looks at a packet’s destination address and picks the **next hop** from its **routing table**, choosing the most specific matching prefix (**longest-prefix match**).',
    'Routing tables are filled in by **routing protocols**. Inside one organisation’s network, **interior** protocols such as **OSPF** or **IS-IS** let routers share the state of their links and each compute shortest paths (using algorithms like Dijkstra’s). When a link fails, they notice within seconds and recompute.',
    'The internet is a network of networks — tens of thousands of **autonomous systems (AS)**, each an ISP, cloud provider, university or large company with its own AS number. They connect using the **Border Gateway Protocol (BGP)**, whose current version 4 dates from the mid-1990s (RFC 4271, 2006, is the current specification). Each AS announces which IP prefixes it can reach, and neighbours pass these announcements along with the list of ASes the route passes through (the **AS path**).',
    'BGP is about **policy** more than shortest distance: networks prefer routes through customers (who pay them) over peers and providers, and connect at **internet exchange points (IXPs)** to swap traffic cheaply. BGP largely trusts what neighbours announce, so mistakes or attacks can **hijack** or **leak** routes, sending traffic the wrong way. Security add-ons like **RPKI** let networks cryptographically check who may announce a prefix.',
    'Why it matters: BGP is the glue of the global internet. Major outages have been caused by BGP errors — in October 2021, Facebook, Instagram and WhatsApp disappeared for several hours after a configuration change withdrew the routes to their own DNS servers. Understanding routing explains why some sites are slow from India (traffic detours abroad) and why IXPs and local caches matter.'
  ],
  example: 'Your ISP’s router has entries for `0.0.0.0/0` (default route, “everything else”) and a more specific `142.250.0.0/15` learned via BGP from a Google peering link. A packet for `142.250.183.4` matches both, so the router uses the longer /15 prefix and sends it straight to Google.',
  viz: 'packet-routing',
  tags: ['networking', 'routing', 'bgp'],
  related: ['packets-and-packet-switching', 'ip-addresses-and-subnets', 'dns', 'ddos-attacks'],
  sources: [
    { t: 'Border Gateway Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/Border_Gateway_Protocol', k: 'wiki', unverified: true },
    { t: 'RFC 4271: A Border Gateway Protocol 4 (BGP-4)', u: 'https://www.rfc-editor.org/rfc/rfc4271', k: 'reference' },
    { t: 'Routing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Routing', k: 'wiki', unverified: true }
  ]
},
{
  id: 'dns',
  confidence: 'medium',
  checked: '2026-12',
  title: 'DNS: the internet’s phone book',
  category: 'networking',
  summary: 'The Domain Name System turns names people remember, like www.irctc.co.in, into IP addresses computers use. It is a worldwide, distributed, heavily cached database run by thousands of organisations.',
  body: [
    'You remember your friends’ names, not their phone numbers; your phone’s contacts list does the translation. The **Domain Name System (DNS)** is that contacts list for the internet: it translates a **domain name** like `www.example.com` into an **IP address** like `93.184.215.14` (example address).',
    'DNS is a hierarchy. At the top are the **root servers** (13 named root server identities, operated as hundreds of copies worldwide). Below them are **top-level domains (TLDs)** such as `.com`, `.org` and country codes like `.in` (managed for India by NIXI). Each TLD points to the **authoritative name servers** for individual domains, which hold the actual records.',
    'A lookup usually goes like this: your device asks a **recursive resolver** (run by your ISP, or public ones such as 8.8.8.8 or 1.1.1.1). If it does not have the answer cached, the resolver asks a root server (“who handles .com?”), then the .com TLD servers (“who handles example.com?”), then example.com’s authoritative servers (“what is the address of www?”), and returns the answer to you. Each answer carries a **TTL** (time to live) saying how long it may be cached, so most lookups are answered from caches in milliseconds.',
    'Common record types: **A** (IPv4 address), **AAAA** (IPv6 address), **CNAME** (alias to another name), **MX** (mail servers for the domain), **TXT** (free text, used for email security like SPF and for ownership checks) and **NS** (which servers are authoritative). DNS traditionally uses UDP on port 53; **DNSSEC** adds signatures so answers cannot be forged, and **DNS over HTTPS/TLS** encrypts queries for privacy.',
    'Why it matters: nearly every connection starts with a DNS lookup, so when DNS fails, everything seems “down”. DNS is also used for load balancing and CDNs (returning a nearby server’s address), for email routing, and sadly for attacks such as phishing look-alike domains and DNS hijacking.'
  ],
  example: 'Running `nslookup www.wikipedia.org` or `dig www.wikipedia.org` shows the resolver’s answer, including a CNAME and the A/AAAA records with their TTLs. Run it twice and the second answer usually comes back faster because it is cached.',
  viz: 'dns-resolution',
  tags: ['networking', 'dns', 'beginner'],
  related: ['how-the-web-works', 'cdns', 'udp', 'email-smtp', 'routing-and-bgp'],
  sources: [
    { t: 'Domain Name System — Wikipedia', u: 'https://en.wikipedia.org/wiki/Domain_Name_System', k: 'wiki', unverified: true },
    { t: 'RFC 1034: Domain Names — Concepts and Facilities', u: 'https://www.rfc-editor.org/rfc/rfc1034', k: 'reference', unverified: true },
    { t: 'Root Servers — IANA', u: 'https://www.iana.org/domains/root/servers', k: 'official', unverified: true }
  ]
},
{
  id: 'tcp-handshake-and-reliability',
  checked: '2026-12',
  title: 'TCP: the handshake and reliable delivery',
  category: 'networking',
  summary: 'TCP turns the internet’s unreliable packet delivery into a reliable, ordered stream of bytes between two programs. It opens connections with a three-way handshake and uses sequence numbers, acknowledgements and retransmissions.',
  body: [
    'Think of a careful phone call over a bad line. “Hello, can you hear me?” — “Yes, I can hear you, can you hear me?” — “Yes.” Then while talking, the listener keeps saying “got it” and the speaker repeats anything that was missed. **TCP** (Transmission Control Protocol) does exactly this for data.',
    'Before sending data, TCP opens a **connection** with a **three-way handshake**: the client sends a **SYN** (synchronise) with a random starting sequence number; the server replies **SYN-ACK**, acknowledging it and offering its own sequence number; the client sends an **ACK**. Now both sides agree on where numbering starts. This costs one network round trip before any data flows.',
    'Every byte sent has a **sequence number**. The receiver sends **acknowledgements (ACKs)** saying “I have everything up to byte N”. If the sender does not get an ACK within a **retransmission timeout**, or sees several duplicate ACKs pointing to a gap, it resends the missing data. The receiver uses sequence numbers to put out-of-order segments back in order and drop duplicates, and a **checksum** catches corrupted segments.',
    'TCP also does **flow control** — the receiver advertises a **window** saying how much more data it can accept, so a fast sender does not overwhelm a slow receiver — and **congestion control**, slowing down when the network itself is overloaded. Connections are closed with **FIN** messages from each side (or abruptly with **RST**). Programs are identified by **port numbers**, so one server can handle many connections at once.',
    'Why it matters: TCP carries most web, email, file-transfer and database traffic. Its handshake and in-order delivery add latency, which is why HTTP/3 moved to **QUIC** over UDP, and why real-time voice and games often use UDP. Defined originally in RFC 793 (1981), TCP’s current specification is RFC 9293 (2022).'
  ],
  example: 'If segment 3 of 5 is lost, the receiver keeps acknowledging “up to segment 2” when 4 and 5 arrive. After three duplicate ACKs, the sender assumes 3 was lost and resends it immediately (*fast retransmit*), without waiting for the timeout.',
  viz: 'tcp-handshake',
  tags: ['networking', 'tcp', 'transport'],
  related: ['udp', 'congestion-control', 'osi-and-tcp-ip-layers', 'tls', 'ports-and-sockets'],
  sources: [
    { t: 'Transmission Control Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transmission_Control_Protocol', k: 'wiki', unverified: true },
    { t: 'RFC 9293: Transmission Control Protocol (TCP)', u: 'https://www.rfc-editor.org/rfc/rfc9293', k: 'reference' }
  ]
},
{
  id: 'udp',
  confidence: 'medium',
  checked: '2026-12',
  title: 'UDP: fast, simple, no guarantees',
  category: 'networking',
  summary: 'UDP sends independent messages (datagrams) with no handshake, no acknowledgements and no ordering. It is used where speed matters more than perfection — voice, video, games, DNS — and as the base for QUIC.',
  body: [
    'TCP is a registered post with tracking and signatures. **UDP** (User Datagram Protocol) is dropping postcards in a box: quick and cheap, but no confirmation of delivery and no guarantee they arrive in order.',
    'UDP adds very little to IP: source and destination **port numbers**, a length and a checksum — an 8-byte header in total. There is no connection setup, so the first message can carry data immediately. Each **datagram** stands alone; if it is lost, UDP does nothing about it. It was defined in RFC 768 in 1980, and the specification is only about three pages long.',
    'This simplicity suits applications where late data is useless. In a video call, a lost packet from 200 ms ago is better skipped than resent; in an online game, only the latest position matters. **DNS** queries use UDP because a tiny question and answer fit in one datagram each, and retrying is cheap. **DHCP**, **NTP** (time sync) and many streaming protocols use it too.',
    'Applications that need some reliability build it themselves on top of UDP. The most important example is **QUIC**, developed at Google and standardised by the IETF in 2021, which implements encryption, reliable streams and congestion control over UDP. **HTTP/3** runs on QUIC, avoiding TCP’s head-of-line blocking and speeding up connection setup.',
    'Why it matters: choosing TCP or UDP is a basic design decision. UDP has no built-in congestion control, so careless use can flood networks, and because it is connectionless it is abused in **amplification DDoS** attacks, where small spoofed requests trigger large replies aimed at a victim.'
  ],
  example: 'A cricket live-stream app may use UDP-based protocols: if a few packets are lost you see a brief glitch, but the stream stays live. Downloading the match highlights as a file uses TCP (or QUIC), because every byte must arrive.',
  tags: ['networking', 'udp', 'transport'],
  related: ['tcp-handshake-and-reliability', 'dns', 'http-and-https', 'ddos-attacks'],
  sources: [
    { t: 'User Datagram Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/User_Datagram_Protocol', k: 'wiki', unverified: true },
    { t: 'RFC 768: User Datagram Protocol', u: 'https://www.rfc-editor.org/rfc/rfc768', k: 'reference', unverified: true },
    { t: 'RFC 9000: QUIC', u: 'https://www.rfc-editor.org/rfc/rfc9000', k: 'reference', unverified: true }
  ]
},
{
  id: 'congestion-control',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Congestion control: sharing the network fairly',
  category: 'networking',
  summary: 'If every sender blasted data as fast as possible, routers would overflow and the network would collapse. TCP congestion control makes each sender probe for spare capacity, then back off when it sees loss or delay.',
  body: [
    'On a highway, if everyone drives at full speed into a merge point, traffic jams and nobody moves. Ramp meters that pace cars keep traffic flowing. **Congestion control** is the internet’s ramp meter, built into every TCP sender.',
    'In the mid-1980s the young internet suffered **congestion collapse**: links were busy but almost nothing useful got through, because senders kept retransmitting into full queues. Van Jacobson and Michael Karels proposed fixes in 1988 that became the basis of TCP congestion control.',
    'Each sender keeps a **congestion window (cwnd)** — how much unacknowledged data it may have in flight. **Slow start** begins small and roughly doubles the window every round trip to quickly find capacity. After that, **congestion avoidance** grows it gently (about one segment per round trip) — **additive increase**. When loss is detected, the sender cuts the window sharply, often by half — **multiplicative decrease**. This **AIMD** pattern produces the classic “sawtooth” and lets many flows share a link roughly fairly.',
    'Modern variants refine this. **CUBIC** (the default in Linux for many years) grows the window faster after recovering from loss on fast, long links. Google’s **BBR** estimates the bottleneck bandwidth and round-trip time directly instead of waiting for loss. **ECN** lets routers mark packets to signal congestion before they have to drop them. Oversized router buffers can cause **bufferbloat** — huge delays when a link is busy — which smarter queue management tries to fix.',
    'Why it matters: congestion control is why a big download slows a video call on the same Wi-Fi, why speeds ramp up over the first second of a transfer, and why the internet keeps working as traffic grows. Anyone building protocols over UDP must implement something similar to be a good network citizen.'
  ],
  formula: 'Approx. throughput ≈ congestion window ÷ round-trip time  ·  AIMD: on each RTT cwnd += 1 segment; on loss cwnd = cwnd ÷ 2',
  example: 'With 1,500-byte segments and a 50 ms round trip, a window of 100 segments allows about 150 KB per 50 ms ≈ 3 MB/s (24 Mbps). Starting from 10 segments, slow start reaches 100 after about four round trips (10 → 20 → 40 → 80 → 160), i.e. roughly 0.2 seconds.',
  tags: ['networking', 'tcp', 'performance'],
  related: ['tcp-handshake-and-reliability', 'packets-and-packet-switching', 'latency-and-bandwidth', 'udp'],
  sources: [
    { t: 'TCP congestion control — Wikipedia', u: 'https://en.wikipedia.org/wiki/TCP_congestion_control', k: 'wiki', unverified: true },
    { t: 'RFC 5681: TCP Congestion Control', u: 'https://www.rfc-editor.org/rfc/rfc5681', k: 'reference', unverified: true }
  ]
},
{
  id: 'http-and-https',
  confidence: 'medium',
  checked: '2026-12',
  title: 'HTTP and HTTPS',
  category: 'web',
  summary: 'HTTP is the request–response language browsers and servers speak: the client asks for a resource with a method and headers, the server replies with a status code, headers and a body. HTTPS is the same thing inside an encrypted TLS connection.',
  body: [
    'Ordering at a counter follows a script: you say what you want (“one masala dosa”), add details (“no onion”), and the counter replies with a result (“here you go” or “sorry, sold out”). **HTTP** (HyperText Transfer Protocol), created by Tim Berners-Lee in 1989–91 for the World Wide Web, is that script between a **client** (often a browser) and a **server**.',
    'A **request** has a **method** (`GET` to fetch, `POST` to submit, `PUT`, `PATCH`, `DELETE`…), a **path** (`/search?q=chai`), **headers** (extra information such as `Host`, `Accept-Language`, `Cookie`, `Authorization`) and optionally a **body**. A **response** has a **status code** — 2xx success (200 OK), 3xx redirect (301, 304 Not Modified), 4xx client error (403 Forbidden, 404 Not Found, 429 Too Many Requests), 5xx server error (500, 503) — plus headers (`Content-Type`, `Cache-Control`, `Set-Cookie`) and the body (HTML, JSON, an image…).',
    'HTTP is **stateless**: each request is independent. To remember who you are, sites use **cookies** (small values the browser sends back with each request) or tokens. HTTP has evolved: **HTTP/1.1** (1997) added persistent connections; **HTTP/2** (2015) sends many requests at once over one connection in binary frames; **HTTP/3** (2022) runs over QUIC on UDP for faster setup and better behaviour on lossy mobile networks. The meaning of methods and status codes stayed the same.',
    '**HTTPS** is HTTP sent inside a **TLS** connection. TLS encrypts the traffic (so others on the café Wi-Fi cannot read it), protects it from tampering, and proves the server’s identity with a **certificate**. Browsers show a padlock and warn loudly on plain HTTP pages with forms. Since free certificates from **Let’s Encrypt** arrived in 2015–16, the large majority of web traffic has moved to HTTPS.',
    'Why it matters: HTTP is the common language of websites, mobile apps and APIs. Reading status codes and headers (your browser’s developer tools, Network tab) is a core debugging skill, and HTTP caching headers are among the cheapest ways to make sites faster.'
  ],
  example: 'Request: `GET /index.html HTTP/1.1` with `Host: www.example.com`. Response: `HTTP/1.1 200 OK`, `Content-Type: text/html`, `Cache-Control: max-age=3600`, followed by the HTML. The browser may reuse that copy for an hour without asking again.',
  tags: ['web', 'http', 'beginner'],
  related: ['tls', 'how-the-web-works', 'apis-and-rest', 'tcp-handshake-and-reliability', 'cdns'],
  sources: [
    { t: 'HTTP — MDN Web Docs', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', k: 'docs', unverified: true },
    { t: 'HTTP — Wikipedia', u: 'https://en.wikipedia.org/wiki/HTTP', k: 'wiki', unverified: true },
    { t: 'RFC 9110: HTTP Semantics', u: 'https://www.rfc-editor.org/rfc/rfc9110', k: 'reference', unverified: true }
  ]
},
{
  id: 'tls',
  checked: '2026-12',
  title: 'TLS: how HTTPS keeps connections private',
  category: 'security',
  summary: 'TLS (Transport Layer Security) wraps a connection in encryption and integrity checks and authenticates the server with a certificate. TLS 1.3 sets this up in a single round trip using key exchange plus digital signatures.',
  body: [
    'Two strangers want to whisper secrets across a crowded room where anyone may be listening, and one of them must also prove they are who they claim. **TLS** solves both problems: it lets a browser and a server agree on secret keys in public, check the server’s identity, then talk privately.',
    'TLS grew out of Netscape’s **SSL** (mid-1990s); SSL and early TLS versions are now considered insecure, and the current version is **TLS 1.3** (RFC 8446, 2018; revised in July 2026 as RFC 9846, which keeps the same version number). It sits between TCP (or QUIC) and the application, so the same protection is used for HTTPS, secure email, VPNs and APIs.',
    'In the **TLS 1.3 handshake**, the client sends a **ClientHello** listing supported cipher suites and a **key share** for an (elliptic-curve) **Diffie–Hellman** exchange. The server replies with its own key share; now both can compute the same shared secret without it ever crossing the wire. The server then sends its **certificate** and a **signature** proving it holds the matching private key, plus a *Finished* message. The client checks the certificate chain up to a trusted **certificate authority** and that the name matches the site. All this takes one round trip; with resumption, repeat visits can even send data immediately (“0-RTT”).',
    'After the handshake, data is protected with fast **symmetric** encryption such as **AES-GCM** or **ChaCha20-Poly1305**, which also detects tampering. Because a fresh Diffie–Hellman key is made each time, TLS 1.3 provides **forward secrecy**: stealing the server’s long-term key later does not decrypt past recorded sessions.',
    'Why it matters: TLS is what the padlock in your browser means. It protects passwords, UPI and card details, and private messages from eavesdroppers on public Wi-Fi or compromised networks. It does *not* mean a site is trustworthy — phishing sites can have valid certificates too; it only means your connection reaches the named domain privately.'
  ],
  example: 'In Chrome or Firefox, click the padlock → connection details to see that a site uses TLS 1.3 with, for example, X25519 key exchange and AES-128-GCM, and view the certificate chain from the site’s certificate up to a root authority.',
  viz: 'tls-handshake',
  tags: ['security', 'tls', 'https', 'encryption'],
  related: ['http-and-https', 'public-key-cryptography', 'digital-signatures-and-certificates', 'symmetric-encryption', 'encryption-at-rest-and-in-transit'],
  sources: [
    { t: 'Transport Layer Security — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transport_Layer_Security', k: 'wiki', unverified: true },
    { t: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', u: 'https://www.rfc-editor.org/rfc/rfc8446', k: 'reference' }
  ]
},
{
  id: 'how-the-web-works',
  confidence: 'medium',
  checked: '2026-12',
  title: 'What happens when you type a URL and press Enter',
  category: 'web',
  summary: 'Loading a web page chains together DNS, TCP or QUIC, TLS, HTTP, servers and databases, and finally the browser’s rendering engine — usually in well under a second.',
  body: [
    'Ordering a book online looks like one click, but behind it are a search, a warehouse, a courier and a doorstep delivery. Loading `https://www.example.in/news` is similar: a dozen systems cooperate in a fraction of a second.',
    '**1. Parse and look up.** The browser splits the URL into scheme (`https`), host (`www.example.in`) and path (`/news`), checks its caches, and if needed asks **DNS** for the server’s IP address. **2. Connect.** It opens a **TCP** connection (handshake) or a **QUIC** connection, then performs the **TLS** handshake to encrypt traffic and verify the certificate. **3. Request.** It sends an **HTTP** `GET /news` request with headers and any cookies.',
    '**4. Server side.** The request may first hit a **CDN** edge or a **load balancer**, which passes it to one of many **application servers**. The app checks who you are, queries **caches** and **databases**, perhaps calls other services, and builds a response — an HTML page or JSON data. **5. Response.** The server returns a status code (200 OK), headers and the HTML.',
    '**6. Render.** The browser parses HTML into the **DOM** (a tree of page elements), discovers CSS, JavaScript, fonts and images and fetches them (often in parallel), builds the styling tree, computes **layout** (where everything goes), and **paints** pixels on screen. **JavaScript** can then fetch more data and change the page without a full reload — this is how single-page apps work.',
    'Why it matters: this one question is a favourite in interviews because it touches every layer. It also shows where speed is lost — slow DNS, many round trips, large images, render-blocking scripts, slow database queries — and therefore where caching, CDNs, compression and HTTP/2–3 help.'
  ],
  example: 'Open your browser’s developer tools (F12), go to the Network tab and reload a news site. You will see dozens to hundreds of requests, each with timings broken into DNS lookup, initial connection, TLS, waiting for the server (TTFB) and content download.',
  tags: ['web', 'browser', 'interview'],
  related: ['dns', 'tcp-handshake-and-reliability', 'tls', 'http-and-https', 'cdns', 'load-balancing'],
  sources: [
    { t: 'World Wide Web — Wikipedia', u: 'https://en.wikipedia.org/wiki/World_Wide_Web', k: 'wiki', unverified: true },
    { t: 'Web browser — Wikipedia', u: 'https://en.wikipedia.org/wiki/Web_browser', k: 'wiki', unverified: true },
    { t: 'MDN Web Docs', u: 'https://developer.mozilla.org/en-US/', k: 'docs', unverified: true }
  ]
},
{
  id: 'cdns',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Content delivery networks (CDNs)',
  category: 'web',
  summary: 'A CDN keeps copies of a website’s content on servers spread around the world, so each user is served from somewhere nearby — faster pages, less load on the origin server and better protection from attacks.',
  body: [
    'A national biscuit brand does not ship every packet from its factory to your kirana store. It stocks regional warehouses, and your shop is supplied from the nearest one. A **content delivery network (CDN)** does this for websites: it places copies of content in many **edge** locations so that a user in Chennai is served from Chennai or Mumbai rather than from a server in Virginia.',
    'The original server is the **origin**. CDN edge servers (points of presence, **PoPs**) cache static files — images, video segments, JavaScript, CSS, software downloads — and increasingly whole pages and API responses. When a user requests a file, DNS tricks or **anycast** routing send them to a nearby edge. If the edge has a fresh copy (a **cache hit**) it responds immediately; otherwise it fetches from the origin, stores it, and serves it.',
    'How long a copy stays valid is controlled by HTTP headers like `Cache-Control: max-age=86400`, and site owners can **purge** content when it changes. Because physical distance sets a hard floor on latency (light in fibre covers roughly 200 km per millisecond), shaving thousands of kilometres off each round trip makes a big difference.',
    'Major CDNs include Akamai (one of the earliest, founded in 1998), Cloudflare, Amazon CloudFront, Fastly and Google’s. Large streaming and video services also build their own, often placing cache servers directly inside ISPs’ networks. CDNs also absorb **DDoS** attacks thanks to their huge capacity, terminate **TLS** near users, and run code at the edge.',
    'Why it matters: much of today’s internet traffic — video streaming, app updates, the cricket-final live stream watched by crores of people — is delivered from CDNs. Without them, origin servers and long-distance links would be overwhelmed.'
  ],
  example: 'An e-commerce site’s product images are served from `cdn.shop.example`. A user in Kochi gets them from a nearby edge in a few milliseconds; only the first request in that region, or one after the cache expires, travels to the origin in Mumbai.',
  tags: ['web', 'performance', 'caching'],
  related: ['caching-and-lru', 'dns', 'http-and-https', 'ddos-attacks', 'latency-and-bandwidth'],
  sources: [
    { t: 'Content delivery network — Wikipedia', u: 'https://en.wikipedia.org/wiki/Content_delivery_network', k: 'wiki', unverified: true },
    { t: 'HTTP caching — MDN Web Docs', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching', k: 'docs', unverified: true }
  ]
},
{
  id: 'nat',
  confidence: 'medium',
  checked: '2026-12',
  title: 'NAT: many devices, one public address',
  category: 'networking',
  summary: 'Network Address Translation lets a whole home or office share a single public IPv4 address. The router rewrites addresses and ports on the way out and remembers the mapping to send replies back to the right device.',
  body: [
    'An office has one public phone number and many internal extensions. Outgoing calls all show the main number; the receptionist remembers who called whom and routes the reply to the right desk. **NAT** (Network Address Translation) does this for IP addresses.',
    'Inside your home, devices get **private addresses** like `192.168.1.10` that are not routable on the internet. When your phone sends a packet out, the router replaces the private source address and port with its own **public address** and a chosen port, and records the mapping in a **translation table**. When the reply arrives at that public port, the router looks up the table and forwards it to `192.168.1.10`. Because it maps ports as well as addresses, this is often called **PAT** or NAT overload.',
    'NAT became universal in the late 1990s and 2000s as a way to stretch the limited supply of IPv4 addresses. Many mobile operators and some broadband ISPs in India and elsewhere go further with **carrier-grade NAT (CGNAT)**: thousands of customers share a pool of public addresses, and your router’s “public” address is itself private.',
    'Side effects: devices behind NAT cannot easily receive incoming connections, which breaks some peer-to-peer apps, games and home servers. Workarounds include **port forwarding**, UPnP, and techniques like **STUN/TURN/ICE** used by video-calling apps to punch through. NAT also hides internal structure, which people sometimes mistake for a firewall — it helps, but is not a substitute.',
    'Why it matters: NAT is why the internet did not run out of IPv4 addresses years ago, and why your laptop’s IP (`192.168.x.x`) differs from the one websites see. **IPv6**, with its enormous address space, aims to make NAT unnecessary by giving every device a globally unique address.'
  ],
  example: 'Laptop `192.168.1.10:51000` and phone `192.168.1.11:51000` both visit the same website. The router sends them out as `49.36.x.x:40001` and `49.36.x.x:40002`, and uses those port numbers to route each reply back to the right device.',
  tags: ['networking', 'ipv4', 'nat'],
  related: ['ip-addresses-and-subnets', 'ipv6', 'firewalls-and-zero-trust', 'ports-and-sockets'],
  sources: [
    { t: 'Network address translation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Network_address_translation', k: 'wiki', unverified: true },
    { t: 'RFC 3022: Traditional IP Network Address Translator', u: 'https://www.rfc-editor.org/rfc/rfc3022', k: 'reference', unverified: true }
  ]
},
{
  id: 'wifi-and-mobile-networks',
  checked: '2026-12',
  title: 'Wi-Fi and mobile networks (4G/5G) basics',
  category: 'networking',
  summary: 'Wi-Fi connects devices to a nearby router over short-range radio; mobile networks connect phones to cell towers run by operators. Both turn bits into radio waves and share limited airwaves among many users.',
  body: [
    'Both Wi-Fi and mobile data are like a crowded room where everyone talks by radio. They need rules for who speaks when, on which frequency, and how loudly, so that messages are not drowned out. The difference is scale: Wi-Fi is your living room; a mobile network is the whole city.',
    '**Wi-Fi** is the brand name for the IEEE **802.11** family of standards. A **router/access point** broadcasts a network name (**SSID**); devices join with a password, protected today by **WPA2** or **WPA3** encryption. Wi-Fi uses unlicensed bands around **2.4 GHz** (longer range, more interference), **5 GHz** (faster, shorter range) and, with Wi-Fi 6E and 7, **6 GHz**. Devices take turns using a “listen before talk” method, and newer generations (Wi-Fi 6 = 802.11ax) serve many devices at once more efficiently.',
    '**Mobile networks** use licensed spectrum bought by operators (in India through government auctions) and a grid of **cells**, each served by a base station. As you move, your phone is **handed over** from cell to cell. Generations: 2G (digital voice and SMS), 3G (mobile data), **4G LTE** (all-IP, fast broadband — the basis of India’s cheap-data boom after 2016), and **5G** (higher speeds, lower latency, more devices per area, using bands from below 1 GHz up to millimetre-wave). India launched commercial 5G services in October 2022.',
    'Your phone’s **SIM** identifies you to the operator. Data travels by radio to the tower, then over fibre or microwave links to the operator’s **core network**, and out to the internet — usually behind carrier-grade NAT. Radio is a shared, noisy medium, so signal strength, distance, walls and the number of users all affect speed and latency.',
    'Why it matters: for most people in India, the internet *is* mobile data. Understanding radio limits explains dead zones, why 5 GHz Wi-Fi is faster but weaker through walls, why speeds drop in crowded stadiums, and why apps must handle flaky connections gracefully.'
  ],
  example: 'If your laptop is slow in the far bedroom, switching from the 5 GHz to the 2.4 GHz network may improve reach at lower peak speed; a mesh Wi-Fi system or a second access point fixes it properly.',
  tags: ['networking', 'wireless', 'mobile'],
  related: ['osi-and-tcp-ip-layers', 'nat', 'latency-and-bandwidth'],
  sources: [
    { t: 'Wi-Fi — Wikipedia', u: 'https://en.wikipedia.org/wiki/Wi-Fi', k: 'wiki' },
    { t: 'Cellular network — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cellular_network', k: 'wiki', unverified: true },
    { t: '5G — Wikipedia', u: 'https://en.wikipedia.org/wiki/5G', k: 'wiki', unverified: true }
  ]
},
{
  id: 'ipv6',
  confidence: 'medium',
  checked: '2026-12',
  title: 'IPv6: the internet’s bigger address space',
  category: 'networking',
  summary: 'IPv6 uses 128-bit addresses instead of IPv4’s 32 bits — enough for every device to have its own global address. It has been rolling out alongside IPv4 for years, and India is one of the leading countries in adoption.',
  body: [
    'If a city’s phone numbers had only 4 digits, it would run out once it grew past 10,000 phones, and people would start sharing numbers through switchboards. Moving to 10-digit numbers fixes the problem for good. **IPv6** is that upgrade for internet addresses.',
    'IPv4’s 32 bits allow about 4.3 billion addresses; the central IANA pool ran out in 2011 and four of the five regional registries (APNIC, RIPE NCC, LACNIC, ARIN) had exhausted their free pools by 2015, with AFRINIC close behind. **IPv6**, standardised in the late 1990s (current spec RFC 8200), uses **128-bit** addresses — about 3.4 × 10³⁸, more than enough to give every device on Earth trillions of addresses. Addresses are written as eight groups of four hex digits, e.g. `2001:0db8:0000:0000:0000:ff00:0042:8329`, shortened by dropping leading zeros and replacing one run of zero groups with `::` → `2001:db8::ff00:42:8329`.',
    'IPv6 also simplifies some things: a cleaner fixed-size header, no fragmentation by routers, and **SLAAC** (stateless address autoconfiguration) so devices can create their own addresses from the network prefix. A typical home gets a whole **/64** or larger block. `::1` is the IPv6 localhost.',
    'IPv6 is not directly compatible with IPv4, so the internet runs both side by side (**dual stack**), with translation (NAT64) where needed. Browsers try both and use whichever connects first (“Happy Eyeballs”). Adoption has been slow globally but is high in India, largely because large mobile networks such as Jio deployed IPv6 extensively; Google’s public statistics have shown a large share of Indian users reaching it over IPv6.',
    'Why it matters: IPv6 removes the need for NAT, simplifies peer-to-peer connections and the Internet of Things, and avoids the rising cost of scarce IPv4 addresses. Engineers need to remember it in firewalls, logs, allow-lists and code that assumes addresses look like `a.b.c.d`.'
  ],
  formula: 'IPv6 addresses = 2¹²⁸ ≈ 3.4 × 10³⁸  ·  addresses in a /64 = 2⁶⁴ ≈ 1.8 × 10¹⁹',
  example: 'Running `ip -6 addr` (Linux) or `ipconfig` (Windows) on a phone hotspot or Jio broadband often shows a global address starting with `2405:` or `2409:` alongside an IPv4 private address — the device is dual-stacked.',
  tags: ['networking', 'ipv6'],
  related: ['ip-addresses-and-subnets', 'nat', 'bits-and-bytes'],
  sources: [
    { t: 'IPv6 — Wikipedia', u: 'https://en.wikipedia.org/wiki/IPv6', k: 'wiki', unverified: true },
    { t: 'RFC 8200: Internet Protocol, Version 6 (IPv6) Specification', u: 'https://www.rfc-editor.org/rfc/rfc8200', k: 'reference', unverified: true },
    { t: 'IPv6 adoption statistics — Google', u: 'https://www.google.com/intl/en/ipv6/statistics.html', k: 'dataset', unverified: true }
  ]
},
{
  id: 'email-smtp',
  confidence: 'medium',
  checked: '2026-12',
  title: 'How email works: SMTP, IMAP and friends',
  category: 'networking',
  summary: 'Email is a relay system: your mail app hands a message to a server using SMTP, servers pass it along to the recipient’s domain (found via DNS MX records), and the recipient reads it with IMAP or a web app. SPF, DKIM and DMARC fight spoofing.',
  body: [
    'Email works like the post office. You drop a letter at your local post office, it is sorted and sent to the destination city’s post office, which holds it in your friend’s mailbox until they collect it. Each step is handled by a different party following shared rules.',
    '**SMTP** (Simple Mail Transfer Protocol), first specified in 1982 (RFC 821; current RFC 5321), moves mail between servers. When you send from `you@company.in` to `friend@example.org`, your mail client **submits** the message to your provider’s server (usually on port 587, authenticated and encrypted). That server looks up the **MX records** for `example.org` in DNS, connects to one of those servers and transfers the message with commands like `MAIL FROM`, `RCPT TO` and `DATA`.',
    'The recipient’s server stores the message in their mailbox. They read it with **IMAP** (keeps mail on the server and syncs folders across devices), the older **POP3** (downloads and often deletes from the server) or, most often today, a webmail or app that uses its own API. An email itself has **headers** (From, To, Subject, Date, Received lines showing its path) and a **body**, with attachments encoded using **MIME**.',
    'SMTP originally trusted whatever “From” address a sender claimed, which made spoofing and spam easy. Modern defences, published as DNS TXT records, include **SPF** (which servers may send for this domain), **DKIM** (a digital signature on the message proving the domain sent it unaltered) and **DMARC** (what to do when checks fail, and where to send reports). Servers also use **STARTTLS** to encrypt server-to-server hops, though that does not encrypt the message end to end.',
    'Why it matters: email remains the backbone of account sign-ups, password resets and business communication — and a top route for phishing. Knowing how to read headers and check SPF/DKIM/DMARC results helps spot forged mail, and setting them up correctly keeps your organisation’s mail out of spam folders.'
  ],
  example: 'In Gmail, “Show original” on a message displays its full headers, including SPF, DKIM and DMARC results (PASS or FAIL) and the chain of `Received:` lines listing every server the message passed through.',
  tags: ['email', 'smtp', 'dns'],
  related: ['dns', 'phishing-and-social-engineering', 'digital-signatures-and-certificates', 'ports-and-sockets'],
  sources: [
    { t: 'Simple Mail Transfer Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/Simple_Mail_Transfer_Protocol', k: 'wiki', unverified: true },
    { t: 'RFC 5321: Simple Mail Transfer Protocol', u: 'https://www.rfc-editor.org/rfc/rfc5321', k: 'reference', unverified: true },
    { t: 'DMARC — Wikipedia', u: 'https://en.wikipedia.org/wiki/DMARC', k: 'wiki', unverified: true }
  ]
},
{
  id: 'ports-and-sockets',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Ports and sockets',
  category: 'networking',
  summary: 'An IP address gets data to the right machine; a port number gets it to the right program on that machine. A socket is the software endpoint a program uses to send and receive over the network.',
  body: [
    'An apartment building has one street address but many flats. A letter needs both the building address and the flat number. On the internet, the **IP address** is the building and the **port number** is the flat: it tells the operating system which program should receive the data.',
    'Port numbers are 16-bit values (0–65535) used by TCP and UDP. Well-known services have standard ports assigned by **IANA**: 80 for HTTP, 443 for HTTPS, 22 for SSH, 25 and 587 for SMTP, 53 for DNS, 3306 for MySQL and 5432 for PostgreSQL. A client usually picks a random high **ephemeral port** for its side of a connection.',
    'A TCP connection is uniquely identified by four values — source IP, source port, destination IP, destination port (plus the protocol) — sometimes called the **5-tuple**. That is why one web server on port 443 can handle thousands of simultaneous visitors: each connection has a different client address or port.',
    'A **socket** is the programming interface to all this, introduced in BSD Unix in the early 1980s and copied almost everywhere. A server creates a socket, **binds** it to a port, **listens**, and **accepts** incoming connections; a client creates a socket and **connects** to the server’s address and port. Then both sides read and write bytes much like a file.',
    'Why it matters: ports appear in URLs (`http://localhost:8080`), firewall rules, cloud security groups and error messages (“address already in use” means another program has that port). Scanning which ports are open is also one of the first steps attackers take, so closing unused ones is basic hygiene.'
  ],
  example: 'Running `ss -tlnp` (Linux) or `netstat -ano` (Windows) lists programs listening on ports. You might see a database on 5432 and a development web server on 3000; browsing to `http://localhost:3000` connects to that server.',
  tags: ['networking', 'tcp', 'udp'],
  related: ['tcp-handshake-and-reliability', 'udp', 'nat', 'firewalls-and-zero-trust', 'system-calls'],
  sources: [
    { t: 'Port (computer networking) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Port_(computer_networking)', k: 'wiki', unverified: true },
    { t: 'Network socket — Wikipedia', u: 'https://en.wikipedia.org/wiki/Network_socket', k: 'wiki', unverified: true },
    { t: 'Service Name and Transport Protocol Port Number Registry — IANA', u: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml', k: 'reference', unverified: true }
  ]
},
{
  id: 'latency-and-bandwidth',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Latency vs bandwidth',
  category: 'networking',
  summary: 'Bandwidth is how much data a link can carry per second; latency is how long one piece of data takes to get across. A fat pipe does not help if every request has to wait for a long round trip.',
  body: [
    'Compare a highway to a water pipe. **Bandwidth** is the number of lanes (or the pipe’s width): how much can flow per second. **Latency** is the travel time from one end to the other. A ten-lane highway from Bengaluru to Delhi carries enormous traffic, but each car still takes over a day to arrive.',
    'Bandwidth is measured in bits per second (Mbps, Gbps). Latency is measured in milliseconds, often as **round-trip time (RTT)** — what `ping` reports. Latency has several parts: **propagation** (limited by the speed of light; roughly 5 ms per 1,000 km in fibre one way), **transmission** (pushing the bits onto the link), **queuing** in busy routers and **processing**.',
    'Many everyday actions are latency-bound, not bandwidth-bound. Loading a web page involves DNS lookups, TCP and TLS handshakes and many small requests, each costing at least one round trip. On a 200 ms RTT link, five sequential round trips cost a full second no matter how fast your plan is. That is why CDNs, connection reuse, HTTP/2–3 and fewer round trips matter so much.',
    '**Throughput** is what you actually get, often less than bandwidth because of protocol overhead, congestion and TCP’s window. The **bandwidth–delay product** (bandwidth × RTT) tells you how much data must be “in flight” to keep a link full — large on fast long-distance links.',
    'Why it matters: gamers and video-callers care about latency and **jitter** (variation in latency); people downloading large files care about bandwidth. Engineers must design for both — for example, putting servers closer to users, batching requests, and avoiding chatty protocols across continents.'
  ],
  formula: 'Time to fetch ≈ RTT × (number of round trips) + size ÷ bandwidth  ·  bandwidth–delay product = bandwidth × RTT',
  example: 'Fetching a 100 KB file over a 100 Mbps link takes 8 ms of transmission. If the server is in the US (RTT ≈ 250 ms from India) and the fetch needs DNS + TCP + TLS + request ≈ 4 round trips, the total is about 1 second — latency dominates. From a CDN edge in Mumbai (RTT ≈ 20 ms) it takes under 0.1 s.',
  tags: ['networking', 'performance'],
  related: ['congestion-control', 'cdns', 'tcp-handshake-and-reliability', 'wifi-and-mobile-networks'],
  sources: [
    { t: 'Latency (engineering) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Latency_(engineering)', k: 'wiki', unverified: true },
    { t: 'Bandwidth-delay product — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bandwidth-delay_product', k: 'wiki', unverified: true }
  ]
},
{
  id: 'load-balancing',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Load balancing',
  category: 'distributed',
  summary: 'A load balancer sits in front of a group of servers and spreads incoming requests across them, skipping unhealthy ones. It lets a service grow by adding servers and survive when some fail.',
  body: [
    'A big bank branch has one queue and many counters; a staff member at the front directs each customer to the next free counter, and closes the queue to a counter whose teller has gone on break. A **load balancer** plays that role for servers.',
    'Clients connect to one address (a **virtual IP** or hostname). The load balancer forwards each connection or request to one server in a **pool**, using an algorithm: **round robin** (take turns), **weighted round robin** (bigger servers get more), **least connections** (send to the least busy), **least response time**, or **hashing** on the client IP or a key (so the same user tends to reach the same server). It runs **health checks** and stops sending traffic to servers that fail them.',
    '**Layer 4** load balancers work on TCP/UDP connections using IPs and ports — fast and protocol-agnostic. **Layer 7** load balancers understand HTTP, so they can route `/api` to one pool and `/images` to another, terminate TLS, add headers and do **sticky sessions** using cookies. Examples include Nginx, HAProxy, Envoy, and cloud services like AWS Elastic Load Balancing. At global scale, **DNS-based** and **anycast** load balancing send users to the nearest data centre.',
    'Load balancers enable **horizontal scaling** (add more identical servers instead of buying a bigger one) and **zero-downtime deployments** (drain traffic from old servers while new ones come up). They work best when servers are **stateless** — session data lives in a shared store, not in one server’s memory. The load balancer itself must not become a single point of failure, so it is usually run as a redundant pair or cluster.',
    'Why it matters: every large website and app relies on load balancing. Choosing the algorithm matters: plain round robin can overload a slow server, while least-connections adapts to it.'
  ],
  example: 'Four app servers sit behind a load balancer using least connections. During an IPL final, traffic doubles; the team adds four more servers to the pool and the balancer starts using them within seconds. When one crashes, its health check fails and it is removed until it recovers.',
  viz: 'load-balancing',
  tags: ['scalability', 'system-design'],
  related: ['microservices', 'consistent-hashing', 'cdns', 'caching-and-lru', 'how-the-web-works'],
  sources: [
    { t: 'Load balancing (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Load_balancing_(computing)', k: 'wiki', unverified: true },
    { t: 'NGINX documentation: HTTP load balancing', u: 'https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/', k: 'docs', unverified: true }
  ]
},
{
  id: 'message-queues',
  confidence: 'medium',
  checked: '2026-12',
  title: 'Message queues and event streams',
  category: 'distributed',
  summary: 'A message queue lets one part of a system drop off work for another to pick up later. It decouples services, absorbs traffic spikes and makes retries possible. Event streams like Kafka keep an ordered log that many consumers can read.',
  body: [
    'At a busy restaurant, waiters do not stand at the stove waiting for each dish. They pin order slips on a rail; cooks take them in turn. If a rush comes, slips pile up but no orders are lost, and waiters keep taking new ones. A **message queue** is that order rail between software components.',
    'A **producer** sends a **message** to a queue; a **consumer** later receives and processes it, then **acknowledges** it so it is removed. If the consumer crashes before acknowledging, the message is delivered again. Popular systems include **RabbitMQ**, **Amazon SQS**, **Google Pub/Sub** and Redis-based queues. In **publish–subscribe** (pub/sub), one message is delivered to every interested subscriber rather than one worker.',
    '**Event streaming** platforms such as **Apache Kafka** (open-sourced by LinkedIn in 2011) store messages in an append-only, partitioned **log** kept for days or longer. Many independent consumer groups can read the same stream at their own pace and even replay history — useful for analytics, audit trails and rebuilding data.',
    'Queues bring benefits: **decoupling** (the sender need not know who processes the work or whether they are up), **buffering** spikes, **scaling** by adding consumers, and **asynchronous** processing so users are not kept waiting. They also bring challenges. Most systems guarantee **at-least-once** delivery, so consumers must be **idempotent** (processing the same message twice must be harmless). Ordering may only be guaranteed within a partition, and repeatedly failing “poison” messages go to a **dead-letter queue** for inspection.',
    'Why it matters: queues are behind order processing, notifications, payment reconciliation, log pipelines and video encoding in nearly every large system. They turn a fragile chain of synchronous calls into a resilient flow.'
  ],
  example: 'When you upload a video, the web server stores the file, puts a message `{"videoId": 42}` on a queue and immediately replies “processing”. Encoding workers pick up the message, create 360p/720p/1080p versions and mark the job done; if a worker dies mid-way, another picks the message up again.',
  tags: ['distributed', 'async', 'system-design'],
  related: ['microservices', 'serverless', 'sharding-and-replication'],
  sources: [
    { t: 'Message queue — Wikipedia', u: 'https://en.wikipedia.org/wiki/Message_queue', k: 'wiki', unverified: true },
    { t: 'Apache Kafka documentation', u: 'https://kafka.apache.org/documentation/', k: 'docs', unverified: true }
  ]
}
);
