/**
 * PORTFOLIO DATA
 * Updated from Suraj Kumar Pandey's latest PeopleSoft Technical Developer resume.
 */

export interface SkillItem {
  name: string;
  level: number;
  icon: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  longDescription: string;
  image?: string;
  technologies: string[];
  category: string;
  featured: boolean;
  demoUrl?: string;
  githubUrl?: string;
  year: string;
  color: string;
}

export interface ExperienceItem {
  id: number;
  company: string;
  logo?: string;
  position: string;
  location: string;
  type: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements?: string[];
}

export interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  score: string;
  description: string;
  achievements: string[];
}

export const personalInfo = {
  name: "Suraj Kumar Pandey",
  title: "PeopleSoft Technical Developer | Python & AI",
  tagline:
    "Customizing PeopleSoft ERP, Application Engine & Fluid Pages while building scalable software.",
  email: "suraj.pandey01237@gmail.com",
  phone: "+91-8601633813",
  location: "Lucknow, Uttar Pradesh, India",
  avatar: "/images/p1.jpg",

  bio: {
    short:
      "PeopleSoft Technical Developer at SRDT Pvt. Ltd. supporting ERP applications for SRMU, SRMCEM, and TIET, with experience in Python, Django, and applied AI.",
    long:
      "Software Engineer with experience in PeopleSoft ERP technical support and development at SRDT Pvt. Ltd., supporting ERP applications for educational institutions including SRMU, SRMCEM, and Thapar Institute of Engineering & Technology (TIET). Experienced in customizing delivered PeopleSoft functionality to meet user requirements, developing Application Engine (AE) processes and Fluid Pages, writing PeopleCode, and optimizing SQL queries, alongside a strong foundation in Python, Django, and applied AI.",
  },

  resume: "/resume/Suraj_Pandey_resume.pdf",

  social: {
    github: "https://github.com/SurajPandey9",
    linkedin: "https://www.linkedin.com/in/suraj-pandey-80683023b/",
    portfolio: "https://portfolio-xi-lake-58.vercel.app/",
  },
};

export const skills: SkillCategory[] = [
  {
    category: "PeopleSoft & ERP",
    items: [
      { name: "PeopleCode", level: 90, icon: "🧩" },
      { name: "Application Engine (AE)", level: 88, icon: "⚙️" },
      { name: "Fluid Pages", level: 86, icon: "📱" },
      { name: "Delivered Logic Customization", level: 88, icon: "🔧" },
      { name: "ERP Technical Support", level: 90, icon: "🏢" },
      { name: "SQL & Query Optimization", level: 87, icon: "🗄️" },
    ],
  },
  {
    category: "Development & Core Languages",
    items: [
      { name: "SQL", level: 88, icon: "🗄️" },
      { name: "Python", level: 88, icon: "🐍" },
      { name: "Django", level: 85, icon: "🟢" },
      { name: "JavaScript", level: 76, icon: "⚡" },
      { name: "HTML5 & CSS3", level: 85, icon: "🌐" },
      { name: "Debugging & Requirement Analysis", level: 88, icon: "🔍" },
    ],
  },
  {
    category: "Databases, Tools & Platforms",
    items: [
      { name: "PostgreSQL", level: 82, icon: "🐘" },
      { name: "SQLite", level: 85, icon: "📦" },
      { name: "Git / GitHub", level: 88, icon: "📦" },
      { name: "Docker", level: 78, icon: "🐳" },
      { name: "Linux", level: 84, icon: "🐧" },
      { name: "Application Enhancement", level: 86, icon: "🚀" },
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      { name: "PyTorch & Scikit-Learn", level: 80, icon: "🔥" },
      { name: "NumPy & Librosa", level: 82, icon: "🔢" },
      { name: "Data Preprocessing", level: 86, icon: "🧹" },
      { name: "Anomaly Detection", level: 82, icon: "🎯" },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Campus ERP Fluid Pages & Logic Customization",
    subtitle: "fluid pages → delivered logic customization",
    description:
      "Customized delivered PeopleSoft functionality and built user-facing Fluid Pages for SRMU, SRMCEM, and TIET.",
    longDescription:
      "Delivered PeopleSoft ERP enhancements at SRDT Pvt. Ltd. for educational institutions including SRMU, SRMCEM, and Thapar Institute of Engineering & Technology (TIET). Created and modified Fluid Pages to improve user-facing workflows, customized delivered PeopleSoft logic, and wrote/debugged PeopleCode to meet institution-specific business requirements.",
    image: "/images/projects/campus-erp-fluid.svg",
    technologies: [
      "PeopleSoft",
      "PeopleCode",
      "Fluid Pages",
      "Delivered Customization",
      "SQL",
    ],
    category: "PeopleSoft ERP",
    featured: true,
    year: "2026",
    color: "#00FFFF",
  },
  {
    id: 2,
    title: "Application Engine Batch Processes & SQL Tuning",
    subtitle: "application engine → sql query optimization",
    description:
      "Developed Application Engine (AE) processes and optimized SQL queries for high-efficiency ERP operations.",
    longDescription:
      "Built and enhanced PeopleSoft Application Engine (AE) batch processes supporting core institutional ERP operations across SRMU, SRMCEM, and TIET. Analyzed complex SQL queries, resolved performance bottlenecks, and troubleshot production ERP issues to keep campus operations reliable.",
    image: "/images/projects/ae-batch-sql.svg",
    technologies: [
      "PeopleSoft",
      "Application Engine (AE)",
      "PeopleCode",
      "SQL Query Optimization",
      "ERP Support",
    ],
    category: "PeopleSoft ERP",
    featured: true,
    year: "2026",
    color: "#38BDF8",
  },
  {
    id: 3,
    title: "Underwater Domain Awareness",
    subtitle: "audio pipeline → anomaly detection & classification",
    description:
      "AI model to detect anomalies in audio files and classify them into distinct categories.",
    longDescription:
      "Internship project focused on building an end-to-end audio anomaly detection and classification system. Implemented data preprocessing, automated data pipelines, audio feature extraction with Librosa, and deep learning model training with PyTorch and Scikit-Learn.",
    image: "/images/projects/underwater-awareness.svg",
    technologies: [
      "Python",
      "PyTorch",
      "Scikit-Learn",
      "Librosa",
      "NumPy",
      "Data Preprocessing",
    ],
    category: "AI & ML",
    featured: false,
    year: "2025",
    color: "#00FFFF",
  },
  {
    id: 4,
    title: "Personal Finance Tracker",
    subtitle: "django + fastapi → real-time expense reports",
    description:
      "Web application to track daily expenditures and income with real-time report generation using Django and FastAPI.",
    longDescription:
      "Full-stack personal finance web application built to track daily expenditures and income with real-time report generation using Django and FastAPI. Integrated SMTP for automated email services and leveraged Redis caching to eliminate slow response times.",
    image: "/images/projects/p2.png",
    technologies: [
      "Python",
      "Django",
      "FastAPI",
      "Redis",
      "SMTP",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    category: "Full Stack",
    featured: false,
    demoUrl: "https://personal-finance-tracker-bnm1.onrender.com",
    githubUrl: "https://github.com/SurajPandey9/financial-tracker",
    year: "2025",
    color: "#0099FF",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 1,
    company: "SRDT Pvt. Ltd.",
    position: "Software Engineer Trainee – PeopleSoft Technical Developer",
    location: "Lucknow, Uttar Pradesh",
    type: "Full-time",
    startDate: "2026-02",
    endDate: null,
    current: true,
    description:
      "Providing PeopleSoft ERP technical support and development for educational institutions including SRMU, SRMCEM, and Thapar Institute of Engineering & Technology (TIET).",
    responsibilities: [
      "Provide technical support and development for PeopleSoft ERP applications used by SRMU, SRMCEM, and Thapar Institute of Engineering & Technology (TIET).",
      "Customize delivered PeopleSoft logic and functionality to meet institution-specific user and business requirements.",
      "Develop and enhance Application Engine (AE) processes to support ERP business operations.",
      "Create and modify Fluid Pages to improve user-facing ERP functionality.",
      "Write, debug, and maintain PeopleCode to implement application business logic.",
      "Analyze and optimize SQL queries to improve database efficiency and application performance.",
      "Troubleshoot technical issues and support resolution of ERP application problems.",
    ],
    technologies: [
      "PeopleSoft",
      "PeopleCode",
      "Application Engine (AE)",
      "Fluid Pages",
      "SQL",
      "ERP Support",
    ],
  },
  {
    id: 2,
    company: "Nitrodynamics Aerospace and Defense Pvt. Ltd.",
    logo: "/images/companies/Asset 1.png",
    position: "Software Engineering Trainee",
    location: "IIT Kanpur, Uttar Pradesh",
    type: "Trainee",
    startDate: "2025-11",
    endDate: "2025-12",
    current: false,
    description:
      "Transitioned from intern to Software Engineering Trainee, contributing to backend pipelines, model workflows, and clean-code engineering practices.",
    responsibilities: [
      "Built and optimized Python services and data processing workflows.",
      "Worked with Docker, PostgreSQL, and Linux environments to support reliable deployments.",
      "Integrated ML classification and anomaly detection workflows into internal tools.",
    ],
    technologies: ["Python", "Django", "PyTorch", "Docker", "PostgreSQL", "Linux"],
    achievements: ["Promoted from Software Engineering Intern to Trainee"],
  },
  {
    id: 3,
    company: "Nitrodynamics Aerospace and Defense Pvt. Ltd.",
    logo: "/images/companies/Asset 1.png",
    position: "Software Engineering Intern",
    location: "IIT Kanpur, Uttar Pradesh",
    type: "Internship",
    startDate: "2025-04",
    endDate: "2025-10",
    current: false,
    description:
      "Prepared training datasets, addressed data imbalance challenges, and contributed to model fine-tuning in an agile team.",
    responsibilities: [
      "Prepared and collected training datasets for data preprocessing and model development.",
      "Collaborated with a team of five developers to address data imbalance challenges.",
      "Contributed to model fine-tuning, increasing model coverage from 65% to 80%.",
      "Participated in daily stand-ups and code reviews, following clean-code practices.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Scikit-Learn",
      "Librosa",
      "NumPy",
      "Git",
    ],
    achievements: [
      "Increased model coverage from 65% to 80% through fine-tuning and data balancing",
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: 1,
    institution: "Kanpur Institute of Technology",
    degree: "B.Tech – Computer Science & Engineering",
    field: "Computer Science & Engineering",
    location: "Kanpur Nagar, UP",
    startDate: "2022-08",
    endDate: "2025-07",
    score: "CGPA: 7.8",
    description:
      "Focused on software engineering, database systems, and applied artificial intelligence and machine learning.",
    achievements: ["First Division with Distinction"],
  },
  {
    id: 2,
    institution: "Government Polytechnic Rajgarh",
    degree: "Diploma – Computer Science & Engineering",
    field: "Computer Science & Engineering",
    location: "Mirzapur, UP",
    startDate: "2019-08",
    endDate: "2022-06",
    score: "Percentage: 76%",
    description:
      "Built a strong foundation in programming, algorithms, and web development.",
    achievements: ["First Division with Distinction"],
  },
];
