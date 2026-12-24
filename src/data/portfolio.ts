export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'contact';

export interface NavItem {
  label: string;
  href: string;
  id: SectionId;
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

export interface SectionTheme {
  bgFrom: string;
  bgVia: string;
  bgTo: string;
  lightPrimary: string;
  lightSecondary: string;
  accentHex: string;
}

export const SECTION_THEMES: Record<SectionId, SectionTheme> = {
  home: {
    bgFrom: '#0B071B',
    bgVia: '#120C2B',
    bgTo: '#071428',
    lightPrimary: '#8B5CF6',
    lightSecondary: '#22D3EE',
    accentHex: '#A78BFA',
  },
  about: {
    bgFrom: '#080C22',
    bgVia: '#120D30',
    bgTo: '#090918',
    lightPrimary: '#6366F1',
    lightSecondary: '#A855F7',
    accentHex: '#818CF8',
  },
  skills: {
    bgFrom: '#0B0E14',
    bgVia: '#0D1824',
    bgTo: '#0A0D18',
    lightPrimary: '#22D3EE',
    lightSecondary: '#3B82F6',
    accentHex: '#22D3EE',
  },
  projects: {
    bgFrom: '#090B1E',
    bgVia: '#101538',
    bgTo: '#071226',
    lightPrimary: '#3B82F6',
    lightSecondary: '#8B5CF6',
    accentHex: '#60A5FA',
  },
  education: {
    bgFrom: '#0C0A1E',
    bgVia: '#161033',
    bgTo: '#0B0D1A',
    lightPrimary: '#A78BFA',
    lightSecondary: '#38BDF8',
    accentHex: '#C4B5FD',
  },
  contact: {
    bgFrom: '#110722',
    bgVia: '#1A0B36',
    bgTo: '#081326',
    lightPrimary: '#A855F7',
    lightSecondary: '#22D3EE',
    accentHex: '#22D3EE',
  },
};

export const PERSONAL_INFO = {
  name: 'Rakshit Peshne',
  logo: 'RP.',
  availability: 'OPEN TO INTERNSHIP OPPORTUNITIES',
  heroMainHeading: "HEY, I'M RAKSHIT.",
  heroSecondaryHeading: 'I BUILD INTELLIGENT DIGITAL EXPERIENCES.',
  heroSubtitle: 'PYTHON DEVELOPER | AI/ML | DATA SCIENCE',
  heroDescription:
    'Turning complex ideas into intelligent applications through Python, AI and modern technology.',
  location: 'Nagpur, India',
  fullLocation: 'Nagpur, Maharashtra, India',
  email: 'rakshitpeshne@gmail.com',
  phone: '+91 8261055634',
  phoneHref: 'tel:+918261055634',
  linkedin: 'https://linkedin.com/in/rakshit-peshne',
  github: 'https://github.com/Rakshit212',
  resumeUrl: '/Rakshit_Peshne_Resume.pdf',
  resumeFileName: 'Rakshit_Peshne_Resume.pdf',
  portraitImage: '/images/rakshit-3d-portrait.webp',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'EDUCATION', href: '#education', id: 'education' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

export const ABOUT_CONTENT = {
  heading: 'BEYOND THE CODE.',
  lead: 'Computer Science and Engineering undergraduate with hands-on project experience in Python, machine learning, and Generative AI.',
  paragraphs: [
    'Contributed to a privacy-preserving federated learning platform for medical imaging, and built a RAG-based teaching assistant and an interactive ML training platform.',
    'Strong in Python and problem-solving, with a focus on building practical, real-world technical solutions. Seeking an entry-level Software Developer, Data Science, or AI/ML internship.',
  ],
  highlights: [
    'Python Development',
    'Machine Learning',
    'Generative AI & RAG',
    'Data Science',
    'Privacy-Preserving AI',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'PROGRAMMING',
    code: '01',
    subtitle: 'Core languages & querying',
    items: ['Python', 'C', 'SQL'],
  },
  {
    title: 'FRONTEND',
    code: '02',
    subtitle: 'Interactive web UI',
    items: ['React'],
  },
  {
    title: 'LIBRARIES',
    code: '03',
    subtitle: 'Numerical, ML & visual stack',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
  },
  {
    title: 'DATABASE',
    code: '04',
    subtitle: 'Relational storage',
    items: ['MySQL'],
  },
  {
    title: 'TOOLS',
    code: '05',
    subtitle: 'Workflow & BI analytics',
    items: ['Git', 'GitHub', 'Power BI', 'Excel'],
  },
  {
    title: 'CORE CONCEPTS',
    code: '06',
    subtitle: 'Computer science & AI foundations',
    items: ['Data Structures', 'Machine Learning', 'Data Analysis'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'FedMed',
    subtitle:
      'Privacy-Preserving Federated AI Platform for 3D Brain Tumor Segmentation',
    category: 'Federated Learning · Healthcare AI',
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
      'FedMed cross-silo federated learning with TenSEAL homomorphic encryption diagram',
    githubUrl: 'https://github.com/Rakshit212',
  },
  {
    number: '02',
    name: 'RAG-Based AI Teaching Assistant',
    subtitle: 'Searchable Study Material & Context-Aware QA',
    category: 'Generative AI · RAG',
    description:
      'Built an AI teaching assistant that converts lecture content into searchable, interactive study material.',
    highlights: [
      'Applied Retrieval-Augmented Generation to retrieve relevant information from lecture material.',
      'Generated accurate, context-aware answers to student queries.',
    ],
    technologies: ['Python', 'Retrieval-Augmented Generation (RAG)'],
    image: '/images/project-rag.svg',
    imageAlt:
      'RAG-Based AI Teaching Assistant semantic retrieval and answer pipeline diagram',
    githubUrl: 'https://github.com/Rakshit212',
  },
  {
    number: '03',
    name: 'ML Learning Sandbox',
    subtitle: 'Interactive Model Training & Evaluation Platform',
    category: 'Machine Learning · Visualization',
    description:
      'Developed an interactive platform to upload datasets and train machine learning models using multiple Scikit-learn algorithms.',
    highlights: [
      'Enabled multi-algorithm model training workflows directly from uploaded datasets.',
      'Visualized evaluation metrics such as accuracy and confusion matrix with Matplotlib and Seaborn to compare model performance.',
    ],
    technologies: ['Python', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    image: '/images/project-ml-sandbox.svg',
    imageAlt:
      'ML Learning Sandbox model comparison and confusion matrix visualization diagram',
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
    domain: 'Python workflows, data processing & analytics',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Simplilearn',
    domain: 'Generative AI concepts & LLM foundations',
  },
  {
    title: 'Programming in Python',
    issuer: 'HackerRank',
    domain: 'Core Python programming & problem solving',
  },
];

export const INTERESTS: InterestItem[] = [
  {
    number: '01',
    title: 'Data Science',
    description:
      'Extracting meaningful structure from datasets using NumPy, Pandas, Matplotlib, and Power BI.',
  },
  {
    number: '02',
    title: 'Machine Learning',
    description:
      'Training, validating, and comparing predictive models alongside privacy-preserving federated workflows.',
  },
  {
    number: '03',
    title: 'Generative AI',
    description:
      'Building Retrieval-Augmented Generation systems that ground AI outputs in domain documents.',
  },
  {
    number: '04',
    title: 'Backend Development',
    description:
      'Architecting reliable Python logic, SQL data layers, and practical software applications.',
  },
];
