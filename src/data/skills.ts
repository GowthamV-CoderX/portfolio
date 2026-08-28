import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Machine Learning',
    description: 'Core statistical modeling, classification, regression, and natural language algorithms with rigorous validation.',
    skills: [
      { name: 'Scikit-learn', evidence: 'StandardScaler, ColumnTransformer, Train-Test pipelines across all 5 projects', role: 'Core ML Toolkit' },
      { name: 'Classification', evidence: 'Online Purchase, Customer Churn, and Breast Cancer classification models', role: 'Supervised Learning' },
      { name: 'Regression', evidence: 'House Price Prediction with 0.68 Train R² / 0.65 Test R² generalization', role: 'Continuous Modeling' },
      { name: 'NLP & TF-IDF', evidence: 'Spam SMS detection text tokenization, n-gram matrices & 0.94 F1 score', role: 'Text Processing' },
      { name: 'Feature Engineering', evidence: 'Crafted TotalPages, TotalDuration & AvgPageDuration from raw session logs', role: 'Signal Extraction' },
      { name: 'Model Evaluation', evidence: 'F1 scores, R² generalization, confusion matrices, class imbalance handling', role: 'Validation & Diagnostics' },
      { name: 'Supervised Learning', evidence: 'SVM hyperplanes, linear estimators, and parametric classifiers', role: 'Predictive Modeling' },
      { name: 'Ensemble Learning', evidence: 'Benchmarking decision trees and ensemble methods for tabular data', role: 'Model Benchmarking' },
    ]
  },
  {
    title: 'Data & Analytics',
    description: 'Data manipulation, statistical analysis, schema design, and high-performance tabular computation.',
    skills: [
      { name: 'Pandas', evidence: 'Deduplicated 12,330 raw rows to 12,205 clean sessions; aggregated behavioral metrics', role: 'Data Manipulation' },
      { name: 'NumPy', evidence: 'Vectorized mathematical operations, matrix manipulations, and array transformations', role: 'Numerical Computation' },
      { name: 'SQL', evidence: 'Complex analytical queries, aggregations, filtering, and relational joins', role: 'Query Engineering' },
      { name: 'MySQL', evidence: 'Relational database schema modeling, indexing, and persistent storage', role: 'Relational Database' },
    ]
  },
  {
    title: 'Programming',
    description: 'Strong algorithmic problem-solving and software engineering foundations.',
    skills: [
      { name: 'Python', evidence: 'Primary language for all ML pipelines, data transformations, and Flask APIs', role: 'Primary Language' },
      { name: 'Java', evidence: 'Object-oriented software design, data structures, algorithms, and system concepts', role: 'OOP & Core Systems' },
      { name: 'C', evidence: 'Low-level memory management, pointers, algorithmic optimization, and systems foundations', role: 'Systems & Algorithms' },
    ]
  },
  {
    title: 'Engineering & Systems',
    description: 'Packaging, web services, version control, and deploying end-to-end applications.',
    skills: [
      { name: 'Flask', evidence: 'Built web applications and REST endpoints for live model inference', role: 'Web & API Microservices' },
      { name: 'REST APIs', evidence: 'Designed structured JSON endpoints (`/predict`, `/health`) for client integration', role: 'System Integration' },
      { name: 'Git & GitHub', evidence: 'Version control, repository management, reproducible commits, code reviews', role: 'Version Control' },
      { name: 'Deployment', evidence: 'Packaged serialized ML artifacts (.pkl/.joblib) with web servers for live access', role: 'Production Serving' },
    ]
  }
];
