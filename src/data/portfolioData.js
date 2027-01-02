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
  portraitCutoutBW: './pallavi_cutout_bw.webp',
  portraitCutoutColor: './pallavi_cutout_color.webp',
  portraitColorFull: './pallavi_cutout_color.webp',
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
    id: 'dragon-way',
    number: '01',
    name: 'Dragon Way',
    shortName: 'Dragon Way',
    category: 'Full-Stack E-Commerce Platform',
    projectType: 'Industry Project',
    role: 'Full-Stack Developer',
    date: 'Live Production',
    status: 'Live & Deployed',
    isPrivateIndustry: true,
    artDirection: 'espresso-crimson-gold',
    summary:
      'A production-deployed e-commerce platform designed to provide a seamless online shopping experience, featuring secure customer authentication, product browsing, order management, shipment tracking, and an administrative dashboard for managing business operations.',
    overview:
      'Dragon Way is a live combat sports apparel and fight gear e-commerce platform serving customers across India. As a contributing Full-Stack Developer on this real-world industry project, I worked across authentication, customer APIs, order lifecycle logic, Shiprocket shipping integration, admin security, and responsive frontend polish.',
    problem:
      'Selling combat sports gear nationwide requires dependable end-to-end commerce workflows—from secure customer sign-in and multi-address checkout to verified order tracking, safe cancellation handling, and accurate inventory sync between storefront orders and administrative operations.',
    solution:
      'Built and enhanced full-stack workflows connecting a responsive React.js storefront to Node.js / Express.js REST APIs backed by SQL and Supabase, protected with JWT-based authentication and role-based access control, and integrated directly with Shiprocket APIs for shipping and delivery tracking.',
    contribution:
      'Contributed as a Full-Stack Developer across customer authentication, profile/address/order APIs, Shiprocket shipping integration, authenticated order tracking with ownership validation, inventory-restoring cancellations, admin security, frontend responsiveness, debugging, and Git version control.',
    highlights: [
      'Implemented secure customer authentication and JWT-based session management.',
      'Developed customer profile, address, and order management REST APIs.',
      'Integrated Shiprocket APIs for shipping operations and live delivery tracking.',
      'Implemented authenticated order tracking with strict ownership validation.',
      'Developed order cancellation workflows with automatic inventory restoration.',
      'Worked on admin authentication, role-based access control, and database security.',
      'Improved frontend responsiveness and user experience across desktop and mobile.',
    ],
    features: [
      'Customer registration and authentication',
      'Secure JWT-based session management',
      'Product browsing and shopping cart',
      'Customer profile and address management',
      'Order placement and order history',
      'Real-time shipment tracking via Shiprocket',
      'Order cancellation and inventory restoration',
      'Admin authentication and dashboard',
      'Product and inventory management',
      'Responsive user interface',
      'Role-based access control',
    ],
    contributions: [
      'Implemented secure customer authentication and session management.',
      'Developed customer profile, address, and order management APIs.',
      'Integrated Shiprocket APIs for shipping and delivery operations.',
      'Implemented authenticated order tracking with ownership validation.',
      'Developed order cancellation functionality with inventory restoration.',
      'Worked on admin authentication and database security.',
      'Improved frontend responsiveness and user experience.',
      'Contributed to debugging, API integration, and version control.',
    ],
    challenges: [
      {
        title: 'Secure Authentication & Session Management',
        detail:
          'Protected customer and administrative workflows using JWT-based authentication and role-based access control so sensitive account, order, and management endpoints remain restricted to authorized sessions.',
      },
      {
        title: 'Order Ownership Validation',
        detail:
          'Enforced server-side ownership checks on authenticated order tracking and order detail endpoints so customers can only inspect or act on their own orders—never exposing another customer’s order history or shipping data.',
      },
      {
        title: 'Third-Party Shipping API Integration',
        detail:
          'Connected backend order workflows to Shiprocket APIs to handle shipment creation and delivery tracking states reliably, translating external carrier statuses into clean customer-facing tracking updates.',
      },
      {
        title: 'Inventory Consistency on Cancellation',
        detail:
          'Designed order cancellation logic to update order status and restore reserved product stock consistently in the SQL / Supabase database so storefront availability stays accurate after cancellations.',
      },
    ],
    metrics: [
      { label: 'Deployment', value: 'Live Production' },
      { label: 'My Role', value: 'Full-Stack Dev' },
      { label: 'Project Type', value: 'Industry Project' },
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'SQL',
      'Supabase',
      'REST APIs',
      'JWT Authentication',
      'Shiprocket API',
      'Git & GitHub',
    ],
    links: {
      github: null,
      docs: null,
      live: 'https://dragonwayindia.com',
    },
    screenshots: [
      {
        id: 'desktop-hero',
        label: 'Storefront Hero (Desktop)',
        src: './projects/dragonway-desktop-hero.webp',
        alt: 'Dragon Way live homepage hero captured on desktop showing combat sports branding and primary shopping CTAs',
        ratio: '16 / 10',
      },
      {
        id: 'desktop-products',
        label: 'Featured Gear Showcase',
        src: './projects/dragonway-desktop-products.webp',
        alt: 'Dragon Way featured products section showing category filters and product cards',
        ratio: '16 / 10',
      },
      {
        id: 'desktop-catalog',
        label: 'Complete Shop Catalog',
        src: './projects/dragonway-desktop-catalog.webp',
        alt: 'Dragon Way public shop catalogue page with search bar, filters, and product listings',
        ratio: '16 / 10',
      },
      {
        id: 'mobile-hero',
        label: 'Mobile Storefront View',
        src: './projects/dragonway-mobile-hero.webp',
        alt: 'Dragon Way live homepage rendered cleanly at 390px mobile viewport width',
        ratio: '9 / 19',
        isMobile: true,
      },
    ],
    preview: {
      type: 'ecommerce',
      desktopHero: './projects/dragonway-desktop-hero.webp',
      desktopProducts: './projects/dragonway-desktop-products.webp',
      desktopCatalog: './projects/dragonway-desktop-catalog.webp',
      mobileHero: './projects/dragonway-mobile-hero.webp',
    },
  },
  {
    id: 'grievio',
    number: '02',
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
    number: '03',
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
    number: '04',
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
    summary: 'Core programming and querying languages used across full-stack systems and ML workflows.',
    items: [
      { name: 'Python', note: 'Primary language for Django/DRF APIs, Flask ML apps, and text processing workflows.' },
      { name: 'JavaScript (ES6+)', note: 'Modern UI interactivity, async REST integration, and client-side state logic.' },
      { name: 'SQL', note: 'Relational querying, joins, constraints, and full-stack CRUD operations.' },
      { name: 'TypeScript', note: 'Typed JavaScript for more reliable frontend and full-stack development.' },
    ],
  },
  {
    id: 'backend',
    index: '02',
    name: 'Backend & APIs',
    summary: 'RESTful backend architecture, authentication, session security, and third-party API integration.',
    items: [
      { name: 'Django', note: 'Structured Python backend modules, ORM modeling, and CRUD applications.' },
      { name: 'Django REST Framework', note: 'REST APIs, serializers, validation, and role-based endpoint access.' },
      { name: 'Flask', note: 'Lightweight Python server powering the multi-label text classification interface.' },
      { name: 'REST APIs', note: 'Profile, address, order, complaint, and tracking endpoints with clean contracts.' },
      { name: 'JWT Authentication', note: 'Session and token-based auth, including HTTP-only cookies and ownership checks.' },
      { name: 'Shiprocket API', note: 'Pickup location verification, postal-code delivery checks, and shipment cancellation.' },
    ],
  },
  {
    id: 'frontend',
    index: '03',
    name: 'Frontend',
    summary: 'Responsive, component-driven web interfaces designed to adapt smoothly across screen sizes.',
    items: [
      { name: 'React.js', note: 'Reusable components, navigation menus, forms, and account settings across web apps.' },
      { name: 'HTML5', note: 'Semantic, accessible document structure for modern web interfaces.' },
      { name: 'CSS3', note: 'Custom properties, Grid, Flexbox, and polished interface layouts.' },
      { name: 'Responsive Web Design', note: 'Adaptive layouts tested across desktop, tablet, and mobile viewports.' },
    ],
  },
  {
    id: 'databases',
    index: '04',
    name: 'Databases & Tools',
    summary: 'Relational storage and day-to-day tools for version control, API verification, and defect tracking.',
    items: [
      { name: 'MySQL', note: 'Relational database design, SQL querying, and backend CRUD integration.' },
      { name: 'Git', note: 'Branching discipline, clean commits, and versioned collaboration.' },
      { name: 'GitHub', note: 'Repository hosting, project documentation, and code management.' },
      { name: 'Postman', note: 'REST endpoint testing, payload inspection, and integration debugging.' },
      { name: 'VS Code', note: 'Primary workspace for Python, React.js, API, and ML development.' },
      { name: 'Excel', note: 'Structured defect logging with reproduction steps and expected vs. actual results.' },
    ],
  },
  {
    id: 'testing',
    index: '05',
    name: 'Testing & Fundamentals',
    summary: 'Quality verification and computer science foundations guiding dependable software.',
    items: [
      { name: 'API Testing', note: 'Validating REST endpoints, authentication flows, and error responses.' },
      { name: 'Regression Testing', note: 'Retesting login, OTP, PIN, role access, and order workflows after fixes.' },
      { name: 'Debugging', note: 'Tracing UI, integration, and authentication issues across web and mobile flows.' },
      { name: 'OOP', note: 'Encapsulation, modular structure, and maintainable object-oriented design.' },
      { name: 'DBMS', note: 'Normalization, constraints, relational schemas, and data integrity.' },
      { name: 'Data Structures & Algorithms', note: 'Structured problem solving and core algorithmic reasoning.' },
    ],
  },
  {
    id: 'ml',
    index: '06',
    name: 'Machine Learning',
    summary: 'Practical text classification and supervised learning pipelines built in Python.',
    items: [
      { name: 'Scikit-learn', note: 'Model training, feature pipelines, and per-label accuracy evaluation.' },
      { name: 'Natural Language Processing', note: 'Cleaning, normalizing, and preparing raw text across six toxicity categories.' },
      { name: 'TF-IDF', note: 'Text feature extraction feeding multi-label classification models.' },
      { name: 'Logistic Regression', note: 'Per-category classifiers scoring toxic, obscene, and threatening comments.' },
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
    role: 'Python Full Stack Development Trainee',
    type: 'Professional Training',
    company: 'QSpiders, Wakad',
    location: 'Pune, India',
    summary:
      'Completed intensive professional training in full-stack development, building Python, Django, and DRF modules with responsive interfaces, SQL CRUD workflows, and Postman-verified REST APIs.',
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
  'JavaScript',
  'TypeScript',
  'SQL',
  'React.js',
  'Django',
  'DRF',
  'Flask',
  'REST APIs',
  'JWT Auth',
  'Shiprocket API',
  'MySQL',
  'Scikit-learn',
  'TF-IDF',
  'NLP',
  'Postman',
  'Git',
];
