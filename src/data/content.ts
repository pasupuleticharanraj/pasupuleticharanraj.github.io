export type Skill = {
  name: string;
  /** simple-icons export name, e.g. siPython */
  icon?: string;
  /** lucide icon name used when no brand icon exists */
  lucide?: string;
};

export type SkillGroup = {
  title: string;
  items: Skill[];
};

export type Project = {
  number: string;
  name: string;
  title: string;
  summary: string;
  overview: string;
  features: string[];
  engineering?: string;
  stack: string[];
  github: string;
  live: string | null;
  illustration: 'tasteai' | 'rootlens' | 'formadata';
  /** Photo of the real product interface, shown in the card banner. */
  image: string;
  imageAlt: string;
};

export const profile = {
  name: 'Pasupuleti Charan',
  shortName: 'Charan',
  initials: 'PC',
  handle: '@charan32162',
  title: 'AI Backend Developer',
  subtitle: 'AI Backend Developer | Software Developer',
  headline: 'Building Intelligent Software & AI-Powered Applications.',
  intro:
    'I build practical software applications, intelligent backend systems, and AI-powered solutions.',
  location: 'Andhra Pradesh, India',
  email: 'pasupuleticharan1234@gmail.com',
  phone: '+91 9346659479',
  phoneHref: '+919346659479',
  github: 'https://github.com/charan32162',
  linkedin: 'https://www.linkedin.com/in/pasupuleti-charan-8489bb28a/',
  resumePath: '/Charanraj_Resume.pdf',
};

/** Opens a new message in Gmail in the browser, so the link works without a desktop mail app. */
export const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

export const aboutBullets: { text: string; strong?: string[] }[] = [
  {
    text: 'I am an entry-level software developer with hands-on experience building backend systems, software applications, and AI-powered solutions in Python.',
  },
  {
    text: 'I completed my B.Tech in Computer Science and Engineering, and I built three end-to-end projects around AI agents, Retrieval-Augmented Generation (RAG), and automated data processing.',
    strong: ['B.Tech in Computer Science and Engineering', 'three end-to-end projects'],
  },
  {
    text: 'I work with FastAPI, REST APIs, PostgreSQL, Redis, and React. I focus on reliable, testable software: grounded AI responses, bounded workflows, and clear failure handling.',
    strong: ['FastAPI, REST APIs, PostgreSQL, Redis, and React'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    items: [
      { name: 'Python', icon: 'siPython' },
      { name: 'Java', icon: 'siOpenjdk' },
      { name: 'SQL', lucide: 'Database' },
      { name: 'JavaScript', icon: 'siJavascript' },
      { name: 'TypeScript', icon: 'siTypescript' },
    ],
  },
  {
    title: 'AI Engineering',
    items: [
      { name: 'RAG', lucide: 'BookOpenCheck' },
      { name: 'LLM Applications', lucide: 'Sparkles' },
      { name: 'Embeddings', lucide: 'Boxes' },
      { name: 'AI Agents', lucide: 'Bot' },
      { name: 'Prompt Engineering', lucide: 'MessageSquareCode' },
      { name: 'Grounded Responses', lucide: 'Quote' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'FastAPI', icon: 'siFastapi' },
      { name: 'REST APIs', lucide: 'Webhook' },
      { name: 'Pydantic', icon: 'siPydantic' },
      { name: 'SQLAlchemy', icon: 'siSqlalchemy' },
      { name: 'JWT Authentication', icon: 'siJsonwebtokens' },
      { name: 'RBAC', lucide: 'ShieldCheck' },
    ],
  },
  {
    title: 'Databases & Messaging',
    items: [
      { name: 'PostgreSQL', icon: 'siPostgresql' },
      { name: 'SQLite', icon: 'siSqlite' },
      { name: 'Redis', icon: 'siRedis' },
      { name: 'Redis Streams', lucide: 'Waves' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: 'siReact' },
      { name: 'Tailwind CSS', icon: 'siTailwindcss' },
    ],
  },
  {
    title: 'Data Processing',
    items: [
      { name: 'Pandas', icon: 'siPandas' },
      { name: 'CSV Processing', lucide: 'FileSpreadsheet' },
      { name: 'Data Validation', lucide: 'ListChecks' },
    ],
  },
  {
    title: 'Tools & Testing',
    items: [
      { name: 'Git', icon: 'siGit' },
      { name: 'GitHub Actions', icon: 'siGithubactions' },
      { name: 'Docker', icon: 'siDocker' },
      { name: 'pytest', icon: 'siPytest' },
      { name: 'unittest', lucide: 'FlaskConical' },
    ],
  },
];

/** Two marquee rows, as on the reference hero. */
export const marqueeRows: Skill[][] = [
  [
    { name: 'Python', icon: 'siPython' },
    { name: 'FastAPI', icon: 'siFastapi' },
    { name: 'RAG', lucide: 'BookOpenCheck' },
    { name: 'AI Agents', lucide: 'Bot' },
    { name: 'PostgreSQL', icon: 'siPostgresql' },
    { name: 'Redis', icon: 'siRedis' },
    { name: 'React', icon: 'siReact' },
    { name: 'TypeScript', icon: 'siTypescript' },
    { name: 'Docker', icon: 'siDocker' },
    { name: 'REST APIs', lucide: 'Webhook' },
  ],
  [
    { name: 'SQLAlchemy', icon: 'siSqlalchemy' },
    { name: 'Pydantic', icon: 'siPydantic' },
    { name: 'SQL', lucide: 'Database' },
    { name: 'JavaScript', icon: 'siJavascript' },
    { name: 'Tailwind CSS', icon: 'siTailwindcss' },
    { name: 'Pandas', icon: 'siPandas' },
    { name: 'pytest', icon: 'siPytest' },
    { name: 'Git', icon: 'siGit' },
    { name: 'GitHub Actions', icon: 'siGithubactions' },
    { name: 'Embeddings', lucide: 'Boxes' },
    { name: 'Prompt Engineering', lucide: 'MessageSquareCode' },
    { name: 'SQLite', icon: 'siSqlite' },
  ],
];

export const projects: Project[] = [
  {
    number: '01',
    name: 'TasteAI',
    title: 'Personalized and Explainable AI Food Recommendation Platform',
    summary:
      'An AI-powered food recommendation platform that generates personalized recommendations from canonical dish representations, evidence chunks, and retrieval-based workflows.',
    overview:
      'TasteAI is a local-first FastAPI application. It combines deterministic intent parsing, hard dietary and budget constraints, a Taste DNA preference model, reviewer-approved menu evidence, and bounded retrieval. The language model can explain a recommendation, but it does not decide it: approved evidence and deterministic rules stay in control.',
    features: [
      'Personalized food recommendations',
      'Canonical dish representations',
      'Evidence-based retrieval workflows',
      'Lexical and vector retrieval fallback',
      'Optional OpenAI-compatible LLM adapters',
      'Embedding integration',
      'Evidence-grounded responses',
      'Citation support',
      'Freshness and conflict filtering',
      'Prompt-injection handling',
      'Bounded AI workflows',
      'Reviewer-gated evidence processing',
    ],
    engineering:
      'The hardest part was trust. A recommendation is only served when its evidence is approved, fresh, and free of conflicts. Unknown prices and dietary claims fail closed, and every request is bounded in time, calls, and result size.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'PostgreSQL', 'RAG', 'Embeddings', 'pytest'],
    github: 'https://github.com/charan32162/TasteAI',
    live: null,
    illustration: 'tasteai',
    image: '/tasteai-project.png',
    imageAlt:
      'TasteAI discover screen: a natural-language food search with budget and explore controls, the grounded AI pipeline, and two recommendations with evidence checks',
  },
  {
    number: '02',
    name: 'RootLens',
    title: 'AI-Powered Incident Response and Root Cause Analysis Platform',
    summary:
      'An AI-assisted incident investigation backend that ingests monitoring alerts, removes duplicates, groups related alerts, and supports root-cause investigation.',
    overview:
      'RootLens treats reasoning and acting as two separate problems. Alerts arrive as disconnected signals, get deduplicated and correlated into incidents, and an evidence-grounded agent investigates them through read-only tools. Any risky action needs a policy check and a human approval, and every decision lands in a hash-chained audit log.',
    features: [
      'Monitoring alert ingestion',
      'Alert deduplication',
      'Alert grouping',
      'Evidence-grounded AI agent',
      '21 read-only investigation tools',
      'Transactional outbox',
      'Redis Streams',
      'Retry handling',
      'Dead-letter queues',
      'Circuit breakers',
      'Human approval for high-risk remediation',
      'Tamper-evident audit logging',
    ],
    engineering:
      'The platform solves three backend problems: reliable event delivery (outbox plus streams, retries, dead letters), safe automation (risk levels, policy re-checks, human approval), and traceable answers (citation checks against stored evidence). It is an investigation backend, not a fully autonomous production incident response system.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis Streams', 'Docker', 'Alembic', 'unittest'],
    github: 'https://github.com/charan32162/RootLens',
    live: null,
    illustration: 'rootlens',
    image: '/rootlens-project.png',
    imageAlt:
      'RootLens command line run: an incident detected and correlated, hypotheses and root cause found, a high-risk rollback waiting for human approval, then recovery with a hash-chained audit',
  },
  {
    number: '03',
    name: 'FormaData',
    title: 'AI-Assisted Data Mapping, Cleaning and Validation Platform',
    summary:
      'A CSV processing platform with a FastAPI backend and a React frontend for AI-assisted column mapping, data cleaning, and validation.',
    overview:
      'FormaData takes a messy CSV and a target schema. AI suggests column mappings, a human approves or edits them, and deterministic Python rules then clean text, numbers, and dates. Invalid values are never hidden: they are quarantined with their original source value and reported.',
    features: [
      'AI-assisted column matching',
      'Human approval before transformations',
      'Deterministic Python cleaning rules',
      'Text normalization',
      'Number normalization',
      'Date normalization',
      'Invalid-value reporting',
      'CSV processing',
      'File-size and row-count limits',
      'Safe CSV export against formula injection',
      'Automated testing',
    ],
    engineering:
      'The practical problem is repetitive spreadsheet cleanup that people do by hand and get wrong. The platform keeps a strict row-accounting invariant, keeps every row in the cleaned export, and blocks spreadsheet formula injection on export. The model suggests; Python rules decide.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'Pandas', 'Pydantic', 'pytest'],
    github: 'https://github.com/charan32162/FormaData',
    live: null,
    illustration: 'formadata',
    image: '/formadata-project.png',
    imageAlt:
      'FormaData mapping review screen: source columns mapped to the Product Inventory schema, validation issues kept in quarantine, and CSV export actions',
  },
];

export type JourneyItem = {
  period: string;
  title: string;
  context: string;
  points: string[];
  active?: boolean;
};

export const journey: JourneyItem[] = [
  {
    period: '2025 – 2026',
    title: 'AI Engineering',
    context: 'Project work · TasteAI',
    points: [
      'Built retrieval workflows with canonical dish representations, evidence chunks, and lexical/vector fallback.',
      'Added citation support, freshness and conflict filtering, prompt-injection handling, and bounded AI workflows.',
    ],
    active: true,
  },
  {
    period: '2025 – 2026',
    title: 'Backend Development & Event-Driven Architecture',
    context: 'Project work · RootLens',
    points: [
      'Developed a FastAPI investigation backend with a transactional outbox, Redis Streams, retries, and dead-letter queues.',
      'Added circuit breakers, human approval for high-risk remediation, and hash-chained audit logging.',
    ],
  },
  {
    period: '2025 – 2026',
    title: 'Data Processing & Validation',
    context: 'Project work · FormaData',
    points: [
      'Implemented deterministic cleaning rules for text, number, and date normalization with quarantine reports.',
      'Added bounded CSV uploads, safe export against formula injection, and row-accounting checks.',
    ],
  },
  {
    period: '2025 – 2026',
    title: 'Testing & CI',
    context: 'Project work · All projects',
    points: [
      'Wrote automated tests with pytest and unittest, including unit and integration checks.',
      'Configured GitHub Actions to run tests, migration checks, and Docker builds on each push.',
    ],
  },
  {
    period: '2025 – 2026',
    title: 'Frontend Integration',
    context: 'Project work · FormaData',
    points: [
      'Built a React and TypeScript interface for upload, mapping review, results, and export against a typed API client.',
      'Used Tailwind CSS for a responsive dashboard layout.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    institution: 'Koneru Lakshmaiah Education Foundation (KL University)',
    period: '2022 – 2026',
    score: 'CGPA: 9.21/10',
    level: "Bachelor's degree",
  },
  {
    degree: 'Intermediate — MPC',
    institution: 'Sri Chaitanya Junior College, Vijayawada',
    period: 'Completed',
    score: '876/1000',
    level: 'Higher secondary',
  },
  {
    degree: 'Secondary Education',
    institution: 'Sri Chaitanya EM High School, Chintalapudi',
    period: 'Completed',
    score: '600/600',
    level: 'Secondary school',
  },
];

export const certifications = [
  {
    name: 'Wipro TalentNext',
    detail: 'Java Full Stack',
    issuer: 'Wipro',
  },
  {
    name: 'Red Hat Certified Enterprise Application Developer',
    detail: 'Enterprise application development',
    issuer: 'Red Hat',
  },
  {
    name: 'Aviatrix Certified Engineer',
    detail: 'Multicloud Network Associate',
    issuer: 'Aviatrix',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    detail: 'Cloud fundamentals',
    issuer: 'Amazon Web Services',
  },
  {
    name: 'Oracle Cloud Infrastructure 2024 Generative AI Certified Professional',
    detail: 'Generative AI',
    issuer: 'Oracle',
  },
  {
    name: 'Salesforce Certified AI Associate',
    detail: 'AI fundamentals',
    issuer: 'Salesforce',
  },
];

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const quote = 'I would rather understand the failure than work around it.';
