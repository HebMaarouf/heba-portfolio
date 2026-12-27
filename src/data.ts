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
   /** Desktop screenshots: shown full width instead of as phone-height images. */
   wideScreenshots?: boolean;
   links?: { label: string; href: string }[];
   note?: string;
};

export const projects: Project[] = [
   {
      name: 'Sign Studio',
      kind: 'Open-source demo · PDF signing in the browser',
      description:
         'Open any PDF, place fields for several signers, sign them, and download the signed file, in Arabic or English. Everything runs in the browser.',
      highlights: [
         'Field positions stored as normalized page coordinates, so they never drift with zoom and export precisely into the PDF.',
         'Redux Toolkit state with undo/redo history; drag and resize update the store once per move to stay smooth.',
         'pdf.js renders pages lazily as they scroll into view; pdf-lib writes signatures, dates, text and checkboxes into the original file.',
         'Full Arabic interface with a right-to-left layout and a language switch; Arabic names, dates and calligraphy signatures are written correctly into the PDF, while the page itself is never mirrored.',
         'Draw or type a signature, guided signing with progress, keyboard shortcuts, unit tests with Vitest and a CI deploy to GitHub Pages.',
      ],
      stack: ['React 19', 'TypeScript', 'Redux Toolkit', 'pdf.js', 'pdf-lib', 'i18n / RTL', 'Vitest'],
      screenshots: ['./images/sign-studio.jpg', './images/sign-studio-ar.jpg'],
      wideScreenshots: true,
      links: [
         { label: 'Live demo', href: 'https://hebmaarouf.github.io/pdf-sign-studio/' },
         { label: 'Source on GitHub', href: 'https://github.com/HebMaarouf/pdf-sign-studio' },
      ],
   },
   {
      name: 'Approvals Inbox',
      kind: 'Open-source demo · Requests and approvals dashboard',
      description:
         'Employees submit leave, purchase, expense and travel requests; managers approve or reject them, and Finance approves large amounts. 10,000 requests, in Arabic or English, with a mock API that runs in the browser.',
      highlights: [
         'Server-side paging, sorting and filtering over 10,000 rows with Material React Table and TanStack Query; search, filters and sort live in the URL, so any view can be bookmarked or shared.',
         'Optimistic approvals: the screen updates instantly using the same workflow rules the server runs, and every cached list rolls back with a clear message if the server refuses.',
         'Role-based access for employee, manager and Finance accounts, with a multi-step approval flow, bulk approve and saved views.',
         'Live updates through a small connection interface that a SignalR hub or WebSocket would implement; new requests refresh the lists and notify managers.',
         'Full Arabic right-to-left interface with correct plural forms, light and dark themes, unit tests with Vitest and a CI deploy to GitHub Pages.',
      ],
      stack: ['React 19', 'TypeScript', 'Material UI', 'TanStack Query', 'Material React Table', 'MSW', 'Vitest'],
      screenshots: ['./images/approvals-inbox.jpg', './images/approvals-inbox-ar.jpg'],
      wideScreenshots: true,
      links: [
         { label: 'Live demo', href: 'https://hebmaarouf.github.io/approvals-inbox/' },
         { label: 'Source on GitHub', href: 'https://github.com/HebMaarouf/approvals-inbox' },
      ],
   },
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

export const mediumProfile = 'https://medium.com/@hebamohsenmaarouf';

export type Article = { title: string; date: string; topic: string; href: string };

// Frontend-focused picks from Medium (newest first). Full list on the Medium profile.
export const articles: Article[] = [
   {
      title: 'Getting Tokens Out of the Browser: What I Learned Moving Our App to a BFF',
      date: 'Dec 2026',
      topic: 'Web security · OAuth',
      href: 'https://medium.com/@hebamohsenmaarouf/getting-tokens-out-of-the-browser-what-i-learned-moving-our-app-to-a-bff-f2caff841e99',
   },
   {
      title: 'Mastering Material React Table (MRT): A Comprehensive Guide with Code Examples',
      date: 'Mar 2025',
      topic: 'React · MUI',
      href: 'https://medium.com/@hebamohsenmaarouf/mastering-material-react-table-mrt-a-comprehensive-guide-with-code-examples-3a1064d5fe27',
   },
   {
      title: 'Streamlining Server State with React Query',
      date: 'Nov 2024',
      topic: 'React Query',
      href: 'https://medium.com/@hebamohsenmaarouf/streamlining-server-state-with-react-query-b4411a99677b',
   },
   {
      title: 'Global State Management in React',
      date: 'Nov 2024',
      topic: 'Redux',
      href: 'https://medium.com/@hebamohsenmaarouf/global-state-management-in-react-js-a3dda25847cf',
   },
   {
      title: 'React Patterns for Code Reusability: HOCs, Render Props and Custom Hooks',
      date: 'Oct 2024',
      topic: 'React patterns',
      href: 'https://medium.com/@hebamohsenmaarouf/react-patterns-for-code-reusability-a-guide-to-hocs-render-props-and-custom-hooks-df326c5690ec',
   },
   {
      title: 'Mastering Advanced React Hooks: useRef, useReducer, useCallback and useMemo',
      date: 'Oct 2024',
      topic: 'React hooks',
      href: 'https://medium.com/@hebamohsenmaarouf/mastering-advanced-react-hooks-useref-usereducer-usecallback-and-usememo-a80248c43635',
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

export const certificates = ['Claude Code 101 — Anthropic (Claude Academy)', 'Agile Methodologies — PMI', 'Front-end Development — Coursera'];

export const languages = ['Arabic — native', 'English — very good'];
