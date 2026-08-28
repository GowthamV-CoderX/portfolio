import { TimelineItem, FocusPillar } from '../types';

export const journeyTimeline: TimelineItem[] = [
  {
    year: '2024',
    badge: 'Foundation',
    title: 'Started B.Tech in CSE (AI & ML)',
    description: 'Began undergraduate studies in Computer Science and Engineering with specialization in AI & ML at Nalla Malla Reddy Engineering College (NMREC).',
    achievements: [
      'Built core foundations in C programming, computational logic, and discrete mathematics',
      'Studied object-oriented principles, data structures, and algorithmic complexity',
      'Developed early interest in transitioning from theoretical coding to real problem solving'
    ]
  },
  {
    year: '2025',
    badge: 'Core Competency',
    title: 'Strengthened Programming, Data & ML Foundations',
    description: 'Deepened practical expertise in Python, NumPy, Pandas, SQL, and core statistical modeling.',
    achievements: [
      'Mastered tabular data manipulation, EDA techniques, and feature correlation analysis',
      'Implemented foundational machine learning algorithms with Scikit-learn (SVM, Linear/Logistic, Ensembles)',
      'Practiced writing modular, reusable code and managing clean Git repositories'
    ]
  },
  {
    year: '2026',
    badge: 'Execution & Systems',
    title: 'Built & Deployed End-to-End ML Systems',
    description: 'Moved beyond Jupyter notebooks to build complete, functional machine learning systems across classification, NLP, regression, and web serving.',
    achievements: [
      'Engineered Online Purchase Prediction system with 12,205 clean sessions and Flask web serving',
      'Developed 98.2% test accuracy Breast Cancer SVM and 0.94 F1 Spam SMS Detection systems',
      'Built House Price Regression with verified 0.68 Train / 0.65 Test R² generalization',
      'Established end-to-end discipline: data cleaning → pipeline transformations → serialized artifact → API inference'
    ]
  },
  {
    year: 'NEXT',
    badge: 'Trajectory',
    title: 'Deepen ML, Software Engineering, Systems & AI Engineering',
    description: 'Advancing toward becoming an engineer who designs, scales, and deploys high-reliability software and AI systems in production.',
    achievements: [
      'Scaling backend microservices, robust API architectures, and distributed data pipelines',
      'Expanding into modern deep learning architectures, LLM systems, and low-latency inference runtimes',
      'Graduating with B.Tech CSE (AI & ML) in 2028 ready for high-impact engineering roles'
    ]
  }
];

export const focusPillars: FocusPillar[] = [
  {
    title: 'AI Engineering',
    tagline: 'Building reliable, deployable intelligent systems',
    description: 'Moving beyond isolated model weights to build robust end-to-end pipelines that handle dirty inputs, serialize clean artifacts, and deliver low-latency inference under real-world constraints.',
    coreConcepts: ['End-to-end ML pipelines', 'Model serialization & artifact lifecycle', 'Zero data leakage transforms', 'Metric-first validation (F1, R², ROC-AUC)']
  },
  {
    title: 'Software Engineering',
    tagline: 'Stronger algorithms, architecture & production engineering',
    description: 'Applying solid software design principles, clean modular code, relational database architectures, and performant REST APIs that make machine learning models usable by software applications.',
    coreConcepts: ['Clean system architecture', 'RESTful API service design (Flask)', 'Data structures & algorithmic optimization', 'Version control & reproducible environments']
  },
  {
    title: 'Real-World Problem Solving',
    tagline: 'Turning messy problems into useful technical products',
    description: 'Starting with ambiguous, real-world data and user problems, identifying the right signals, and translating them into verifiable, production-grade solutions that create tangible utility.',
    coreConcepts: ['Exploratory data analysis & feature discovery', 'Class imbalance & domain tradeoffs', 'Defensive error handling in production', 'Iterative shipping & debugging']
  }
];
