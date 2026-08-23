/**
 * Helper to build 100% valid live external job search URLs for LinkedIn, Indeed, Google Jobs, and Wellfound.
 * Avoids dead/broken 404 links while ensuring real-world relevancy for candidate role and location.
 */
export function buildJobSearchUrl(source, title, company, location) {
  const cleanTitle = (title || '').trim();
  const cleanLoc = (location || '').replace(/\(.*\)/, '').trim();

  switch ((source || '').toLowerCase()) {
    case 'linkedin':
      return `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(cleanTitle + ' ' + company)}&location=${encodeURIComponent(cleanLoc || 'Remote')}`;
    case 'indeed':
      return `https://www.indeed.com/jobs?q=${encodeURIComponent(cleanTitle + ' ' + company)}&l=${encodeURIComponent(cleanLoc || 'Remote')}`;
    case 'wellfound':
      return `https://wellfound.com/jobs?role=${encodeURIComponent(cleanTitle)}`;
    case 'google jobs':
    case 'glassdoor':
    case 'techcareers':
    default:
      return `https://www.google.com/search?q=${encodeURIComponent(cleanTitle + ' ' + company + ' jobs in ' + (cleanLoc || 'Remote'))}&ibp=htl;jobs`;
  }
}

export const MOCK_JOBS = [
  {
    id: 'job-1',
    title: 'Senior Frontend Engineer (React / TypeScript)',
    company: 'Starlight AI Technologies',
    companyColor: '#6366f1',
    location: 'Remote (US / Worldwide)',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salary: '$140,000 - $175,000 / yr',
    requiredSkills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Redux Toolkit', 'REST APIs'],
    preferredSkills: ['Next.js', 'Tailwind CSS', 'GraphQL', 'Jest', 'Web Performance Optimization'],
    description: 'Build high-performance interactive interfaces for our enterprise generative AI analytics dashboard with React 18, TypeScript, and state management.',
    source: 'LinkedIn',
    postedTime: '1 day ago',
    featured: true
  },
  {
    id: 'job-2',
    title: 'Frontend Platform Developer',
    company: 'CloudScale Systems',
    companyColor: '#06b6d4',
    location: 'San Francisco, CA (Hybrid)',
    type: 'Full-time',
    experienceLevel: 'Mid-Senior',
    salary: '$135,000 - $160,000 / yr',
    requiredSkills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Git', 'Webpack'],
    preferredSkills: ['Micro-frontends', 'Cypress / Playwright E2E Testing', 'Design Systems', 'CI/CD Pipelines'],
    description: 'Join our Design Systems squad to build reusable, accessible web components utilized by over 40 internal product squads.',
    source: 'Indeed',
    postedTime: '2 days ago',
    featured: false
  },
  {
    id: 'job-3',
    title: 'Full Stack Engineer (React + Node.js)',
    company: 'Veloce Logistics Software',
    companyColor: '#10b981',
    location: 'New York, NY (Hybrid)',
    type: 'Full-time',
    experienceLevel: 'Mid-Level',
    salary: '$130,000 - $155,000 / yr',
    requiredSkills: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'JavaScript', 'REST APIs'],
    preferredSkills: ['TypeScript', 'Docker', 'Redis', 'AWS', 'Microservices'],
    description: 'Help develop real-time fleet telematics, dispatch microservices, and reactive web portals for modern supply chain logistics.',
    source: 'LinkedIn',
    postedTime: 'Just now',
    featured: true
  },
  {
    id: 'job-4',
    title: 'Backend Developer (Node.js / Microservices)',
    company: 'Apex Cloud Matrix',
    companyColor: '#8b5cf6',
    location: 'Austin, TX / Remote',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salary: '$145,000 - $180,000 / yr',
    requiredSkills: ['Node.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Docker', 'REST APIs'],
    preferredSkills: ['Redis', 'Kubernetes', 'GraphQL', 'AWS', 'Kafka / Event-Driven Architecture'],
    description: 'Lead backend microservices design, high-concurrency API gateways, and distributed caching strategies.',
    source: 'Indeed',
    postedTime: '3 days ago',
    featured: true
  },
  {
    id: 'job-5',
    title: 'Python / Backend API Developer',
    company: 'FinFlow Global Payments',
    companyColor: '#f59e0b',
    location: 'Remote (Worldwide)',
    type: 'Full-time',
    experienceLevel: 'Mid-Senior',
    salary: '$125,000 - $155,000 / yr',
    requiredSkills: ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'Docker', 'REST APIs', 'Git'],
    preferredSkills: ['Redis', 'Celery', 'AWS', 'PyTest', 'Microservices'],
    description: 'Design and deploy resilient payment gateways, ledger transaction engines, and webhook integrations with FastAPI and PostgreSQL.',
    source: 'LinkedIn',
    postedTime: '1 day ago',
    featured: false
  },
  {
    id: 'job-6',
    title: 'Java / Spring Boot Enterprise Developer',
    company: 'OmniBank Financial Services',
    companyColor: '#ef4444',
    location: 'Chicago, IL (Hybrid)',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salary: '$140,000 - $170,000 / yr',
    requiredSkills: ['Java', 'Spring Boot', 'SQL', 'PostgreSQL', 'REST APIs', 'Git', 'Docker'],
    preferredSkills: ['Microservices', 'Kafka / Event-Driven Architecture', 'Kubernetes', 'AWS', 'JUnit'],
    description: 'Engineer high-throughput transactional backends, core banking APIs, and security compliance microservices using Java 21 and Spring Boot 3.',
    source: 'Indeed',
    postedTime: '2 days ago',
    featured: false
  },
  {
    id: 'job-7',
    title: 'Data Analyst & BI Specialist',
    company: 'MarketPulse Analytics',
    companyColor: '#3b82f6',
    location: 'Atlanta, GA / Remote',
    type: 'Full-time',
    experienceLevel: 'Mid-Level',
    salary: '$95,000 - $125,000 / yr',
    requiredSkills: ['SQL', 'Python', 'Pandas', 'Data Visualization', 'Tableau', 'Excel'],
    preferredSkills: ['Power BI', 'BigQuery / Snowflake', 'Statistics', 'A/B Testing'],
    description: 'Transform complex multi-channel customer datasets into actionable executive BI dashboards and statistical cohort models.',
    source: 'LinkedIn',
    postedTime: '3 days ago',
    featured: false
  },
  {
    id: 'job-8',
    title: 'Data Scientist - Predictive Analytics & NLP',
    company: 'NeuralPulse Health',
    companyColor: '#ec4899',
    location: 'Boston, MA (Hybrid)',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salary: '$150,000 - $185,000 / yr',
    requiredSkills: ['Python', 'Machine Learning', 'SQL', 'PyTorch', 'Scikit-learn', 'Pandas', 'NLP'],
    preferredSkills: ['LLM Fine-tuning / LangChain', 'FastAPI', 'Docker', 'MLOps (MLflow, Kubeflow)', 'Data Visualization'],
    description: 'Build predictive clinical outcome classifiers, transformer-based medical entity extractors, and intelligent doctor assistance pipelines.',
    source: 'LinkedIn',
    postedTime: '4 days ago',
    featured: true
  },
  {
    id: 'job-9',
    title: 'AI / ML Engineer',
    company: 'Synthetix Robotics',
    companyColor: '#f59e0b',
    location: 'Remote',
    type: 'Full-time',
    experienceLevel: 'Mid-Senior',
    salary: '$145,000 - $180,000 / yr',
    requiredSkills: ['Python', 'Machine Learning', 'TensorFlow', 'PyTorch', 'FastAPI', 'Docker', 'SQL'],
    preferredSkills: ['MLOps (MLflow, Kubeflow)', 'Vector Databases (Pinecone, Chroma)', 'Computer Vision', 'Git'],
    description: 'Deploy real-time edge inference pipelines, optimize embedding models, and maintain our high-performance GPU cluster infrastructure.',
    source: 'Indeed',
    postedTime: '1 day ago',
    featured: true
  },
  {
    id: 'job-10',
    title: 'QA Automation & Test Engineer',
    company: 'HyperQuality Labs',
    companyColor: '#14b8a6',
    location: 'Remote (US / Canada)',
    type: 'Full-time',
    experienceLevel: 'Mid-Level',
    salary: '$105,000 - $130,000 / yr',
    requiredSkills: ['JavaScript', 'TypeScript', 'Cypress / Playwright E2E Testing', 'Jest', 'Git', 'REST APIs'],
    preferredSkills: ['Selenium', 'CI/CD Pipelines', 'Docker', 'Performance Testing (k6)'],
    description: 'Architect automated end-to-end testing suites, regression pipelines, and test coverage gates for our cloud SaaS platform.',
    source: 'Indeed',
    postedTime: 'Just now',
    featured: false
  },
  {
    id: 'job-11',
    title: 'Software Developer (General & Cloud Systems)',
    company: 'Nexus Infotech Solutions',
    companyColor: '#6366f1',
    location: 'Seattle, WA (Hybrid)',
    type: 'Full-time',
    experienceLevel: 'Mid-Level',
    salary: '$120,000 - $145,000 / yr',
    requiredSkills: ['JavaScript', 'Python', 'Git', 'REST APIs', 'SQL', 'Docker'],
    preferredSkills: ['AWS', 'TypeScript', 'CI/CD Pipelines', 'Automated Testing'],
    description: 'Join a cross-functional squad building core cloud services, developer tooling, and automated deployment infrastructure.',
    source: 'LinkedIn',
    postedTime: '2 days ago',
    featured: false
  },
  {
    id: 'job-12',
    title: 'UI/UX & React Frontend Developer',
    company: 'HyperCraft Studio',
    companyColor: '#06b6d4',
    location: 'Remote (Worldwide)',
    type: 'Contract / Full-time',
    experienceLevel: 'Mid-Level',
    salary: '$110,000 - $135,000 / yr',
    requiredSkills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git'],
    preferredSkills: ['Figma', 'Web Accessibility (WCAG / a11y)', 'TypeScript', 'Next.js'],
    description: 'Translate polished Figma design tokens into reactive, pixel-perfect frontend experiences with buttery smooth animations.',
    source: 'Wellfound',
    postedTime: 'Just now',
    featured: false
  },
  {
    id: 'job-13',
    title: 'DevOps & Cloud Infrastructure Engineer',
    company: 'TerraScale Cloud Systems',
    companyColor: '#10b981',
    location: 'Austin, TX / Remote',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salary: '$150,000 - $185,000 / yr',
    requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD Pipelines', 'Git', 'Linux'],
    preferredSkills: ['Terraform', 'Python', 'Prometheus / Grafana', 'PostgreSQL'],
    description: 'Manage zero-downtime Kubernetes deployments, multi-region AWS cloud architectures, and GitOps CI/CD release pipelines.',
    source: 'LinkedIn',
    postedTime: '1 day ago',
    featured: true
  },
  {
    id: 'job-14',
    title: 'Technical Product Manager (B2B SaaS)',
    company: 'FlowMetrics Analytics',
    companyColor: '#3b82f6',
    location: 'Seattle, WA / Remote',
    type: 'Full-time',
    experienceLevel: 'Senior',
    salary: '$140,000 - $170,000 / yr',
    requiredSkills: ['Product Strategy', 'Agile / Scrum', 'Roadmapping', 'User Research', 'A/B Testing', 'SQL', 'Jira'],
    preferredSkills: ['Product-Led Growth (PLG)', 'Data Analytics', 'Wireframing', 'Market Research'],
    description: 'Define product vision and drive sprint cycles for our core user attribution engine and telemetry analytics suite.',
    source: 'LinkedIn',
    postedTime: '5 days ago',
    featured: false
  },
  {
    id: 'job-15',
    title: 'Junior Full Stack Web Developer',
    company: 'BrightPath Digital',
    companyColor: '#8b5cf6',
    location: 'Remote (US / India)',
    type: 'Full-time',
    experienceLevel: 'Junior / Entry',
    salary: '$75,000 - $95,000 / yr',
    requiredSkills: ['JavaScript', 'HTML5', 'CSS3', 'React', 'Git', 'REST APIs'],
    preferredSkills: ['Node.js', 'Tailwind CSS', 'SQL', 'TypeScript'],
    description: 'Great entry-level opportunity for passionate developers to build customer portals, fix UI tickets, and learn modern full-stack development.',
    source: 'Indeed',
    postedTime: 'Just now',
    featured: false
  },
  {
    id: 'job-16',
    title: 'Data Engineer (Big Data & ETL Pipelines)',
    company: 'DataStream Technologies',
    companyColor: '#f59e0b',
    location: 'Denver, CO (Hybrid)',
    type: 'Full-time',
    experienceLevel: 'Mid-Senior',
    salary: '$135,000 - $165,000 / yr',
    requiredSkills: ['Python', 'SQL', 'PostgreSQL', 'Docker', 'Git', 'BigQuery / Snowflake'],
    preferredSkills: ['Apache Spark', 'Airflow', 'Kafka / Event-Driven Architecture', 'AWS'],
    description: 'Build automated data pipelines, schema migrations, and real-time streaming ETL workflows connecting to data warehouses.',
    source: 'LinkedIn',
    postedTime: '2 days ago',
    featured: false
  }
].map(job => ({
  ...job,
  applyUrl: buildJobSearchUrl(job.source, job.title, job.company, job.location)
}));
