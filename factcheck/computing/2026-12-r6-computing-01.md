# computing slice 01 — round 6 (2026-12-14)
Files: data/computing/concepts-1.js
Searches used: 12

Policy note: Wikipedia pages seen only via mirrors count as the same page. Several concept entries are textbook material not searched claim by claim; where neither the specifics nor any source link appeared in results they are marked medium and their links unverified.

| id | result | notes |
|---|---|---|
| bits-and-bytes | ~ medium | arithmetic self-consistent; not searched, sources not seen |
| how-a-cpu-runs-code | ~ medium | Spectre/Meltdown public Jan 2018, speculative execution confirmed (Wikipedia, CERT); CPU/Instruction cycle links not seen |
| memory-hierarchy-and-caching | ~ medium | latency orders (L1 ~1 ns, RAM ~100 ns, SSD tens-hundreds of µs, disk ~10 ms) confirmed via latency-numbers lists; 64-byte line not seen; sources not seen |
| processes-and-threads | ~ medium | OSTEP confirmed; fork/exec not searched |
| cpu-scheduling | ✓ checked | EEVDF replaced CFS from Linux 6.6 (Linux Magazine, kernel docs); worked example verified by arithmetic (17, 3, ~5.7 ms); OSTEP seen |
| virtual-memory | ~ medium | OSTEP chapters exist; 4 KB page size not confirmed in results; sources not seen |
| file-systems | ~ medium | FAT32 4 GiB file limit and exFAT as fix confirmed (Microsoft table, Wikipedia exFAT); entry's own Wikipedia links not seen |
| system-calls | ~ medium | not searched; man7 link not seen |
| concurrency-and-locks | ~ medium | not searched |
| compilers-and-interpreters | ~ medium | not searched |
| version-control-git | ✓ checked | Torvalds, April 2005, Linux kernel, distributed (Wikipedia Git, Pro Git history, GitHub blog) |
| big-o-notation | ~ medium | amortised resizing supported (Cornell notes); sources not seen |
| hashing-and-hash-tables | ✓ checked | load factor threshold ~0.75 and resizing confirmed (Wikipedia Hash table) |
| caching-and-lru | ~ medium | not searched |
| apis-and-rest | ✓ checked | Fielding 2000 dissertation confirmed; dissertation link added |
| virtualisation | ~ medium | not searched |
| containers-and-kubernetes | ✓ checked | Docker 2013, Kubernetes 2014, OCI (Kubernetes blog, Docker blog); blog link added |
| cloud-service-models | ✓ checked | NIST SP 800-145, 2011, five characteristics, four deployment models (NIST) |
| serverless | ✓ checked | AWS Lambda announced 13 Nov 2014 (AWS blog, Wikipedia); AWS blog link added |
| microservices | ✓ checked | Fowler/Lewis article seen (25 Mar 2014); "Netflix and Amazon in the 2010s" not individually verified but phrased generally |

## Corrections
- None needed.

## Unverified links
Marked unverified: all Wikipedia, man7, MDN, Docker docs, kubernetes.io overview and AWS Lambda product page links not seen in results (every source link in entries other than Git wiki, Pro Git book, OSTEP, Hash table wiki, NIST SP 800-145, Fowler article, and the three added links).
