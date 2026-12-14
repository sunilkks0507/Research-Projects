# computing slice 01 — round 7 (2026-12-14)
Files: data/computing/concepts-3.js
Searches used: 14

| id | result | notes |
|---|---|---|
| relational-databases-and-sql | ✓ checked | Codd 1970 paper; ANSI 1986 / ISO 1987 confirmed (Wikipedia SQL, IBM, Oracle) |
| indexes-and-b-trees | ✓ checked | Bayer/McCreight at Boeing, 1970 confirmed (Wikipedia B-tree) |
| transactions-and-acid | ~ medium | no source for ACID/WAL claims appeared; links unverified |
| isolation-levels | ✓ checked | PostgreSQL default read committed, InnoDB repeatable read confirmed; Oracle default claim removed (unconfirmed) |
| nosql-families | ~ medium | not confirmed in results; links unverified |
| consistent-hashing | ✓ checked | Karger 1997, virtual nodes, Dynamo use confirmed; STOC paper added as source; vnode count softened |
| sharding-and-replication | ~ medium | not searched; links unverified |
| cap-theorem | ✓ checked | Brewer 2000, Gilbert and Lynch 2002, Abadi PACELC confirmed (Wikipedia) |
| consensus-raft-and-paxos | ~ medium | Raft 2014 confirmed; Paxos dates not confirmed, removed |
| symmetric-encryption | ✓ checked | AES block/key sizes, Belgian designers confirmed; date corrected |
| public-key-cryptography | ~ medium | DH 1976, RSA 1977, GCHQ 1997 talk, NIST PQC Aug 2024 confirmed; ECC vs RSA key-size equivalence not confirmed |
| cryptographic-hashing-and-passwords | ✓ checked | Argon2 won 2015 PHC, OWASP page confirmed; SHA-256 example digests verified by computation |
| digital-signatures-and-certificates | ~ medium | CCA licensing under IT Act confirmed; Let's Encrypt/CT claims not searched |
| authentication-vs-authorisation | ~ medium | RFC 6749 / OIDC years not confirmed, removed |
| phishing-and-social-engineering | ~ medium | helpline 1930 and portal confirmed; scam types not individually confirmed |
| sql-injection-and-xss | ~ medium | not searched; OWASP "since first edition" softened |
| ransomware-and-malware | ✓ checked | WannaCry 2017, AIIMS Nov 2022, CERT-In 6-hour rule confirmed |
| ddos-attacks | ~ medium | Mirai/Dyn 2016 confirmed; amplification factor softened |
| firewalls-and-zero-trust | ~ medium | NIST SP 800-207 (2020) confirmed; Kindervag/2010 not confirmed, softened |
| encryption-at-rest-and-in-transit | ~ medium | DPDP "reasonable security safeguards" confirmed; PCI DSS not confirmed |

## Corrections
- symmetric-encryption: AES "chosen in 2001" → selected in 2000, published as FIPS 197 in 2001 (NIST).
- ransomware-and-malware: CERT-In "short window" → 6 hours (CERT-In directions, 28 Apr 2022).
- isolation-levels: removed unconfirmed Oracle default claim.

## Unverified links
- transactions-and-acid, nosql-families, sharding-and-replication, authentication-vs-authorisation, sql-injection-and-xss, encryption-at-rest-and-in-transit: all original sources
- relational-databases-and-sql: Relational_database wiki, postgresql.org/docs/
- indexes-and-b-trees: Database_index wiki, use-the-index-luke.com
- isolation-levels: Wikipedia Isolation page
- consistent-hashing: both Wikipedia pages
- consensus-raft-and-paxos: Paxos wiki
- symmetric-encryption: Symmetric-key wiki
- public-key-cryptography: Public-key and RSA wiki pages
- cryptographic-hashing-and-passwords: Cryptographic_hash_function wiki
- digital-signatures-and-certificates: both wiki pages, letsencrypt.org/how-it-works/
- phishing-and-social-engineering: Phishing wiki, cybercrime.gov.in, cert-in.org.in
- ransomware-and-malware: both wiki pages, cert-in.org.in
- ddos-attacks: both wiki pages
- firewalls-and-zero-trust: both wiki pages
