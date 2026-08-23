export const PRESET_RESUMES = [
  {
    id: 'frontend-dev',
    role: 'Frontend Engineer',
    name: 'Alex Morgan',
    title: 'Senior Frontend Engineer (React / TypeScript)',
    summary: 'Frontend Engineer with 4+ years of experience building modern single-page applications using React, TypeScript, Redux, and Tailwind CSS. Passionate about UI performance and responsive design.',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Redux Toolkit', 'Tailwind CSS', 'Next.js', 'REST APIs', 'Git', 'Webpack', 'Jest'],
    experience: [
      {
        role: 'Frontend Engineer',
        company: 'Vortex Digital',
        period: '2022 - Present',
        bullets: [
          'Worked on customer dashboard using React and Redux Toolkit, improving page load by 28%.',
          'Responsible for creating reusable UI component library used across 6 distinct apps.',
          'Helped the backend team to integrate GraphQL APIs and handle complex client caching.',
          'Handled bug fixes and maintained 85% test coverage using Jest and React Testing Library.'
        ]
      },
      {
        role: 'Junior Web Developer',
        company: 'Apex Code Studio',
        period: '2020 - 2022',
        bullets: [
          'Assisted with developing client websites with React, HTML5, and SASS.',
          'Participated in daily standups and agile sprint reviews.'
        ]
      }
    ],
    education: 'B.S. in Computer Science - University of Tech (2020)',
    certifications: ['Meta Frontend Developer Professional Certificate']
  },
  {
    id: 'fullstack-dev',
    role: 'Full Stack Engineer',
    name: 'Jordan Lee',
    title: 'Full Stack Software Engineer',
    summary: 'Full Stack developer with expertise in Node.js, Express, React, PostgreSQL, and Docker. Experience designing scalable REST APIs and microservices architectures.',
    skills: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'JavaScript', 'TypeScript', 'Docker', 'REST APIs', 'MongoDB', 'AWS', 'Redis', 'Git'],
    experience: [
      {
        role: 'Full Stack Developer',
        company: 'Nexus Cloud Systems',
        period: '2021 - Present',
        bullets: [
          'Architected RESTful microservices in Node.js and TypeScript handling over 2M requests/day.',
          'Spearheaded migration from monolithic database to PostgreSQL with Redis caching layer.',
          'Collaborated with product teams to ship 14 core features within scheduled milestones.'
        ]
      }
    ],
    education: 'B.Tech in Information Technology (2021)',
    certifications: ['AWS Certified Solutions Architect Associate']
  },
  {
    id: 'data-scientist',
    role: 'Data Scientist / AI Engineer',
    name: 'Dr. Priya Sharma',
    title: 'Data Scientist & Machine Learning Specialist',
    summary: 'Data Scientist with 3+ years of industry experience developing predictive ML models, NLP pipelines, and data analytics dashboards using Python, PyTorch, Scikit-learn, and SQL.',
    skills: ['Python', 'Machine Learning', 'PyTorch', 'Scikit-learn', 'SQL', 'Pandas', 'NumPy', 'Data Visualization', 'NLP', 'TensorFlow', 'FastAPI', 'Docker'],
    experience: [
      {
        role: 'Data Scientist',
        company: 'Cognitive Insights AI',
        period: '2022 - Present',
        bullets: [
          'Engineered predictive customer churn classification model boosting retention by 19%.',
          'Trained transformer-based NLP models for automated ticket categorization.',
          'Built real-time interactive analytical dashboards with Streamlit and SQL.'
        ]
      }
    ],
    education: 'M.S. in Data Science (2022)',
    certifications: ['TensorFlow Developer Certificate', 'Deep Learning Specialization']
  },
  {
    id: 'product-manager',
    role: 'Product Manager',
    name: 'Marcus Vance',
    title: 'Technical Product Manager',
    summary: 'Data-driven Product Manager with experience leading cross-functional engineering and design squads to launch SaaS B2B platforms. Skilled in Agile, User Research, and A/B Testing.',
    skills: ['Product Strategy', 'Agile / Scrum', 'Roadmapping', 'User Research', 'A/B Testing', 'SQL', 'Jira', 'Data Analytics', 'Wireframing', 'Figma', 'Market Research'],
    experience: [
      {
        role: 'Product Manager',
        company: 'ScaleGrowth Tech',
        period: '2021 - Present',
        bullets: [
          'Owned product roadmap for core onboarding funnel, increasing conversion by 34%.',
          'Conducted 50+ customer discovery interviews to synthesize product requirement documents (PRDs).'
        ]
      }
    ],
    education: 'B.A. in Economics & Business Administration',
    certifications: ['Certified Scrum Product Owner (CSPO)']
  }
];

export const WEAK_WORDS_CATALOG = [
  {
    weak: 'worked on',
    replacements: ['Architected', 'Engineered', 'Spearheaded', 'Pioneered'],
    explanation: 'Passive phrase that fails to convey your specific role, technical depth, or measurable outcome.'
  },
  {
    weak: 'responsible for',
    replacements: ['Orchestrated', 'Governed', 'Directed', 'Executed'],
    explanation: 'Describes job duty rather than proactive leadership or concrete accomplishments.'
  },
  {
    weak: 'helped',
    replacements: ['Facilitated', 'Accelerated', 'Collaborated to deliver', 'Championed'],
    explanation: 'Diminishes your individual contribution and technical ownership.'
  },
  {
    weak: 'handled',
    replacements: ['Resolved', 'Optimized', 'Administered', 'Managed'],
    explanation: 'Vague term; replace with decisive verb depicting efficiency or resolution.'
  },
  {
    weak: 'assisted with',
    replacements: ['Co-developed', 'Supported deployment of', 'Streamlined'],
    explanation: 'Weak qualifier; focus on the impact of your support.'
  },
  {
    weak: 'participated in',
    replacements: ['Contributed to', 'Co-authored', 'Drove alignment across'],
    explanation: 'Shows passive attendance rather than active technical or strategic contribution.'
  },
  {
    weak: 'made',
    replacements: ['Constructed', 'Formulated', 'Produced', 'Engineered'],
    explanation: 'Overly generic word for professional software and engineering achievements.'
  },
  {
    weak: 'good at',
    replacements: ['Proficient in', 'Expert in', 'Specialized in'],
    explanation: 'Informal tone; use standardized professional proficiency terminology.'
  }
];

export const ROLE_KEYWORD_TAXONOMY = {
  'Frontend Engineer': {
    coreSkills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Next.js', 'Tailwind CSS', 'Redux', 'REST APIs', 'Git'],
    recommendedSkills: ['Web Performance Optimization', 'GraphQL', 'CI/CD Pipelines', 'State Machines (XState)', 'Micro-frontends', 'Cypress / Playwright E2E Testing', 'Web Accessibility (WCAG / a11y)'],
    suitableRoles: ['Senior Frontend Developer', 'Full Stack Engineer (Frontend-leaning)', 'UI/UX Engineer', 'Design Systems Engineer', 'React Specialist']
  },
  'Full Stack Engineer': {
    coreSkills: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'TypeScript', 'Docker', 'REST APIs', 'MongoDB', 'Git'],
    recommendedSkills: ['GraphQL', 'Kubernetes', 'Redis Caching', 'Microservices', 'Kafka / Event-Driven Architecture', 'Cloud Architecture (AWS / GCP)', 'System Design'],
    suitableRoles: ['Senior Full Stack Developer', 'Backend Engineer', 'Software Architect', 'Platform Engineer', 'Tech Lead']
  },
  'Data Scientist': {
    coreSkills: ['Python', 'Machine Learning', 'SQL', 'Scikit-learn', 'Pandas', 'NumPy', 'Data Visualization', 'Deep Learning'],
    recommendedSkills: ['LLM Fine-tuning / LangChain', 'MLOps (MLflow, Kubeflow)', 'Vector Databases (Pinecone, Chroma)', 'BigQuery / Snowflake', 'Feature Engineering', 'Model Deployment via FastAPI / Docker'],
    suitableRoles: ['Senior Data Scientist', 'AI/ML Engineer', 'Applied AI Scientist', 'Data Analytics Manager', 'Machine Learning Specialist']
  },
  'Product Manager': {
    coreSkills: ['Product Strategy', 'Agile / Scrum', 'Roadmapping', 'User Research', 'A/B Testing', 'SQL', 'Jira', 'Data Analytics'],
    recommendedSkills: ['Growth Hacking', 'AI Product Management', 'Product-Led Growth (PLG)', 'Fintech / SaaS Metrics (CAC, LTV, Retention)', 'Customer Journey Mapping'],
    suitableRoles: ['Senior Technical Product Manager', 'Product Lead', 'Director of Product', 'Growth Product Manager', 'AI Product Strategist']
  },
  'General Tech': {
    coreSkills: ['JavaScript', 'Python', 'Git', 'Problem Solving', 'Communication', 'Agile Methodologies'],
    recommendedSkills: ['Cloud Infrastructure (AWS/GCP/Azure)', 'Docker & Containers', 'Automated Testing', 'System Architecture', 'CI/CD Automation'],
    suitableRoles: ['Software Engineer', 'Technical Consultant', 'Solutions Architect', 'Full Stack Developer']
  }
};
