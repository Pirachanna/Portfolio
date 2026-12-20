export type TechIconKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'python'
  | 'react'
  | 'bootstrap'
  | 'mongodb'
  | 'django'
  | 'mysql';

export type ProjectTechIconKey =
  | TechIconKey
  | 'tkinter'
  | 'pyinstaller'
  | 'flutter'
  | 'dart'
  | 'kotlin'
  | 'android'
  | 'overlay';

export interface AdditionalProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: 'desktop' | 'android';
  accent: 'sky-violet' | 'teal-amber';
  techStack: { name: string; icon: ProjectTechIconKey }[];
}

export interface TechnicalSkill {
  name: string;
  level: number;
  icon: TechIconKey;
}

export interface ProfessionalSkill {
  name: string;
  level: number;
}

export interface ServiceItem {
  id: string;
  icon: 'server' | 'code' | 'database';
  title: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  href: string;
  title: string;
  icon: 'linkedin' | 'github' | 'whatsapp';
}

export const SITE_BRAND = 'Portfolio';
const ASSET_BASE = import.meta.env.BASE_URL;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skill', label: 'Skill' },
  { id: 'portfolio', label: 'Projects' },
] as const;

export const CONTACT_NAV_ITEM = { id: 'contact', label: 'Contact' } as const;

export const HERO_CONTENT = {
  greeting: "Hello, It's Me",
  name: 'PIRACHANNA MA SU',
  rolePrefix: "And I'm a ",
  roles: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer'],
  description:
    'Dedicated Bachelor of Mathematics graduate and aspiring Python Full Stack Developer skilled in building responsive web applications using Django, Flask, and React. Eager to contribute my technical knowledge, problem-solving skills, and passion for continuous learning in a challenging development environment.',
  cvLabel: 'Download CV',
  cvHref: `${ASSET_BASE}assets/Pirachanna Resume.pdf`,
  cvDownloadName: 'Pirachanna Resume',
  portraitSrc: `${ASSET_BASE}assets/pic.webp`,
  portraitAlt: 'Pirachanna Ma Su - Full Stack Developer Profile',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pirachannasundar',
    title: 'LinkedIn',
    icon: 'linkedin',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/Pirachanna',
    title: 'GitHub',
    icon: 'github',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/919843414019?text=Hi%2C%20I%20visited%20your%20portfolio!',
    title: 'Chat on WhatsApp',
    icon: 'whatsapp',
  },
];

export const ABOUT_CONTENT = {
  headingStart: 'About ',
  headingAccent: 'Me',
  role: 'Python Full Stack Developer!',
  description:
    'Aspiring Python Full Stack Developer with hands-on experience in Django, Flask, and React. Familiar with building RESTful APIs, working with databases like PostgreSQL and MongoDB, and deploying apps using Docker and AWS. Eager to learn, grow, and contribute to real-world projects with strong problem-solving skills.',
  portraitSrc: `${ASSET_BASE}assets/pic.webp`,
  portraitAlt: 'Pirachanna Ma Su - Full Stack Developer Profile',
};

export const SERVICES_HEADING = {
  start: 'My ',
  accent: 'Services',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'backend',
    icon: 'server',
    title: 'Backend Development',
    items: [
      'Custom API Development using Django/Flask/FastAPI.',
      'Business logic implementation and performance optimization.',
      'Integration with third-party APIs and services.',
      'Data validation and serialization.',
    ],
  },
  {
    id: 'frontend',
    icon: 'code',
    title: 'Frontend Development',
    items: [
      'Responsive UI development using React.js.',
      'Integration with backend APIs.',
      'Dynamic data visualization (charts, dashboards).',
      'Mobile-friendly & cross-browser compatibility.',
    ],
  },
  {
    id: 'database',
    icon: 'database',
    title: 'Database Design & Management',
    items: [
      'Relational databases: PostgreSQL, MySQL, SQLite.',
      'NoSQL databases: MongoDB, Redis.',
      'Database schema design and normalization',
      'ORM integration (Django ORM, SQLAlchemy).',
    ],
  },
];

export const SKILLS_CONTENT = {
  headingStart: 'My ',
  headingAccent: 'Skills',
  technicalHeading: 'Technical Skills',
  professionalHeading: 'Professtional Skills',
};

export const TECHNICAL_SKILLS: TechnicalSkill[] = [
  { name: 'HTML5', level: 90, icon: 'html5' },
  { name: 'CSS3', level: 80, icon: 'css3' },
  { name: 'ADV.JAVASCRIPT', level: 60, icon: 'javascript' },
  { name: 'PYTHON', level: 55, icon: 'python' },
  { name: 'REACT JS', level: 75, icon: 'react' },
  { name: 'BOOTSTRAP', level: 65, icon: 'bootstrap' },
  { name: 'MongoDB', level: 80, icon: 'mongodb' },
  { name: 'DJANGO', level: 55, icon: 'django' },
  { name: 'MY SQL', level: 80, icon: 'mysql' },
];

export const PROFESSIONAL_SKILLS: ProfessionalSkill[] = [
  { name: 'Creativity', level: 90 },
  { name: 'Communication', level: 65 },
  { name: 'Problem Solving', level: 75 },
  { name: 'Teamwork', level: 85 },
];

export const PORTFOLIO_CONTENT = {
  headingStart: 'Featured ',
  headingAccent: 'Project',
  featured: {
    titleStart: 'Portfolio ',
    titleAccent: 'Website',
    description:
      'A portfolio website built from scratch using React (frontend), Django (backend), and MongoDB as the database.',
    stackLabelStart: 'Tech ',
    stackLabelAccent: 'Stack:',
    techStack: [
      { name: 'React', icon: 'react' as TechIconKey },
      { name: 'Django', icon: 'django' as TechIconKey },
      { name: 'MongoDB', icon: 'mongodb' as TechIconKey },
      { name: 'Python', icon: 'python' as TechIconKey },
      { name: 'HTML5', icon: 'html5' as TechIconKey },
      { name: 'CSS3', icon: 'css3' as TechIconKey },
    ],
    links: [
      {
        label: 'View Frontend Code',
        href: 'https://github.com/Pirachanna/Portfolio',
      },
      {
        label: 'View Backend Code',
        href: 'https://github.com/Pirachanna/Portfolio-backend',
      },
    ],
    showcaseImage: `${ASSET_BASE}src/assets/images/hero_laptop_immersive_1797624144026.jpg`,
    showcaseAlt: 'Portfolio Website showcase preview',
  },
  comingSoon: {
    titleStart: 'More Projects ',
    titleAccent: 'Coming Soon!',
    description:
      "I'm currently working on new projects to build my skills and expand my portfolio. Stay tuned!",
    backdropImage: `${ASSET_BASE}src/assets/images/dark_upcoming_visual_1797613061647.jpg`,
    backdropAlt: 'Upcoming projects architectural backdrop',
  },
  additionalProjects: [
    {
      id: 'rank-percentile-gui',
      title: 'Rank-Based Percentile GUI Calculator',
      category: 'Desktop Application',
      description:
        'A dark-themed desktop calculator built with Python and Tkinter to compute rank-based percentiles, packaged as a standalone executable using PyInstaller.',
      icon: 'desktop',
      accent: 'sky-violet',
      techStack: [
        { name: 'Python', icon: 'python' },
        { name: 'Tkinter', icon: 'tkinter' },
        { name: 'PyInstaller', icon: 'pyinstaller' },
      ],
    },
    {
      id: 'screen-dimmer-android',
      title: 'Screen Dimmer – Android Application',
      category: 'Android Application',
      description:
        'An Android overlay app that dims screen brightness from 0% to 100% beyond system limits using a customizable background service for low-light viewing.',
      icon: 'android',
      accent: 'teal-amber',
      techStack: [
        { name: 'Flutter', icon: 'flutter' },
        { name: 'Dart', icon: 'dart' },
        { name: 'Kotlin', icon: 'kotlin' },
        { name: 'Android SDK', icon: 'android' },
        { name: 'Android Overlay Service', icon: 'overlay' },
      ],
    },
  ] satisfies AdditionalProjectItem[],
};

export const CONTACT_CONTENT = {
  headingStart: 'Contact ',
  headingAccent: 'Me!',
  endpoint: 'https://portfolio-taf6.onrender.com/api/contact/',
  placeholders: {
    name: 'Full Name',
    email: 'Email Address',
    number: 'Mobile Number',
    subject: 'Email Subject',
    message: 'Your Message',
  },
  submitLabel: 'Send Message',
  submittingLabel: 'Sending...',
  messages: {
    success: 'Message sent successfully!',
    failed: 'Failed to send message.',
    invalidEmail: 'Please enter a valid email address.',
    missingFields: 'Please fill in all required fields.',
  },
};

export const FOOTER_CONTENT = {
  copyright: 'Copyright © Pirachanna | All rights reserved.',
};
