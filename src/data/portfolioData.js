// Centralized portfolio content — update placeholder URLs (`null`) when links are ready.

export const PROFILE = {
  name: 'ARYAN CHAND',
  displayName: 'Aryan Chand',
  roleLine: 'AI / ML Engineer  |  Generative AI  |  Multi-Agent Systems',
  headline: 'Building Intelligent Systems for the Next Frontier.',
  heroDescription:
    "I'm a Computer Science engineering student passionate about building intelligent applications using Machine Learning, Deep Learning, NLP, and Agentic AI.",
  availability: 'Open to AI/ML Internships & Roles',
  location: 'Hyderabad & Punjab, India',
  resumeUrl: '/ARYANCV3.pdf',
  email: 'aryanthangudu@gmail.com',
  githubUrl: 'https://github.com/aryanchand227',
  githubHandle: '@aryanchand227',
  linkedinUrl: 'https://www.linkedin.com/in/t-a-c/',
  linkedinHandle: 'in/t-a-c',
};

export const ABOUT = {
  paragraphs: [
    "I'm Aryan Chand, a Computer Science and Engineering student at Lovely Professional University, specializing in building practical AI and software engineering solutions.",
    'My interests include Machine Learning, Deep Learning, Natural Language Processing, Large Language Models, and Multi-Agent AI Systems.',
    'I enjoy exploring how intelligent systems work and translating ideas into functional applications.',
  ],
  highlights: [
    {
      label: 'Education',
      value: 'B.Tech CSE',
      detail: 'Lovely Professional University · CGPA 7.10',
    },
    {
      label: 'Core Focus',
      value: 'Agentic AI & ML',
      detail: 'LLMs · LangGraph · Deep Learning · NLP',
    },
    {
      label: 'Engineering',
      value: 'Full-Stack AI',
      detail: 'FastAPI · Next.js · PostgreSQL · Docker',
    },
    {
      label: 'Hackathons',
      value: 'Top 5 Finish',
      detail: 'Coding Ninjas Hackathon · Code a Haunt 1.0',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'multi-agent-travel-planner',
    number: '01',
    title: 'Multi-Agent Travel Planner',
    category: 'Agentic AI / Full-Stack Development',
    duration: 'Aug 2026 – Oct 2026',
    featured: true,
    visualType: 'multi-agent',
    description:
      'Architected a multi-agent travel planning system using LangGraph StateGraph, orchestrating 14 specialized AI agents through conditional workflows and shared state with Groq-powered LLM inference.',
    metrics: [
      { value: '14', label: 'Specialized Agents' },
      { value: 'SSE', label: 'Real-Time Streaming' },
      { value: 'Pytest', label: 'Automated Testing' },
      { value: 'Full-Stack', label: 'Vercel + Render' },
    ],
    features: [
      'Natural-language requirement extraction',
      'Interactive clarification workflow',
      'Multimodal transport ranking',
      'Programmatic itinerary and budget validation',
      'Real-time agent progress through Server-Sent Events',
      'LLM spending limits and concurrent execution controls',
      'API rate limiting',
      'Automated backend testing using Pytest',
    ],
    stack: [
      'Python',
      'LangGraph',
      'LangChain',
      'Groq LLM',
      'FastAPI',
      'Next.js 16',
      'React 19',
      'TypeScript',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'SSE',
      'Tailwind CSS',
      'Docker',
      'Git',
    ],
    deployment: 'Frontend on Vercel · Backend on Render',
    links: {
      github: 'https://github.com/aryanchand227/Multi-agent-Traveler-plan',
      demo: 'https://multi-agent-traveler-plan.vercel.app/',
      model: null,
    },
  },
  {
    id: 'distilbert-spam-classifier',
    number: '02',
    title: 'DistilBERT Spam Classifier',
    category: 'NLP / Deep Learning',
    duration: 'Apr 2026 – May 2026',
    featured: true,
    visualType: 'classifier',
    description:
      'Built an NLP-based spam and phishing classification system using DistilBERT and PyTorch to classify messages as Spam or Ham.',
    metrics: [
      { value: '98.56%', label: 'Test Accuracy' },
      { value: '97.55%', label: 'F1-Score' },
      { value: 'DistilBERT', label: 'Fine-Tuned Model' },
      { value: 'HF Hub', label: 'Model Hosted' },
    ],
    features: [
      'Collected, cleaned, and merged email, SMS, and phishing datasets',
      'Developed a structured preprocessing pipeline',
      'Fine-tuned pretrained DistilBERT',
      'Achieved 98.56% accuracy and 97.55% F1-score on unseen test data',
      'Developed an interactive Streamlit application',
      'Displayed confidence scores and class probabilities',
      'Hosted the model on Hugging Face Hub',
    ],
    stack: [
      'Python',
      'PyTorch',
      'Scikit-learn',
      'Pandas',
      'Hugging Face Transformers',
      'Hugging Face Hub',
      'Streamlit',
      'Git',
    ],
    deployment: 'Streamlit Web App · Hugging Face Hub',
    links: {
      github: 'https://github.com/aryanchand227/Spam-classifier',
      demo: 'https://spam-classifier-w.streamlit.app/',
      // Optional: set verified Hugging Face Hub model URL to display an HF Model button
      model: null,
    },
  },
  {
    id: 'sentinel-ai',
    number: '03',
    title: 'SENTINEL AI — Conversational SIEM Assistant',
    category: 'Agentic AI / Security Analytics',
    duration: 'Oct 2026 – Nov 2026',
    featured: true,
    visualType: 'sentinel',
    description:
      'Built a conversational SIEM assistant using FastAPI and LangGraph, integrating Groq LLMs to convert natural-language queries into structured specifications validated with Pydantic.',
    metrics: [
      { value: '134', label: 'Passing Pytest Tests' },
      { value: '0–100', label: 'Risk Scoring' },
      { value: 'ES 8.x', label: 'Query DSL Compiler' },
      { value: 'MITRE', label: 'ATT&CK Tagging' },
    ],
    features: [
      'Natural-language queries converted to Pydantic-validated specs via LangGraph & Groq LLMs',
      'Elasticsearch 8.x Query DSL compiler with index allowlisting',
      'Wazuh integration using JWT-based authentication and alert normalization',
      'Rule-based alert correlation, MITRE ATT&CK technique tagging, and 0–100 risk scoring',
      'Investigation reports in PDF, JSON, and CSV formats with SHA-256 hashing',
      'React 19 and TypeScript dashboard with PostgreSQL (SQLAlchemy, Alembic) & JWT auth',
    ],
    stack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'Groq LLM',
      'Elasticsearch',
      'Wazuh',
      'React 19',
      'TypeScript',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'ReportLab',
      'Pytest',
    ],
    deployment: 'Full-Stack Dashboard + FastAPI Backend',
    links: {
      github: 'https://github.com/aryanchand227/SENTINEL-AI',
      demo: 'https://sentinel-ai-murex-tau.vercel.app/',
      model: null,
    },
  },
];

export const SKILL_GROUPS = [
  {
    id: 'ai-ml',
    title: 'AI / ML & Agentic Systems',
    tag: 'CORE',
    accent: 'blue',
    description: 'LLM orchestration, NLP pipelines, transformer fine-tuning, and classical ML.',
    items: [
      { name: 'LangGraph' },
      { name: 'LangChain' },
      { name: 'Groq LLM' },
      { name: 'PyTorch', icon: 'devicon-pytorch-original' },
      { name: 'Transformers' },
      { name: 'Scikit-learn', icon: 'devicon-scikitlearn-original' },
      { name: 'Pandas', icon: 'devicon-pandas-plain' },
      { name: 'NumPy', icon: 'devicon-numpy-plain' },
      { name: 'NLTK' },
      { name: 'Streamlit', icon: 'devicon-streamlit-plain' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    tag: 'LANG',
    accent: 'violet',
    description: 'Primary languages for ML systems, APIs, databases, and mobile fundamentals.',
    items: [
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'SQL', icon: 'devicon-postgresql-plain' },
      { name: 'C', icon: 'devicon-c-plain' },
      { name: 'Kotlin', icon: 'devicon-kotlin-plain' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack & API Engineering',
    tag: 'WEB',
    accent: 'cyan',
    description: 'End-to-end interfaces, streaming APIs, schema validation, and automated tests.',
    items: [
      { name: 'FastAPI', icon: 'devicon-fastapi-plain' },
      { name: 'Next.js 16', icon: 'devicon-nextjs-plain' },
      { name: 'React 19', icon: 'devicon-react-original' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original' },
      { name: 'SQLAlchemy', icon: 'devicon-sqlalchemy-plain' },
      { name: 'Alembic' },
      { name: 'Pydantic' },
      { name: 'SSE' },
      { name: 'ReportLab' },
      { name: 'Pytest', icon: 'devicon-pytest-plain' },
    ],
  },
  {
    id: 'infra',
    title: 'Data, Security & Platforms',
    tag: 'OPS',
    accent: 'blue',
    description: 'Databases, search engines, model hosting, containerization, and developer tools.',
    items: [
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
      { name: 'Elasticsearch 8.x', icon: 'devicon-elasticsearch-plain' },
      { name: 'Wazuh' },
      { name: 'Docker', icon: 'devicon-docker-plain' },
      { name: 'Hugging Face Hub' },
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'Kaggle', icon: 'devicon-kaggle-original' },
      { name: 'VS Code', icon: 'devicon-vscode-plain' },
      { name: 'Android Studio', icon: 'devicon-androidstudio-plain' },
    ],
  },
];

export const TRAINING = [
  {
    title: 'Machine Learning Summer Training',
    issuer: 'Summer Training Certificate',
    duration: 'Jun 2025 – Aug 2025',
    summary:
      'Covered supervised and unsupervised learning model training, evaluation, and performance optimization using Python, NumPy, Pandas, Scikit-learn, and Matplotlib across Linear/Logistic Regression, Decision Trees, Random Forest, SVM, and K-Means.',
    tags: ['Supervised ML', 'Unsupervised ML', 'Scikit-learn', 'Evaluation'],
    link: 'https://drive.google.com/file/d/1i9F29GBBm5pFcewsrJEu97ZmnIJPNqqJ/view?usp=sharing',
  },
];

export const CERTIFICATES = [
  {
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI',
    duration: 'Jan 2026 – Mar 2026',
    link: 'https://www.coursera.org/account/accomplishments/verify/XHIAWP3L4ORJ',
  },
  {
    title: 'Unsupervised Machine Learning, Recommenders, Reinforcement',
    issuer: 'DeepLearning.AI',
    duration: 'Aug 2025 – Sep 2025',
    link: 'https://www.coursera.org/account/accomplishments/verify/I5FQVJG42UUH',
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI',
    duration: 'May 2025 – Jul 2025',
    link: 'https://www.coursera.org/account/accomplishments/verify/9969SOAH62W3',
  },
];

export const EDUCATION = [
  {
    period: 'Since Aug 2023',
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    program: 'Bachelor of Technology — Computer Science and Engineering',
    score: 'CGPA: 7.10',
    status: 'Current',
  },
  {
    period: 'Jun 2021 – Mar 2023',
    institution: 'Narayana IIT Academy',
    location: 'Hyderabad, Telangana',
    program: 'Intermediate — MPC (Mathematics, Physics, Chemistry)',
    score: '91.1%',
    status: 'Completed',
  },
  {
    period: 'Jul 2020 – May 2021',
    institution: 'Narayan High School',
    location: 'Hyderabad, Telangana',
    program: 'Matriculation',
    score: '100%',
    status: 'Completed',
  },
];

export const ACHIEVEMENTS = [
  {
    period: 'Feb 2025',
    title: 'Coding Ninjas Hackathon',
    placement: '5th Place · Top 5',
    description:
      'Secured 5th place among competing teams by building a travel-friendly budget planner application.',
  },
  {
    period: 'Mar 2024',
    title: 'Code a Haunt 1.0 Hackathon',
    placement: '12th Place',
    description:
      'Achieved 12th place by building a collaborative web application for student interaction.',
  },
];

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];
