"""Centralized portfolio content for Eswar Chowdary Gorantla.

All links below are verified directly from the uploaded resume PDF.
Zero invented URLs, metrics, or proficiency percentages.
"""

PROFILE = {
    "name": "Eswar Chowdary Gorantla",
    "initials": "EG",
    "headline": "Computer Science Student | AI & ML Enthusiast | Aspiring Software Engineer",
    "hero_intro": (
        "I'm a Computer Science and Engineering student specializing in Artificial Intelligence, "
        "building practical student projects in machine learning, data analytics, and software "
        "problem-solving. Currently seeking internship and entry-level opportunities in Software "
        "Engineering, AI/ML, and Data Science."
    ),
    "about_paragraph": (
        "I'm a Computer Science and Engineering student specializing in Artificial Intelligence, "
        "focused on turning core computer science theory into working software. Through hands-on "
        "coursework and practical projects, I've built analytics pipelines, predictive ML tools, "
        "and local AI applications. I enjoy learning new technologies, sharpening my problem-solving "
        "skills, and collaborating with peers through campus technical leadership."
    ),
    "availability": "Open to Internships & Entry-Level Opportunities",
    "location": "Amaravati, India",
    "email": "eswarchowdarygorantla@gmail.com",
    "phone": "+91-9392773211",
    "phone_href": "tel:+919392773211",
    "github_url": "https://github.com/EswarGorantla",
    "linkedin_url": "https://www.linkedin.com/in/eswar-chowdary-gorantla-47ab8a304/",
    "resume_filename": "Eswar_Chowdary_Gorantla_Resume.pdf",
    "cgpa": "9.68",
}

HIGHLIGHTS = [
    {
        "label": "CGPA",
        "value": "9.68",
        "detail": "Consistent Academic Performance",
        "is_stat": True,
    },
    {
        "label": "Core Focus",
        "value": "Artificial Intelligence & ML",
        "detail": "Data Science & Deep Learning",
        "is_stat": False,
    },
    {
        "label": "Engineering",
        "value": "Data & Analytics Pipelines",
        "detail": "Python · SQLAlchemy · MySQL",
        "is_stat": False,
    },
    {
        "label": "Leadership",
        "value": "VP – AIML Wing",
        "detail": "ReLU Technical Club",
        "is_stat": False,
    },
]

SKILL_CATEGORIES = [
    {
        "id": "languages",
        "label": "Programming Languages",
        "accent": "sky",
        "skills": [
            {"name": "Python", "note": "AI, ML & data pipelines"},
            {"name": "Java", "note": "OOP & DSA"},
            {"name": "C", "note": "Core systems & fundamentals"},
        ],
    },
    {
        "id": "ai-ml",
        "label": "AI & Machine Learning",
        "accent": "indigo",
        "skills": [
            {"name": "Machine Learning", "note": "Predictive modeling"},
            {"name": "Deep Learning", "note": "Neural architectures"},
            {"name": "Pandas", "note": "Data wrangling & analysis"},
            {"name": "NumPy", "note": "Numerical computing"},
            {"name": "Matplotlib", "note": "Data visualization"},
        ],
    },
    {
        "id": "web",
        "label": "Web Technologies",
        "accent": "cyan",
        "skills": [
            {"name": "HTML", "note": "Semantic markup"},
            {"name": "CSS", "note": "Modern styling & layouts"},
            {"name": "Bootstrap", "note": "Responsive UI framework"},
        ],
    },
    {
        "id": "databases",
        "label": "Databases",
        "accent": "blue",
        "skills": [
            {"name": "MySQL", "note": "Relational querying & analytics"},
        ],
    },
    {
        "id": "tools",
        "label": "Tools",
        "accent": "violet",
        "skills": [
            {"name": "VS Code", "note": "Development environment"},
            {"name": "Git", "note": "Version control"},
            {"name": "GitHub", "note": "Code hosting & collaboration"},
            {"name": "SQLAlchemy", "note": "Python ORM & ETL bridge"},
        ],
    },
    {
        "id": "fundamentals",
        "label": "CS Fundamentals",
        "accent": "teal",
        "skills": [
            {"name": "Data Structures and Algorithms", "note": "Problem solving & efficiency"},
            {"name": "Object-Oriented Programming", "note": "Modular software design"},
            {"name": "Computer Networks", "note": "Protocols & connectivity"},
            {"name": "DBMS", "note": "Database theory & design"},
        ],
    },
]

PROJECTS = [
    {
        "id": "local-rag-analyzer",
        "index": "03",
        "featured": True,
        "badge": "Flagship AI Architecture",
        "title": "Local RAG-Based Research Paper Analyzer",
        "subtitle": "Privacy-Focused Multi-Paper AI System",
        "description": (
            "Privacy-focused AI system for research paper analysis and comparison, "
            "running completely locally with hybrid retrieval and reranking."
        ),
        "tech": ["Python", "Ollama", "ChromaDB", "Hugging Face", "Streamlit"],
        "github_url": "https://github.com/EswarGorantla/RAG_Ollama_Research_paper_analyser",
        "visual": "rag",
        "accent": "indigo",
        "features": [
            "Built a local RAG pipeline using Ollama for private, API-independent analysis.",
            "Implemented PDF extraction and semantic chunking.",
            "Used persistent vector storage.",
            "Integrated hybrid retrieval using BM25 and vector search.",
            "Implemented Reciprocal Rank Fusion (RRF).",
            "Integrated Cross-Encoder reranking.",
            "Developed a Streamlit dashboard for research Q&A and multi-paper comparison.",
        ],
        "architecture_summary": (
            "Combines sparse lexical matching (BM25) with dense semantic embeddings in ChromaDB, "
            "fused via Reciprocal Rank Fusion and refined with a Cross-Encoder before local "
            "generation through Ollama."
        ),
        "architecture_steps": [
            ("PDF Upload", "Ingest", "Ingestion", "Accepts single or multiple research papers directly inside the Streamlit interface."),
            ("Text Extraction", "Extract", "Ingestion", "Parses structured document text from uploaded PDFs while preserving readable context."),
            ("Semantic Chunking", "Chunk", "Indexing", "Splits extracted text into semantically coherent passages for accurate retrieval."),
            ("Embeddings", "Embed", "Indexing", "Encodes chunks into dense vector representations using Hugging Face embedding models."),
            ("ChromaDB", "Store", "Storage", "Persists vector embeddings and document metadata locally for fast repeat querying."),
            ("Hybrid Retrieval", "BM25 + Vec", "Retrieval", "Runs keyword-based BM25 retrieval alongside dense vector similarity search."),
            ("RRF", "Fuse", "Fusion", "Merges sparse and dense ranked lists using Reciprocal Rank Fusion for stronger recall."),
            ("Cross-Encoder Reranking", "Rerank", "Reranking", "Re-scores top candidate passages jointly with the query to maximize relevance."),
            ("LLM Response", "Generate", "Generation", "Generates grounded answers and multi-paper comparisons locally with Ollama."),
        ],
    },
    {
        "id": "machine-diagnostics-engine",
        "index": "01",
        "featured": False,
        "badge": "Predictive ML",
        "title": "Machine Diagnostics Engine",
        "subtitle": "AI-Powered Fault Diagnosis",
        "description": (
            "ML-based predictive machine fault diagnosis system analyzing multi-sensor "
            "streams with statistical features and an interactive dashboard."
        ),
        "tech": ["Python", "FastAPI", "Scikit-learn", "HTML", "CSS", "JavaScript"],
        "github_url": "https://github.com/SasirSai/Multi-Sensor-Diagnostics-Dashboard",
        "visual": "diagnostics",
        "accent": "cyan",
        "features": [
            "Developed a FastAPI engine to analyze multi-sensor data for machine fault detection.",
            "Integrated statistical feature extraction.",
            "Used Random Forest for fault classification.",
            "Built an interactive dashboard with predictions, confidence scores, and AI insights.",
        ],
        "architecture_summary": (
            "Multi-sensor input signals pass through a FastAPI backend for statistical feature "
            "extraction, Random Forest fault classification, and dashboard visualization with "
            "confidence scores."
        ),
        "architecture_steps": [
            ("Multi-Sensor Data", "Signals", "Input", "Collects multi-channel machine telemetry inputs for diagnostic evaluation."),
            ("FastAPI Engine", "API", "Backend", "Serves structured inference requests and coordinates preprocessing."),
            ("Statistical Features", "Features", "Processing", "Extracts informative statistical descriptors from sensor readings."),
            ("Random Forest Classifier", "Model", "ML Inference", "Classifies machine fault states using Scikit-learn Random Forest."),
            ("Interactive Dashboard", "Insights", "Frontend", "Displays fault predictions, confidence scores, and AI insights."),
        ],
    },
    {
        "id": "walmart-sales-analysis",
        "index": "02",
        "featured": False,
        "badge": "Data Analytics & ETL",
        "title": "Walmart Sales Data Analysis",
        "subtitle": "Business Intelligence & Sales Insights",
        "description": (
            "End-to-end data analytics pipeline integrating Python and MySQL for cleaning, "
            "feature engineering, SQL querying, and visual trend analysis."
        ),
        "tech": ["Python", "MySQL", "Pandas", "SQLAlchemy", "Matplotlib", "Seaborn"],
        "github_url": "https://github.com/EswarGorantla/Walmart-sales-Analyisis",
        "visual": "analytics",
        "accent": "violet",
        "features": [
            "Built an ETL pipeline integrating Python and MySQL using SQLAlchemy.",
            "Performed data cleaning and feature engineering.",
            "Implemented advanced SQL analysis.",
            "Visualized sales, customer, and product trends using Matplotlib and Seaborn.",
        ],
        "architecture_summary": (
            "Raw sales records are cleaned and transformed in Pandas, loaded into MySQL via "
            "SQLAlchemy, queried with analytical SQL, and translated into clear visual reports."
        ),
        "architecture_steps": [
            ("Raw Sales Data", "Extract", "Extract", "Loads structured retail transaction datasets into Python."),
            ("Cleaning & Features", "Transform", "Transform", "Performs data cleaning and feature engineering with Pandas."),
            ("SQLAlchemy -> MySQL", "Load", "Load", "Integrates Python directly with MySQL for persistent relational storage."),
            ("Advanced SQL Analysis", "Query", "Analytics", "Runs analytical queries across sales, customer, and product dimensions."),
            ("Matplotlib & Seaborn", "Visualize", "BI Reporting", "Generates visual breakdowns highlighting key sales and product trends."),
        ],
    },
]

# Education appears ONLY ONCE in the dedicated Education section.
EDUCATION = {
    "institution": "Amrita Vishwa Vidyapeetham, Amaravati",
    "degree": "Bachelor of Technology",
    "branch": "Computer Science and Engineering – AI Specialization",
    "period": "2024–2028",
    "cgpa": "9.68",
    "status": "Currently Pursuing",
    "location": "Amaravati, Andhra Pradesh",
    "focus_areas": [
        "Artificial Intelligence & Machine Learning",
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Computer Networks & OOP",
    ],
}

CERTIFICATIONS = [
    {
        "title": "Exploratory Data Analysis for Machine Learning",
        "issuer": "IBM",
        "platform": "Coursera",
        "date": "May 2026",
        "tag": "Data Science",
    },
    {
        "title": "Introduction to Artificial Intelligence (AI)",
        "issuer": "IBM",
        "platform": "Coursera",
        "date": "January 2026",
        "tag": "Artificial Intelligence",
    },
    {
        "title": "Python for Data Science, AI & Development",
        "issuer": "IBM",
        "platform": "Coursera",
        "date": "December 2025",
        "tag": "Python & AI",
    },
    {
        "title": "Data Structures and Algorithms using Java",
        "issuer": "NPTEL",
        "platform": "SWAYAM / NPTEL",
        "date": "May 2025",
        "tag": "Core CS",
    },
]

LEADERSHIP = {
    "role": "Vice President – AIML Wing",
    "organization": "ReLU Technical Club",
    "duration": "October 2026 – Present",
    "location": "On Campus",
    "responsibilities": [
        "Conducted workshops on AI/ML and Data Structures & Algorithms for fellow students.",
        "Coordinated technical sessions and hands-on training programs in Data Science and Machine Learning.",
    ],
    "topics": [
        "AI & ML Workshops",
        "DSA Sessions",
        "Hands-On Training",
        "Community Leadership",
    ],
}
