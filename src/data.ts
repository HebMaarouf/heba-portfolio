// All portfolio content lives here, so updating the site means editing this file only.

export const profile = {
   name: 'Heba Maarouf',
   title: 'Software Engineer · Frontend Developer',
   location: 'Damascus, Syria',
   availability: 'Currently building enterprise apps at Titan Tech',
   summary:
      'Frontend developer with 3+ years of experience building scalable, high-performance web applications with React and TypeScript. I design reusable component architectures, manage complex state with Redux Toolkit and React Query, and build responsive, accessible interfaces with Material UI. I also build cross-platform mobile apps with Flutter.',
   email: 'hebamohsenmaarouf@gmail.com',
   linkedin: 'https://linkedin.com/in/heba-maarouf',
   github: 'https://github.com/HebMaarouf',
   cv: './Heba_Maarouf_CV.pdf',
};

export type Project = {
   name: string;
   kind: string;
   description: string;
   highlights: string[];
   stack: string[];
   image?: string;
   screenshots?: string[];
   links?: { label: string; href: string }[];
   note?: string;
};

export const projects: Project[] = [
   {
      name: 'nSign',
      kind: 'E-signature platform',
      description:
         'Web platform for preparing documents and collecting electronic signatures across multi-page PDFs.',
      highlights: [
         'Built the core field-placement and signing engine on a normalized coordinate system, so fields land in the same place at any resolution or zoom level.',
         'Implemented Redux-driven drag-and-resize interactions that stay fast on large multi-page documents.',
         'Built a live preview mode so designers can validate the signer experience before publishing a workflow.',
      ],
      stack: ['React', 'TypeScript', 'Redux Toolkit', 'React Query', 'PDF'],
      note: 'Enterprise client project: screenshots are not shown for confidentiality.',
   },
   {
      name: 'Tarasol',
      kind: 'Correspondence management system',
      description:
         'Enterprise platform for creating, routing, approving and signing official correspondence in organizations.',
      highlights: [
         'Developed low-code React/TypeScript modules, reusable components and dynamic forms for custom workflow creation.',
         'Implemented real-time features with SignalR and WebSockets: live updates, push notifications and dynamic content.',
         'Optimized performance with lazy loading and code splitting, with support for multiple UI themes, layouts and full Arabic RTL.',
      ],
      stack: ['React', 'TypeScript', 'MUI', 'Redux Toolkit', 'React Query', 'SignalR', 'i18next'],
      note: 'Enterprise client project: screenshots are not shown for confidentiality.',
   },
   {
      name: 'ArcMate',
      kind: 'Document management & archiving',
      description: 'Document management and archiving system for browsing, viewing and managing large document collections.',
      highlights: [
         'Built React/TypeScript components for document browsing, viewing and management.',
         'Implemented advanced search and filtering for fast document retrieval.',
         'Integrated document workflows, role-based access control (RBAC) and backend APIs for routing and approvals.',
      ],
      stack: ['React', 'TypeScript', 'RBAC', 'REST APIs'],
      note: 'Enterprise client project: screenshots are not shown for confidentiality.',
   },
   {
      name: 'EZIFlow',
      kind: 'Workflow automation platform',
      description: 'Platform for complaint management, transaction processing and workflow automation.',
      highlights: [
         'Built reusable dynamic forms and workflow components driven by backend configuration and business rules.',
         'Integrated REST APIs and middleware with validation and efficient frontend–backend data flow.',
      ],
      stack: ['React', 'TypeScript', 'Dynamic Forms', 'REST APIs'],
      note: 'Enterprise client project: screenshots are not shown for confidentiality.',
   },
   {
      name: 'Zodiac Blend',
      kind: 'Mobile app · Android & iPhone',
      description:
         'Flutter app that gives users a daily prediction for their Western + Chinese zodiac pair, in 9 languages including Arabic (RTL).',
      highlights: [
         'Feature-first clean architecture with Riverpod state management, go_router navigation and a Dio networking layer.',
         'Accurate Chinese zodiac calculation based on the real Chinese New Year table (1901–2050).',
         'Daily push notifications with Firebase Cloud Messaging, ads with consent for free accounts, and secure token storage.',
         'Connected to a Laravel REST backend, with unit tests for zodiac logic, dates and translations.',
      ],
      stack: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Dio', 'Firebase'],
      image: './images/zodiac-blend-icon.png',
      // Add phone screenshots to public/images/zodiac/ and list them here, e.g. './images/zodiac/1.png'
      screenshots: [],
      links: [{ label: 'Source on GitHub', href: 'https://github.com/HebMaarouf/zodiac_blend' }],
   },
];

export const experience = [
   {
      company: 'Titan Tech',
      role: 'Fullstack Developer',
      period: 'Oct 2023 – Present',
      location: 'Syria',
      points: [
         'Develop scalable, responsive web applications with React, TypeScript and Material UI, building reusable components and improving frontend performance.',
         'Integrate RESTful APIs and secure OIDC authentication, working with backend teams on .NET (C#) services.',
         'Work in Agile cross-functional teams with backend and DevOps engineers to deliver production-ready features.',
         'Support CI/CD pipelines with GitHub Actions, automated testing and containerized deployments.',
      ],
   },
];

export const skills: { group: string; items: string[] }[] = [
   {
      group: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'React Query', 'React Router', 'React Hook Form', 'Material UI', 'i18next', 'HTML5', 'CSS3 / SCSS'],
   },
   { group: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Firebase'] },
   {
      group: 'Architecture & integration',
      items: ['Reusable components', 'Dynamic forms', 'Code splitting', 'Performance optimization', 'REST APIs', 'Axios', 'SignalR', 'WebSockets', 'OIDC'],
   },
   { group: 'Testing & DevOps', items: ['Jest', 'React Testing Library', 'Git', 'GitHub Actions', 'CI/CD', 'Containerized deployments'] },
];

export const education = [
   { school: 'Damascus University', degree: 'Information Technology Engineering — Software Engineering & Information Systems', period: '2016 – 2023' },
   { school: 'Syrian Virtual University', degree: 'Master of Business Administration (MBA)', period: 'In progress' },
];

export const certificates = ['Agile Methodologies — PMI', 'Front-end Development — Coursera'];

export const languages = ['Arabic — native', 'English — very good'];
