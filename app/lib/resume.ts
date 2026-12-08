// My resume as data. ResumeDocument.tsx displays it; nothing about the layout lives here.
// When the resume changes, edit the text in THIS file (and export a new public/resume.pdf for downloads).
//
// Copied word for word from public/resume.pdf (resume 8, updated 2026-12-17). Separators match the PDF:
//   |  (bar)       between items on one line
//   —  (em dash)   between a job title and the company
//   –  (en dash)   in date ranges and after "COITB"

export type ResumeLink = { label: string; href: string };

export type Resume = {
  name: string;
  contact: { text: string[]; links: ResumeLink[] };
  summary: string;
  attributes: string[];
  skills: { label: string; items: string }[];
  experience: { title: string; organization: string; place: string; dates: string; intro: string; bullets: string[] }[];
  certifications: { name: string; expires: string }[];
  technologies: { label: string; items: string }[];
};

export const resume: Resume = {
  name: 'Christian Karim',
  contact: {
    text: ['440.212.9401', 'christiankarim1264@gmail.com'],
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/christian-karim-8a0b8a3b8/' },
      { label: 'portfolio', href: 'https://christiankarim.com/' },
    ],
  },

  summary:
    'Freelance Web Developer with 4+ years of hands-on experience designing, building, and deploying modern web ' +
    'applications. Proficient in JavaScript frameworks and libraries including React (Vite, Next.js), with a strong ' +
    'foundation in front-end and back-end development principles. Demonstrated ability to quickly learn and apply new ' +
    'programming languages and technologies by leveraging a deep understanding of core coding concepts and syntax. ' +
    'Experienced in debugging, troubleshooting, and optimizing application performance, as well as maintaining and ' +
    'upgrading codebases by resolving deprecated dependencies and ensuring compatibility with evolving technologies. ' +
    'Proven track record of delivering scalable, user-focused solutions while maintaining clean, efficient, and ' +
    'well-documented code.',

  attributes: [
    'Debugging',
    'Office Suite',
    'Development Tools',
    'Attention to Detail',
    'Web Development',
    'Critical Thinking',
    'Intuitive Learner',
    'Team Player',
    'Dependable',
  ],

  skills: [
    { label: 'Languages/Scripts', items: 'JavaScript, TypeScript, TSX, JSX, HTML5, CSS, SQL, Python' },
    { label: 'Frameworks/Libraries', items: 'React, Next.js, Vite, Node.js, Express, Tailwind CSS' },
    { label: 'Architecture', items: 'REST, CRUD, Service-Based Architecture' },
    { label: 'DevOps/Tools', items: 'VS Code, Git, GitHub, CI/CD, Workflows, Vercel, Windows, CLI, PowerShell, npm' },
    {
      label: 'Testing/Delivery',
      items: 'Unit Testing, Basic Automated Testing, Debugging, Code Reviews, Agile, Pair Programming, Iterative Releases',
    },
  ],

  experience: [
    {
      title: 'Developer Contractor',
      organization: 'Era Solutions LLC',
      place: 'Freelance, Remote',
      dates: 'Nov 2022 – Present',
      intro:
        'Collaborated with cross-functional development teams to redesign, architect, and deploy scalable web platforms ' +
        'using Next.js and React.js, ensuring modern, high-performance user experiences. Partnered closely with project ' +
        'leads and senior developers to conduct code reviews, align on technical requirements, and maintain adherence ' +
        'to best practices and coding standards.',
      bullets: [
        'Built responsive and accessible user interfaces using JSX/TSX in combination with modern CSS frameworks such as Tailwind CSS.',
        'Debugged and resolved issues across the full stack, including front-end rendering issues, API failures, and database query performance bottlenecks.',
        'Performed data validation, transformation, and error handling at both the application and database levels to ensure data integrity.',
        'Built full-stack applications leveraging JavaScript/TypeScript across both client and server environments (Node.js), ensuring seamless data flow and API integration with CRM and CMS.',
        'Followed secure coding practices, including input sanitization and protection against common vulnerabilities (e.g., SQL injection, XSS).',
      ],
    },
    {
      title: 'Air Traffic Controller',
      organization: 'U.S. Marines',
      place: 'Yuma, AZ',
      dates: 'Jan 2022 – Dec 2026',
      intro:
        'Served as an FAA-certified Air Traffic Controller, providing safe, orderly, and expeditious flow of air traffic. ' +
        'Maintained separation during the en route and final phases of flight.',
      bullets: [
        'Provided safe and orderly air traffic control at the busiest Marine Corps airfield with no errors.',
        'Served as primary instructor for two control positions; led 18 trainees to qualification through simulations, classroom sessions and live-traffic coaching.',
        'Forecast traffic spikes and conflicts from flight plans, weather and schedules, adjusting sequencing before problems formed.',
        'Backed every control action with FAA orders and military publications, maintaining strict compliance with rules and regulations.',
        'Worked in a team environment, coordinating with intrafacility and interfacility controllers.',
        'Supervised and mentored more than 25 Marines while managing several concurrent duties as a noncommissioned officer.',
      ],
    },
  ],

  certifications: [
    { name: 'COITB – Certified HTML-CSS Web Designer', expires: '2029' },
    { name: 'COITB – Certified JavaScript Professional Developer', expires: '2029' },
    { name: 'COITB – Certified MySQL Backend Developer', expires: '2029' },
    { name: 'COITB – Certified React.JS Framework Developer', expires: '2029' },
  ],

  technologies: [{ label: 'AI Technologies', items: 'Claude, OpenAI' }],
};
