/* data/research/topics-large-language-models.js — collection: topics */
window.SITE.topics.push({
  id: 'large-language-models',
  title: 'How large language models work',
  area: 'tech',
  summary: 'Large language models (LLMs) such as ChatGPT, Claude and Gemini are neural networks trained on vast amounts of text to predict the next word-piece, and that one simple objective, scaled up enormously, produces systems that can write, translate, summarise and reason surprisingly well. This explainer covers how they are built, why they work, where they fail and what it all means for India.',
  keyFacts: [
    'Almost every modern LLM is built on the **transformer** architecture, introduced by Google researchers in the 2017 paper “Attention Is All You Need”.',
    'An LLM reads and writes **tokens** — word-pieces rather than whole words. In English one token is on average roughly three-quarters of a word (about four characters).',
    'OpenAI’s GPT-2 (2019) had about 1.5 billion parameters; GPT-3 (2020) had 175 billion. Today’s frontier models are believed to be far larger, but most companies no longer disclose sizes.',
    'ChatGPT launched on 30 November 2022 and, according to UBS analysts, was estimated to have reached about 100 million monthly users by January 2023 — then the fastest-growing consumer app on record.',
    'The 2022 “Chinchilla” study from DeepMind (a 70-billion-parameter model trained on about 1.4 trillion tokens) led to the rule of thumb that a compute-efficient model should be trained on roughly **20 tokens of text per parameter** — far more data than earlier models used.',
    'Training a frontier model needs tens of thousands of specialised AI chips (mostly Nvidia GPUs) running for weeks or months, at a cost widely estimated in the tens to hundreds of millions of US dollars.',
    'Models are typically trained in stages: **pre-training** on web-scale text, then **fine-tuning** on curated examples and **reinforcement learning from human feedback (RLHF)** or similar methods to make them helpful and safe.',
    'India approved the **IndiaAI Mission** in March 2024 with an outlay of more than ₹10,000 crore over five years, including subsidised GPU compute and support for home-grown foundation models; in April 2025 it picked Bengaluru-based Sarvam AI to build the first sovereign LLM.'
  ],
  sections: [
    {
      h: 'The one-sentence idea: predict the next token',
      p: [
        'At its core, a large language model does one thing: given some text, it estimates the probability of every possible next **token** (a word or word-piece) and picks one. Then it adds that token to the text and repeats. Ask it “The capital of Karnataka is” and the model assigns a very high probability to “Bengaluru” — not because it looked anything up, but because during training it saw countless sentences where that pattern held.',
        'This sounds too simple to produce essays, code and poetry, and for decades it was. Earlier “language models” — like the predictive text on a 2010 phone keyboard — only looked at the last two or three words. What changed was **scale** (models with billions of adjustable numbers, trained on trillions of tokens) and a new architecture, the **transformer**, that could look at thousands of earlier tokens at once and work out which ones matter for the next prediction.',
        'To predict the next word well across all of human writing, a model is pushed to absorb grammar, facts, styles, arithmetic patterns and even something that looks like reasoning, because all of these help it guess better. That is the central, still somewhat surprising, insight behind the LLM boom: a very general skill can emerge from a very narrow training objective.'
      ]
    },
    {
      h: 'Inside the machine: tokens, embeddings and attention',
      p: [
        '**Tokenisation.** Text is first chopped into tokens using a fixed vocabulary of typically 30,000 to a few hundred thousand pieces. Common words (“the”, “India”) are single tokens; rare words are split (“semaglutide” might become “sem”, “ag”, “lut”, “ide”). Indian languages written in scripts such as Devanagari or Tamil have historically been split into many more tokens per word than English, which makes them slower and costlier to process — a real equity issue that newer, India-focused tokenisers try to fix.',
        '**Embeddings.** Each token is turned into a long list of numbers called a **vector** or **embedding** — think of it as coordinates in a space with thousands of dimensions. Words used in similar ways end up near each other: “doctor” sits closer to “nurse” than to “tractor”.',
        '**Attention.** The transformer’s key trick is **self-attention**. For every token, the model computes how much it should “pay attention” to every earlier token. In “The bank raised its repo rate because it was worried about inflation”, attention helps the model link “it” to “bank” and read “bank” as a financial institution rather than a river bank. A model stacks dozens of these attention layers, each followed by a small neural network, and runs many attention “heads” in parallel so different heads can track different relationships (grammar, topic, who-did-what).',
        '**Parameters.** All the knobs the model adjusts during training — the weights inside the attention and neural-network layers — are its **parameters**. A 70-billion-parameter model has 70 billion such numbers. Parameters are not a database of facts; knowledge is smeared across them in ways researchers are still learning to read, a field called **interpretability**.'
      ]
    },
    {
      h: 'How a model is trained, step by step',
      p: [
        '**1. Pre-training.** The model starts with random parameters and is shown enormous amounts of text — web pages, books, code, encyclopaedias, forums — often tens of trillions of tokens for recent models. For each position it guesses the next token, compares the guess with the real one, and nudges every parameter slightly in the direction that would have made the right answer more likely (an algorithm called **gradient descent** with **backpropagation**). Repeated trillions of times across thousands of chips, this produces a “base model” that can continue any text but is not yet a helpful assistant.',
        '**2. Supervised fine-tuning.** The base model is then trained further on a much smaller set of high-quality example conversations written or checked by people: a question followed by a good answer. This teaches the format and tone of an assistant.',
        '**3. Preference training.** In **reinforcement learning from human feedback (RLHF)**, popularised by OpenAI’s InstructGPT work in 2022, human raters compare pairs of answers and say which is better; a second model learns to predict those preferences and is used to reward the main model. Variants use written principles or AI feedback instead of, or alongside, human ratings. This stage is where much of a model’s politeness, refusal behaviour and “personality” comes from.',
        '**4. Reasoning training.** Since about 2024, labs have also trained models with reinforcement learning on problems that have checkable answers — maths, coding, logic puzzles — rewarding them for working step by step before answering. These “reasoning” or “thinking” models (OpenAI’s o1 in 2024, DeepSeek-R1 in January 2025 and successors from most major labs) spend more computation at answer time and do markedly better on hard problems.'
      ]
    },
    {
      h: 'Scaling laws, compute and cost',
      p: [
        'Around 2020 researchers at OpenAI described **scaling laws**: a model’s error on next-token prediction falls smoothly and predictably as you increase three things together — the number of parameters, the amount of training data and the amount of computation. In 2022 DeepMind’s “Chinchilla” paper refined this, showing many earlier models were too big for the data they had seen, and that about 20 training tokens per parameter was a better balance. These findings turned AI progress into something closer to an engineering and investment problem: spend more, get predictably better models.',
        'The result has been an extraordinary build-out of data centres. Training is done on specialised chips — mainly Nvidia GPUs, plus Google’s TPUs and a growing list of custom accelerators — connected by very fast networks. A frontier training run can occupy tens of thousands of chips for months and draw as much electricity as a small town. That is why LLMs sit at the end of the semiconductor supply chain, and why access to advanced chips has become a matter of national policy.',
        'Running a model for users (**inference**) also costs money every time it answers. Providers charge by the token; prices for a given level of capability have fallen steeply year after year as hardware and software improve, while the very best models remain expensive. Smaller **open-weight** models — whose parameters are published, such as Meta’s Llama family, Mistral’s models, Alibaba’s Qwen and DeepSeek’s releases — can be run on a company’s own servers or even a laptop, which matters for privacy, cost and local-language customisation.'
      ]
    },
    {
      h: 'What LLMs are good at — and how they fail',
      p: [
        'LLMs are strong at tasks that are mostly about language and patterns: drafting and editing text, summarising long documents, translating, answering questions about material you provide, explaining concepts at different levels and writing or reviewing code. Connected to tools — a search engine, a calculator, a code runner — and allowed to take several steps, they can act as “agents” that carry out longer tasks.',
        'Their best-known failure is **hallucination**: confidently stating things that are false, such as a fake court case or a non-existent research paper. This happens because the model is generating plausible text, not retrieving verified records. Techniques like **retrieval-augmented generation (RAG)** — fetching relevant documents and asking the model to answer only from them, with citations — reduce but do not eliminate the problem.',
        'Other limits matter too. A model only knows what was in its training data up to its **knowledge cutoff**, unless given fresh information. It can absorb biases from that data. It has a finite **context window** — the amount of text it can consider at once — though this has grown from a couple of thousand tokens in GPT-3 to hundreds of thousands or more in current models. And it can be manipulated by **prompt injection**, where instructions hidden in a web page or document hijack its behaviour.',
        'Practical rule for beginners: treat an LLM like a fast, knowledgeable but occasionally overconfident intern. Use it to draft, explain and brainstorm; verify facts, figures and citations before relying on them, especially for health, legal or financial decisions.'
      ]
    },
    {
      h: 'India angle: languages, compute and sovereign models',
      p: [
        'India has 22 languages in the Eighth Schedule of the Constitution and hundreds more in daily use, but the internet text that LLMs learn from is overwhelmingly English. That gap shapes India’s AI policy. The government’s **Bhashini** platform (part of the National Language Translation Mission) builds open datasets and translation and speech models for Indian languages, and projects at IIT Madras’s AI4Bharat and elsewhere publish open Indic datasets and models.',
        'The **IndiaAI Mission**, approved by the Union Cabinet in March 2024 with more than ₹10,000 crore over five years, has several pillars: a shared compute portal offering subsidised access to thousands of GPUs to startups and researchers, datasets (AIKosh), skilling, and funding for “foundational models” built in India. In April 2025 the mission selected Bengaluru-based Sarvam AI as the first company to build a sovereign LLM, followed by several others; the government-backed BharatGen consortium led by IIT Bombay is also developing multilingual models, and several of these models were unveiled at the India AI Impact Summit in February 2026.',
        'Indian companies are already heavy users of LLMs in customer service, software services and back-office work, and India is one of the largest user bases for consumer chatbots. Open policy questions include how copyright law applies to training on Indian news and books (the news agency ANI sued OpenAI in the Delhi High Court in November 2024; in July 2026 the court refused ANI an interim injunction, finding at a preliminary stage that training on its content fell within the “fair dealing” exception, while the main suit continues), how the Digital Personal Data Protection Act, 2023 applies to training data, and whether India should build its own frontier models or focus on applications on top of global ones.'
      ]
    },
    {
      h: 'Risks, regulation and the road ahead',
      p: [
        'Concerns range from the immediate — misinformation, deepfakes, scams written in fluent local languages, job disruption in writing and coding work, energy and water use of data centres — to the speculative but seriously debated, such as highly capable future systems being misused for cyber or biological attacks or acting in ways their developers did not intend. Major labs publish safety frameworks and test models before release; governments have set up AI safety institutes.',
        'Regulation is diverging. The European Union’s **AI Act** (in force since 2024, with obligations phasing in over several years) classifies AI uses by risk. The United States has relied largely on executive actions and voluntary commitments, which have shifted with changes of administration. India has so far preferred guidelines and advisories over a dedicated AI law, while hosting global discussions such as the India AI Impact Summit in New Delhi in February 2026.',
        'Technically, the frontier is moving towards models that reason for longer, use tools and computers directly, handle images, audio and video natively, and remember context across sessions. Whether scaling alone keeps delivering, or new ideas are needed, is one of the field’s biggest open debates.'
      ]
    }
  ],
  timeline: [
    { d: '1950', e: 'Alan Turing proposes the “imitation game” (later called the Turing test) as a way to think about machine intelligence.' },
    { d: '1966', e: 'Joseph Weizenbaum’s ELIZA at MIT mimics a therapist with simple pattern-matching rules — an early chatbot.' },
    { d: '2013', e: 'Google’s word2vec shows that word embeddings capture meaning (e.g. king − man + woman ≈ queen).' },
    { d: '2017-06', e: 'Google researchers publish “Attention Is All You Need”, introducing the transformer.' },
    { d: '2018', e: 'OpenAI releases GPT-1 and Google releases BERT, showing the power of pre-training transformers on large text corpora.' },
    { d: '2019-02', e: 'OpenAI announces GPT-2 (about 1.5 billion parameters) and initially withholds the full model over misuse concerns, releasing it in stages through November 2019.' },
    { d: '2020-05', e: 'GPT-3 (175 billion parameters) demonstrates “few-shot” learning from examples in the prompt.' },
    { d: '2022-03', e: 'DeepMind’s Chinchilla paper revises scaling laws; the same year OpenAI describes InstructGPT and RLHF.' },
    { d: '2022-11', e: 'ChatGPT launches and becomes a mass-market phenomenon within weeks.' },
    { d: '2023-03', e: 'GPT-4 released; Anthropic’s Claude also becomes available in 2023; Meta’s Llama (February) kicks off the open-weight wave.' },
    { d: '2024-03', e: 'India’s Union Cabinet approves the IndiaAI Mission (more than ₹10,000 crore).' },
    { d: '2024-09', e: 'OpenAI previews o1, the first widely used “reasoning” model trained to think step by step before answering.' },
    { d: '2025-01', e: 'China’s DeepSeek releases the R1 reasoning model with open weights, triggering a global debate about training costs and chip export controls.' },
    { d: '2026-02', e: 'India hosts the India AI Impact Summit in New Delhi, where Indian sovereign models from Sarvam AI, BharatGen and others are unveiled.' }
  ],
  openQuestions: [
    'Will simply scaling up models, data and compute keep producing big gains, or are new architectures and ideas needed?',
    'Can hallucinations be reduced to the point where LLMs are reliable for high-stakes work such as medicine and law?',
    'How should copyright law treat training on books, news and code — and should creators be paid?',
    'Can India build competitive foundation models in Indian languages, and is that a better use of money than building applications on global models?',
    'How will LLMs change employment in India’s IT services and BPO sectors, which employ millions?',
    'How can we tell what a model has really learned inside its parameters — and whether it is being honest?'
  ],
  furtherReading: [
    { t: 'Attention Is All You Need (Vaswani et al., 2017) — arXiv', u: 'https://arxiv.org/abs/1706.03762', k: 'paper', unverified: true },
    { t: 'The Illustrated Transformer — Jay Alammar', u: 'https://jalammar.github.io/illustrated-transformer/', k: 'blog', unverified: true },
    { t: 'Neural networks series — 3Blue1Brown', u: 'https://www.3blue1brown.com/topics/neural-networks', k: 'video', unverified: true },
    { t: 'IndiaAI — official portal', u: 'https://indiaai.gov.in/', k: 'gov', unverified: true },
    { t: 'Training Compute-Optimal Large Language Models (Chinchilla) — arXiv', u: 'https://arxiv.org/abs/2203.15556', k: 'paper' }
  ],
  sources: [
    { t: 'Large language model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Large_language_model', k: 'wiki', unverified: true },
    { t: 'Transformer (deep learning architecture) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transformer_(deep_learning_architecture)', k: 'wiki', unverified: true },
    { t: 'Attention Is All You Need — arXiv', u: 'https://arxiv.org/abs/1706.03762', k: 'paper', unverified: true },
    { t: 'Language Models are Few-Shot Learners (GPT-3) — arXiv', u: 'https://arxiv.org/abs/2005.14165', k: 'paper', unverified: true },
    { t: 'ChatGPT — Wikipedia', u: 'https://en.wikipedia.org/wiki/ChatGPT', k: 'wiki', unverified: true },
    { t: 'IndiaAI — official portal', u: 'https://indiaai.gov.in/', k: 'gov', unverified: true },
    { t: 'Bhashini — National Language Translation Mission', u: 'https://bhashini.gov.in/', k: 'gov', unverified: true },
    { t: 'Training Compute-Optimal Large Language Models (Chinchilla) — arXiv', u: 'https://arxiv.org/abs/2203.15556', k: 'paper' },
    { t: 'An empirical analysis of compute-optimal large language model training — Google DeepMind', u: 'https://deepmind.google/discover/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/', k: 'blog' },
    { t: 'ChatGPT is everywhere. Here’s where it came from — MIT Technology Review', u: 'https://www.technologyreview.com/2023/02/08/1068068/chatgpt-is-everywhere-heres-where-it-came-from', k: 'news' },
    { t: 'ChatGPT released by OpenAI — HISTORY', u: 'https://www.history.com/this-day-in-history/november-30/chatgpt-released-openai', k: 'reference' },
    { t: 'India selects Sarvam to build sovereign AI model under IndiaAI mission — Business Today', u: 'https://www.businesstoday.in/amp/tech-today/news/story/india-selects-sarvam-to-build-sovereign-ai-model-under-indiaai-mission-473791-2025-04-28', k: 'news' },
    { t: 'Delhi High Court rules on ANI’s copyright claims against OpenAI — EU IP Helpdesk', u: 'https://intellectual-property-helpdesk.ec.europa.eu/news-events/news/delhi-high-court-rules-anis-copyright-claims-against-openai-2026-07-28_en', k: 'news' }
  ],
  tags: ['ai', 'llm', 'transformers', 'machine learning', 'indiaai'],
  related: ['semiconductor-supply-chain', 'quantum-computing'],
  updated: '2026-12',
  confidence: 'medium',
  checked: '2026-12'
});
