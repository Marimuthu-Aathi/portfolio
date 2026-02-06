
import { Project, Skill, ExperienceItem } from './types';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  url: string;
}

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'NexusSCM – Enterprise Supply Chain Management Platform',
    description: 'An enterprise-grade supply chain management dashboard delivering real-time inventory visibility',
    image: 'src/project1.png',
    tags: ['React', '.NET Core', 'Azure', 'SQL Server', 'Docker', 'Microservices'],
    liveUrl: 'https://project-3-scm.vercel.app/',
    githubUrl: '#',
    featured: true
  },

  {
    id: '2',
    title: 'OmniFlow – Enterprise Workflow & Approval Management System',
    description: 'An enterprise-grade workflow and approval management platform enabling role-based request processing',
    image: 'src/project2.png',
    tags: ['React', 'TypeScript', 'Enterprise UI', 'Workflow Engine', 'Audit & Compliance'],
    liveUrl: 'https://project-4-wf.vercel.app/',
    githubUrl: '#',
    featured: true
  },

  {
    id: '3',
    title: 'HealSecure – Healthcare Admin & Compliance Command Center',
    description: 'An enterprise healthcare administration and compliance platform providing real-time clinical monitoring',
    image: 'src/project3.png',
    tags: ['React', 'TypeScript', 'Healthcare UI', 'Compliance', 'Audit & Security'],
    liveUrl: 'https://project-5-hc.vercel.app/',
    githubUrl: '#',
    featured: true
  },


];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'c1',
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: 'Dec 2023',
    description: 'Validation of ability to design and deploy secure and robust applications on AWS technologies.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    url: '#'
  },
  {
    id: 'c2',
    title: 'Google Cloud Professional Engineer',
    issuer: 'Google Cloud',
    date: 'Aug 2023',
    description: 'Expertise in building and managing scalable, secure, and highly available cloud solutions.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600',
    url: '#'
  },
  {
    id: 'c3',
    title: 'Meta Front-End Developer',
    issuer: 'Meta / Coursera',
    date: 'May 2023',
    description: 'Comprehensive mastery of modern front-end engineering, React ecosystems, and UX principles.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    url: '#'
  }
];

export const SKILLS: Skill[] = [
  /* ================= FRONTEND ================= */
  {
    name: 'Angular',
    icon: 'angular',
    category: 'Frontend',
  },
  {
    name: '.NET Core / C#',
    icon: 'dotnet',
    category: 'Backend',
  },
  {
    name: 'Java',
    icon: 'java',
    category: 'Backend',
  },
  {
    name: 'SQL Server',
    icon: 'sqlserver',
    category: 'Backend',
  },
  {
    name: 'REST APIs',
    icon: 'architecture',
    category: 'Backend',
  },
  {
    name: 'HTML5, CSS3, JavaScript',
    icon: 'react', // reuse generic frontend icon or create html icon later
    category: 'Frontend',
  },
  {
    name: 'React',
    icon: 'react',
    category: 'Frontend',
  },

  /* ================= BACKEND ================= */

  {
    name: 'Microservices',
    icon: 'architecture',
    category: 'Backend',
  },
  {
    name: 'ADO.NET / EF / LINQ',
    icon: 'architecture',
    category: 'Backend',
  },

  {
    name: 'Microsoft Azure',
    icon: 'azure',
    category: 'Backend',
  },
  {
    name: 'Azure App Services',
    icon: 'cloud',
    category: 'Backend',
  },
  {
    name: 'Azure Kubernetes Service (AKS)',
    icon: 'cloud',
    category: 'Backend',
  },
  {
    name: 'Azure Container Registry (ACR)',
    icon: 'cloud',
    category: 'Backend',
  },

  /* ================= TOOLS & TECH ================= */
  {
    name: 'Docker',
    icon: 'docker',
    category: 'Tools & Tech',
  },
  {
    name: 'Git',
    icon: 'git',
    category: 'Tools & Tech',
  },
  {
    name: 'CI / CD',
    icon: 'git',
    category: 'Tools & Tech',
  },
  {
    name: 'Azure DevOps',
    icon: 'cloud',
    category: 'Tools & Tech',
  },
  {
    name: 'SonarQube',
    icon: 'architecture',
    category: 'Tools & Tech',
  },
  {
    name: 'Agile & Scrum',
    icon: 'architecture',
    category: 'Tools & Tech',
  },
  {
    name: 'Jira',
    icon: 'architecture',
    category: 'Tools & Tech',
  },
  {
    name: 'System Design',
    icon: 'architecture',
    category: 'Tools & Tech',
  },
];



export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Maharaja Prithvi Engineering College',
    role: 'Bachelor of Technology – Information Technology',
    period: '2008 – 2012',
    description: [
      'Strong foundation in software engineering, databases, and enterprise application development.',
      'Graduated with CGPA: 7.5 (Affiliated to Anna University, Chennai).'
    ],
    isCert: true
  },
  {
    company: 'Doctors Partner Asia – Chennai, India',
    role: 'Software Developer',
    period: 'May 2013 – Oct 2016',
    description: [
      'Built and maintained Hospital Information Systems (HIS) used in clinical environments.',
      'Developed EMR, billing, appointment scheduling, and HL7 integrations.',
      'Ensured HIPAA-compliant handling of patient data and secure authentication mechanisms.'
    ]
  },
  {
    company: 'Care Data Informatics Pvt Ltd – Chennai, India',
    role: 'Full Stack Developer',
    period: 'Oct 2016 – Aug 2018',
    description: [
      'Developed Laboratory Information Management Systems (LIMS) for diagnostic laboratories.',
      'Implemented multi-tenant, role-based architectures for secure access control.',
      'Integrated lab machines via middleware and optimized SQL Server reporting.',
      'Designed REST APIs for integration with hospital and diagnostic systems.'
    ]
  },
  {
    company: 'Data Software Research Company',
    role: 'Software Engineer',
    period: 'Aug 2018 – Jan 2019',
    description: [
      'Worked on enterprise data-driven applications with a focus on backend services and database workflows.',
      'Developed and maintained .NET-based modules emphasizing performance, scalability, and data integrity.',
      'Collaborated with senior engineers to analyze requirements and implement business logic.'
    ]
  },
  {
    company: 'Aurosys Pvt Ltd',
    role: 'Junior Software Developer',
    period: 'Feb 2019 – May 2019',
    description: [
      'Started professional career developing web-based business applications using C# and ASP.NET.',
      'Assisted in building database-driven modules using SQL Server.',
      'Gained hands-on experience in application development lifecycle, debugging, and production support.'
    ]
  },
  {
    company: 'Pfizer Asia Pte Ltd – Singapore',
    role: 'Senior Full Stack Developer',
    period: 'Jan 2019 – Present',
    description: [
      'Architected and delivered enterprise-grade supply chain platforms supporting global pharmaceutical operations.',
      'Designed and built scalable .NET Core microservices and Angular-based business portals.',
      'Deployed containerized workloads on Azure Kubernetes Service (AKS) using Docker.',
      'Implemented CI/CD pipelines with Azure DevOps and enforced code quality through SonarQube.',
      'Improved API performance by up to 60% while maintaining 99.99% system uptime.'
    ]
  },











];

export const DUMMY_PDF = "data:application/pdf;base64,JVBERi0xLjcKCjEgMCBvYmogICUgZW50cnkgcG9pbnQKPDwKICAvVHlwZSAvQ2F0YWxvZwogIC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKCjIgMCBvYmoKPDwKICAvVHlwZSAvUGFnZXMKICAvS2lkcyBbMyAwIFJdCi2L0NvdW50IDEKPj4KZW5kb2JqCgozIDAgb2JqCjw8CiAgL1R5cGUgL1BhZ2UKICAvUGFyZW50IDIgMCBSCiAgL01lZGlhQm94IFswIDAgNjEyIDc5Ml0KICAvQ29udGVudHMgNCAwIFIKPj4KZW5kb2JqCgo0IDAgb2JqCjw8CiAgL1R5cGUgL1BhZ2UKICAvUGFyZW50IDIgMCBSCiAgL01lZGlhQm94IFswIDAgNjEyIDc5Ml0KICAvQ29udGVudHMgNCAwIFIKPj4KZW5kb2JqCgp4cmVmCjAgNQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTcgMDAwMDAgbiAKMDAwMDAwMDA3MyAwMDAwMCBuIAowMDAwMDAwMTMzIDAwMDAwIG4gCjAwMDAwMDAyMTUgMDAwMDAgbiAKdHJhaWxlcgo8PAogIC9TaXplIDUKICAvUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKMjg1CiUlRU9G";
