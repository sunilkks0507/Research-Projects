# computing slice 01 — round 4 (2026-12-14)
Files: data/computing/timeline-3.js
Searches used: 31 (23 before the usage-limit stop, whose results were reused after the reset, plus 8 after it; one call that failed on the limit is not counted)

Policy note: as in rounds 2–3, a Wikipedia page seen only through a mirror, redirect or archive (wikipedia.com, Www.Wikipedia.org, a redirect title such as "IPhone_2G" or "CERT-In", the UNT web archive) counts as the same page. Wikipedia and official links that never appeared in results are marked `unverified`. Where no original source appeared, a source that did appear in results was added. An entry is `medium` when a priority specific (an exact date, name or year) could not be confirmed and was removed or softened. Minor background asides were not searched one by one.

| id | result | notes |
|---|---|---|
| it-act-india-2000 | ✓ checked | IT Act 2000; major 2008 amendment; Section 70B makes CERT-In the national incident-response agency (Wikipedia mirror, India Code, CCA). "Identity theft" example replaced with Section 66A, which did appear in results. CCA source added; MeitY link not seen. |
| wikipedia-2001 | ✓ checked | Launched 15 Jan 2001 by Wales and Sanger (History of Wikipedia via redirect, HISTORY.com, The National). |
| gfs-mapreduce-papers-2004 | ~ medium | GFS paper SOSP 2003 (Ghemawat, Gobioff, Leung); MapReduce OSDI'04 by Dean and Ghemawat; HDFS modelled on GFS; Cutting, Nutch, Yahoo (Google Research, Cloudera). Month "2004-12" not confirmed, so the date was removed. Spark reference made generic. Wikipedia links not seen; Google Research GFS page added. |
| cert-in-2004 | ✓ checked | Running since January 2004 (Wikipedia gives 19 Jan 2004; Digital India portal; Lok Sabha answer). 28 Apr 2022 directions: report within 6 hours, keep logs 180 days; VPN providers objected (Internet Society, Linklaters, TechRadar). Summary now says "January 2004". |
| git-2005 | ✓ checked | BitKeeper free licence revoked; first commit 7 Apr 2005; Hamano took over as maintainer in July 2005 (Pro Git, GitLab, heise). Wikipedia link not seen. |
| aws-s3-ec2-2006 | ~ medium | S3 14 Mar 2006, EC2 25 Aug 2006 (AWS timeline on Wikipedia mirror, AWS "Our Origins"). Mumbai region confirmed by the AWS blog but not the year 2016, softened to "later". The three Wikipedia links were not seen; AWS blog source added. |
| bigtable-paper-2006 | ~ medium | OSDI'06 paper by Chang, Dean, Ghemawat et al.; sorted map, tablets, column families, thousands of servers (paper PDF, USENIX). Month "2006-11" and "Google Earth" not confirmed, so both were removed. HBase/Cassandra lineage not confirmed but kept. Wikipedia not seen; paper PDF added. |
| dynamo-paper-2007 | ~ medium | SOSP Oct 2007; shopping cart; consistent hashing; replication; eventual consistency (paper copies, All Things Distributed). DynamoDB "(2012)" not confirmed, so the year was removed. Wikipedia links not seen; Vogels blog added. |
| iphone-2007 | ✓ checked | Announced 9 Jan 2007 at Macworld; US release 29 Jun 2007; App Store 10 Jul 2008 (Wikipedia via IPhone_2G, HISTORY.com, Computerworld). |
| bitcoin-whitepaper-2008 | ✓ checked | White paper 31 Oct 2008; genesis block 3 Jan 2009 (Blockworks, Bitcoin Magazine). India: 30% flat tax on virtual digital assets from Budget 2022 (EY, Business Standard). "Not legal tender" was not stated directly, so it was reworded to "experts cautioned that taxing them does not make them legitimate". bitcoin.org PDF and Wikipedia not seen; Blockworks added. |
| android-2008 | ✓ checked | HTC Dream / T-Mobile G1, Oct 2008, first Android phone (HTC Dream Wikipedia); Google bought Android Inc. 17 Aug 2005; OHA announced 5 Nov 2007 (OHA Wikipedia, Android Central). Android OS Wikipedia link not seen; OHA Wikipedia added. |
| aadhaar-2010 | ~ medium | First Aadhaar number issued 29 Sep 2010 at Tembhli, Nandurbar (UIDAI press release, Tembhli Wikipedia, Business Standard). SC 2017 privacy ruling; 2018 verdict upheld Aadhaar and struck down Section 57 private use (Bar & Bench, Scroll). "UIDAI set up in 2009 with Nilekani as chairman" not confirmed (results only call him the architect of Aadhaar), so it was softened to "in a project led by Nandan Nilekani". Aadhaar Wikipedia not seen; Tembhli Wikipedia added. |
| ipv6-launch-2012 | ✓ checked | IANA free pool exhausted 3 Feb 2011; APNIC ran out 15 Apr 2011 (ARIN, APNIC, IPv4 exhaustion Wikipedia archive); 6 June 2012 launch (ISOC "six years since World IPv6 Launch", 2018); Jio drove India's IPv6 adoption (APNIC blog). World IPv6 Day Wikipedia link not seen; APNIC blog added. |
| kubernetes-2014 | ✓ checked | First commit 6 Jun 2014, announced 10 Jun 2014; Borg roots; 1.0 on 21 Jul 2015; donated to the new CNCF (kubernetes.io, Google Cloud blog, TechCrunch). Wikipedia link not seen. |
| digital-india-stack-2015 | ✓ checked | Digital India launched 1 Jul 2015 (Digital India Wikipedia, digitalindia.gov.in); presenceless/paperless/cashless/consent layers (GKToday, single source). India Stack Wikipedia and indiastack.org not seen. G20 aside not searched. |
| lets-encrypt-2015 | ✓ checked | ISRG; first certificate Sep 2015; public beta 3 Dec 2015; ACME became RFC 8555 (Let's Encrypt blog, Wikipedia, EFF). |
| upi-2016 | ~ medium | Pilot launch April 2016 with 21 banks; public rollout Aug 2016; BHIM Dec 2016; 10.58 bn transactions in Aug 2023 (DD News, PIB, Zee, YourStory). Exact day 11 April not confirmed, so the date is now "2016-04" and the summary mentions the August rollout. Wikipedia and NPCI links not seen; DD News added. |
| jio-2016 | ✓ checked | Commercial launch 5 Sep 2016; Welcome Offer free until 31 Dec 2016; VoLTE-only voice (RIL media release, Canalys, BloombergQuint). "Several months" made specific: "until the end of 2016". Wikipedia and TRAI links not seen; RIL release added. |
| transformer-paper-2017 | ✓ checked | arXiv 1706.03762, v1 12 Jun 2017, Google Brain, Vaswani et al. (arXiv, Google Research). Wikipedia link not seen. |
| gdpr-2018 | ✓ checked | Applies from 25 May 2018; fines up to €20 m or 4% of worldwide turnover; breach notice within 72 h (European Commission, Mayer Brown, IAPP). €20 m alternative added. Wikipedia and gdpr-info.eu not seen; Commission page added. |
| tls-1-3-2018 | ✓ checked | RFC 8446 published Aug 2018 (10 Aug); one round trip instead of two (RFC Editor, Cloudflare, Mozilla). "About four years" not confirmed, so it was reworded to "many drafts (the last was draft 28)". The forward-secrecy and middlebox aside was not separately confirmed. RFC 8446 is now obsoleted by RFC 9846 (not added). Wikipedia link not seen. |
| covid-remote-shift-2020 | ✓ checked | India's nationwide lockdown from 25 Mar 2020; CoWIN launched 16 Jan 2021 for booking and certificates (lockdown Wikipedia mirror, PMC, UNDP, CoWIN Wikipedia). Original two Wikipedia links not seen; CoWIN Wikipedia added. |
| chatgpt-2022 | ✓ checked | Released 30 Nov 2022 as a free research preview; about 100 m users by Jan 2023 per a UBS/Similarweb estimate (HISTORY.com, TechSpot, Yahoo). Wikipedia and OpenAI links not seen; HISTORY.com added. |
| dpdp-act-2023 | ✓ checked | Enacted 11 Aug 2023; DPDP Rules notified 13–14 Nov 2025 with an 18-month phase-in; Data Protection Board; maximum penalty ₹250 crore (PIB, Bar & Bench, SCC Online, Tribune). Body updated (see Corrections). Wikipedia and MeitY links not seen; PIB added. |

## Corrections
- dpdp-act-2023: "Detailed rules … were to be notified separately" was out of date → the DPDP Rules were notified in November 2025, with most obligations phased in over 18 months (PIB, Bar & Bench). "Received presidential assent in August 2023" → "was enacted on 11 August 2023" (PIB). Penalty cap of ₹250 crore added.
- it-act-india-2000: identity theft was the 2008 amendment's example offence but was not confirmed → Section 66A ("offensive messages"), which the results show the amendment introduced (Wikipedia mirror).
- gdpr-2018: fine cap was incomplete → "up to €20 million or 4% … whichever is higher" (European Commission).
- upi-2016: date 2016-04-11 was not confirmed and April 2016 was only the pilot → date "2016-04"; summary notes the pilot and the August 2016 rollout (DD News, PIB).
- cert-in-2004: "2004" made specific → "January 2004" (Digital India portal, Wikipedia).
- jio-2016: "free … for several months" → "until the end of 2016" (RIL media release).
- bitcoin-whitepaper-2008: "crypto assets are not legal tender" was not confirmed → reworded to say experts cautioned that the tax does not make crypto legitimate currency (Business Standard / EY coverage).

## Unverified links
- it-act-india-2000: https://www.meity.gov.in
- wikipedia-2001: https://en.wikipedia.org/wiki/Wikipedia
- gfs-mapreduce-papers-2004: https://en.wikipedia.org/wiki/MapReduce, https://en.wikipedia.org/wiki/Google_File_System
- cert-in-2004: https://www.cert-in.org.in
- git-2005: https://en.wikipedia.org/wiki/Git
- aws-s3-ec2-2006: https://en.wikipedia.org/wiki/Amazon_Web_Services, https://en.wikipedia.org/wiki/Amazon_S3, https://en.wikipedia.org/wiki/Amazon_Elastic_Compute_Cloud
- bigtable-paper-2006: https://en.wikipedia.org/wiki/Bigtable
- dynamo-paper-2007: https://en.wikipedia.org/wiki/Dynamo_(storage_system), https://en.wikipedia.org/wiki/Eventual_consistency
- bitcoin-whitepaper-2008: https://bitcoin.org/bitcoin.pdf, https://en.wikipedia.org/wiki/Bitcoin
- android-2008: https://en.wikipedia.org/wiki/Android_(operating_system)
- aadhaar-2010: https://en.wikipedia.org/wiki/Aadhaar
- ipv6-launch-2012: https://en.wikipedia.org/wiki/World_IPv6_Day_and_World_IPv6_Launch_Day
- kubernetes-2014: https://en.wikipedia.org/wiki/Kubernetes
- digital-india-stack-2015: https://en.wikipedia.org/wiki/India_Stack, https://indiastack.org
- upi-2016: https://en.wikipedia.org/wiki/Unified_Payments_Interface, https://www.npci.org.in
- jio-2016: https://en.wikipedia.org/wiki/Jio, https://www.trai.gov.in
- transformer-paper-2017: https://en.wikipedia.org/wiki/Attention_Is_All_You_Need
- gdpr-2018: https://en.wikipedia.org/wiki/General_Data_Protection_Regulation, https://gdpr-info.eu
- tls-1-3-2018: https://en.wikipedia.org/wiki/Transport_Layer_Security
- covid-remote-shift-2020: https://en.wikipedia.org/wiki/Remote_work, https://en.wikipedia.org/wiki/COVID-19_pandemic
- chatgpt-2022: https://en.wikipedia.org/wiki/ChatGPT, https://openai.com
- dpdp-act-2023: https://en.wikipedia.org/wiki/Digital_Personal_Data_Protection_Act,_2023, https://www.meity.gov.in
