/* data/research/topics-quantum-computing.js — collection: topics */
window.SITE.topics.push({
  id: 'quantum-computing',
  title: 'Quantum computing: what’s real and what’s hype',
  area: 'tech',
  summary: 'Quantum computers use the strange rules of quantum physics — superposition, entanglement and interference — to attack certain problems that would take ordinary computers impossibly long, but today’s machines are small, error-prone and not yet useful for most real work. This explainer separates the genuine progress from the marketing, and explains why your bank and the Indian government are already preparing for “Q-Day”.',
  keyFacts: [
    'A classical bit is 0 or 1; a **qubit** can be in a superposition of both, and n entangled qubits are described by 2ⁿ numbers — 300 qubits would need more numbers than there are atoms in the observable universe to describe classically.',
    'Physicist **Richard Feynman** proposed simulating nature with quantum computers in a 1981 lecture (published 1982).',
    '**Shor’s algorithm** (1994) showed a large enough quantum computer could factor big numbers efficiently, which would break RSA encryption widely used on the internet.',
    'In October 2019 Google claimed “quantum supremacy”: its 53-qubit Sycamore chip did a contrived sampling task in about 200 seconds that it estimated would take a supercomputer 10,000 years (IBM disputed the estimate).',
    'Superconducting quantum chips operate at a tiny fraction of a degree above **absolute zero** — far colder than outer space — inside dilution refrigerators.',
    'In August 2024 the US standards body **NIST** published its first three post-quantum cryptography standards (FIPS 203, 204 and 205).',
    'India’s **National Quantum Mission**, approved by the Union Cabinet on 19 April 2023, has an outlay of about ₹6,000 crore (₹6,003.65 crore) from 2023–24 to 2030–31.',
    'Useful, fault-tolerant machines are expected to need thousands of high-quality **logical qubits**, each built from many physical qubits — likely hundreds of thousands to millions of physical qubits in total.'
  ],
  sections: [
    {
      h: 'Bits, qubits and why quantum is different',
      p: [
        'An ordinary computer stores information in **bits**, each either 0 or 1. Everything — this page, a UPI payment, a video — is ultimately long strings of these. A **qubit** (quantum bit) is a physical system, such as a tiny superconducting circuit, a trapped ion or a particle of light, that follows quantum mechanics. Until it is measured, a qubit can be in a **superposition**: a blend of 0 and 1 described by two numbers called amplitudes. When you measure it, you get just 0 or 1, with probabilities set by those amplitudes.',
        'Qubits can also be **entangled**, so that their states are linked and must be described together. The state of n entangled qubits needs 2ⁿ amplitudes: 10 qubits need 1,024 numbers, 50 qubits about a thousand trillion. This exponential growth is why quantum systems are so hard for classical computers to simulate — and why a quantum computer might do things classical ones cannot.',
        'A common myth is that a quantum computer “tries every answer at once” and picks the right one. It does not. Measurement only returns one result. The real trick is **interference**: a quantum algorithm choreographs the amplitudes so that paths leading to wrong answers cancel out and paths to right answers reinforce each other, like waves in water. Only some problems have the mathematical structure that allows this, which is why quantum computers are not universally faster.'
      ]
    },
    {
      h: 'What quantum computers could actually be good for',
      p: [
        '**Simulating nature.** Molecules and materials are themselves quantum systems. Accurately modelling a catalyst for fertiliser production, a new battery material or how a drug binds to a protein can overwhelm classical computers. This was Feynman’s original motivation and is widely seen as the most promising long-term application.',
        '**Breaking (and remaking) cryptography.** Shor’s algorithm can factor large numbers and solve related problems exponentially faster than known classical methods. That would break **RSA** and **elliptic-curve** cryptography, which protect most internet traffic, digital signatures and many cryptocurrency wallets today. This is the application that most worries governments.',
        '**Search and optimisation — modestly.** Grover’s algorithm (1996) speeds up unstructured search, but only quadratically (a million steps become about a thousand), and the overheads of error correction may eat that advantage for many practical problems. Claims that quantum computers will soon transform logistics, finance or machine learning should be treated cautiously: for most such problems no proven, large quantum speed-up is known.',
        'A useful rule of thumb: be sceptical of any claim of practical **quantum advantage** that does not say exactly which problem, compared against which best classical method, and at what cost.'
      ]
    },
    {
      h: 'The hardware race and the error problem',
      p: [
        'Several very different technologies compete to be the best qubit. **Superconducting circuits** (Google, IBM, and others) are fast and built with chip-making techniques but need extreme cooling. **Trapped ions** (Quantinuum, IonQ) are very accurate but slower. **Neutral atoms** held by laser “tweezers” (QuEra, Pasqal, Atom Computing) can be packed in large arrays. **Photonic** systems (PsiQuantum, Xanadu) use particles of light. Microsoft is pursuing exotic **topological** qubits; its 2025 “Majorana 1” announcement was met with scepticism from many physicists about whether the claimed physics had been demonstrated.',
        'The central problem is **noise**. Qubits are fragile: stray heat, vibration or electromagnetic interference destroys superposition (**decoherence**) within microseconds to seconds, and every operation has a small chance of error — typically around 0.1% to 1% for today’s best two-qubit gates. A useful algorithm may need billions of operations, so raw qubits are far too unreliable.',
        'The answer is **quantum error correction**: spreading one **logical qubit** across many physical qubits so that errors can be detected and fixed faster than they build up. This only works if physical error rates are below a threshold. In December 2024 Google reported that its 105-qubit **Willow** chip achieved error rates that fell as the error-correcting code was made larger — an important “below threshold” milestone. Other groups, including a Harvard–QuEra team in 2023 and Quantinuum, have demonstrated growing numbers of logical qubits. Still, estimates suggest that running Shor’s algorithm on real-world key sizes needs on the order of a million noisy physical qubits, far beyond today’s machines of roughly a hundred to a thousand.'
      ]
    },
    {
      h: 'Separating milestones from hype',
      p: [
        'Quantum computing has a hype problem. Headlines about “a computer 100 million times faster” usually refer to narrow benchmark tasks such as **random circuit sampling**, chosen because they are hard for classical computers, not because they are useful. Google’s 2019 supremacy claim was followed by classical algorithms that cut the supposed 10,000-year simulation time dramatically. Willow’s 2024 benchmark — under five minutes for a task Google estimated would take a supercomputer 10²⁵ years — is similarly a demonstration of capability, not a practical application.',
        '**Qubit counts** are also a poor guide. IBM unveiled the 1,121-qubit Condor processor in 2023 but has since focused on smaller chips with better error rates, because quality and connectivity matter more than raw numbers. Watch instead for error rates, logical-qubit counts and demonstrations on scientifically meaningful problems.',
        'What is real: steady, measurable progress in error correction; cloud access that lets students anywhere (including in India) run small quantum programs; and genuine scientific results in simulating physical systems. What is hype: claims of imminent business transformation, “quantum AI” products, and quantum-branded consumer goods. Most experts expect broadly useful fault-tolerant machines, if they arrive, sometime in the 2030s — with wide uncertainty.',
        'The field’s scientific roots were recognised with the 2025 Nobel Prize in Physics, awarded to John Clarke, Michel Devoret and John Martinis for experiments in the 1980s showing quantum effects in electrical circuits — the foundation of today’s superconducting qubits.'
      ]
    },
    {
      h: 'Q-Day and post-quantum cryptography',
      p: [
        '“**Q-Day**” is the hypothetical day a quantum computer can break RSA and elliptic-curve cryptography. Nobody knows when it will come, but there is a catch: adversaries can **harvest now, decrypt later** — record encrypted traffic today and decrypt it once a capable machine exists. Secrets that must stay secret for 10–20 years (government, health, financial and defence data) are already at risk in this sense.',
        'The solution is **post-quantum cryptography (PQC)**: new mathematical schemes believed to resist both classical and quantum attacks, which run on ordinary computers. After an open international competition launched in 2016, NIST published standards in August 2024: **ML-KEM** (based on CRYSTALS-Kyber) for key exchange, and **ML-DSA** (CRYSTALS-Dilithium) and **SLH-DSA** (SPHINCS+) for digital signatures, with more to follow. Major browsers and messaging apps have already begun using hybrid post-quantum key exchange.',
        'A separate technology, **quantum key distribution (QKD)**, uses quantum physics itself to detect eavesdropping on a key exchange, typically over fibre or satellite links. China demonstrated satellite QKD with its Micius satellite from 2016, and Indian institutions including ISRO, DRDO and C-DOT have run QKD trials. Many security agencies, however, favour PQC as cheaper and easier to deploy at scale.'
      ]
    },
    {
      h: 'India angle: the National Quantum Mission',
      p: [
        'On 19 April 2023 the Union Cabinet approved the **National Quantum Mission (NQM)**, run by the Department of Science and Technology, with about ₹6,000 crore (₹6,003.65 crore) for 2023–24 to 2030–31. Its stated goals include developing intermediate-scale quantum computers with roughly 50 to 1,000 physical qubits over about eight years on platforms such as superconducting and photonic qubits, satellite-based secure quantum communication over long distances, quantum sensors and atomic clocks, and quantum materials.',
        'The mission is organised around four **thematic hubs** (announced in 2024) hosted by leading institutions — IISc Bengaluru (quantum computing), IIT Madras with C-DOT (communication), IIT Bombay (sensing and metrology) and IIT Delhi (materials and devices). Research groups at TIFR, IISc and elsewhere have built small superconducting qubit devices, and startups such as QpiAI in Bengaluru have announced Indian-built quantum computers in the tens of qubits.',
        'For most Indian organisations the immediate task is not building quantum computers but **migrating to post-quantum cryptography**: taking inventory of where RSA and elliptic-curve cryptography are used (banking, Aadhaar-linked systems, UPI, defence communication) and planning upgrades. Regulators and CERT-In have begun flagging quantum readiness, and this transition is likely to take a decade.'
      ]
    }
  ],
  timeline: [
    { d: '1981', e: 'Richard Feynman’s lecture “Simulating Physics with Computers” proposes quantum computers (published 1982).' },
    { d: '1985', e: 'David Deutsch describes a universal quantum computer.' },
    { d: '1994', e: 'Peter Shor publishes his factoring algorithm, showing quantum computers could break RSA.' },
    { d: '1995', e: 'Peter Shor and Andrew Steane independently propose the first quantum error-correcting codes (1995–96).' },
    { d: '1996', e: 'Lov Grover publishes his quantum search algorithm.' },
    { d: '2016', e: 'NIST launches its post-quantum cryptography standardisation process; China launches the Micius quantum satellite.' },
    { d: '2019-10', e: 'Google claims quantum supremacy with its 53-qubit Sycamore processor.' },
    { d: '2023-04', e: 'India’s Union Cabinet approves the National Quantum Mission (about ₹6,000 crore).' },
    { d: '2023-12', e: 'IBM unveils its 1,121-qubit Condor chip; a Harvard–QuEra team reports experiments with 48 logical qubits.' },
    { d: '2024-08', e: 'NIST publishes the first post-quantum cryptography standards (FIPS 203, 204, 205).' },
    { d: '2024-12', e: 'Google’s Willow chip demonstrates below-threshold quantum error correction.' },
    { d: '2025-10', e: 'Nobel Prize in Physics awarded to Clarke, Devoret and Martinis for macroscopic quantum effects in electrical circuits.' }
  ],
  openQuestions: [
    'Which qubit technology — superconducting, trapped ion, neutral atom, photonic or topological — will scale to millions of qubits?',
    'When, if ever, will a quantum computer break RSA-2048, and will the world have migrated to post-quantum cryptography in time?',
    'Will there be a commercially useful quantum advantage before full fault tolerance arrives?',
    'Can India’s National Quantum Mission build globally competitive hardware, or should it focus on algorithms, software and quantum communication?',
    'How quickly can Indian banks, UPI infrastructure and government systems become “quantum-safe”?'
  ],
  furtherReading: [
    { t: 'Quantum Country — an introduction to quantum computing', u: 'https://quantum.country/', k: 'course' },
    { t: 'IBM Quantum Learning', u: 'https://learning.quantum.ibm.com/', k: 'course' },
    { t: 'NIST Post-Quantum Cryptography project', u: 'https://csrc.nist.gov/projects/post-quantum-cryptography', k: 'gov' },
    { t: 'Post-quantum cryptography — Wikipedia', u: 'https://en.wikipedia.org/wiki/Post-quantum_cryptography', k: 'wiki' }
  ],
  sources: [
    { t: 'Quantum computing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Quantum_computing', k: 'wiki', unverified: true },
    { t: 'Qubit — Wikipedia', u: 'https://en.wikipedia.org/wiki/Qubit', k: 'wiki', unverified: true },
    { t: 'Shor’s algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Shor%27s_algorithm', k: 'wiki', unverified: true },
    { t: 'Quantum error correction — Wikipedia', u: 'https://en.wikipedia.org/wiki/Quantum_error_correction', k: 'wiki', unverified: true },
    { t: 'NIST Post-Quantum Cryptography project', u: 'https://csrc.nist.gov/projects/post-quantum-cryptography', k: 'gov', unverified: true },
    { t: 'Department of Science and Technology, Government of India', u: 'https://dst.gov.in/', k: 'gov' },
    { t: 'National Quantum Mission (NQM) — DST', u: 'https://dst.gov.in/national-quantum-mission-nqm', k: 'gov' },
    { t: 'The Nobel Prize in Physics 2025 — NobelPrize.org', u: 'https://www.nobelprize.org/prizes/physics/2025/summary/', k: 'official', unverified: true },
    { t: 'Press release: The Nobel Prize in Physics 2025 — NobelPrize.org', u: 'https://www.nobelprize.org/prizes/physics/2025/press-release/', k: 'official' },
    { t: 'Quantum supremacy using a programmable superconducting processor — Nature (2019)', u: 'https://www.nature.com/articles/s41586-019-1666-5', k: 'paper' },
    { t: 'Meet Willow, our state-of-the-art quantum chip — Google', u: 'https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/', k: 'official' }
  ],
  tags: ['quantum', 'cryptography', 'physics', 'national quantum mission'],
  related: ['ransomware-economy', 'large-language-models'],
  updated: '2026-12',
  confidence: 'medium',
  checked: '2026-12'
});
