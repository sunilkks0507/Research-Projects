/* data/research/topics-crispr-gene-editing.js — collection: topics */
window.SITE.topics.push({
  id: 'crispr-gene-editing',
  title: 'CRISPR gene editing',
  area: 'science',
  confidence: 'medium',
  checked: '2026-12',
  summary: 'CRISPR is a set of molecular tools, borrowed from a bacterial immune system, that lets scientists cut and rewrite DNA at chosen places far more easily and cheaply than before. In just over a decade it has moved from a lab discovery to an approved cure for sickle cell disease, new crop varieties — including in India — and fierce ethical debate about editing human embryos.',
  keyFacts: [
    '**CRISPR** stands for “clustered regularly interspaced short palindromic repeats” — odd repeating patterns in bacterial DNA first reported in the late 1980s and given the CRISPR name in the early 2000s.',
    'In 2012 **Jennifer Doudna** and **Emmanuelle Charpentier** and colleagues showed that the Cas9 protein can be programmed with a guide RNA to cut any chosen DNA sequence; they won the **2020 Nobel Prize in Chemistry**.',
    'In January 2013 teams led by Feng Zhang (Broad Institute) and George Church (Harvard) published the first demonstrations of CRISPR editing in human cells in *Science*.',
    'In November 2018 Chinese scientist **He Jiankui** announced the birth of twin girls from gene-edited embryos; on 30 December 2019 a Shenzhen court sentenced him to three years in prison and a fine of 3 million yuan.',
    'The UK approved **Casgevy** (exa-cel), the first CRISPR-based medicine, on 16 November 2023 for sickle cell disease and transfusion-dependent beta-thalassaemia; the US FDA approved it for sickle cell disease on 8 December 2023 at a list price of US$2.2 million.',
    'Newer tools — **base editing** and **prime editing**, developed in David Liu’s lab in the late 2010s — can change single DNA letters without cutting both strands; in 2025 a personalised base-editing therapy was used to treat a baby, KJ Muldoon, in Philadelphia.',
    'In 2022 India exempted certain genome-edited plants without foreign DNA (SDN-1 and SDN-2) from its strict GM-crop rules; on 4 May 2025 ICAR released India’s first two genome-edited rice varieties.',
    'India launched a **National Sickle Cell Anaemia Elimination Mission** on 1 July 2023, aiming to eliminate the disease as a public-health problem by 2047.'
  ],
  sections: [
    {
      h: 'DNA, genes and what “editing” means',
      p: [
        'Every living thing carries instructions written in **DNA**, a long molecule made of four chemical letters — A, C, G and T. The human genome has about 3 billion letters, organised into roughly 20,000 protein-coding **genes**. A single wrong letter can cause disease: in **sickle cell disease**, one letter change in the gene for haemoglobin makes red blood cells stiff and crescent-shaped, blocking blood vessels and causing severe pain, anaemia and early death.',
        'Scientists have been able to alter DNA since the 1970s, but older methods were slow, expensive or imprecise. Tools developed in the 2000s, such as zinc-finger nucleases and TALENs, could cut DNA at chosen spots, but each new target required engineering a new protein — weeks to months of work.',
        '**Gene editing** means making a targeted change at a specific place in the genome: disrupting a faulty gene, correcting a spelling mistake, or inserting new sequence. CRISPR made this dramatically easier because the targeting is done by a short piece of RNA that can be designed on a computer and ordered cheaply, rather than by a custom-built protein.'
      ]
    },
    {
      h: 'From bacterial immune system to molecular scissors',
      p: [
        'In 1987 Japanese researchers led by Yoshizumi Ishino noticed strange repeating sequences in the DNA of *E. coli*. Spanish microbiologist **Francisco Mojica** studied similar repeats in salt-loving microbes through the 1990s and in 2005 proposed that the “spacer” sequences between repeats came from viruses — a kind of genetic memory of past infections. In 2007 scientists at the food company Danisco proved this in bacteria used to make yoghurt: the bacteria added pieces of viral DNA to their CRISPR arrays and became immune to those viruses.',
        'The system works like this: the bacterium stores snippets of viral DNA in its CRISPR array, transcribes them into short **guide RNAs**, and loads them onto **Cas** (CRISPR-associated) proteins. When a matching virus invades, the guide RNA pairs with the viral DNA and the Cas protein cuts it, disabling the invader.',
        'In a landmark 2012 paper in *Science*, Charpentier, Doudna and colleagues showed that the **Cas9** protein from *Streptococcus pyogenes* could be directed by a single, simplified guide RNA to cut **any** DNA sequence they chose, as long as it sat next to a short “PAM” motif. Months later, in January 2013, Feng Zhang’s and George Church’s groups showed it worked in human and mouse cells. A bitter patent dispute between the University of California (Doudna’s side) and the Broad Institute (Zhang’s side) followed and has run for years in US courts and patent offices.'
      ]
    },
    {
      h: 'How editing actually happens in a cell',
      p: [
        'Cas9 makes a **double-strand break** — it snips both strands of the DNA helix. The cell rushes to repair the break. Most of the time it uses a quick, error-prone process (non-homologous end joining) that often adds or deletes a few letters, which usually **knocks out** the gene. If scientists supply a DNA template, the cell can sometimes use it to copy in a precise change (homology-directed repair), but this is less efficient, especially in non-dividing cells.',
        'Cutting both strands has risks: unintended cuts at similar sequences elsewhere (**off-target effects**), large deletions or chromosome rearrangements. To reduce these, David Liu’s lab developed **base editors** (in the mid-2010s), which chemically convert one DNA letter into another without a full break, and later **prime editors**, which can write small insertions, deletions and all kinds of single-letter changes using a “search-and-replace” mechanism. Other Cas proteins, such as Cas12 and Cas13, have their own uses, including RNA targeting and rapid diagnostics.',
        'Delivery is a central challenge. For blood disorders, doctors can take a patient’s blood stem cells out, edit them in the lab and infuse them back (**ex vivo** editing). Editing inside the body (**in vivo**) requires carrying the editor to the right organ — often using lipid nanoparticles, the same technology behind mRNA vaccines, which naturally travel to the liver — or harmless viruses.'
      ]
    },
    {
      h: 'CRISPR medicines: cures, costs and firsts',
      p: [
        '**Casgevy** (exagamglogene autotemcel, or exa-cel), developed by Vertex Pharmaceuticals and CRISPR Therapeutics, was the first CRISPR medicine approved anywhere — by the UK in November 2023, then the US in December 2023 for sickle cell disease and soon afterwards for transfusion-dependent beta-thalassaemia. It edits a patient’s own stem cells to switch back on **fetal haemoglobin**, a form of haemoglobin normally silenced after birth, which compensates for the faulty adult version. In trials, the vast majority of sickle cell patients were free of severe pain crises for at least a year.',
        'The catch is cost and complexity. Treatment requires harvesting stem cells, high-dose chemotherapy to clear the bone marrow, weeks in hospital and a specialist centre; the US list price is about US$2.2 million. That puts it far out of reach for most patients in Africa and India, where the large majority of the world’s sickle cell patients live.',
        'In vivo editing is advancing quickly. Intellia Therapeutics reported in the early 2020s the first evidence that CRISPR delivered into the bloodstream could edit genes in the human liver, to treat a rare disease called transthyretin amyloidosis. In May 2025 doctors at the Children’s Hospital of Philadelphia and Penn Medicine reported in the *New England Journal of Medicine* treating a baby, KJ Muldoon, with a **personalised base-editing therapy** designed in about six months for his ultra-rare metabolic disorder (CPS1 deficiency) — a glimpse of “bespoke” gene editing. Trials are also testing edits to lower cholesterol permanently and to treat inherited blindness and cancers through edited immune cells.'
      ]
    },
    {
      h: 'India angle: sickle cell, crops and home-grown tools',
      p: [
        'Sickle cell disease is a major health problem among India’s tribal communities in central and western India, including parts of Madhya Pradesh, Chhattisgarh, Odisha, Gujarat and Maharashtra. The **National Sickle Cell Anaemia Elimination Mission**, launched by the Prime Minister on 1 July 2023 in Shahdol, Madhya Pradesh, aims to screen about 7 crore people aged up to 40 in affected areas, provide counselling and treatment (such as hydroxyurea), and eliminate the disease as a public-health problem by 2047. Gene therapies like Casgevy are far too costly for mass use, so Indian researchers are working on cheaper approaches.',
        'Scientists at CSIR’s **Institute of Genomics and Integrative Biology (IGIB)** in Delhi have developed their own Cas9 variants from *Francisella novicida* (FnCas9 and an enhanced version, enFnCas9) with high precision, partly to avoid foreign patent licensing, and are developing them towards sickle cell therapy. A CRISPR-based paper-strip test for COVID-19 called **FELUDA** (named after Satyajit Ray’s detective), developed at IGIB, was approved during the COVID-19 pandemic.',
        'In agriculture, India’s Ministry of Environment in 2022 exempted genome-edited plants with small edits and no foreign DNA (categories SDN-1 and SDN-2) from the biosafety rules that apply to genetically modified (GM) crops, treating them more like conventionally bred varieties. In May 2025 the **Indian Council of Agricultural Research (ICAR)** released two genome-edited rice varieties — **DRR Dhan 100 (Kamala)**, developed from Samba Mahsuri by ICAR-IIRR Hyderabad, and **Pusa DST Rice 1** from ICAR-IARI New Delhi — which ICAR says offer higher yields, 15–20 days earlier maturity (Kamala) and better tolerance of salinity and alkalinity (Pusa DST Rice 1). Critics and some farmer groups argue such crops still need careful oversight and labelling.'
      ]
    },
    {
      h: 'Ethics: embryos, equity and the line not to cross',
      p: [
        'Editing a patient’s body cells (**somatic editing**) affects only that person. Editing eggs, sperm or embryos (**germline editing**) changes DNA that would be passed on to future generations. In November 2018 **He Jiankui** shocked the world by announcing twin girls, Lulu and Nana, born from embryos he had edited to disable the CCR5 gene in an attempt to confer HIV resistance. The work was medically unnecessary, poorly done and conducted with deceptive consent; a court in Shenzhen sentenced him on 30 December 2019 to three years in prison and fined him 3 million yuan.',
        'International bodies including the WHO and national academies have since called for strict oversight, and heritable human genome editing is banned or not permitted in most countries. India’s ICMR guidelines on gene therapy prohibit germline editing for clinical use. Scientists remain divided on whether it could ever be justified, for example to prevent serious inherited disease when no other option exists.',
        'Equity is the other big question. If the first cures cost millions of dollars, the benefits will flow mainly to rich countries, while the diseases — sickle cell, thalassaemia — are most common in poorer ones. Making gene editing simpler (in vivo, one-time injections) and building local capacity, as India and several African countries are trying to do, may determine whether CRISPR fulfils its promise globally.'
      ]
    }
  ],
  timeline: [
    { d: '1980s', e: 'Japanese researchers (Yoshizumi Ishino’s team) report unusual repeated sequences in E. coli DNA.' },
    { d: '2000s', e: 'The term CRISPR is coined; Francisco Mojica and others propose that CRISPR spacers come from viruses, and Danisco scientists show CRISPR gives bacteria acquired immunity.' },
    { d: '2012', e: 'Jinek, Chylinski, Charpentier, Doudna and colleagues publish programmable Cas9 cutting in Science.' },
    { d: '2013-01', e: 'Zhang and Church labs report CRISPR editing in human cells.' },
    { d: '2018-11', e: 'He Jiankui announces the birth of gene-edited twins, provoking worldwide condemnation.' },
    { d: '2019-12', e: 'A Shenzhen court sentences He Jiankui to three years in prison.' },
    { d: '2020-10', e: 'Charpentier and Doudna win the Nobel Prize in Chemistry.' },
    { d: '2022', e: 'India exempts SDN-1 and SDN-2 genome-edited plants from GM regulations.' },
    { d: '2023-07', e: 'India launches the National Sickle Cell Anaemia Elimination Mission in Shahdol, Madhya Pradesh.' },
    { d: '2023-11', e: 'UK approves Casgevy, the world’s first CRISPR-based therapy.' },
    { d: '2023-12', e: 'The US FDA approves Casgevy for sickle cell disease.' },
    { d: '2025-05', e: 'ICAR releases India’s first two genome-edited rice varieties.' }
  ],
  openQuestions: [
    'Can CRISPR cures for sickle cell disease be made cheap and simple enough for India’s tribal districts and sub-Saharan Africa?',
    'How safe are long-term outcomes of gene editing, including rare off-target effects that may take years to appear?',
    'Should heritable (germline) editing ever be allowed, and who should decide?',
    'Will genome-edited crops win acceptance from Indian farmers and consumers, and how should they be labelled?',
    'Will patent disputes and licensing costs slow access to CRISPR tools in developing countries?'
  ],
  furtherReading: [
    { t: 'The Nobel Prize in Chemistry 2020 — NobelPrize.org', u: 'https://www.nobelprize.org/prizes/chemistry/2020/summary/', k: 'official', unverified: true },
    { t: 'Innovative Genomics Institute — CRISPR explainers', u: 'https://innovativegenomics.org/', k: 'official', unverified: true },
    { t: 'He Jiankui affair — Wikipedia', u: 'https://en.wikipedia.org/wiki/He_Jiankui_affair', k: 'wiki', unverified: true },
    { t: 'CSIR–Institute of Genomics and Integrative Biology', u: 'https://www.igib.res.in/', k: 'gov', unverified: true }
  ],
  sources: [
    { t: 'CRISPR — Wikipedia', u: 'https://en.wikipedia.org/wiki/CRISPR', k: 'wiki', unverified: true },
    { t: 'CRISPR gene editing — Wikipedia', u: 'https://en.wikipedia.org/wiki/CRISPR_gene_editing', k: 'wiki', unverified: true },
    { t: 'Cas9 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cas9', k: 'wiki', unverified: true },
    { t: 'The Nobel Prize in Chemistry 2020 — NobelPrize.org', u: 'https://www.nobelprize.org/prizes/chemistry/2020/summary/', k: 'official', unverified: true },
    { t: 'Exagamglogene autotemcel — Wikipedia', u: 'https://en.wikipedia.org/wiki/Exagamglogene_autotemcel', k: 'wiki', unverified: true },
    { t: 'He Jiankui affair — Wikipedia', u: 'https://en.wikipedia.org/wiki/He_Jiankui_affair', k: 'wiki', unverified: true },
    { t: 'Indian Council of Agricultural Research', u: 'https://icar.org.in/', k: 'gov' },
    { t: 'Press release: The Nobel Prize in Chemistry 2020 — NobelPrize.org', u: 'https://www.nobelprize.org/prizes/chemistry/2020/press-release/', k: 'official' },
    { t: 'FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease', u: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease', k: 'gov' },
    { t: 'Chinese Researcher Who Created Gene-Edited Babies Sentenced To 3 Years In Prison — NPR', u: 'https://www.npr.org/2019/12/30/792340177/chinese-researcher-who-created-gene-edited-babies-sentenced-to-3-years-in-prison', k: 'news' },
    { t: 'Union Agriculture Minister announces two genome-edited rice varieties developed in India — ICAR', u: 'https://icar.org.in/en/union-agriculture-minister-shri-shivraj-singh-chouhan-announces-two-genome-edited-rice-varieties', k: 'gov' },
    { t: 'PM launches National Sickle Cell Anaemia Elimination Mission in Shahdol — PM India', u: 'https://pmindia.gov.in/en/news_updates/pm-launches-national-sickle-cell-anaemia-elimination-mission-in-shahdol-madhya-pradesh', k: 'gov' },
    { t: 'World’s first patient treated with personalized CRISPR gene editing therapy — Penn Today', u: 'https://penntoday.upenn.edu/news/penn-medicine-worlds-first-patient-treated-personalized-crispr-gene-editing-therapy-childrens-hospital', k: 'news' }
  ],
  tags: ['genetics', 'crispr', 'biotech', 'sickle cell', 'crops', 'bioethics'],
  related: ['mrna-vaccines', 'antimicrobial-resistance'],
  updated: '2026-12'
});
