/**
 * Centralized portfolio data source.
 *
 * Update links marked with "// TODO: Replace with your actual ..." below.
 * Place your real resume PDF at: public/resume.pdf
 * All unprovided external URLs remain empty ("") so no fake URLs are ever shown or broken.
 */

export const PROFILE = {
  name: 'Eswar Chowdary Gorantla',
  firstName: 'Eswar',
  initials: 'EG',
  headline: 'Computer Science Student | AI & ML Enthusiast | Aspiring Software Engineer',
  roleTags: ['Computer Science Student', 'AI & ML Enthusiast', 'Aspiring Software Engineer'],
  heroIntro:
    "I'm a Computer Science and Engineering student specializing in Artificial Intelligence, building practical student projects in machine learning, data analytics, and software problem-solving. Currently seeking internship and entry-level opportunities in Software Engineering, AI/ML, and Data Science.",
  aboutParagraph:
    "I'm a Computer Science and Engineering student specializing in Artificial Intelligence, focused on turning core computer science theory into working software. Through hands-on coursework and practical projects, I've built analytics pipelines, predictive ML tools, and local AI applications. I enjoy learning new technologies, sharpening my problem-solving skills, and collaborating with peers through campus technical leadership.",
  availability: 'Open to Internships & Entry-Level Opportunities',
  location: 'Amaravati, India',
  email: 'eswarchowdarygorantla@gmail.com',
  phone: '+91-9392773211',
  phoneHref: 'tel:+919392773211',

  // Place your real resume PDF at public/resume.pdf
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeFileName: 'Eswar_Chowdary_Gorantla_Resume.pdf',

  socials: {
    github: 'https://github.com/EswarGorantla',
    linkedin: 'https://www.linkedin.com/in/eswar-chowdary-gorantla-47ab8a304/',
  },

  highlights: [
    {
      label: 'CGPA',
      value: '9.68',
      numericValue: 9.68,
      decimals: 2,
      detail: 'Consistent Academic Performance',
      icon: 'award',
    },
    {
      label: 'Core Focus',
      value: 'Artificial Intelligence & ML',
      detail: 'Data Science & Deep Learning',
      icon: 'sparkles',
    },
    {
      label: 'Engineering',
      value: 'Data & Analytics Pipelines',
      detail: 'Python · SQLAlchemy · MySQL',
      icon: 'layers',
    },
    {
      label: 'Leadership',
      value: 'VP – AIML Wing',
      detail: 'ReLU Technical Club',
      icon: 'users',
    },
  ],
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
]

export const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Skills',
    description: 'Complete overview of languages, frameworks, tools, and foundations.',
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    icon: 'code',
    accent: 'from-sky-400/20 to-cyan-400/5',
    borderAccent: 'group-hover:border-sky-400/35',
    iconColor: 'text-sky-300',
    skills: [
      { name: 'Python', note: 'AI, ML & data pipelines' },
      { name: 'Java', note: 'OOP & DSA' },
      { name: 'C', note: 'Core systems & fundamentals' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    icon: 'brain',
    accent: 'from-indigo-400/20 to-violet-400/5',
    borderAccent: 'group-hover:border-indigo-400/35',
    iconColor: 'text-indigo-300',
    skills: [
      { name: 'Machine Learning', note: 'Predictive modeling' },
      { name: 'Deep Learning', note: 'Neural architectures' },
      { name: 'Pandas', note: 'Data wrangling & analysis' },
      { name: 'NumPy', note: 'Numerical computing' },
      { name: 'Matplotlib', note: 'Data visualization' },
    ],
  },
  {
    id: 'web',
    label: 'Web Technologies',
    icon: 'globe',
    accent: 'from-cyan-400/20 to-blue-400/5',
    borderAccent: 'group-hover:border-cyan-400/35',
    iconColor: 'text-cyan-300',
    skills: [
      { name: 'HTML', note: 'Semantic markup' },
      { name: 'CSS', note: 'Modern styling & layouts' },
      { name: 'Bootstrap', note: 'Responsive UI framework' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: 'database',
    accent: 'from-blue-400/20 to-indigo-400/5',
    borderAccent: 'group-hover:border-blue-400/35',
    iconColor: 'text-blue-300',
    skills: [{ name: 'MySQL', note: 'Relational querying & analytics' }],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: 'wrench',
    accent: 'from-violet-400/20 to-purple-400/5',
    borderAccent: 'group-hover:border-violet-400/35',
    iconColor: 'text-violet-300',
    skills: [
      { name: 'VS Code', note: 'Development environment' },
      { name: 'Git', note: 'Version control' },
      { name: 'GitHub', note: 'Code hosting & collaboration' },
      { name: 'SQLAlchemy', note: 'Python ORM & ETL bridge' },
    ],
  },
  {
    id: 'fundamentals',
    label: 'CS Fundamentals',
    icon: 'cpu',
    accent: 'from-teal-400/20 to-cyan-400/5',
    borderAccent: 'group-hover:border-teal-400/35',
    iconColor: 'text-teal-300',
    skills: [
      { name: 'Data Structures and Algorithms', note: 'Problem solving & efficiency' },
      { name: 'Object-Oriented Programming', note: 'Modular software design' },
      { name: 'Computer Networks', note: 'Protocols & connectivity' },
      { name: 'DBMS', note: 'Database theory & design' },
    ],
  },
]

export const PROJECTS = [
  {
    id: 'local-rag-analyzer',
    index: '03',
    featured: true,
    badge: 'Flagship AI Architecture',
    title: 'Local RAG-Based Research Paper Analyzer',
    subtitle: 'Privacy-Focused Multi-Paper AI System',
    description:
      'Privacy-focused AI system for research paper analysis and comparison, running completely locally with hybrid retrieval and reranking.',
    techStack: ['Python', 'Ollama', 'ChromaDB', 'Hugging Face', 'Streamlit'],
    githubUrl: 'https://github.com/EswarGorantla/RAG_Ollama_Research_paper_analyser',
    visualType: 'rag',
    accent: 'indigo',
    features: [
      'Built a local RAG pipeline using Ollama for private, API-independent analysis.',
      'Implemented PDF extraction and semantic chunking.',
      'Used persistent vector storage.',
      'Integrated hybrid retrieval using BM25 and vector search.',
      'Implemented Reciprocal Rank Fusion (RRF).',
      'Integrated Cross-Encoder reranking.',
      'Developed a Streamlit dashboard for research Q&A and multi-paper comparison.',
    ],
    architectureSummary:
      'Combines sparse lexical matching (BM25) with dense semantic embeddings in ChromaDB, fused via Reciprocal Rank Fusion and refined with a Cross-Encoder before local generation through Ollama.',
    architectureSteps: [
      {
        id: 'pdf-upload',
        label: 'PDF Upload',
        short: 'Ingest',
        detail: 'Accepts single or multiple research papers directly inside the Streamlit interface.',
        layer: 'Ingestion',
      },
      {
        id: 'text-extraction',
        label: 'Text Extraction',
        short: 'Extract',
        detail: 'Parses structured document text from uploaded PDFs while preserving readable context.',
        layer: 'Ingestion',
      },
      {
        id: 'semantic-chunking',
        label: 'Semantic Chunking',
        short: 'Chunk',
        detail: 'Splits extracted text into semantically coherent passages for accurate retrieval.',
        layer: 'Indexing',
      },
      {
        id: 'embeddings',
        label: 'Embeddings',
        short: 'Embed',
        detail: 'Encodes chunks into dense vector representations using Hugging Face embedding models.',
        layer: 'Indexing',
      },
      {
        id: 'chromadb',
        label: 'ChromaDB',
        short: 'Store',
        detail: 'Persists vector embeddings and document metadata locally for fast repeat querying.',
        layer: 'Storage',
      },
      {
        id: 'hybrid-retrieval',
        label: 'Hybrid Retrieval',
        short: 'BM25 + Vec',
        detail: 'Runs keyword-based BM25 retrieval alongside dense vector similarity search.',
        layer: 'Retrieval',
      },
      {
        id: 'rrf',
        label: 'RRF',
        short: 'Fuse',
        detail: 'Merges sparse and dense ranked lists using Reciprocal Rank Fusion for stronger recall.',
        layer: 'Fusion',
      },
      {
        id: 'cross-encoder',
        label: 'Cross-Encoder Reranking',
        short: 'Rerank',
        detail: 'Re-scores top candidate passages jointly with the query to maximize relevance.',
        layer: 'Reranking',
      },
      {
        id: 'llm-response',
        label: 'LLM Response',
        short: 'Generate',
        detail: 'Generates grounded answers and multi-paper comparisons locally with Ollama.',
        layer: 'Generation',
      },
    ],
  },
  {
    id: 'machine-diagnostics-engine',
    index: '01',
    featured: false,
    badge: 'Predictive ML',
    title: 'Machine Diagnostics Engine',
    subtitle: 'AI-Powered Fault Diagnosis',
    description:
      'ML-based predictive machine fault diagnosis system analyzing multi-sensor streams with statistical features and an interactive dashboard.',
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/SasirSai/Multi-Sensor-Diagnostics-Dashboard',
    visualType: 'diagnostics',
    accent: 'cyan',
    features: [
      'Developed a FastAPI engine to analyze multi-sensor data for machine fault detection.',
      'Integrated statistical feature extraction.',
      'Used Random Forest for fault classification.',
      'Built an interactive dashboard with predictions, confidence scores, and AI insights.',
    ],
    architectureSummary:
      'Multi-sensor input signals pass through a FastAPI backend for statistical feature extraction, Random Forest fault classification, and real-time dashboard visualization with confidence scores.',
    architectureSteps: [
      {
        id: 'sensor-data',
        label: 'Multi-Sensor Data',
        short: 'Signals',
        detail: 'Collects multi-channel machine telemetry inputs for diagnostic evaluation.',
        layer: 'Input',
      },
      {
        id: 'fastapi-engine',
        label: 'FastAPI Engine',
        short: 'API',
        detail: 'Serves structured inference requests and coordinates preprocessing.',
        layer: 'Backend',
      },
      {
        id: 'feature-extraction',
        label: 'Statistical Features',
        short: 'Features',
        detail: 'Extracts informative statistical descriptors from sensor readings.',
        layer: 'Processing',
      },
      {
        id: 'random-forest',
        label: 'Random Forest Classifier',
        short: 'Model',
        detail: 'Classifies machine fault states using Scikit-learn Random Forest.',
        layer: 'ML Inference',
      },
      {
        id: 'diagnostics-ui',
        label: 'Interactive Dashboard',
        short: 'Insights',
        detail: 'Displays fault predictions, confidence scores, and AI insights.',
        layer: 'Frontend',
      },
    ],
  },
  {
    id: 'walmart-sales-analysis',
    index: '02',
    featured: false,
    badge: 'Data Analytics & ETL',
    title: 'Walmart Sales Data Analysis',
    subtitle: 'Business Intelligence & Sales Insights',
    description:
      'End-to-end data analytics pipeline integrating Python and MySQL for cleaning, feature engineering, SQL querying, and visual trend analysis.',
    techStack: ['Python', 'MySQL', 'Pandas', 'SQLAlchemy', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/EswarGorantla/Walmart-sales-Analyisis',
    visualType: 'analytics',
    accent: 'violet',
    features: [
      'Built an ETL pipeline integrating Python and MySQL using SQLAlchemy.',
      'Performed data cleaning and feature engineering.',
      'Implemented advanced SQL analysis.',
      'Visualized sales, customer, and product trends using Matplotlib and Seaborn.',
    ],
    architectureSummary:
      'Raw sales records are cleaned and transformed in Pandas, loaded into MySQL via SQLAlchemy, queried with analytical SQL, and translated into clear visual reports.',
    architectureSteps: [
      {
        id: 'raw-data',
        label: 'Raw Sales Data',
        short: 'Extract',
        detail: 'Loads structured retail transaction datasets into Python.',
        layer: 'Extract',
      },
      {
        id: 'pandas-cleaning',
        label: 'Cleaning & Features',
        short: 'Transform',
        detail: 'Performs data cleaning and feature engineering with Pandas.',
        layer: 'Transform',
      },
      {
        id: 'sqlalchemy-mysql',
        label: 'SQLAlchemy → MySQL',
        short: 'Load',
        detail: 'Integrates Python directly with MySQL for persistent relational storage.',
        layer: 'Load',
      },
      {
        id: 'sql-analysis',
        label: 'Advanced SQL Analysis',
        short: 'Query',
        detail: 'Runs analytical queries across sales, customer, and product dimensions.',
        layer: 'Analytics',
      },
      {
        id: 'visual-insights',
        label: 'Matplotlib & Seaborn',
        short: 'Visualize',
        detail: 'Generates visual breakdowns highlighting key sales and product trends.',
        layer: 'BI Reporting',
      },
    ],
  },
]

export const EDUCATION = [
  {
    id: 'amrita-btech',
    institution: 'Amrita Vishwa Vidyapeetham, Amaravati',
    degree: 'Bachelor of Technology',
    branch: 'Computer Science and Engineering – AI Specialization',
    period: '2024–2028',
    cgpa: '9.68',
    status: 'Currently Pursuing',
    focusAreas: [
      'Artificial Intelligence & Machine Learning',
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Computer Networks & OOP',
    ],
  },
]

export const CERTIFICATIONS = [
  {
    id: 'ibm-eda',
    title: 'Exploratory Data Analysis for Machine Learning',
    issuer: 'IBM',
    platform: 'Coursera',
    date: 'May 2026',
    tag: 'Data Science',
  },
  {
    id: 'ibm-intro-ai',
    title: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM',
    platform: 'Coursera',
    date: 'January 2026',
    tag: 'Artificial Intelligence',
  },
  {
    id: 'ibm-python-ds',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM',
    platform: 'Coursera',
    date: 'December 2025',
    tag: 'Python & AI',
  },
  {
    id: 'nptel-dsa-java',
    title: 'Data Structures and Algorithms using Java',
    issuer: 'NPTEL',
    platform: 'SWAYAM / NPTEL',
    date: 'May 2025',
    tag: 'Core CS',
  },
]

export const LEADERSHIP = [
  {
    id: 'relu-vp-aiml',
    role: 'Vice President – AIML Wing',
    organization: 'ReLU Technical Club',
    duration: 'October 2026 – Present',
    location: 'On Campus',
    responsibilities: [
      'Conducted workshops on AI/ML and Data Structures & Algorithms for fellow students.',
      'Coordinated technical sessions and hands-on training programs in Data Science and Machine Learning.',
    ],
    topics: ['AI & ML Workshops', 'DSA Sessions', 'Hands-On Training', 'Community Leadership'],
  },
]
