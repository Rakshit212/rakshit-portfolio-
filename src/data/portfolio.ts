export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export interface ProjectItem {
  number: string;
  name: string;
  fullTitle: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export const PERSONAL_INFO = {
  name: 'Rakshit Peshne',
  wordmark: 'RAKSHIT',
  title: 'Python Developer | AI/ML & Data Science Enthusiast',
  heroSubtitle: 'PYTHON DEVELOPER & AI/ML ENTHUSIAST',
  heroHeadingLine1: "HI, I'M",
  heroHeadingLine2: 'RAKSHIT.',
  heroDescription:
    'I build intelligent applications, explore machine learning, and develop practical software solutions that solve real-world problems.',
  location: 'Nagpur, India',
  fullLocation: 'Nagpur, Maharashtra, India',
  email: 'rakshitpeshne@gmail.com',
  phone: '+91 8261055634',
  phoneHref: 'tel:+918261055634',
  linkedin: 'https://linkedin.com/in/rakshit-peshne',
  github: 'https://github.com/Rakshit212',
  careerObjective:
    'Seeking opportunities in Python development, software engineering, AI/ML and Data Science.',
  profileImage: '/images/profile.webp',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    "I'm Rakshit Peshne, a Computer Science and Engineering undergraduate passionate about Python development, artificial intelligence, machine learning and data science.",
    'I enjoy developing practical applications that combine programming, intelligent algorithms and modern technologies. Through my projects, I have gained hands-on experience in privacy-preserving federated learning, Retrieval-Augmented Generation and interactive machine learning platforms.',
    'My goal is to continuously improve my engineering skills and build meaningful software solutions.',
  ],
  highlights: [
    'Privacy-Preserving Federated Learning',
    'Retrieval-Augmented Generation (RAG)',
    'Interactive Machine Learning Systems',
    'Python Engineering & Data Analysis',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    subtitle: 'Core languages & querying',
    items: ['Python', 'C', 'SQL'],
  },
  {
    title: 'Frontend',
    subtitle: 'Modern UI engineering',
    items: ['React'],
  },
  {
    title: 'Libraries & Frameworks',
    subtitle: 'Data & ML ecosystem',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
  },
  {
    title: 'Database',
    subtitle: 'Relational data modeling',
    items: ['MySQL'],
  },
  {
    title: 'Tools',
    subtitle: 'Workflow & analytics',
    items: ['Git', 'GitHub', 'Power BI', 'Excel'],
  },
  {
    title: 'Core Concepts',
    subtitle: 'Foundations & AI paradigms',
    items: [
      'Data Structures',
      'Machine Learning',
      'Data Analysis',
      'Retrieval-Augmented Generation',
      'Federated Learning',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Python Development',
    description:
      'Building practical Python applications, backend logic and automation solutions.',
    focus: 'Clean architecture & problem solving',
  },
  {
    number: '02',
    title: 'Machine Learning',
    description:
      'Developing machine learning workflows using Scikit-learn and data-driven approaches.',
    focus: 'Model training & evaluation',
  },
  {
    number: '03',
    title: 'Data Analysis',
    description:
      'Working with datasets, extracting insights and creating meaningful visualizations.',
    focus: 'Pandas, NumPy, Matplotlib & Power BI',
  },
  {
    number: '04',
    title: 'Generative AI',
    description:
      'Exploring RAG-based systems and intelligent AI applications.',
    focus: 'Context retrieval & NLP workflows',
  },
  {
    number: '05',
    title: 'Frontend Development',
    description:
      'Building responsive interfaces using React and modern frontend technologies.',
    focus: 'Interactive & accessible UI',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'FedMed',
    fullTitle:
      'FedMed — Privacy-Preserving Federated AI Platform for 3D Brain Tumor Segmentation',
    category: 'Privacy-Preserving Healthcare AI',
    description:
      'Contributed to a cross-silo federated learning platform for privacy-preserving healthcare AI focused on 3D brain tumor MRI segmentation. Implemented encryption workflows using TenSEAL and homomorphic encryption concepts for secure model parameter sharing, handling, aggregation and validation.',
    technologies: [
      'Python',
      'Federated Learning',
      'TenSEAL',
      'Homomorphic Encryption',
    ],
    image: '/images/project-fedmed.svg',
    imageAlt:
      'Architecture preview of FedMed cross-silo federated learning with TenSEAL homomorphic encryption',
    githubUrl: 'https://github.com/Rakshit212',
    demoLabel: 'Architecture Preview',
  },
  {
    number: '02',
    name: 'RAG-Based AI Teaching Assistant',
    fullTitle: 'RAG-Based AI Teaching Assistant',
    category: 'Generative AI & NLP',
    description:
      'Built an AI teaching assistant that converts lecture content into searchable and interactive study material. Applied Retrieval-Augmented Generation to retrieve relevant information and generate context-aware answers to student queries.',
    technologies: ['Python', 'Retrieval-Augmented Generation', 'AI', 'NLP'],
    image: '/images/project-rag.svg',
    imageAlt:
      'Pipeline preview of RAG-Based AI Teaching Assistant converting lecture content into contextual answers',
    githubUrl: 'https://github.com/Rakshit212',
    demoLabel: 'Pipeline Preview',
  },
  {
    number: '03',
    name: 'ML Learning Sandbox',
    fullTitle: 'ML Learning Sandbox',
    category: 'Interactive Machine Learning',
    description:
      'Developed an interactive machine learning platform where users can upload datasets and train models using multiple Scikit-learn algorithms. Visualized evaluation metrics, including accuracy and confusion matrices, to compare model performance.',
    technologies: ['Python', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    image: '/images/project-ml-sandbox.svg',
    imageAlt:
      'Dashboard preview of ML Learning Sandbox showing model accuracy comparison and confusion matrix',
    githubUrl: 'https://github.com/Rakshit212',
    demoLabel: 'Evaluation Preview',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    institution:
      'S.B. Jain Institute of Technology, Management and Research, Nagpur',
    period: 'August 2023 – Present',
    status: 'Undergraduate',
  },
  {
    degree: 'HSC — 12th',
    institution: 'Shri Vidyawati Deodiya Junior College, Nagpur',
    period: 'February 2023',
    status: 'Higher Secondary',
  },
  {
    degree: 'SSC — 10th',
    institution: 'Shri Rajendra High School, Nagpur',
    period: 'March 2021',
    status: 'Secondary School',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Science',
    issuer: 'CodeWithHarry',
    focus: 'Data analysis, Python workflows & visualization',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Simplilearn',
    focus: 'Generative AI fundamentals & LLM concepts',
  },
  {
    title: 'Programming in Python',
    issuer: 'HackerRank',
    focus: 'Core Python programming & problem solving',
  },
];
