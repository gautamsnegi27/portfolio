export const resumeData = {
  profile: {
    name: 'Gautam Negi',
    title: 'Senior Software Engineer',
    tagline:
      'Architecting scalable Java & Spring Boot backends, event-driven Kafka pipelines, zero-downtime database migrations, and AI-driven engineering workflows.',
    summary:
      'Senior Software Engineer with 8+ years of experience architecting and delivering scalable, secure, high-performance backend systems using Core Java, Spring Boot, event-driven architectures, and cloud platforms (AWS, GCP). Proven track record leading complex initiatives including large-scale database migrations (Cloud Spanner to PostgreSQL, MariaDB), workflow orchestration engines, real-time data pipelines, and warehouse management systems. Early adopter of AI-Driven Development Lifecycle (ADLC) practices using GitHub Copilot, Cursor, Claude Code CLI, and Amazon Kiro.',
    email: 'gautamsnegi27@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/gautamsnegi27',
    githubUrl: 'https://github.com/gautamsnegi27',
    currentCompany: 'JPMC',
  },

  metrics: [
    {
      value: '8+ yrs',
      label: 'Backend & Cloud Architecture',
      detail: 'Core Java, Spring Boot, AWS & GCP',
    },
    {
      value: '99.9%',
      label: 'Workflow Completion Gain',
      detail: 'Pluggable Workflow Orchestration Engine',
    },
    {
      value: '0-Downtime',
      label: 'Spanner → PostgreSQL',
      detail: 'Dual-write real-time migration strategy',
    },
    {
      value: '100K+',
      label: 'Rows Migrated Cleanly',
      detail: 'DB Cursors & Stored Procedures across clients',
    },
  ],

  impactHighlights: [
    {
      id: 'spanner-migration',
      badge: 'Zero-Downtime Migration',
      company: 'Cloud Infrastructure',
      title: 'Cloud Spanner to PostgreSQL Cost-Reduction Migration',
      description:
        'Led a high-stakes primary database migration from Google Cloud Spanner to PostgreSQL, cutting infrastructure costs while preserving strict data integrity and production performance.',
      architecture: [
        'Dual-write synchronization between source and target databases during the live migration window',
        'Zero-downtime cutover with continuous validation and rollback safety',
        'Accelerated design and implementation with AI-assisted ADLC workflows',
      ],
      tags: ['Cloud Spanner', 'PostgreSQL', 'Dual-Write', 'GCP', 'ADLC'],
    },
    {
      id: 'workflow-engine',
      badge: 'Distributed Systems',
      company: 'Platform Engineering',
      title: 'Pluggable Workflow Orchestration Engine & Analytics',
      description:
        'Designed an extensible orchestration engine and built a custom analytics service from scratch—improving workflow completion rates by 99.9% and enabling real-time customer dashboards.',
      architecture: [
        'Event-driven async data processing powered by Apache Kafka',
        'Runtime customer-specific Flyway migrations triggered on entitlement enablement',
        'Metabase integration for interactive self-serve analytics dashboards',
      ],
      tags: ['Spring Boot', 'Apache Kafka', 'Flyway', 'Metabase', 'Microservices'],
    },
    {
      id: 'batch-reconciliation',
      badge: 'High-Scale Integration',
      company: 'Enterprise Systems',
      title: 'Million-Record Compliance Batch Scheduler',
      description:
        'Architected an end-to-end monthly batch scheduler in Spring Boot to reconcile millions of user records against a rate-limited third-party compliance API.',
      architecture: [
        'Cursor-based pagination for memory-efficient MSSQL reads and independently tuned API batching',
        'Resilient Feign Client integration with custom token-auth request interceptors',
        'Environment-driven Spring conditional beans, feature toggles, AWS Secrets Manager & SSM Parameter Store',
      ],
      tags: ['Spring Boot', 'Feign Client', 'AWS Secrets Manager', 'SSM', 'MSSQL'],
    },
  ],

  experiences: [
    {
      id: 'jpmc',
      company: 'JPMC',
      role: 'Senior Software Engineer',
      period: 'Nov 2026 – Present',
      current: true,
      highlights: [
        'Architecting and delivering resilient, high-throughput backend services and enterprise-scale distributed systems.',
        'Collaborating across cross-functional engineering teams to drive reliability, security, and modern development practices.',
      ],
      tags: ['Java', 'Spring Boot', 'Distributed Systems'],
    },
    {
      id: 'epam',
      company: 'EPAM India',
      role: 'Senior Software Engineer',
      period: 'Feb 2025 – Oct 2026',
      current: false,
      highlights: [
        'Led end-to-end design and delivery of scalable backend services, high-volume batch processing, and resilient third-party API integrations.',
        'Drove cloud cost-optimization and zero-downtime database modernization initiatives across distributed persistence layers.',
        'Established environment-driven configuration, secure secrets management, and AI-assisted development (ADLC) workflows across teams.',
      ],
      tags: [
        'Java',
        'Spring Boot',
        'Cloud & AWS',
        'Database Migrations',
        'REST APIs',
        'ADLC',
      ],
    },
    {
      id: 'peoplehum-sse',
      company: 'Peoplehum Technologies (Coviam)',
      role: 'Senior Software Engineer',
      period: 'Jan 2023 – Jan 2025',
      current: false,
      highlights: [
        'Architected core platform services, event-driven data pipelines, and extensible workflow orchestration capabilities.',
        'Led full-lifecycle delivery of scalable SaaS product modules, driving measurable improvements in reliability and user engagement.',
        'Provided production stability leadership and mentored junior engineers and interns on backend best practices.',
      ],
      tags: ['Java', 'Spring Boot', 'Apache Kafka', 'Microservices', 'Mentorship'],
    },
    {
      id: 'peoplehum-se',
      company: 'Peoplehum Technologies (Coviam)',
      role: 'Software Engineer',
      period: 'Dec 2019 – Dec 2022',
      current: false,
      highlights: [
        'Built asynchronous, event-driven backend services supporting real-time communication at scale.',
        'Designed and executed large-scale database migration scripts with a focus on data integrity and minimal downtime.',
      ],
      tags: ['Java', 'Apache Kafka', 'SQL & Migrations', 'Event-Driven'],
    },
    {
      id: 'lt-ase',
      company: 'L&T Technology Services',
      role: 'Associate System Engineer',
      period: 'Oct 2013 – May 2016',
      current: false,
      highlights: [
        'Developed and integrated enterprise Java backend modules to streamline data exchange and reduce manual operational overhead.',
      ],
      tags: ['Core Java', 'JDBC', 'Enterprise Integration'],
    },
  ],

  skillCategories: [
    { id: 'all', label: 'All' },
    { id: 'backend', label: 'Backend & Architecture' },
    { id: 'cloud', label: 'Cloud & DevOps' },
    { id: 'data', label: 'Databases & Streaming' },
    { id: 'adlc', label: 'AI & ADLC' },
  ],

  skills: [
    { name: 'Java & Spring Boot', category: 'backend' },
    { name: 'REST APIs & Microservices', category: 'backend' },
    { name: 'Hibernate / ORM', category: 'backend' },
    { name: 'TDD (JUnit, Mockito)', category: 'backend' },
    { name: 'Swagger / API Documentation', category: 'backend' },
    { name: 'Python', category: 'backend' },
    { name: 'Apache Kafka & Event-Driven Architecture', category: 'data' },
    { name: 'PostgreSQL', category: 'data' },
    { name: 'MySQL & MariaDB', category: 'data' },
    { name: 'MSSQL', category: 'data' },
    { name: 'MongoDB & Redis', category: 'data' },
    { name: 'Elasticsearch & Distributed Systems', category: 'data' },
    { name: 'AWS (Secrets Manager, SSM)', category: 'cloud' },
    { name: 'GCP (Cloud Spanner, Vertex AI Search)', category: 'cloud' },
    { name: 'Docker & Containerisation', category: 'cloud' },
    { name: 'CI/CD (Jenkins, GitHub Actions)', category: 'cloud' },
    { name: 'Git, Maven, Gradle', category: 'cloud' },
    { name: 'Agile / Scrum Methodology', category: 'cloud' },
    { name: 'ADLC (AI-Driven Development Lifecycle)', category: 'adlc' },
    { name: 'GitHub Copilot', category: 'adlc' },
    { name: 'Cursor', category: 'adlc' },
    { name: 'Claude Code CLI', category: 'adlc' },
    { name: 'Amazon Kiro', category: 'adlc' },
  ],

  projects: [
    {
      title: 'Dynamic Portfolio Generator',
      description:
        'Full-stack web application generating dynamic user-specific portfolios with secure login and custom profile pages. Hosted on Heroku with 6K+ views on the demo video.',
      stack: ['Spring Boot', 'MongoDB', 'Angular', 'Heroku'],
      links: [
        { label: 'Backend Repo', url: 'https://bit.ly/dpbackend' },
        { label: 'Frontend Repo', url: 'https://bit.ly/dpfrontend' },
      ],
    },
  ],

  accomplishments: [
    {
      title: 'Codiecon 2020 Hackathon Winner',
      detail:
        'Won top prize at Codiecon 2020 Hackathon (organised by Coviam); integrated the winning chatHum feature into the peopleHum production portal.',
    },
    {
      title: 'Qualified GATE 2019',
      detail: 'Graduate Aptitude Test in Engineering (Computer Science).',
    },
  ],

  certifications: [
    {
      issuer: 'Google Cloud',
      title: 'Create and Maintain Vertex AI Search Data Stores',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering – Computer Science',
      institution: 'Chandigarh Engineering College, Landaran',
      period: '2016 – 2019',
    },
    {
      degree: 'Diploma – Electronics & Communication',
      institution: 'Government Polytechnic, Sonipat',
      period: '2011 – 2013',
    },
  ],
};
