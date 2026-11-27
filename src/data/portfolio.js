export const PROFILE = {
  name: 'S Chandra Sai Krishna',
  shortName: 'Chandra Sai Krishna',
  monogram: 'CSK',
  role: 'Full-Stack & AI/ML Engineer',
  headline: 'Full-Stack Systems. Applied Intelligence.',
  subhead:
    'Computer Science undergraduate at IIIT Pune architecting multi-tenant web platforms, RAG developer assistants, and personalized ML ranking pipelines.',
  email: 's.chandrasaikrishna6254@gmail.com',
  phone: '+91 7013707866',
  location: 'Pune, India',
  availability: 'Open to Software Engineering & AI/ML Internships',
  links: {
    // Replace empty strings with your exact profile URLs when deploying
    linkedin: '',
    github: '',
    codechef: '',
    codeforces: '',
    leetcode: '',
  },
};

export const EDUCATION = {
  institution: 'Indian Institute of Information Technology, Pune',
  shortInstitution: 'IIIT Pune',
  degree: 'B.Tech in Computer Science and Engineering',
  duration: '2023 – 2027',
  cgpa: '7.00',
  coreSubjects: [
    'System Design',
    'Data Structures & Algorithms',
    'Database Management System',
    'Computer Networking',
  ],
  strengths: [
    'Problem-solving',
    'Teamwork',
    'Communication',
    'Adaptability',
    'Time Management',
  ],
};

export const NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    href: '#overview',
    summary: 'Flagship profile & engineering thesis',
    links: [
      { label: 'Flagship Profile', href: '#overview' },
      { label: 'Education · IIIT Pune', href: '#education' },
      { label: 'Contact & Resume', action: 'open-contact' },
    ],
  },
  {
    id: 'tasksphere',
    label: 'TaskSphere',
    href: '#tasksphere',
    summary: 'Multi-tenant Kanban & RBAC platform',
    links: [
      { label: 'Interactive Workspace', href: '#tasksphere' },
      { label: 'Architecture & Specs', action: 'spec-tasksphere' },
      { label: 'Event Processing (Inngest)', action: 'spec-tasksphere' },
    ],
  },
  {
    id: 'codemind',
    label: 'CodeMind',
    href: '#codemind',
    summary: 'RAG-Powered Developer Assistant',
    links: [
      { label: 'RAG Query Simulator', href: '#codemind' },
      { label: 'FAISS & LangChain Pipeline', action: 'spec-codemind' },
      { label: 'FastAPI Safeguards', action: 'spec-codemind' },
    ],
  },
  {
    id: 'mcdm',
    label: 'MCDM AI',
    href: '#mcdm',
    summary: 'Fuzzy AHP + Autoencoder + XGBoost',
    links: [
      { label: 'Priority Weight Tuner', href: '#mcdm' },
      { label: 'ML Pipeline Specs', action: 'spec-mcdm' },
    ],
  },
  {
    id: 'stack',
    label: 'Stack',
    href: '#stack',
    summary: 'Languages, Frameworks, Data & ML',
    links: [
      { label: 'Full-Stack Core', href: '#stack' },
      { label: 'Data & ML Systems', href: '#stack' },
      { label: 'CS Fundamentals', href: '#stack' },
    ],
  },
  {
    id: 'competitive',
    label: 'Competitive',
    href: '#competitive',
    summary: 'CodeChef 3★ · Codeforces Pupil · LeetCode 150+',
    links: [
      { label: 'Rating Telemetry', href: '#competitive' },
      { label: 'Deep-Dive Chapters', href: '#chapters' },
    ],
  },
  {
    id: 'education',
    label: 'Education',
    href: '#education',
    summary: 'IIIT Pune · B.Tech CSE (2023 – 2027)',
    links: [
      { label: 'Academic Overview', href: '#education' },
      { label: 'Resume Spec Sheet', action: 'open-contact' },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
    summary: 'Connect directly or inspect CV',
    links: [
      { label: 'Send Message / Copy Info', action: 'open-contact' },
      { label: 'Printable CV Sheet', action: 'open-contact' },
    ],
  },
];

export const PROJECTS = {
  tasksphere: {
    id: 'tasksphere',
    title: 'TaskSphere',
    eyebrow: 'Multi-Tenant SaaS Platform',
    tagline: 'Multi-tenant workspaces. Built for engineering velocity.',
    stackLine: 'React 19 · Redux Toolkit · Express · Prisma · Neon PostgreSQL · Clerk · Inngest',
    theme: 'light',
    demoUrl: '',
    githubUrl: '',
    bullets: [
      'Architected a multi-tenant project management platform using React 19, Redux Toolkit, Express, Prisma, and Neon PostgreSQL, integrating Clerk Organizations for workspace-based access control.',
      'Implemented Kanban task workflows, interactive project dashboards, dynamic progress tracking, overdue task detection, and threaded comments.',
      'Integrated Inngest for event-driven background processing and deployed the application on Vercel, with role-based authorization (RBAC) enforced across workspace operations.',
    ],
    specs: [
      { label: 'Frontend Core', value: 'React 19 + Redux Toolkit state orchestration' },
      { label: 'Backend & ORM', value: 'Node.js, Express.js, Prisma ORM' },
      { label: 'Database', value: 'Neon Serverless PostgreSQL (multi-tenant isolation)' },
      { label: 'Auth & RBAC', value: 'Clerk Organizations with workspace role guards' },
      { label: 'Async Workflows', value: 'Inngest event-driven overdue checks & background jobs' },
      { label: 'Deployment', value: 'Vercel edge & serverless hosting' },
    ],
    architectureFlow: [
      'Client UI (React 19 + Redux Toolkit)',
      'Clerk Org JWT + RBAC Middleware',
      'Express REST API + Prisma ORM',
      'Neon PostgreSQL + Inngest Event Bus',
    ],
  },
  codemind: {
    id: 'codemind',
    title: 'CodeMind',
    eyebrow: 'RAG-Powered Developer Assistant',
    tagline: 'Context-aware intelligence for codebases and technical docs.',
    stackLine: 'React · FastAPI · LangChain · FAISS · Vector Embeddings',
    theme: 'dark',
    demoUrl: '',
    githubUrl: '',
    bullets: [
      'Configured a full-stack RAG-based developer assistant using React and FastAPI, enabling code/document ingestion and context-aware question answering through LangChain and FAISS.',
      'Worked with document processing, text chunking, vector embeddings, and similarity-based retrieval to provide relevant code context for developer queries.',
      'Explored backend ingestion and vector-store workflows, including local persistence, API error handling, and safeguards for processing uploaded files.',
    ],
    specs: [
      { label: 'Frontend Client', value: 'React interactive query & citation interface' },
      { label: 'API Backend', value: 'Python FastAPI with validated file upload safeguards' },
      { label: 'Orchestration', value: 'LangChain document loaders, splitters & QA chains' },
      { label: 'Vector Store', value: 'FAISS similarity search with local index persistence' },
      { label: 'Retrieval Engine', value: 'Chunked code/document embeddings + Top-K context ranking' },
      { label: 'Reliability', value: 'Structured API error handling & ingestion guardrails' },
    ],
    architectureFlow: [
      'Code / Docs Upload + Safeguards',
      'Text Chunking & Embedding Generation',
      'FAISS Local Vector Store Persistence',
      'Similarity Retrieval -> LLM Synthesis',
    ],
  },
  mcdm: {
    id: 'mcdm',
    title: 'MCDM Phone Ranking',
    eyebrow: 'Software · Python & Machine Learning',
    tagline: 'Fuzzy AHP + Autoencoders + XGBoost. Personalized smartphone intelligence.',
    stackLine: 'Python · Numpy · Pandas · SkLearn · PyTorch · NLP · XGBoost · Fuzzy AHP',
    theme: 'light',
    demoUrl: '',
    githubUrl: '',
    bullets: [
      'Built an end-to-end Python pipeline combining smartphone specifications, user-review sentiment, Fuzzy AHP, autoencoder-based representation learning, and XGBoost ranking refinement.',
      'Implemented preprocessing, missing-value handling, sentiment extraction, feature-weight generation, score aggregation, and personalized ranking for user-defined priorities.',
      'Enabled automatic computation of feature weights and personalized rankings by combining objective specifications with subjective sentiment data.',
    ],
    specs: [
      { label: 'Weighting Engine', value: 'Fuzzy Analytic Hierarchy Process (Fuzzy AHP)' },
      { label: 'Representation', value: 'Autoencoder neural compression of device specs' },
      { label: 'Sentiment Layer', value: 'NLP extraction over real user review corpora' },
      { label: 'Refinement Model', value: 'XGBoost ranking score calibration' },
      { label: 'Data Pipeline', value: 'Preprocessing, imputation & multi-criteria aggregation' },
    ],
    architectureFlow: [
      'Specs + User Reviews Ingestion',
      'Missing-Value Imputation & NLP Sentiment',
      'Fuzzy AHP Weights + Autoencoder Embeddings',
      'XGBoost Personalized Score Aggregation',
    ],
  },
};

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    badge: 'Core',
    items: ['C++', 'Python', 'JavaScript', 'SQL'],
    detail: 'Algorithmic problem solving in C++, ML & FastAPI pipelines in Python, full-stack systems in JS & SQL.',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    badge: 'UI',
    items: ['HTML', 'CSS', 'React.js'],
    detail: 'Component architecture, React 19 state orchestration, responsive layouts, and interactive dashboards.',
  },
  {
    id: 'backend',
    title: 'Backend',
    badge: 'APIs',
    items: ['Node.js', 'Express.js', "REST API's", 'FastAPI'],
    detail: 'Multi-tenant RBAC services, Prisma ORM data layers, Inngest event triggers, and FastAPI inference endpoints.',
  },
  {
    id: 'databases',
    title: 'Databases',
    badge: 'Storage',
    items: ['MySQL', 'Postgres', 'MongoDB'],
    detail: 'Relational schema modeling with Neon PostgreSQL & MySQL alongside document persistence in MongoDB.',
  },
  {
    id: 'dataml',
    title: 'Data & ML',
    badge: 'AI',
    items: ['Numpy', 'Pandas', 'SkLearn', 'NLP', 'PyTorch', "LLM API's", 'vectorDB', 'LangChain'],
    detail: 'RAG indexing with FAISS, NLP sentiment extraction, autoencoder embeddings, and XGBoost ranking models.',
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    badge: 'Workflow',
    items: ['Jupyter Notebook', 'Git', 'GitHub', 'Postman', 'VS Code', 'Docker'],
    detail: 'Containerized workflows, API testing suites, version control, and reproducible ML experimentation.',
  },
  {
    id: 'cs',
    title: 'CS Foundations',
    badge: 'Theory',
    items: [
      'System Design',
      'Computer Networking',
      'Data Structures & Algorithms',
      'Database Management System',
    ],
    detail: 'Strong grounding in scalability patterns, network protocols, query design, and algorithmic complexity.',
  },
];

export const ACHIEVEMENTS = [
  {
    platform: 'CodeChef',
    rank: '3 Star Coder',
    metric: '1637',
    unit: 'Max Rating',
    accent: '#f5a623',
    summary: 'Consistent rated contest performance across algorithmic rounds.',
    urlKey: 'codechef',
  },
  {
    platform: 'Codeforces',
    rank: 'Pupil',
    metric: '1344',
    unit: 'Rating',
    accent: '#30d158',
    summary: 'Timed competitive rounds focused on constructive algorithms, graphs, and DP.',
    urlKey: 'codeforces',
  },
  {
    platform: 'LeetCode',
    rank: 'Problem Solver',
    metric: '150+',
    unit: 'Problems Solved',
    accent: '#2997ff',
    summary: 'Focused practice across DSA, optimal time & space complexity, and interview patterns.',
    urlKey: 'leetcode',
  },
];

export const DEEP_DIVE_CHAPTERS = [
  {
    id: 'chapter-rbac',
    tag: 'TaskSphere · Architecture',
    title: 'Workspace Isolation with Clerk & Prisma',
    description:
      'Every API boundary validates active organization context and member role before querying Neon PostgreSQL, preventing cross-tenant data leakage.',
    metrics: ['React 19', 'Clerk Orgs', 'RBAC Guards', 'Neon Postgres'],
    accent: 'linear-gradient(135deg, #0a192f 0%, #004e92 55%, #0071e3 100%)',
  },
  {
    id: 'chapter-inngest',
    tag: 'TaskSphere · Automation',
    title: 'Event-Driven Background Processing',
    description:
      'Inngest orchestrates asynchronous overdue task detection, status telemetry, and notification fan-out without blocking primary HTTP request paths.',
    metrics: ['Inngest', 'Overdue Detection', 'Vercel Deploy', 'Threaded Comments'],
    accent: 'linear-gradient(135deg, #1b1b1f 0%, #2c2c35 50%, #434354 100%)',
  },
  {
    id: 'chapter-rag',
    tag: 'CodeMind · AI Pipeline',
    title: 'Chunking, Embeddings & FAISS Retrieval',
    description:
      'Uploaded files pass through validation safeguards, structural text chunking, dense vector embedding, and persistent local FAISS similarity indexing.',
    metrics: ['FastAPI', 'LangChain', 'FAISS', 'Local Persistence'],
    accent: 'linear-gradient(135deg, #090d16 0%, #162447 50%, #3b2d7a 100%)',
  },
  {
    id: 'chapter-mcdm',
    tag: 'MCDM · Machine Learning',
    title: 'Fuzzy AHP Meets XGBoost Refinement',
    description:
      'Bridges subjective user review sentiment with objective hardware specs via autoencoder representations and personalized multi-criteria weights.',
    metrics: ['Fuzzy AHP', 'Autoencoder', 'NLP Sentiment', 'XGBoost'],
    accent: 'linear-gradient(135deg, #141e30 0%, #243b55 60%, #2997ff 100%)',
  },
  {
    id: 'chapter-cp',
    tag: 'Competitive Programming',
    title: 'Algorithmic Speed Under Pressure',
    description:
      '1637 rating on CodeChef (3★), 1344 Pupil on Codeforces, and 150+ LeetCode problems honing time-space tradeoffs in C++.',
    metrics: ['CodeChef 3★', 'Codeforces Pupil', '150+ LeetCode', 'C++ DSA'],
    accent: 'linear-gradient(135deg, #16120e 0%, #2c2319 55%, #5c4324 100%)',
  },
];

