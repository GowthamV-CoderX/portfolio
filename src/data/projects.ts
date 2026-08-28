import { Project } from '../types';

export const verifiedProjects: Project[] = [
  {
    id: 'online-purchase-prediction',
    number: '01',
    title: 'Online Purchase Prediction',
    category: 'Classification',
    tagline: 'Predict whether an e-commerce browsing session will result in a purchase.',
    description: 'An end-to-end classification system analyzing visitor browsing behavior, session duration, and page values to forecast purchase intent with comprehensive class-imbalance handling.',
    datasetSummary: {
      totalRecords: '12,330 raw sessions',
      cleanedRecords: '12,205 sessions',
      duplicatesRemoved: '125 duplicates removed',
      targetDistribution: [
        { label: 'Non-Purchasing (False)', count: 10297, percentage: '84.37%' },
        { label: 'Purchasing (True)', count: 1908, percentage: '15.63%' },
      ],
      notes: 'Real-world e-commerce session logs showing natural 84.4% to 15.6% target imbalance, requiring robust preprocessing and metric evaluation.'
    },
    edaFindings: [
      { label: 'PageValues Impact', value: '+0.4919', significance: 'Buyers exhibit dramatically higher PageValues than non-purchasing visitors.', type: 'correlation' },
      { label: 'November Peak Conversion', value: '25.49%', significance: 'Highest monthly conversion rate observed across the entire calendar year.', type: 'behavior' },
      { label: 'New vs Returning Visitors', value: '24.93% vs 14.09%', significance: 'New visitors converted at 24.93% compared to 14.09% for returning visitors.', type: 'behavior' },
      { label: 'Weekend Conversion Lift', value: '17.45% vs 15.08%', significance: 'Weekend sessions demonstrated a 2.37% absolute conversion advantage over weekdays.', type: 'behavior' },
      { label: 'Exit & Bounce Rates', value: '-0.2043 / -0.1451', significance: 'Strong negative correlation with purchase intent; high friction drops conversion.', type: 'correlation' },
    ],
    featureCorrelations: [
      { feature: 'PageValues', correlation: 0.491894, description: 'Direct measure of pages with high commercial value' },
      { feature: 'ProductRelated', correlation: 0.156042, description: 'Number of product-specific pages browsed' },
      { feature: 'ProductRelated_Duration', correlation: 0.150077, description: 'Total dwell time on product pages (seconds)' },
      { feature: 'Administrative', correlation: 0.136330, description: 'Visits to account and checkout administrative pages' },
      { feature: 'Informational', correlation: 0.093626, description: 'Visits to delivery, FAQ, and policy pages' },
      { feature: 'Administrative_Duration', correlation: 0.091768, description: 'Time spent reviewing administrative content' },
      { feature: 'Informational_Duration', correlation: 0.069358, description: 'Time spent reviewing policy & company info' },
      { feature: 'Browser', correlation: 0.024052, description: 'Client browser identifier' },
      { feature: 'TrafficType', correlation: -0.005618, description: 'Referral source and acquisition channel' },
      { feature: 'Region', correlation: -0.012725, description: 'Geographical origin of the browsing session' },
      { feature: 'OperatingSystems', correlation: -0.014927, description: 'User operating system platform' },
      { feature: 'SpecialDay', correlation: -0.083601, description: 'Proximity to major e-commerce holidays/events' },
      { feature: 'BounceRates', correlation: -0.145091, description: 'Single-page session bounce percentage' },
      { feature: 'ExitRates', correlation: -0.204320, description: 'Percentage of pageviews that were the final exit' },
    ],
    engineeredFeatures: [
      { name: 'TotalPages ↔ Revenue', relationship: 'Admin + Info + Product pages visited', correlation: 0.161535 },
      { name: 'TotalDuration ↔ Revenue', relationship: 'Aggregate dwell time across all page categories', correlation: 0.153720 },
      { name: 'AvgPageDuration ↔ Revenue', relationship: 'Dwell time normalized per page viewed', correlation: 0.038116 },
    ],
    model: {
      name: 'Supervised Behavioral Classifier',
      type: 'Classification Pipeline',
      highlights: [
        'End-to-end data pipeline from raw logs to web inference',
        'Engineered behavioral aggregates (TotalPages, TotalDuration, AvgPageDuration)',
        'Stratified cross-validation with class imbalance adjustment',
        'Serialized model artifact for instant inference latency'
      ]
    },
    metrics: [
      { label: 'Cleaned Sessions', value: '12,205', description: 'Validated dataset after 125 duplicate records removed', type: 'primary' },
      { label: 'Engineered Features', value: '18', description: 'Behavioral dwell time, page ratio & session metrics', type: 'primary' },
      { label: 'Class Imbalance', value: '84.4% / 15.6%', description: 'Non-purchase vs Purchase target distribution handled', type: 'secondary' },
      { label: 'Peak Nov Conversion', value: '25.49%', description: 'Verified seasonal conversion rate peak', type: 'secondary' },
    ],
    approach: [
      'Data Ingestion: Loaded 12,330 raw session instances and audited schema integrity.',
      'Data Cleaning: Eliminated 125 duplicate sessions and resolved missing behavioral values.',
      'Exploratory Data Analysis: Quantified 14 feature correlations and seasonal/visitor-type conversion variances.',
      'Feature Engineering: Formulated TotalPages, TotalDuration, and AvgPageDuration to capture browsing intensity.',
      'Preprocessing: Standardized continuous features and one-hot encoded categorical attributes without data leakage.',
      'Model Training & Evaluation: Benchmarked supervised classifiers against class imbalance.',
      'Artifact Serialization & Deployment: Saved the trained pipeline and built a Flask web interface for live session inference.'
    ],
    engineeringArchitecture: {
      pipeline: ['Data Ingestion', 'Cleaning & Deduping', 'Feature Engineering', 'Preprocessing Pipeline', 'Model Training', 'Evaluation', 'Serialization (.pkl)', 'Flask Web Server', 'REST Inference'],
      components: [
        { name: 'Data Pipeline', detail: 'Automated deduplication and validation preserving 12,205 clean sessions.' },
        { name: 'Feature Store / Transforms', detail: 'Composite temporal and engagement metrics (TotalPages, TotalDuration).' },
        { name: 'Serving Engine', detail: 'Flask microservice exposing `/predict` endpoint receiving raw session JSON.' },
        { name: 'Web Client', detail: 'Responsive UI enabling real-time session simulation and purchase probability output.' }
      ],
      frameworks: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Flask', 'HTML/CSS']
    },
    lessonsLearned: [
      'PageValues is by far the highest single predictor (0.492 correlation); visitors visiting high-value pages convert significantly higher.',
      'Negative correlation features like BounceRates (-0.145) and ExitRates (-0.204) are crucial early churn indicators.',
      'Handling class imbalance (15.6% positive class) requires careful threshold tuning rather than relying on naive accuracy.',
      'Separating data transformation logic into reusable Scikit-learn pipelines prevents train-test leakage during inference.'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Flask', 'Jupyter', 'Git'],
    githubUrl: 'https://github.com/GowthamV-CoderX',
    featured: true
  },
  {
    id: 'customer-churn-prediction',
    number: '02',
    title: 'Customer Churn Prediction',
    category: 'Classification',
    tagline: 'Predict customers at risk of leaving a telecom service using behavioral and account-level information.',
    description: 'An end-to-end machine learning system analyzing customer subscription tenures, service usage patterns, and contract types to identify churn risk before cancellation occurs.',
    datasetSummary: {
      notes: 'Customer demographic, account, and transactional records with multi-factor behavioral features.'
    },
    model: {
      name: 'Supervised Churn Classification System',
      type: 'Binary Classification',
      highlights: [
        'Multi-stage categorical encoding & continuous feature normalization',
        'Correlation analysis between contract length, billing type, and churn risk',
        'End-to-end preprocessing pipeline ensuring zero data leakage',
        'Production inference script ready for batch and API integration'
      ]
    },
    metrics: [
      { label: 'Pipeline Type', value: 'End-to-End ML', description: 'Raw data ingestion to deployed inference interface', type: 'primary' },
      { label: 'Feature Types', value: 'Behavioral & Account', description: 'Tenure, contract tier, billing method, usage metrics', type: 'primary' },
      { label: 'Domain', value: 'Telecom Churn', description: 'Proactive retention modeling based on usage signals', type: 'secondary' },
    ],
    approach: [
      'Problem Formulation: Frame churn detection as a proactive classification task on historical customer cohorts.',
      'Data Auditing & Cleaning: Handle null values, parse numeric currency types, and verify categorical consistency.',
      'Feature Engineering: Aggregate tenure brackets, monthly-to-total spend ratios, and service subscription bundles.',
      'Preprocessing Pipeline: Standardize numerical scales and apply one-hot encoding for multi-class contract features.',
      'Model Training: Train supervised classification models and tune decision thresholds for business-oriented recall.',
      'Evaluation & Diagnostics: Analyze feature importance vectors and confusion matrix tradeoffs.',
      'Deployment Architecture: Package transformation pipeline and model artifact for seamless downstream serving.'
    ],
    engineeringArchitecture: {
      pipeline: ['Customer Data Ingestion', 'Null/Type Cleaning', 'Contract Feature Engineering', 'StandardScaler Pipeline', 'Model Fitting', 'Diagnostic Analysis', 'Exported Artifact', 'Inference Service'],
      components: [
        { name: 'Preprocessing Pipeline', detail: 'Scikit-learn ColumnTransformer isolating numeric and categorical pathways.' },
        { name: 'Model Evaluator', detail: 'Detailed classification reports and feature coefficient inspection.' },
        { name: 'Inference Engine', detail: 'Standalone prediction handler accepting new customer profile payloads.' }
      ],
      frameworks: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Git']
    },
    lessonsLearned: [
      'Month-to-month contracts and early tenure months represent the highest risk window for customer defection.',
      'Feature transformations must be encapsulated inside a strict pipeline object to prevent feature mismatch between training and inference.',
      'In churn prediction, false negatives (missing a churner) carry higher business cost than false positives, guiding threshold calibration.'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Jupyter', 'Git'],
    githubUrl: 'https://github.com/GowthamV-CoderX',
    featured: true
  },
  {
    id: 'breast-cancer-classification',
    number: '03',
    title: 'Breast Cancer Classification',
    category: 'Classification',
    tagline: 'SVM-based classification system for distinguishing malignant and benign cases.',
    description: 'A high-precision machine learning classification system utilizing Support Vector Machines (SVM) on cellular morphological features, achieving 98.2% test accuracy.',
    datasetSummary: {
      notes: 'Cell nuclei characteristics extracted from digitized fine needle aspirate (FNA) images (radius, texture, perimeter, area, smoothness, compactness, concavity, symmetry).'
    },
    model: {
      name: 'Support Vector Machine (SVM)',
      type: 'Kernel-based Binary Classifier',
      highlights: [
        'Optimal hyperplane separation in high-dimensional feature space',
        'StandardScaler normalization to equalize variance across disparate cellular metrics',
        'Hyperparameter optimization for margin maximization and minimal misclassification'
      ]
    },
    metrics: [
      { label: 'Test Accuracy', value: '98.2%', description: 'Verified test set accuracy on held-out evaluation data', type: 'primary' },
      { label: 'Model Architecture', value: 'SVM', description: 'Support Vector Machine classifier with scaled features', type: 'primary' },
      { label: 'Feature Processing', value: 'StandardScaler', description: 'Zero-mean unit-variance transformation across 30 dimensions', type: 'secondary' },
    ],
    approach: [
      'Data Inspection: Examine 30 high-dimensional continuous features describing nuclear morphology.',
      'Feature Scaling: Apply StandardScaler across all dimensions — critical for distance/margin calculations in SVM.',
      'Train-Test Partitioning: Split stratified subsets to ensure identical malignant-to-benign ratios in test evaluation.',
      'SVM Model Optimization: Train Support Vector Classifier tuning kernel parameters and regularization penalty C.',
      'Performance Evaluation: Achieve 98.2% test accuracy with near-zero false negative/positive rates on validation splits.',
      'Pipeline Encapsulation: Bundle scaling weights and support vectors into a clean reproducible pipeline.'
    ],
    engineeringArchitecture: {
      pipeline: ['Cellular Feature Ingestion', 'StandardScaler Transform', 'Stratified Train/Test Split', 'SVM Margin Fitting', 'Hyperparameter Tuning', 'Accuracy & Confusion Matrix Audit', 'Pipeline Packaging'],
      components: [
        { name: 'Scaler Pipeline', detail: 'Robust zero-leakage standard scaling for 30 morphological features.' },
        { name: 'SVM Classifier', detail: 'Support Vector Machine optimizing margin separation between malignant and benign clusters.' },
        { name: 'Validation Matrix', detail: 'Rigorous cross-validation confirming 98.2% generalization accuracy.' }
      ],
      frameworks: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib']
    },
    lessonsLearned: [
      'SVMs are sensitive to unscaled data; applying standard scaling boosted separation quality and accelerated convergence.',
      'Dimensionality and correlation among geometric metrics (radius, perimeter, area) reinforce margin boundaries when scaled properly.',
      'Strictly maintained as an ML classification system focused on algorithmic rigor and evaluation honesty.'
    ],
    technologies: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Git'],
    githubUrl: 'https://github.com/GowthamV-CoderX',
    featured: true
  },
  {
    id: 'spam-sms-detection',
    number: '04',
    title: 'Spam SMS Detection',
    category: 'NLP / Classification',
    tagline: 'NLP classification system that detects whether an SMS message is spam using TF-IDF.',
    description: 'A robust natural language processing pipeline combining text preprocessing, TF-IDF vectorization, and machine learning classification to filter unsolicited spam messages with a 0.94 F1 score.',
    datasetSummary: {
      notes: 'Raw SMS text corpus containing legitimate (ham) and unsolicited promotional/malicious (spam) messages.'
    },
    model: {
      name: 'TF-IDF + ML Classifier',
      type: 'Natural Language Processing Pipeline',
      highlights: [
        'Custom text sanitization: tokenization, lowercase normalization, punctuation removal, and stopword filtering',
        'Term Frequency-Inverse Document Frequency (TF-IDF) feature weighting',
        'Optimized for high F1 score to balance precision and recall on imbalanced text'
      ]
    },
    metrics: [
      { label: 'F1 Score', value: '0.94', description: 'Harmonic mean of precision and recall on spam detection', type: 'primary' },
      { label: 'Representation', value: 'TF-IDF', description: 'Term Frequency-Inverse Document Frequency n-gram vectors', type: 'primary' },
      { label: 'Domain', value: 'NLP Classification', description: 'Tokenization, filtering, and text classification pipeline', type: 'secondary' },
    ],
    approach: [
      'Text Ingestion & Labeling: Load raw text messages and map binary spam/ham targets.',
      'NLP Preprocessing: Tokenize raw strings, convert to lowercase, strip punctuation/special characters, and remove noise tokens.',
      'TF-IDF Representation: Transform cleaned message strings into sparse n-gram TF-IDF matrices penalizing common corpus terms.',
      'Classifier Training: Train supervised text classification algorithms on the high-dimensional sparse vector space.',
      'Metric Evaluation: Measure F1 score (achieving 0.94) to ensure spam is caught without misclassifying legitimate personal messages.',
      'End-to-End Pipeline: Package vectorizer vocabulary and trained classifier into a unified pipeline.'
    ],
    engineeringArchitecture: {
      pipeline: ['Raw SMS Stream', 'Text Cleaning & Regex', 'Stopword Removal', 'TF-IDF Vectorizer', 'ML Classifier', 'F1 Evaluation (0.94)', 'Inference Function'],
      components: [
        { name: 'NLP Preprocessor', detail: 'String sanitization and token normalization routines.' },
        { name: 'TF-IDF Matrix Engine', detail: 'N-gram frequency weighting mapping variable-length strings to structured feature space.' },
        { name: 'Classification Core', detail: 'Trained model delivering 0.94 F1 score on spam message detection.' }
      ],
      frameworks: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'NLTK / Regex']
    },
    lessonsLearned: [
      'In spam detection, F1 score is the truthful metric because accuracy is easily distorted by the high proportion of legitimate ham messages.',
      'TF-IDF weighting effectively surfaces spam indicator terms (e.g., claims, urgent calls to action, prize mentions) while downweighting generic syntax.',
      'Maintaining identical text cleaning pipelines during inference is crucial; unseen raw text must undergo the exact same tokenizer transforms.'
    ],
    technologies: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'NumPy', 'Git'],
    githubUrl: 'https://github.com/GowthamV-CoderX',
    featured: true
  },
  {
    id: 'house-price-prediction',
    number: '05',
    title: 'House Price Prediction',
    category: 'Regression',
    tagline: 'Regression system predicting continuous house prices from property features.',
    description: 'A machine learning regression system modeling continuous real estate values from structured property features, achieving a verified Train R² of 0.68 and Test R² of 0.65.',
    datasetSummary: {
      notes: 'Real estate property records featuring continuous and categorical variables (square footage, room counts, location attributes, construction features).'
    },
    model: {
      name: 'Supervised Regression Pipeline',
      type: 'Continuous Value Regression',
      highlights: [
        'Systematic handling of skewed continuous features and outliers',
        'One-hot encoding of categorical property metadata',
        'Strong generalization demonstrated with minimal gap between Train R² (0.68) and Test R² (0.65)'
      ]
    },
    metrics: [
      { label: 'Test R²', value: '0.65', description: 'Verified coefficient of determination on unseen test data', type: 'primary' },
      { label: 'Train R²', value: '0.68', description: 'Verified training set coefficient of determination', type: 'primary' },
      { label: 'Generalization Gap', value: '0.03', description: 'Tight 0.03 delta confirming strong model generalization without overfitting', type: 'secondary' },
    ],
    approach: [
      'Data Ingestion & Exploration: Audit property features, distributions, and correlation against target valuation.',
      'Outlier & Skew Treatment: Inspect extreme property valuations and log-normalize skewed numeric distributions.',
      'Feature Preprocessing: Scale numerical dimensions and encode categorical neighborhood/structural variables.',
      'Model Training: Fit regression estimators minimizing mean squared error against property price targets.',
      'Evaluation & Generalization: Verify Train R² of 0.68 and Test R² of 0.65, demonstrating healthy generalization.',
      'Serialization: Export trained regression pipeline for instant value estimation from user-input property specs.'
    ],
    engineeringArchitecture: {
      pipeline: ['Property Data Ingestion', 'Missing Value Imputation', 'Categorical Encoding', 'Feature Scaling', 'Regression Fitting', 'R² Generalization Audit (0.68 / 0.65)', 'Inference Engine'],
      components: [
        { name: 'Feature Transformer', detail: 'Composite pipeline handling missing values, scaling, and one-hot encoding.' },
        { name: 'Regression Core', detail: 'Supervised regression model predicting continuous valuation.' },
        { name: 'Generalization Validator', detail: 'Cross-validated R² analysis verifying 0.68 Train / 0.65 Test stability.' }
      ],
      frameworks: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib']
    },
    lessonsLearned: [
      'A tight gap between Train R² (0.68) and Test R² (0.65) validates that the model learned true structural patterns rather than memorizing training noise.',
      'Linear and tree-based regression models both benefit tremendously from proper categorical encoding and log transformations of monetary targets.',
      'Honest reporting of R² gives an authentic view of variance explained rather than masking errors with cherry-picked percentages.'
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Git'],
    githubUrl: 'https://github.com/GowthamV-CoderX',
    featured: true
  }
];
