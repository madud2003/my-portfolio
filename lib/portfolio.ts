// All site content lives here. Edit this file to update the portfolio.

export type Project = {
  id: string
  /** Exact GitHub repo name. If empty, a repo whose name matches the project id is linked automatically. */
  repo?: string
  category: string
  filter: string
  title: string
  short: string
  description: string
  tech: string[]
  metric: string
  metricLabel: string
  highlights: string[]
  github: string
  demo: string
}

export const portfolio = {
  name: 'Madivalesh Demakkanavar',
  initials: 'MD',
  role: 'AI/ML Engineer & Developer',
  tagline: ['Building', 'practical', 'intelligence'],
  intro:
    'A computer science graduate building ML models, retrieval systems and APIs, with a published paper and a research internship in medical imaging.',
  location: 'Bengaluru, India',
  email: 'madud1308@gmail.com',
  phone: '+91-7892398102',
  // Profile links shown in the contact section (empty = hidden).
  github: 'https://github.com/madud2003',
  // Repos are fetched live from this GitHub account.
  githubUser: 'madud2003',
  // Repo names to leave out of the live list (case-insensitive), e.g. this portfolio itself.
  hideRepos: ['md-portfolio', 'portfolio'],
  linkedin: 'https://www.linkedin.com/in/madivalesh',
  // Put a PDF in /public (e.g. /public/resume.pdf) and set this to '/resume.pdf'.
  resumeUrl: '',
  marquee: ['MACHINE LEARNING', 'LLMS & RAG', 'FULL-STACK DEVELOPMENT'],
  about: [
    'I am a Computer Science and Engineering graduate (KLE Technological University, 2026) with hands-on experience in machine learning, artificial intelligence and computer vision for medical imaging, plus backend development in Python, Java and Node.js.',
    'I designed a Q-learning algorithm that improved performance by 58.16% over baseline methods, published at INCOFT 2025. I enjoy preprocessing and validating datasets, debugging model outputs to the root cause, and building REST APIs, and I am eager to work on Generative AI and LLM-based solutions.',
  ],
  facts: [
    { value: 6, label: 'PROJECTS BUILT' },
    { value: 1, label: 'PEER-REVIEWED PAPER' },
  ],
  journey: [
    {
      date: '01/2026 – 04/2026',
      label: 'RESEARCH INTERNSHIP',
      title: 'IIIT Dharwad — Research Park Dharwad',
      sub: 'Research Intern, AI for Medical Imaging',
      note: 'Debugged and root-caused inconsistent model outputs, and preprocessed and analyzed large medical imaging datasets in Python.',
    },
    {
      date: '2025',
      label: 'PUBLICATION',
      title: 'INCOFT 2025, Scitepress',
      sub: 'Edge Computing for Low Latency 5G Applications Using Q-Learning Algorithm',
      note: 'Peer-reviewed paper on a Q-learning optimization algorithm for low-latency 5G edge computing.',
    },
    {
      date: '2023 – 2026',
      label: 'EDUCATION',
      title: 'KLE Technological University, Hubballi',
      sub: 'B.E. in Computer Science and Engineering',
      note: 'Also: WiDS Datathon 2024, Rank 446 in the global competition organized by Stanford University.',
    },
    {
      date: '2023',
      label: 'EDUCATION',
      title: 'K H Kabbur Institute of Engineering, Dharwad',
      sub: 'Diploma in Computer Science and Engineering',
      note: 'Certifications: DevOps Foundation and Introduction to Agile Methodology (Infosys Springboard), MongoDB for SQL Professionals (MongoDB University).',
    },
  ],
  skills: [
    {
      title: 'AI & Machine Learning',
      description: 'Building, evaluating and benchmarking models that hold up on real data.',
      items: ['PyTorch', 'Hugging Face', 'QLoRA', 'Reinforcement Learning', 'Computer Vision', 'OpenCV', 'MediaPipe'],
    },
    {
      title: 'LLMs, RAG & Agents',
      description: 'Grounded retrieval, tool-calling agents and measurable quality.',
      items: ['LangGraph', 'LangChain', 'pgvector', 'BGE-M3', 'Ollama', 'llama.cpp', 'Groq API'],
    },
    {
      title: 'Full-Stack & Tools',
      description: 'APIs, data stores and the engineering practices around them.',
      items: ['Python', 'Java', 'C++', 'FastAPI', 'Node.js', 'React', 'PostgreSQL', 'MongoDB', 'Docker', 'Git'],
    },
  ],
  projects: [
    {
      id: 'json-extraction',
      repo: 'Dynamic-Structured-JSON-Extraction',
      category: 'LLM FINE-TUNING',
      filter: 'AI / ML',
      title: 'Dynamic Structured JSON Extraction',
      short: 'A QLoRA-fine-tuned small language model that turns unstructured text into schema-valid JSON.',
      description:
        'An end-to-end extraction system built around a fine-tuned Qwen2.5-1.5B-Instruct model, covering synthetic data generation, leakage-guarded evaluation, quantization and deployment.',
      tech: ['Python', 'PyTorch', 'QLoRA', 'llama.cpp', 'FastAPI'],
      metric: '12×',
      metricLabel: 'FEWER HALLUCINATIONS (15.1% → 1.2%)',
      highlights: [
        'Built a synthetic data pipeline: 5,000 examples across 5 domains and 27 dynamic JSON schemas, with unseen-schema and unseen-domain test sets.',
        'Fine-tuned with 4-bit NF4 QLoRA on a Tesla T4 in 66.47 min using 1.89 GB peak VRAM (95.25% token accuracy).',
        'Exact Match improved from 61.2% to 70.4% on seen schemas and from 57.2% to 63.9% on unseen domains.',
        'GGUF Q4_K_M quantization cut model size from 3,087 MB to 940.4 MB (-69.5%), served with FastAPI and Ollama at 0.843 s mean latency.',
      ],
      github: '',
      demo: '',
    },
    {
      id: 'bharat-compliance',
      repo: 'Bharat-Compliance',
      category: 'RETRIEVAL SYSTEMS',
      filter: 'AI / ML',
      title: 'Bharat Compliance',
      short: 'A multilingual hybrid RAG system over Indian regulatory documents, with cited answers.',
      description:
        'A multilingual regulatory research platform over RBI, CBIC and SEBI documents that combines dense search, BM25, rank fusion and cross-encoder reranking, orchestrated as a LangGraph workflow.',
      tech: ['LangGraph', 'pgvector', 'BGE-M3', 'FastAPI', 'Groq'],
      metric: '+54.5%',
      metricLabel: 'RECALL@5 OVER BM25',
      highlights: [
        'Indexed 278 documents as 16,190 chunks with 1,024-dim BGE-M3 vectors in pgvector, using metadata filtering and RRF.',
        'Benchmarked 5 pipelines on 65 queries in English, Hindi and Kannada: Recall@5 +54.5% over BM25 and +12.8% over dense.',
        '12-node LangGraph workflow with language detection, temporal routing, a 4-check citation validator and a retry-then-abstain hallucination guard.',
        'Regulatory graph of AMENDS / SUPERSEDES / RESCINDS relations with 1-2 hop traversal for as-of-date checks; 7 FastAPI endpoints tested with Pytest.',
      ],
      github: '',
      demo: '',
    },
    {
      id: 'anomaly-agent',
      repo: 'ai-business-anomaly-agent',
      category: 'AI AGENTS',
      filter: 'Agents',
      title: 'AI Business Anomaly Agent',
      short: 'An offline-capable monitoring app that detects metric anomalies and explains them with an LLM tool-calling agent.',
      description:
        'A monitoring application that loads and validates daily business metrics from Excel, flags anomalies with statistical detectors, and uses an LLM agent to reason about them with validated tool calls.',
      tech: ['Python', 'Streamlit', 'SQLite', 'Docker'],
      metric: '3',
      metricLabel: 'DETECTORS VOTING ON SEVERITY',
      highlights: [
        'Combined rolling Z-score, MAD-based modified Z-score and a hybrid detector (percentage deviation, Z-score and MAD votes) into severity levels with rule-based explanations.',
        'Built an LLM agent (NVIDIA API via the OpenAI SDK) with allowlisted, JSON-Schema-validated tool calls, bounded retries and iteration limits, plus a deterministic local fallback.',
        'Added SQLite alert history, a Streamlit dashboard, SMTP email alerts and a daily scheduler.',
        'Wrote an offline unit and integration test suite and a synthetic evaluation framework, containerized with Docker and GitHub Actions CI.',
      ],
      github: '',
      demo: '',
    },
    {
      id: 'squat-analyzer',
      repo: 'ai-squat-analyzer',
      category: 'COMPUTER VISION',
      filter: 'Computer Vision',
      title: 'AI Squat Analyzer',
      short: 'A full-stack video analysis app that assesses squat technique from body landmarks.',
      description:
        'A video analysis application that extracts body landmarks, counts repetitions, computes joint-angle biomechanics and shows annotated results in a web dashboard.',
      tech: ['FastAPI', 'MediaPipe', 'OpenCV', 'React'],
      metric: 'Pose',
      metricLabel: 'MEDIAPIPE BIOMECHANICS',
      highlights: [
        'FastAPI backend that extracts body landmarks with MediaPipe Pose, detects repetitions and computes joint angles, shown in a React (Vite) and Tailwind dashboard with annotated video.',
        'Implemented barbell tracking with OpenCV (HSV segmentation with CLAHE contrast normalization).',
        'Assessment engine driven by a criteria file derived from a reference document; it returns "cannot assess" when landmarks or framing are insufficient instead of guessing.',
      ],
      github: '',
      demo: '',
    },
    {
      id: 'edge-5g-rl',
      repo: '', // GitHub repo name, e.g. 'edge-5g-rl'
      category: 'RESEARCH',
      filter: 'Research',
      title: 'Edge Computing for Low-Latency 5G',
      short: 'A Q-learning optimization algorithm for 5G edge computing, published at INCOFT 2025.',
      description:
        'A reinforcement learning approach to optimizing low-latency 5G edge computing, validated under edge-case conditions and published as a peer-reviewed paper.',
      tech: ['Python', 'Reinforcement Learning', 'Q-learning'],
      metric: '58.16%',
      metricLabel: 'IMPROVEMENT OVER BASELINES',
      highlights: [
        'Designed and implemented a Q-learning-based optimization algorithm that improved performance by 58.16% over baseline methods across multiple test scenarios.',
        'Built real-world and synthetic datasets to validate it under edge-case conditions: congestion, high mobility and failure states.',
        'Published as a peer-reviewed paper at INCOFT 2025 (Scitepress).',
      ],
      github: '',
      demo: '',
    },
    {
      id: 'elevate',
      repo: 'ElevateAthleticism',
      category: 'FULL-STACK WEB APP',
      filter: 'Full-Stack',
      title: 'Elevate — Coaching Platform',
      short: 'A full-stack platform for managing coaches, clients and sessions.',
      description:
        'A coaching platform with a REST API built on Node.js, Express and MongoDB, and a React (Vite) frontend that consumes and displays the API data.',
      tech: ['Node.js', 'Express', 'MongoDB', 'React'],
      metric: 'REST',
      metricLabel: 'NODE, EXPRESS & MONGODB API',
      highlights: [
        'Designed and built a REST API with Node.js, Express and MongoDB (Mongoose) to manage coaches, clients and sessions.',
        'Used populate() for relational-style lookups that join session records with coach and client data.',
        'Added debug and health-check endpoints to support troubleshooting during development.',
      ],
      github: '',
      demo: '',
    },
  ] satisfies Project[],
}
