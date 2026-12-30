// Authoritative, verified portfolio data for Pallavi Gonjari.
// Zero fabricated metrics, testimonials, or unverified claims.

export const PROFILE = {
  firstName: 'Pallavi',
  lastName: 'Gonjari',
  fullName: 'Pallavi Gonjari',
  monogram: 'PG',
  title: 'Full Stack Developer & Computer Engineer',
  location: 'Pune, India',
  fullLocation: 'Pune, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  availability: 'Available for opportunities',
  email: 'pallavigonjari38@gmail.com',
  phone: '+91 7559149492',
  resumePath: './Pallavi_Gonjari_Resume.pdf',
  portraitPath: './profile_square.jpg',
  portraitCutoutBW: './pallavi_cutout_bw.png',
  portraitCutoutColor: './pallavi_cutout_color.png',
  portraitColorFull: './profile_full.png',
  heroRoles: [
    'Full Stack Developer',
    'Django & React Engineer',
    'ML & NLP Builder',
    'Data Analyst',
  ],
  heroTagline:
    'Full-stack developer building thoughtful web experiences with Python, React, and machine learning.',
  socials: {
    github: 'https://github.com/PallaviGonjari19',
    linkedin: 'https://www.linkedin.com/in/pallavigonjari',
    leetcode: 'https://leetcode.com/u/pallavi_1903/',
  },
};

export const PROJECTS = [
  {
    id: 'grievio',
    number: '01',
    name: 'Complaint Tracker System — Grievio',
    shortName: 'Grievio',
    category: 'Full Stack · Web & Mobile',
    date: 'Jul 2026',
    status: 'Open Source Repository',
    artDirection: 'slate-ivory',
    problem:
      'Multi-role organizations struggle with fragmented complaint intake where submitters lack visibility into resolution status and reviewers lack structured, role-isolated workflows.',
    solution:
      'Engineered an end-to-end complaint management platform pairing a responsive React.js web interface with Django REST APIs, relational SQL persistence, session/JWT auth, and clear 3-stage lifecycle tracking.',
    contribution:
      'Built frontend React.js modules, designed Django REST Framework endpoints and SQL CRUD workflows, implemented authentication and form validation, and extended Grievio with multi-tenant isolation, RBAC guards, PostgreSQL, and Expo mobile support.',
    highlights: [
      'Centralized complaint submission, assignment, and tracking across 3 lifecycle stages: Pending, In Progress, and Resolved.',
      'Implemented user authentication, session/JWT handling, and structured form validation backed by relational SQL & PostgreSQL.',
      'Extended repository architecture with multi-tenant isolation, quad-role web dashboards, and dual-role React Native (Expo) mobile flows.',
    ],
    metrics: [
      { label: 'Lifecycle Stages', value: '3' },
      { label: 'Architecture', value: 'Multi-tenant' },
      { label: 'Platforms', value: 'Web & Mobile' },
    ],
    stack: ['Python', 'Django', 'DRF', 'React.js', 'PostgreSQL', 'SQL', 'React Native', 'JWT Auth'],
    links: {
      github: 'https://github.com/PallaviGonjari19/Grievio',
      docs: 'https://github.com/PallaviGonjari19/Grievio#readme',
      live: null,
    },
    preview: {
      type: 'lifecycle',
      stages: [
        {
          key: 'pending',
          label: 'Pending',
          step: 'Stage 01 / 03',
          progress: 33,
          ticket: 'GRV-104',
          note: 'Complaint submitted with client & server validation and stored under the requester session.',
        },
        {
          key: 'progress',
          label: 'In Progress',
          step: 'Stage 02 / 03',
          progress: 66,
          ticket: 'GRV-104',
          note: 'Assigned via Django REST API with role-based permissions and live status updates.',
        },
        {
          key: 'resolved',
          label: 'Resolved',
          step: 'Stage 03 / 03',
          progress: 100,
          ticket: 'GRV-104',
          note: 'Closure recorded cleanly in the relational database with full status transparency.',
        },
      ],
    },
  },
  {
    id: 'cyberbullying',
    number: '02',
    name: 'Cyberbullying Detection System',
    shortName: 'Cyberbullying NLP',
    category: 'Machine Learning & NLP',
    date: 'Apr 2025',
    status: 'Completed Academic Project',
    artDirection: 'rose-obsidian',
    problem:
      'Online communities face high volumes of abusive, obscene, and threatening text that manual moderation cannot consistently flag before causing harm.',
    solution:
      'Developed a real-time Flask web classifier integrating text preprocessing, TF-IDF vectorization, and Logistic Regression to score and classify harmful online content across 6 distinct toxicity categories.',
    contribution:
      'Built the NLP cleaning and normalization pipeline, trained and evaluated the multi-label Logistic Regression model with Scikit-learn, and connected predictions to an interactive Flask interface.',
    highlights: [
      'Designed an NLP preprocessing pipeline handling text normalization and cleaning prior to TF-IDF feature extraction.',
      'Trained a Logistic Regression classifier spanning 6 distinct toxicity categories for real-time scoring.',
      'Recorded verified evaluation accuracies of 94.13% for toxic, 96% for obscene, and 99.58% for threatening content.',
      'Served predictions through a clean Flask backend with input validation and interpretable category output.',
    ],
    metrics: [
      { label: 'Toxic Accuracy', value: '94.13%' },
      { label: 'Obscene Accuracy', value: '96%' },
      { label: 'Threat Accuracy', value: '99.58%' },
    ],
    stack: ['Python', 'Flask', 'Scikit-learn', 'NLP', 'TF-IDF', 'Logistic Regression', 'HTML5', 'CSS3'],
    links: {
      github: 'https://github.com/PallaviGonjari19',
      docs: null,
      live: null,
    },
    preview: {
      type: 'nlp',
      categories: [
        {
          key: 'toxic',
          label: 'Toxic',
          accuracy: 94.13,
          display: '94.13%',
          detail: 'General hostile or disrespectful phrasing evaluated via TF-IDF + Logistic Regression.',
        },
        {
          key: 'obscene',
          label: 'Obscene',
          accuracy: 96.0,
          display: '96%',
          detail: 'Explicit or profane language flagged across 6-category real-time inference.',
        },
        {
          key: 'threat',
          label: 'Threatening',
          accuracy: 99.58,
          display: '99.58%',
          detail: 'Peak recorded classifier accuracy on threatening content detection.',
        },
      ],
    },
  },
  {
    id: 'logistics',
    number: '03',
    name: 'Logistics Bottleneck & Delay Analyzer',
    shortName: 'Logistics Analyzer',
    category: 'Data Analytics & Predictive ML',
    date: 'Featured BI',
    status: 'Live Tableau Dashboard',
    artDirection: 'sage-sand',
    problem:
      'High-volume delivery networks obscure operational bottlenecks inside disconnected logs across routes, shifts, hubs, and weather conditions.',
    solution:
      'Modeled 50,000+ delivery records into an analytical Star Schema (1 Fact + 7 Dimensions), applied Logistic Regression delay-risk scoring in Python, and published 3 interactive Tableau drilldown dashboards.',
    contribution:
      'Structured the dimensional data model, built the Python Scikit-learn risk-scoring workflow, uncovered recurring delay triggers, and designed Executive, Operations, and Root Causes dashboards in Tableau.',
    highlights: [
      'Transformed 50,000+ delivery records into a clean Star Schema (1 Fact table + 7 Dimension tables).',
      'Published 3 interactive Tableau dashboards: Executive Overview, Operations, and Root Causes Analysis.',
      'Surfaced core operational delay triggers including foggy weather, late shifts, and weekend delivery spikes.',
      'Applied Logistic Regression modeling with Scikit-learn to highlight high-risk bottleneck factors.',
    ],
    metrics: [
      { label: 'Records Modeled', value: '50,000+' },
      { label: 'Star Schema', value: '1 Fact + 7 Dims' },
      { label: 'Tableau Views', value: '3 Dashboards' },
    ],
    stack: ['Python', 'Tableau', 'Star Schema', 'Logistic Regression', 'Scikit-learn', 'SQL', 'Data Analytics'],
    links: {
      github: 'https://github.com/PallaviGonjari19/Logistics-Bottleneck-Delay-Analyzer-Data-Analytics-.git',
      docs: null,
      live: 'https://public.tableau.com/views/LogisticsBottleneckandDelayAnalyzer/ExecutiveOverview?:language=en-US&publish=yes&:sid=&:display_count=n&:origin=viz_share_link',
    },
    preview: {
      type: 'analytics',
      signals: [
        { day: 'Mon', height: 38, title: 'Weekday Baseline', desc: 'Steady baseline route performance tracked across 1 Fact + 7 Dimension tables.' },
        { day: 'Tue', height: 50, title: 'Hub Throughput', desc: 'Balanced hub processing monitored in the Operations Tableau view.' },
        { day: 'Wed', height: 44, title: 'Route Variance', desc: 'Mid-week route timing shifts captured cleanly via Star Schema joins.' },
        { day: 'Thu', height: 64, title: 'Late Shifts', desc: 'Late-shift handoffs emerge as a recurring operational risk factor.' },
        { day: 'Fri', height: 78, title: 'Foggy Weather', desc: 'Low-visibility weather conditions drive elevated pre-weekend delay risk.' },
        { day: 'Wknd', height: 96, title: 'Weekend Surge', desc: 'Peak weekend delivery spikes spotlighted in the Root Causes dashboard.' },
      ],
    },
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    index: '01',
    name: 'Languages',
    summary: 'Core programming and querying languages used across full-stack systems and ML pipelines.',
    items: [
      { name: 'Python', note: 'Primary language for Django/DRF APIs, Flask ML apps, and data workflows.' },
      { name: 'JavaScript', note: 'Modern ES6+ UI interactivity, async REST integration, and state logic.' },
      { name: 'SQL', note: 'Relational querying, joins, aggregations, schema integrity, and analytics.' },
      { name: 'Java', note: 'Object-oriented programming fundamentals and computer science foundations.' },
      { name: 'C / C++', note: 'Foundational programming, data structures, and algorithmic reasoning.' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    name: 'Frontend',
    summary: 'Responsive, component-driven web and mobile interfaces connected cleanly to backend APIs.',
    items: [
      { name: 'React.js', note: 'Component architecture, interactive modules, and REST-connected web apps.' },
      { name: 'HTML5', note: 'Semantic, accessible markup built for screen readers and SEO.' },
      { name: 'CSS3', note: 'Custom properties, Grid, Flexbox, responsive systems, and motion craft.' },
      { name: 'React Native', note: 'Dual-role Expo mobile workflows built for Grievio.' },
      { name: 'Tailwind CSS', note: 'Utility-first styling for rapid, consistent UI execution.' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    name: 'Backend',
    summary: 'Structured server architecture, RESTful endpoints, validation, and authentication.',
    items: [
      { name: 'Django', note: 'ORM modeling, modular backend architecture, and relational apps.' },
      { name: 'Django REST Framework', note: 'Serializers, role-based permissions, and scalable API endpoints.' },
      { name: 'Flask', note: 'Lightweight Python server powering the real-time NLP classifier.' },
      { name: 'REST APIs', note: 'Resource-oriented HTTP contracts with clean status handling.' },
      { name: 'JWT Auth', note: 'Stateless authentication protecting role-specific routes.' },
    ],
  },
  {
    id: 'databases',
    index: '04',
    name: 'Databases',
    summary: 'Relational persistence and dimensional modeling designed for clarity and integrity.',
    items: [
      { name: 'PostgreSQL', note: 'Relational persistence backing multi-tenant data isolation in Grievio.' },
      { name: 'MySQL', note: 'Schema design, SQL querying, and full-stack CRUD integration.' },
      { name: 'SQL', note: 'Joins, constraints, filtering, and analytics extraction.' },
      { name: 'Star Schema', note: '1 Fact + 7 Dimensions warehouse modeling for 50K+ delivery records.' },
    ],
  },
  {
    id: 'ml',
    index: '05',
    name: 'ML & NLP',
    summary: 'Practical supervised learning, text classification pipelines, and data analysis.',
    items: [
      { name: 'Scikit-learn', note: 'Model training, feature extraction, and evaluation workflows.' },
      { name: 'TF-IDF', note: 'Weighted text vectorization powering multi-category toxicity detection.' },
      { name: 'Logistic Regression', note: 'Applied to real-time NLP moderation and logistics delay risk scoring.' },
      { name: 'Text Processing', note: 'Cleaning, normalization, and preprocessing pipelines for raw text.' },
      { name: 'Data Analytics', note: 'Exploratory analysis, trend discovery, and decision-oriented storytelling.' },
    ],
  },
  {
    id: 'tools',
    index: '06',
    name: 'Tools',
    summary: 'Daily engineering workflow tools for version control, API verification, and BI.',
    items: [
      { name: 'Git', note: 'Branching discipline, clean commits, and versioned iteration.' },
      { name: 'GitHub', note: 'Repository hosting, documentation, and collaborative workflows.' },
      { name: 'VS Code', note: 'Primary development workspace for Python, React, and data projects.' },
      { name: 'Postman', note: 'API testing, auth header inspection, and integration debugging.' },
      { name: 'Tableau', note: 'Interactive Executive, Operations, and Root Causes BI dashboards.' },
    ],
  },
  {
    id: 'core',
    index: '07',
    name: 'Core Concepts',
    summary: 'Engineering fundamentals that guide maintainable software decisions.',
    items: [
      { name: 'OOP', note: 'Encapsulation, modular design, and clean class hierarchies.' },
      { name: 'DBMS', note: 'Normalization, constraints, ACID properties, and relational thinking.' },
      { name: 'SDLC', note: 'Requirement analysis, development, testing, defect resolution, and demos.' },
      { name: 'REST APIs', note: 'Clean client-server separation and structured error contracts.' },
      { name: 'Data Structures', note: 'Algorithmic reasoning and structured problem solving.' },
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'techtech',
    period: 'Jul 2026 — Present',
    yearDisplay: '2026',
    role: 'Application Trainee Intern',
    type: 'Internship · Current',
    company: 'TechTech IT Services',
    location: 'Pune, India',
    summary:
      'Contributing to React.js frontend modules and cross-platform web & mobile workflows while validating quality through debugging, testing, and live product demos.',
    responsibilities: [
      'Developing responsive React.js web frontend modules and reusable UI components across web and mobile platforms.',
      'Validating navigation flows, authentication, account management, and role-specific interactions.',
      'Performing requirement analysis, defect resolution, and end-to-end testing for reliable releases.',
      'Preparing and delivering live product demonstrations across 2 platforms.',
    ],
    stack: ['React.js', 'Web & Mobile', 'Auth Workflows', 'Debugging', 'SDLC'],
  },
  {
    id: 'qspiders',
    period: 'Oct 2025 — Jul 2026',
    yearDisplay: '2025',
    role: 'Python Full Stack Development Intern',
    type: 'Internship',
    company: 'Qspiders, Wakad',
    location: 'Pune, India',
    summary:
      'Built full-stack web modules pairing Python, Django, and DRF backends with responsive interfaces, SQL CRUD workflows, and Postman-verified REST APIs.',
    responsibilities: [
      'Built Python backend modules and RESTful endpoints using Django and Django REST Framework.',
      'Developed responsive HTML5, CSS3, and JavaScript interfaces connected directly to backend APIs.',
      'Wrote SQL queries, implemented data validation, and built reliable CRUD workflows.',
      'Verified endpoints and resolved integration defects using Postman.',
    ],
    stack: ['Python', 'Django', 'DRF', 'HTML/CSS/JS', 'SQL', 'Postman'],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution: 'GSMCOE, Savitribai Phule Pune University',
    period: '2021 — 2025',
    score: '8.75 / 10 CGPA',
    detail: 'Core coursework in Data Structures, DBMS, OOP, Software Engineering, and REST-backed full-stack & ML projects.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Jain Girls High School, Pune',
    period: '2019 — 2021',
    score: '84%',
    detail: 'Strong academic foundation in mathematics, logic, and computer science fundamentals.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'qspiders-cert',
    index: '01',
    issuer: 'Qspiders',
    year: 'Full Stack Track',
    title: 'Python Full Stack Development',
    description:
      'Comprehensive training covering Python programming, OOP, Django, REST APIs, frontend web development (HTML, CSS, JavaScript), and relational SQL database management.',
    topics: ['Python', 'Django', 'REST APIs', 'Frontend', 'SQL'],
    accent: '#B9A4FF',
  },
  {
    id: 'google-data',
    index: '02',
    issuer: 'Google · Coursera',
    year: '2025',
    title: 'Google Data Analytics Professional Certificate',
    description:
      'Professional credential covering the end-to-end analytics lifecycle: framing business questions, data cleaning, SQL querying, exploratory analysis, and clear visual communication.',
    topics: ['Data Analytics', 'SQL', 'Data Cleaning', 'Visualization'],
    accent: '#E5AAC3',
  },
  {
    id: 'tableau-analyst',
    index: '03',
    issuer: 'Udemy',
    year: '2025',
    title: 'Tableau Certified Data Analyst',
    description:
      'Hands-on business intelligence training centered on interactive drilldown dashboards, calculated fields, dimensional modeling, and executive KPI storytelling.',
    topics: ['Tableau', 'BI Dashboards', 'Star Schema', 'KPI Design'],
    accent: '#C9B8E8',
  },
];

export const MARQUEE_TECH = [
  'Python',
  'Django',
  'React.js',
  'DRF',
  'PostgreSQL',
  'SQL',
  'Flask',
  'Scikit-learn',
  'TF-IDF',
  'NLP',
  'Tableau',
  'Git',
  'Postman',
  'REST APIs',
];
