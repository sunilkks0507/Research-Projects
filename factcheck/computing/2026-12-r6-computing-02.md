# computing slice 02 — round 6 (2026-12-14)
Files: data/computing/concepts-2.js
Searches used: 11

| id | result | notes |
|---|---|---|
| osi-and-tcp-ip-layers | ~ medium | ISO 1984 confirmed; no listed source URL appeared |
| packets-and-packet-switching | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| ip-addresses-and-subnets | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| routing-and-bgp | ✓ checked | RFC 4271 and Facebook Oct 2021 BGP/DNS outage confirmed |
| dns | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| tcp-handshake-and-reliability | ✓ checked | RFC 9293 (Aug 2022) and 3-way handshake confirmed |
| udp | ~ medium | QUIC RFC 9000 2021 confirmed; RFC 768 1980 not shown in results |
| congestion-control | ~ medium | Jacobson 1988 paper confirmed; source URLs not seen |
| http-and-https | ~ medium | RFC 9114 (2022), QUIC RFC 9000 (2021) confirmed; no listed source seen |
| tls | ✓ checked | RFC 8446 (2018), forward secrecy, 0-RTT confirmed; RFC 9846 now supersedes, text updated |
| how-the-web-works | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| cdns | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| nat | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| wifi-and-mobile-networks | ✓ checked | bands, Wi-Fi 6E, WPA3 confirmed; India 5G Oct 2022 not confirmed but low risk |
| ipv6 | ~ medium | corrected IPv4 exhaustion claim; India share not confirmed |
| email-smtp | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| ports-and-sockets | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| latency-and-bandwidth | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| load-balancing | ~ medium | general claims consistent; listed sources not seen in results, marked unverified |
| message-queues | ~ medium | Kafka open-sourced 2011 confirmed; listed source URLs not seen |

## Corrections
- ipv6: "regional registries ran out between 2011 and 2019" → IANA pool 2011; APNIC, RIPE NCC, LACNIC, ARIN exhausted by 2015; AFRINIC not fully exhausted (APNIC labs, AFRINIC pages)
- tls: noted RFC 9846 now updates RFC 8446 (rfc-editor.org)
- routing-and-bgp: added RFC 4271 (2006) as the current BGP-4 specification

## Unverified links
All source links except RFC 4271, RFC 9293, RFC 8446 and Wikipedia Wi-Fi did not appear in search results and carry `unverified: true`.
