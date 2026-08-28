import { PipelineStage } from '../types';

export const mlPipelineStages: PipelineStage[] = [
  {
    id: 'data',
    step: 1,
    title: 'DATA',
    subtitle: 'Ingestion & Schema Validation',
    description: 'Raw data collection, schema auditing, integrity checks, and data source validation.',
    keyOperations: [
      'Ingesting structured CSVs, JSON payloads, and relational tables',
      'Verifying column datatypes, cardinality, and expected value ranges',
      'Assessing target class distribution & imbalance characteristics',
      'Establishing reproducible data versioning protocols'
    ],
    toolsUsed: ['Python', 'Pandas', 'NumPy', 'SQL', 'MySQL'],
    failureModesHandled: [
      'Silent type coercion corrupting continuous variables',
      'Unexpected null/empty tokens in streaming payloads',
      'High target imbalance skewing naive baseline models'
    ],
    engineeringRationale: 'High-quality models cannot compensate for corrupted data. Explicit ingestion contracts catch defects before computation starts.'
  },
  {
    id: 'cleaning',
    step: 2,
    title: 'CLEANING',
    subtitle: 'Deduplication & Anomaly Mitigation',
    description: 'Removing duplicate sessions, resolving missing entries, filtering corrupt rows, and handling anomalies.',
    keyOperations: [
      'Exact and fuzzy duplicate session identification and removal (e.g. 125 duplicates removed in Online Purchase)',
      'Imputing missing values using domain-informed medians/modes',
      'Identifying extreme outliers and logging distribution tails',
      'Ensuring consistent string representations across categorical keys'
    ],
    toolsUsed: ['Pandas', 'NumPy', 'Regex'],
    failureModesHandled: [
      'Duplicate sessions inflating validation scores artificially',
      'Outliers skewing gradient descent convergence and variance',
      'Inconsistent text casings creating duplicate category levels'
    ],
    engineeringRationale: 'Cleaning must be documented and repeatable through automated scripts rather than manual spreadsheet edits.'
  },
  {
    id: 'preprocessing',
    step: 3,
    title: 'PREPROCESSING',
    subtitle: 'Transformation & Normalization',
    description: 'Scaling continuous features, encoding categoricals, and preparing numerical matrices without data leakage.',
    keyOperations: [
      'StandardScaler & MinMaxScaler feature scaling (critical for SVM and gradient methods)',
      'One-hot encoding of high-cardinality and nominal categorical features',
      'Stratified splitting to preserve minority class ratios across train/val/test',
      'Strict encapsulation inside Scikit-learn Pipeline objects to prevent test data leakage'
    ],
    toolsUsed: ['Scikit-learn (Pipeline, ColumnTransformer, StandardScaler)', 'NumPy'],
    failureModesHandled: [
      'Data leakage from fitting scalers on combined train + test data',
      'Feature explosion from unconstrained one-hot encoding',
      'Unscaled features dominating distance-based algorithms'
    ],
    engineeringRationale: 'Encapsulating transformations inside Pipeline objects guarantees that inference receives identical treatment without leaked statistics.'
  },
  {
    id: 'feature-engineering',
    step: 4,
    title: 'FEATURE ENGINEERING',
    subtitle: 'Domain-Informed Signal Formulation',
    description: 'Crafting domain-specific composite metrics, temporal ratios, interaction terms, and NLP token representations.',
    keyOperations: [
      'Formulating behavioral aggregates (e.g. TotalPages, TotalDuration, AvgPageDuration)',
      'TF-IDF n-gram vectorization with stopword filtering for NLP text classification',
      'Calculating cross-feature ratios and engagement velocity indicators',
      'Feature correlation analysis to remove collinear redundancy'
    ],
    toolsUsed: ['Scikit-learn (TfidfVectorizer)', 'Pandas', 'NumPy', 'SciPy'],
    failureModesHandled: [
      'Collinear features causing high variance in regression coefficients',
      'High-dimensional sparsity slowing model training cycles',
      'Over-engineered features that cannot be computed at low latency during inference'
    ],
    engineeringRationale: 'Better features beat complex algorithms. Domain-driven features give simple models superior interpretability and robustness.'
  },
  {
    id: 'model',
    step: 5,
    title: 'MODEL',
    subtitle: 'Algorithm Selection & Architecture',
    description: 'Selecting, training, and benchmarking candidate estimators tailored to problem constraints and data properties.',
    keyOperations: [
      'Selecting optimal model architectures (SVM for high-dimensional margin separation, tree ensembles, linear regression)',
      'Hyperparameter tuning via Stratified K-Fold cross-validation',
      'Cost-sensitive learning and class-weight balancing for minority classes',
      'Tracking training loss, convergence rates, and decision boundaries'
    ],
    toolsUsed: ['Scikit-learn', 'Supervised Learning', 'SVM', 'Linear/Logistic', 'Ensembles'],
    failureModesHandled: [
      'Overfitting to training noise (verified by tracking Train R² 0.68 vs Test R² 0.65)',
      'Vanishing margins in unscaled Support Vector Machines',
      'Premature convergence on local suboptimal minima'
    ],
    engineeringRationale: 'Model choice should follow the data geometry: SVMs for clean high-dimensional margins, linear estimators for predictable baselines.'
  },
  {
    id: 'evaluation',
    step: 6,
    title: 'EVALUATION',
    subtitle: 'Honest Diagnostics & Business Metrics',
    description: 'Rigorously evaluating generalization performance using problem-appropriate metrics rather than misleading generic accuracy.',
    keyOperations: [
      'Evaluating F1 scores (0.94 F1 on Spam SMS) to balance precision and recall on imbalanced distributions',
      'Measuring R² generalization (0.68 Train / 0.65 Test on House Prices) to verify real explanatory power',
      'Auditing confusion matrices, false positive rates, and business cost curves',
      'Stratified test-set evaluation (98.2% test accuracy on Breast Cancer SVM)'
    ],
    toolsUsed: ['Scikit-learn Metrics', 'Confusion Matrix Analysis', 'Matplotlib / Seaborn Diagnostics'],
    failureModesHandled: [
      'Using naive accuracy on 85/15 imbalanced datasets that hide failure on positive class',
      'Memorizing test set parameters by repeated tuning',
      'Ignoring false-negative consequences in high-stakes classifications'
    ],
    engineeringRationale: 'Evaluation is about understanding failure modes under real constraints. We only report verified, honest metrics.'
  },
  {
    id: 'model-artifact',
    step: 7,
    title: 'MODEL ARTIFACT',
    subtitle: 'Serialization & Packaging',
    description: 'Serializing the complete pipeline—including preprocessing parameters, vocabulary, and weights—into deployable artifacts.',
    keyOperations: [
      'Serializing entire transformation + estimator pipeline objects (Joblib / Pickle)',
      'Locking dependency versions and runtime environment specifications',
      'Validating artifact file sizes and memory footprint for lightweight serving',
      'Smoke testing serialized artifacts on clean python runtimes'
    ],
    toolsUsed: ['Joblib', 'Pickle', 'Python Packaging', 'Pip/Requirements'],
    failureModesHandled: [
      'Pickle deserialization version incompatibilities across Python runtimes',
      'Missing scaler objects causing raw unscaled features to hit the model',
      'Heavy memory leaks from unpruned notebook variable references'
    ],
    engineeringRationale: 'The artifact must be a single self-contained unit that accepts raw inputs and returns predictions without external dependencies.'
  },
  {
    id: 'inference',
    step: 8,
    title: 'INFERENCE',
    subtitle: 'Low-Latency Prediction Engine',
    description: 'Executing fast, deterministic forward-pass predictions with input validation and defensive error handling.',
    keyOperations: [
      'Constructing standalone inference handlers accepting single-sample JSON payloads or batch records',
      'Applying pre-fitted transformation pipelines to raw inputs in milliseconds',
      'Returning probability distributions alongside discrete class labels',
      'Defensive error logging for malformed or out-of-distribution inputs'
    ],
    toolsUsed: ['Python', 'NumPy', 'Scikit-learn Inference Runtime'],
    failureModesHandled: [
      'Missing feature keys in input dictionaries crashing inference',
      'Slow per-sample inference latency degrading user experience',
      'Probability calibration errors near decision boundaries'
    ],
    engineeringRationale: 'Inference code must run fast, handle edge cases gracefully, and never throw unhandled exceptions to client applications.'
  },
  {
    id: 'web-api',
    step: 9,
    title: 'WEB / API',
    subtitle: 'Serving Layer & REST Endpoints',
    description: 'Wrapping inference engines in lightweight HTTP services with structured REST endpoints for client applications.',
    keyOperations: [
      'Building RESTful endpoints (e.g. `POST /predict`) using Flask',
      'Validating request payloads with schema checks and returning structured JSON responses',
      'Serving responsive frontend interfaces for live human interaction and session simulation',
      'Implementing CORS, health check endpoints (`GET /health`), and error middlewares'
    ],
    toolsUsed: ['Flask', 'REST APIs', 'JSON Schema', 'HTML/CSS/JS'],
    failureModesHandled: [
      'Uncaught 500 errors from malformed client requests',
      'Thread blocking during concurrent inference requests',
      'Lack of health endpoints making service monitoring impossible'
    ],
    engineeringRationale: 'An ML model only creates value when systems and humans can interact with it. The API layer bridges algorithms to software.'
  },
  {
    id: 'deployment',
    step: 10,
    title: 'DEPLOYMENT',
    subtitle: 'Production Delivery & Monitoring',
    description: 'Deploying the complete web/API application, monitoring health, and establishing reproducible delivery workflows.',
    keyOperations: [
      'Version controlling all code, notebooks, and configurations via Git & GitHub',
      'Deploying web microservices to cloud hosting environments',
      'Monitoring API response times, uptime, and prediction throughput',
      'Establishing clear documentation and repository architectures for maintainability'
    ],
    toolsUsed: ['Git', 'GitHub', 'Flask Server', 'Production Web Hosts'],
    failureModesHandled: [
      'Discrepancies between local development and cloud production environments',
      'Unmonitored runtime crashes causing silent outages',
      'Undocumented API signatures preventing client integration'
    ],
    engineeringRationale: 'Engineering ends when the system is live, accessible, reliable, and verified in the real world.'
  }
];
