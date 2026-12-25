// Every fact on this site lives here, so copy edits never touch layout code.
// Sources: swastik_resume_ai.pdf (Nov 2026) and the repos linked below.

export const profile = {
  name: 'Swastik Aryan',
  first: 'Swastik',
  last: 'Aryan',
  role: 'AI/ML engineer',
  email: 'thisisswastik@gmail.com',
  github: 'https://github.com/thisisswastik',
  linkedin: 'https://linkedin.com/in/swastik-aryan',
  resume: 'resume.pdf',
  location: 'Chennai, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to AI/ML internships',
  lede: [
    'I build things other people end up having to trust when the data gets messy.',
    'A fraud pipeline clearing 200+ transactions a second. An evaluation harness that refuses to trust a RAG pipeline until it has proved itself against a golden set. Eleven agents that write code and then argue with each other about it.',
  ],
}

export const quickFacts = [
  { label: 'Studying', value: 'B.Tech, Artificial Intelligence and Data Science' },
  { label: 'Graduating', value: 'May 2027' },
  { label: 'Based in', value: 'Chennai, open to relocating' },
  { label: 'Looking for', value: 'AI/ML internship, six months, onsite or remote' },
]

export const marquee = [
  'Retrieval-augmented generation',
  'LangGraph',
  'LLM evaluation',
  'Multi-agent systems',
  'FastAPI',
  'PostgreSQL',
  'Qdrant',
  'XGBoost',
  'SHAP',
  'Gemini',
  'OpenTelemetry',
  'Kafka',
]

export const projects = [
  {
    index: '01',
    title: 'RAGBench',
    kicker: 'Automated LLM and RAG evaluation platform',
    date: 'Aug 2026',
    href: 'https://github.com/thisisswastik/production_based_rag_evaluation',
    tags: ['Python', 'PostgreSQL', 'FastAPI', 'Qdrant', 'Redis'],
    body: 'Retrieval pipelines get worse quietly. RAGBench is the harness that catches it: a nine-table Postgres schema records every experiment, prompt, chunk and score, and answers are graded on Precision@k, Recall@k, MRR and NDCG@k against a 20-question golden set mixing single-hop, multi-hop, lookup and unanswerable queries. Regression runs compare against marked baselines inside a 77-test CI suite. The judge is a separate model, so the pipeline cannot quietly prefer its own answers. SHA-256 prompt and model hashing in Redis stops the same call being paid for twice.',
    stat: '77-test CI suite',
  },
  {
    index: '02',
    title: 'Engineers',
    kicker: 'Autonomous multi-agent platform',
    date: 'Jul 2026',
    href: 'https://github.com/thisisswastik/Engineers',
    tags: ['Python', 'LangGraph', 'MCP', 'Gemini', 'OpenTelemetry'],
    body: 'A prompt goes in; a plan, working code and a review come out. Eleven LangGraph agents run two revision cycles before anything reaches a human, and generated code does not execute until that human approves it. Planning runs on Gemini Flash, code generation on Pro, and parallel fan-out cut planning time by roughly 3x. The agents reach the filesystem, a terminal and a database only through sandboxed MCP tools. OpenTelemetry traces every step.',
    stat: '11 agents, 2 revision cycles',
  },
  {
    index: '03',
    title: 'SpikeGate',
    kicker: 'Real-time fraud spike detection, Razorpay hackathon track 02',
    date: 'Aug 2026',
    href: 'https://github.com/thisisswastik/spikegate',
    tags: ['Python', 'XGBoost', 'SHAP', 'LangGraph', 'Gemini'],
    body: 'Velocity fraud does not look like one bad transaction. It looks like the same card hitting forty merchants in five minutes, which is why per-transaction scoring walks straight past it. SpikeGate builds 54 interpretable features over 1m, 5m and 1h windows for each entity, scores them with an XGBoost and IsolationForest ensemble, and hands the SHAP values to a LangGraph agent with four permitted actions. A deterministic bounds gate overrides the model at hard thresholds. The audit row is written before the action fires.',
    stat: '54 features per entity',
  },
  {
    index: '04',
    title: 'VisionFlow',
    kicker: 'Multimodal UI automation agent',
    date: 'Jun 2026',
    href: 'https://github.com/thisisswastik/visionFlow',
    tags: ['Python', 'Gemini Vision', 'Playwright', 'Firestore'],
    body: 'Gemini Vision reads the screenshot, Playwright clicks, about a second per action. When the DOM shifts underneath it, auto-retry grounding puts it back on target. A WebSocket dashboard shows the run as it happens, and the moment a login or a 2FA prompt appears, a person takes the wheel. Firestore and Phoenix carry the telemetry.',
    stat: '~1s per action',
  },
  {
    index: '05',
    title: 'Stress Detector',
    kicker: 'Facial-image stress classification with a live webcam demo',
    date: 'Mar 2025',
    href: 'https://github.com/thisisswastik/Stress_detecctor',
    tags: ['Python', 'TensorFlow', 'VGG16', 'OpenCV', 'Streamlit'],
    body: 'Trained on 28,707 facial images and checked against 7,178 held-out ones at 224x224. VGG16 arrives with ImageNet weights and its last four convolutional layers unfrozen; on top sits a two-block head with batch normalisation, LeakyReLU and dropout. AdamW, early stopping and a learning-rate schedule did the training. The Streamlit app takes an upload or a live webcam frame, prints the level with its confidence, and suggests an exercise to match.',
    stat: '28,707 training images',
  },
]

export const experience = {
  role: 'AI Engineer Intern',
  org: 'Point9',
  mode: 'Remote',
  dates: 'May 2025 to Jul 2026',
  points: [
    'Engineered a Python-native fraud decisioning pipeline processing 200+ transactions a second at sub-50ms p99 latency, combining rule-based logic with ML-scored models, and improved throughput by 40% through profiling and iteration.',
    'Built and maintained a dual-database storage strategy, Aerospike for hot-path lookups and MongoDB for durable storage, that cut I/O response time by 35% while sustaining 99.9% uptime.',
    'Deployed five NLP and computer vision services (translation, transliteration, NER, signature detection and verification) behind a unified FastAPI routing layer with multilayer caching and fallbacks, validating outputs before downstream use.',
  ],
}

export const research = [
  {
    venue: 'CVIP 2026',
    title:
      'Human-Annotated Crowd Accident Risk Estimation Using Multi-Feature Extraction and Few-Shot Vision-Language Models',
    note: 'Conference paper, first author',
  },
  {
    venue: 'RegIcon',
    title:
      'R2BCNN: Cross-Domain Sarcasm Detection via Multi-Source Training and Contrastive Rephrasing',
    note: 'Accepted, first author',
  },
]

export const toolkit = [
  { group: 'Languages', items: ['Python', 'SQL'] },
  { group: 'Data and databases', items: ['PostgreSQL', 'Qdrant', 'MongoDB', 'Aerospike', 'Redis'] },
  {
    group: 'LLM and evaluation',
    items: ['LLM-as-Judge evaluation', 'Retrieval-augmented generation', 'Prompting', 'LangGraph', 'MCP', 'Gemini'],
  },
  { group: 'Backend and deployment', items: ['FastAPI', 'Docker', 'Git', 'Playwright', 'Firestore'] },
  {
    group: 'Streaming and systems',
    items: ['Apache Kafka', 'Arroyo', 'Distributed systems', 'Real-time ML', 'OpenTelemetry', 'Phoenix'],
  },
]

export const education = {
  school: 'Indian Institute of Information Technology, Sri City',
  degree: 'B.Tech, Artificial Intelligence and Data Science',
  dates: 'Aug 2023 to May 2027',
  coursework:
    'Coursework: Distributed Systems, Deep Learning, NLP, Computer Vision, Data Structures and Algorithms, Operating Systems, Statistical ML',
}

export const beyond = [
  {
    head: 'HackData 2025 finalist',
    body: 'Top 1% of 1,400+ participants, for an AI-driven real-time analytics engine.',
  },
  {
    head: 'Lead, Matrix',
    body: 'The campus data science club, 2025-26. Ran AI/DS bootcamps and organised technical events.',
  },
]

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#toolkit', label: 'Toolkit' },
]
