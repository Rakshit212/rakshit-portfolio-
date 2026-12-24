export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SkillCategory {
  title: string;
  code: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  number: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  stage: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: string;
}

export interface InterestItem {
  number: string;
  title: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: 'Rakshit Peshne',
  brand: 'RAKSHIT PESHNE',
  availability: 'OPEN TO INTERNSHIP OPPORTUNITIES',
  heroGreeting: "HI, I'M RAKSHIT.",
  heroHeading: 'BUILDING INTELLIGENT DIGITAL EXPERIENCES.',
  heroSubtitle: 'PYTHON DEVELOPER | AI/ML ENTHUSIAST',
  heroDescription:
    'Passionate about building intelligent applications, solving real-world problems and transforming ideas into practical software solutions.',
  location: 'Nagpur, Maharashtra, India',
  shortLocation: 'Nagpur, India',
  email: 'rakshitpeshne@gmail.com',
  phone: '+91 8261055634',
  phoneHref: 'tel:+918261055634',
  linkedin: 'https://linkedin.com/in/rakshit-peshne',
  github: 'https://github.com/Rakshit212',
  resumeUrl: '/Rakshit_Peshne_Resume.pdf',
  resumeFileName: 'Rakshit_Peshne_Resume.pdf',
  portraitImage: '/images/rakshit-professional.webp',
  fallbackPortraitImage: '/images/profile.webp',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

export const ABOUT_CONTENT = {
  heading: 'MORE THAN JUST CODE.',
  lead: 'Computer Science and Engineering undergraduate with hands-on experience in Python, machine learning, Generative AI and practical software development.',
  paragraphs: [
    'Contributed to a privacy-preserving federated learning platform for medical imaging, and built a RAG-based teaching assistant alongside an interactive ML training platform.',
    'Strong in Python and problem-solving, with a focus on building practical, real-world technical solutions. Seeking an entry-level Software Developer, Data Science, or AI/ML internship.',
  ],
  highlights: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Science',
    'Python Development',
    'Generative AI',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'PROGRAMMING',
    code: '01',
    subtitle: 'Core languages & relational querying',
    items: ['Python', 'C', 'SQL'],
  },
  {
    title: 'FRONTEND',
    code: '02',
    subtitle: 'Component-driven interfaces',
    items: ['React'],
  },
  {
    title: 'DATA SCIENCE',
    code: '03',
    subtitle: 'Numerical computing, visualization & ML',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
  },
  {
    title: 'DATABASE',
    code: '04',
    subtitle: 'Structured data storage & queries',
    items: ['MySQL'],
  },
  {
    title: 'TOOLS',
    code: '05',
    subtitle: 'Version control & analytical tooling',
    items: ['Git', 'GitHub', 'Power BI', 'Excel'],
  },
  {
    title: 'CORE CONCEPTS',
    code: '06',
    subtitle: 'Algorithmic & analytical foundations',
    items: ['Data Structures', 'Machine Learning', 'Data Analysis'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'FedMed',
    subtitle:
      'Privacy-Preserving Federated AI Platform for 3D Brain Tumor Segmentation',
    category: 'Healthcare AI · Federated Learning',
    description:
      'Contributed to a cross-silo federated learning platform for privacy-preserving healthcare AI focused on 3D brain tumor MRI segmentation.',
    highlights: [
      'Implemented encryption workflows using TenSEAL and homomorphic encryption concepts to enable secure sharing of model parameters.',
      'Worked on encrypted model parameter handling, aggregation, and validation to support privacy-preserving collaborative training.',
    ],
    technologies: [
      'Federated Learning',
      'TenSEAL',
      'Homomorphic Encryption',
      'Python',
    ],
    image: '/images/project-fedmed.svg',
    imageAlt:
      'FedMed cross-silo federated learning and TenSEAL homomorphic encryption architecture',
    githubUrl: 'https://github.com/Rakshit212',
  },
  {
    number: '02',
    name: 'RAG-Based AI Teaching Assistant',
    subtitle: 'Context-Aware Retrieval & Study Companion',
    category: 'Generative AI · NLP',
    description:
      'Converts lecture content into searchable study material and generates context-aware answers to student queries.',
    highlights: [
      'Built an AI teaching assistant that converts lecture content into searchable, interactive study material.',
      'Applied Retrieval-Augmented Generation to retrieve relevant information and generate context-aware answers.',
    ],
    technologies: ['Python', 'Retrieval-Augmented Generation (RAG)'],
    image: '/images/project-rag.svg',
    imageAlt:
      'RAG-Based AI Teaching Assistant pipeline transforming lecture content into contextual answers',
    githubUrl: 'https://github.com/Rakshit212',
  },
  {
    number: '03',
    name: 'ML Learning Sandbox',
    subtitle: 'Interactive Model Training & Evaluation Workbench',
    category: 'Machine Learning · Data Visualization',
    description:
      'Interactive machine learning platform for dataset uploads, model training and performance visualization.',
    highlights: [
      'Developed an interactive platform to upload datasets and train machine learning models using multiple Scikit-learn algorithms.',
      'Visualized evaluation metrics such as accuracy and confusion matrix with Matplotlib and Seaborn to compare model performance.',
    ],
    technologies: ['Python', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    image: '/images/project-ml-sandbox.svg',
    imageAlt:
      'ML Learning Sandbox dashboard comparing model accuracy and confusion matrices',
    githubUrl: 'https://github.com/Rakshit212',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    institution:
      'S.B. Jain Institute of Technology, Management and Research, Nagpur',
    period: 'August 2023 – Present',
    stage: 'Undergraduate',
  },
  {
    degree: 'Higher Secondary Certificate (HSC – 12th)',
    institution: 'Shri Vidyawati Deodiya Junior College, Nagpur',
    period: 'February 2023',
    stage: 'Higher Secondary',
  },
  {
    degree: 'Secondary School Certificate (SSC – 10th)',
    institution: 'Shri Rajendra High School, Nagpur',
    period: 'March 2021',
    stage: 'Secondary School',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Science',
    issuer: 'CodeWithHarry',
    domain: 'Python, data workflows & exploratory analysis',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Simplilearn',
    domain: 'Generative AI concepts & applications',
  },
  {
    title: 'Programming in Python',
    issuer: 'HackerRank',
    domain: 'Core Python syntax & problem solving',
  },
];

export const PROFESSIONAL_INTERESTS: InterestItem[] = [
  {
    number: '01',
    title: 'Data Science',
    description:
      'Exploring structured datasets, cleaning pipelines, and visual storytelling with NumPy, Pandas, Matplotlib, and Power BI.',
  },
  {
    number: '02',
    title: 'Machine Learning',
    description:
      'Designing and evaluating predictive workflows using Scikit-learn, feature engineering, and privacy-preserving federated training.',
  },
  {
    number: '03',
    title: 'Generative AI',
    description:
      'Building Retrieval-Augmented Generation pipelines that ground responses in real domain knowledge and lecture material.',
  },
  {
    number: '04',
    title: 'Backend Development',
    description:
      'Writing modular Python logic, SQL data models, and dependable software architecture that powers intelligent applications.',
  },
];
