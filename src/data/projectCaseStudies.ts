export type ArchitectureNode = {
  title: string;
  detail?: string;
};

export type CaseStudyChallenge = {
  title: string;
  challenge: string;
  resolution: string;
};

export type CaseStudyScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectCaseStudy = {
  problem: string;
  solution: string;
  architecture: {
    nodes: ArchitectureNode[];
    note: string;
    directed?: boolean;
  };
  developmentProcess: string[];
  processNote?: string;
  features: string[];
  technicalChallenges: CaseStudyChallenge[];
  challengeNote?: string;
  results: string;
  metrics?: { label: string; value: string }[];
  resultsNote?: string;
  screenshots?: CaseStudyScreenshot[];
  screenshotNote: string;
};

export const PROJECT_CASE_STUDIES: Partial<Record<string, ProjectCaseStudy>> = {
  'trustshield-ai': {
    problem:
      'The project documents a digital-onboarding workflow that needs document verification, fraud signals, and explainable risk review in one platform.',
    solution:
      'TrustShield combines a React dashboard with a FastAPI verification backend. The documented pipeline includes OCR, face checks, fraud checks, and explainable risk scoring.',
    architecture: {
      nodes: [
        { title: 'React dashboard', detail: 'Vite · Tailwind' },
        { title: 'FastAPI backend', detail: 'SQLModel · JWT' },
        { title: 'Verification pipeline', detail: 'OCR · face · fraud' },
        { title: 'Risk scoring', detail: 'Random Forest · XAI' },
        { title: 'Data stores', detail: 'PostgreSQL / SQLite' },
      ],
      note:
        'Component flow follows the public README. No document samples, API payloads, or personal identity data are included.',
    },
    developmentProcess: [],
    processNote:
      'The public README documents the stack and feature set, but not a development timeline or implementation sequence.',
    features: [
      'OCR-based document verification',
      'Face matching and liveness checks',
      'Fraud detection and risk scoring',
      'Explainable risk results',
      'JWT-based access control and audit logging',
    ],
    technicalChallenges: [],
    challengeNote:
      'Specific engineering challenges and their resolutions are not documented publicly.',
    results:
      'The project is marked In Development in the portfolio source. No published evaluation results or measured operational impact were found.',
    resultsNote: 'No performance figures or production outcomes are claimed.',
    screenshotNote:
      'No public project screenshots were available in the repository materials.',
  },
  'nexus-ai': {
    problem:
      'The project README identifies a limitation of single-pass chatbots on trade-off questions: they can hedge or select one option without seriously considering the other.',
    solution:
      'Nexus routes straightforward questions to a direct response and sends decision questions through clarification, an Ideator/Critic debate, a convergence check, and final synthesis.',
    architecture: {
      nodes: [
        { title: 'User query', detail: 'Streamlit UI' },
        { title: 'LLM router', detail: 'Direct or decision' },
        { title: 'Decision flow', detail: 'Clarify · debate' },
        { title: 'Keyword RAG', detail: 'Local Markdown' },
        { title: 'Answer + history', detail: 'Synthesis · SQLite' },
      ],
      note:
        'Direct questions bypass the decision workflow. Decision debates can loop for up to three rounds; the three named LLM roles use different prompts for the same underlying model.',
    },
    developmentProcess: [
      'Classify each query with an LLM router and send simple questions directly to an answer.',
      'For decisions, ask clarifying questions, retrieve relevant local knowledge, and alternate Ideator and Critic proposals.',
      'Use a convergence check before synthesizing one recommendation and logging the answer to SQLite.',
    ],
    features: [
      'Direct-answer and decision-query paths',
      'Clarifying questions before a decision debate',
      'A bounded Ideator/Critic loop with synthesis',
      'Keyword-overlap retrieval from local Markdown files',
      'Pydantic-validated outputs and SQLite query history',
    ],
    technicalChallenges: [
      {
        title: 'Trade-off questions',
        challenge:
          'The README notes that a single model pass can hedge or commit too early when a decision depends on unstated context.',
        resolution:
          'The implemented decision path asks clarifying questions, prompts opposing roles, checks for convergence, and synthesizes after the debate.',
      },
      {
        title: 'Limited retrieval coverage',
        challenge:
          'The knowledge base is a small, hand-written starter set and the project has no formal evaluation set yet.',
        resolution:
          'The retriever returns no context when there is no useful match instead of forcing irrelevant passages. Broader coverage and evaluation remain future work.',
      },
    ],
    results:
      'A public Streamlit demo is available. The project README explicitly says routing and synthesis quality have not yet been measured with a formal benchmark.',
    resultsNote:
      'No accuracy, quality, or productivity metrics are claimed; the README lists formal evaluation as future work.',
    screenshotNote:
      'No public interface screenshots were available in the repository materials.',
  },
  'nutricore-ai': {
    problem:
      'The repository describes estimating personalized daily nutrition targets from profile inputs such as age, body measurements, activity, goals, and dietary preferences.',
    solution:
      'NutriCore trains separate GradientBoostingRegressor models for the documented output targets and serves predictions through a Flask `/api/analyze` endpoint.',
    architecture: {
      nodes: [
        { title: 'Nutrition form', detail: 'Profile inputs' },
        { title: 'Flask endpoint', detail: 'POST /api/analyze' },
        { title: 'Prediction layer', detail: 'predict()' },
        { title: 'Nine regressors', detail: 'One per target' },
        { title: 'JSON response', detail: 'Rendered in UI' },
      ],
      note:
        'The flow reflects the public repository README. Training-data sample counts differ across public materials and are intentionally omitted.',
    },
    developmentProcess: [
      'Generate training targets from documented nutrition formulas with added noise.',
      'Train separate GradientBoostingRegressor models for calorie, macro, hydration, and nutrient-priority outputs.',
      'Submit profile data to the Flask API, run prediction, and return a JSON result to the interface.',
      'Evaluate model outputs on a held-out split, as described in the repository README.',
    ],
    features: [
      'Personalized calorie, macro, and water estimates',
      'Nutrient-priority outputs',
      'A Flask prediction API',
      'Separate models for the documented targets',
    ],
    technicalChallenges: [],
    challengeNote:
      'The repository documents the modeling approach but does not describe specific engineering challenges or their resolutions.',
    results:
      'The public repository README reports hold-out MAE of approximately 30 kcal for calories and 3 g for protein.',
    metrics: [
      { label: 'Calories · hold-out MAE (reported)', value: '~30 kcal' },
      { label: 'Protein · hold-out MAE (reported)', value: '~3 g' },
    ],
    resultsNote:
      'These values are reported in the project README and were not independently reproduced for this case study. No health outcomes or user impact are claimed.',
    screenshotNote:
      'No public application screenshots were available in the repository materials.',
  },
  'crypto-price-prediction': {
    problem:
      'The project explores how historical cryptocurrency prices and technical indicators can be used to produce a next-day price estimate.',
    solution:
      'A Python script fetches market history with yFinance, engineers indicator features, trains a Ridge Regression model, evaluates it, and plots predictions.',
    architecture: {
      nodes: [
        { title: 'yFinance', detail: 'Historical prices' },
        { title: 'Pandas', detail: 'Feature engineering' },
        { title: 'Train/test split', detail: 'Two-year history' },
        { title: 'Ridge Regression', detail: 'Next-day estimate' },
        { title: 'Metrics + plots', detail: 'MAE · R² · Joblib' },
      ],
      note:
        'The repository describes this script-level workflow; no deployed prediction service is listed.',
    },
    developmentProcess: [
      'Fetch historical prices for the documented cryptocurrencies.',
      'Create 7-day and 30-day moving averages, volatility, and daily price-change features.',
      'Split the dataset, train a Ridge Regression model, and estimate the next day’s price.',
      'Calculate MAE and R², plot prediction comparisons, and save trained models with Joblib.',
    ],
    features: [
      'yFinance market-data retrieval',
      'Moving-average, volatility, and daily-change features',
      'Ridge Regression prediction',
      'Prediction-versus-actual and historical-price plots',
      'Joblib model persistence',
    ],
    technicalChallenges: [],
    challengeNote:
      'The README does not document specific engineering challenges or resolutions.',
    results:
      'The README describes MAE and R² evaluation, but publishes no numerical scores. The project is documented as a machine-learning practice project.',
    resultsNote:
      'No forecasting accuracy, financial impact, or investment outcome is claimed.',
    screenshotNote:
      'The README links to screenshots hosted on GitHub, but those assets were unavailable when checked. No substitute image is presented as a screenshot.',
  },
  vaxicare: {
    problem:
      'The project addresses follow-up for child vaccinations and prioritization of children at risk of missing upcoming doses for parents and ASHA workers.',
    solution:
      'The prototype combines parent and ASHA portals with a FastAPI service. A Logistic Regression probability is the primary risk-ranking signal, while missed doses act as a minimum risk floor.',
    architecture: {
      nodes: [
        { title: 'React portals', detail: 'Parent · ASHA' },
        { title: 'Express service', detail: 'Frontend repository' },
        { title: 'FastAPI service', detail: 'Dashboards · reminders' },
        { title: 'Logistic Regression', detail: 'Risk probability' },
        { title: 'Supabase', detail: 'Auth · RLS data' },
      ],
      note:
        'Simplified component view based on both public repositories. The React client also uses Supabase Auth; authenticated dashboard requests use user JWTs so database row-level security applies.',
    },
    developmentProcess: [
      'Build separate Parent and ASHA portal workflows in the React frontend.',
      'Use past-known features and a time-based train/test split for model evaluation.',
      'Choose Logistic Regression over XGBoost based on the documented time-based evaluation.',
      'Connect dashboard and reminder APIs to Supabase-backed records and authenticated user access.',
    ],
    features: [
      'Parent vaccination dashboard, dose timeline, reminders, and digital health card',
      'ASHA risk queue, village workload, and explainable risk reasons',
      'Intervention logging for calls, reminders, follow-ups, and home visits',
      'Risk-based reminder plans',
      'Supabase-backed, JWT-scoped dashboard requests',
    ],
    technicalChallenges: [
      {
        title: 'Prioritizing risk before a missed dose',
        challenge:
          'The README notes that missed-dose counts alone can overlook a child whose predicted risk is high before a dose is missed.',
        resolution:
          'The documented ranking uses ML probability as its primary signal and treats missed-dose count as a minimum risk floor.',
      },
      {
        title: 'Avoiding temporal leakage',
        challenge:
          'Risk features must not use information that would only be known after the prediction point.',
        resolution:
          'The API README says features are past-only and evaluation uses a time-based train/test split.',
      },
    ],
    results:
      'The ML API README reports evaluation on a time-based split with an 11.25% positive dropout rate. The values below are reproduced as documented, not independently re-run for this portfolio.',
    metrics: [
      { label: 'PR-AUC · Logistic Regression (reported)', value: '99.82%' },
      { label: 'Precision · Logistic Regression (reported)', value: '91.84%' },
      { label: 'Recall · Logistic Regression (reported)', value: '100%' },
      { label: 'Recall at top 10% · reported', value: '88.89%' },
      { label: 'Recall at top 20% · reported', value: '100%' },
    ],
    resultsNote:
      'Metrics are self-reported in the public ML API README; they are not an independent clinical or real-world impact evaluation.',
    screenshotNote:
      'No public portal screenshots were available in the repositories checked.',
  },
  nagrik: {
    problem:
      'The README describes public-support rules as difficult to compare: a plain list does not show compatible benefits, conflicts, or which documents to prepare.',
    solution:
      'Nagrik is a prototype navigator that evaluates a synthetic profile against synthetic schemes, detects conflicts, recommends a compatible bundle, and creates a checklist.',
    architecture: {
      nodes: [
        { title: 'React UI', detail: 'Vite · Wouter' },
        { title: 'Generated client', detail: 'React Query · Zod' },
        { title: 'Express API', detail: 'OpenAPI contract' },
        { title: 'Benefit engine', detail: 'Eligibility · bundles' },
        { title: 'Synthetic state', detail: 'In-memory demo' },
      ],
      note:
        'The architecture and in-memory demo behavior are documented in the public README. The project does not connect to a government eligibility service.',
    },
    developmentProcess: [
      'Enter a synthetic citizen profile.',
      'Evaluate eligibility against the local synthetic scheme catalog.',
      'Detect incompatible combinations and rank a compatible benefits bundle.',
      'Show missing documents and an application checklist.',
    ],
    features: [
      'Eligibility outcomes with concise reasons',
      'Conflict detection between schemes',
      'Compatible bundle optimization and alternatives',
      'Missing-document summaries and application checklist',
      'Deterministic synthetic demo data',
    ],
    technicalChallenges: [
      {
        title: 'A demo that does not depend on external government services',
        challenge:
          'The project needed a repeatable demonstration without a government API or a separate data import.',
        resolution:
          'The README documents synthetic scheme data and deterministic in-memory session state for the prototype.',
      },
      {
        title: 'Comparing compatible benefits',
        challenge:
          'Eligible schemes can conflict, so a plain eligibility list does not provide a usable combination.',
        resolution:
          'The documented benefit engine checks conflicts, ranks compatible bundles, and returns document requirements and a checklist.',
      },
    ],
    results:
      'The README gives one synthetic demo profile with 8 possible matches, 2 conflicts, and 4 recommended benefits. These are sample outputs, not real applicant outcomes.',
    resultsNote:
      'All profiles, schemes, values, and rules are synthetic. This prototype is not an official portal or eligibility determination.',
    screenshotNote:
      'No public application screenshots were available in the repository materials.',
  },
  'industrial-work-order-automation': {
    problem:
      'Public resume material describes repetitive internal work-order activities where automation was used to reduce manual effort. Company, ERP, and workflow specifics are intentionally omitted.',
    solution:
      'The public summary identifies Python, Playwright browser automation, REST API integration, data synchronization, and transaction validation as the implementation scope.',
    architecture: {
      nodes: [
        { title: 'Python workflow', detail: 'Implementation language' },
        { title: 'Playwright', detail: 'Browser automation' },
        { title: 'REST integrations', detail: 'System integration' },
      ],
      directed: false,
      note:
        'Only high-level technologies from public resume material are shown. No company, ERP, internal API, endpoint, credential, or proprietary data is included.',
    },
    developmentProcess: [],
    processNote:
      'Detailed design, implementation sequence, and deployment information are not public and are withheld.',
    features: [
      'Browser-based workflow automation',
      'REST API integration',
      'Data synchronization and transaction validation',
    ],
    technicalChallenges: [
      {
        title: 'Operational reliability',
        challenge:
          'The public resume identifies minimizing transaction errors as a goal but does not disclose the internal system or failure cases.',
        resolution:
          'It states that transaction validation was implemented. Detailed validation rules and workflow behavior remain private.',
      },
    ],
    results:
      'The public resume describes reduced manual effort and improved workflow reliability, without a measured baseline or quantified outcome.',
    resultsNote:
      'No percentages, throughput figures, company details, or internal system results are published here.',
    screenshotNote:
      'Screenshots and artifacts are withheld to protect company and system confidentiality.',
  },
};
