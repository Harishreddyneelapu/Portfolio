export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
};

export type Project = {
  name: string;
  tagline: string;
  highlights: string[];
  tech: string[];
  url?: string;
};

export type Article = {
  title: string;
  description: string;
  url: string;
  date?: string;
  readTime?: string;
};

export const profile = {
  name: "Harish Reddy Neelapu",
  title: "Software Engineer",
  location: "Bangalore, India",
  metaDescription:
    "Software Engineer in Bangalore building accessible React and Next.js web apps and AI-powered RAG products. Portfolio, experience and projects.",
  tagline: "Transforming complex problems into simple, accessible, AI-powered software.",
  taglineShort: "Simple, accessible, AI-powered software.",
  focus: "Frontend & AI apps",
  phone: "9701939346",
  email: "neelapuharishreddy1@gmail.com",
  links: {
    github: "https://github.com/Harishreddyneelapu",
    linkedin: "https://www.linkedin.com/in/nhr1/",
    medium: "https://medium.com/@neelapuharishreddy1",
  },
  summary:
    "Software Engineer specializing in modern frontend ecosystems (React, Next.js, TypeScript) and AI-assisted application development. Transitioned from an engineering background to building high-performance, accessible web applications and RAG pipelines. Proven track record of delivering scalable enterprise features, from secure healthcare platforms to AI-powered collaboration tools.",
  stats: [
    { value: 2, suffix: "+", label: "Years in engineering" },
    { value: 20, suffix: "+", label: "Technologies in my toolkit" },
    { value: 30, suffix: "%", label: "Lower code complexity" },
    { value: 7, suffix: "", label: "Articles published on Medium" },
    { value: 240, suffix: "+", label: "Components made WCAG-aligned" },
  ],
  skills: {
    languagesAndFrameworks: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "Zod",
      "Auth.js",
    ],
    aiAndDataEngineering: [
      "LLM Applications",
      "RAG Pipelines",
      "LangChain",
      "OpenAI API",
    ],
    databasesAndState: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Prisma",
      "GraphQL",
      "Zustand",
      "Neon",
    ],
    toolsAndWorkflows: [
      "Cursor",
      "MCP",
      "Git/GitHub",
      "Storybook",
      "Radix UI",
      "Vercel",
      "WCAG Accessibility",
      "Spec-Driven Development",
      "Playwright",
      "Vitest",
      "Docker",
      "shadcn/ui",
    ],
  },
  experience: [
    {
      company: "Code and Theory",
      role: "Software Engineer",
      location: "Bengaluru · Remote",
      start: "Sep 2024",
      end: "Present",
      highlights: [
        "Developed scalable, accessible web applications with React, Next.js, TypeScript, GraphQL, and Tailwind CSS, delivering WCAG-aligned experiences and 90+ Lighthouse performance scores.",
        "Established AI-assisted development workflows using Cursor and Figma MCP, cutting average development time per feature from ~2 days to ~1 day (about 50%) and speeding up reusable UI implementation.",
        "Applied spec-driven development to feature delivery, writing approved specs with functional requirements and testable acceptance criteria before implementation, and mapping each test back to a criterion for traceability.",
        "Shipped enterprise features across healthcare, AI chat, collaboration, and corporate CMS platforms.",
        "Delivered 65+ Optimizely CMS components and 20+ page templates using Storybook, GraphQL Codegen, and a reusable component architecture.",
        "Built AI-powered applications with Next.js, Express, Prisma, PostgreSQL, LangChain, and OpenAI, implementing RAG pipelines for document-based question answering.",
      ],
    },
  ] satisfies Experience[],
  projects: [
    {
      name: "PEOPLESTART – Employee Onboarding Portal",
      tagline:
        "Role-based onboarding portal where new starters, managers, IT and HR work through one shared checklist, built spec-first.",
      highlights: [
        "Built a full-stack onboarding portal on Next.js 16, React 19, TypeScript, Prisma and PostgreSQL, with role-based views for employees, managers, IT and HR (checklists, document review, profiles, resources and dashboards).",
        "Drove the project with spec-driven development: 7 approved feature specs with 138 functional requirements and 259 testable acceptance criteria, plus contracts for every shared component, with each change going through a versioned update protocol.",
        "Enforced server-side authorization through a data access layer that reads roles from the database, with one Zod schema per input shared by forms and Server Actions.",
        "Mapped every test to an acceptance criterion across unit, integration (real PostgreSQL), Storybook accessibility (light and dark) and Playwright end-to-end suites, tracked in a traceability matrix; deployed on Vercel with Neon.",
      ],
      tech: [
        "Spec-Driven Development",
        "Auth.js",
        "Zod",
        "Server Actions",
        "Neon",
        "Playwright",
      ],
      url: "https://peoplestart.vercel.app",
    },
    {
      name: "PACIFY – Healthcare App (PWA)",
      tagline:
        "Healthcare PWA serving 100K+ families with 24/7 maternal and pediatric virtual care over bilingual video and audio consultations.",
      highlights: [
        "Implemented secure payment integrations and insurance renewal workflows.",
        "Delivered bilingual (English and Spanish) experiences across video and audio consultations.",
        "Integrated analytics and event tracking across onboarding, checkout, and consultation booking to surface patient engagement and platform performance insights.",
      ],
      tech: ["React", "Next.js", "PWA", "Analytics", "Accessibility"],
    },
    {
      name: "SMARTCHATAI – AI-Powered Chatbot Platform",
      tagline:
        "AI document chat with RAG-based question answering across PDF, TXT, and DOCX files.",
      highlights: [
        "Built chat, document management, collaboration, and AI-assisted content discovery on Next.js, TypeScript, Express, Prisma, and PostgreSQL.",
        "Implemented RAG pipelines with LangChain and OpenAI, returning rich responses with charts, tables, LaTeX, and interactive visualizations.",
        "Designed secure authentication, user-scoped document permissions, chat groups, and threaded conversation APIs for persistent multi-user AI interactions.",
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "Express",
        "Prisma",
        "PostgreSQL",
        "LangChain",
        "OpenAI",
      ],
    },
    {
      name: "VOLTRON – The Machine",
      tagline:
        "AI-powered collaboration platform unifying project management, real-time AI chat, and multi-tenant administration.",
      highlights: [
        "Architected and deployed an enterprise platform spanning 60+ routes, with Workfront-backed project management in one centralized workspace.",
        "Consolidated portfolios, tasks, documents, and specialized AI agents to reduce context-switching across content creation and project delivery.",
        "Designed a UI library of 25 reusable React components for design-system consistency and faster feature development.",
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Workfront", "AI Agents"],
    },
    {
      name: "ICF Corporate Website",
      tagline:
        "Optimizely CMS-driven corporate site with type-safe content delivery and on-page editing.",
      highlights: [
        "Delivered 65+ Optimizely CMS blocks and 20+ page types using GraphQL and codegen.",
        "Built accessible UI with Storybook and Vitest, publish webhooks for cache revalidation, and Marketo/Wistia integrations; deployed on Vercel with Lighthouse-driven performance practices.",
        "Improved accessibility compliance across 85 content components and page experiences through automated testing and WCAG-aligned implementation.",
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "GraphQL",
        "Optimizely",
        "Storybook",
        "Vitest",
        "Vercel",
      ],
    },
    {
      name: "PORTFOLIO – Personal Website",
      tagline:
        "This site: a single-page portfolio on Next.js 16 and React 19, with all content driven from one typed profile file.",
      highlights: [
        "Built on Next.js 16, React 19, TypeScript and Tailwind CSS v4 with the React Compiler enabled, keeping every section's content in one typed data file.",
        "Replaced the motion library with a lightweight IntersectionObserver scroll reveal and canvas-drawn hero and project covers that follow the light and dark theme and respect reduced-motion preferences.",
        "Added JSON-LD structured data, generated Open Graph and Twitter images, sitemap, robots and canonical URLs, plus security headers and Vercel Analytics.",
      ],
      tech: [
        "React 19",
        "React Compiler",
        "Canvas API",
        "JSON-LD",
        "Vercel Analytics",
      ],
      url: "https://www.harishreddyneelapu.in/",
    },
  ] satisfies Project[],
  education: {
    school: "RK College of Engineering",
    degree: "Bachelor of Engineering (Mechanical Engineering)",
    location: "Vijayawada, Andhra Pradesh",
    timeframe: "Jun 2019 – Apr 2023",
    gpa: "7.52/10.0",
  },
  additional: [
    "Web Accessibility (Udemy)",
    "Contentful Certified Professional",
    "Web Performance (web.dev)",
    "Lighthouse performance metrics (Google Developers program)",
    "Adobe Workfront Fusion training",
    "AI for All (NVIDIA Academy)",
    "Adobe Experience Manager (AEM) and Edge Delivery Services (EDS)",
  ],
  latestArticles: [
    {
      title: "Next.js Routing Isn’t Magic. It’s Just Conventions.",
      description:
        "Most early-career developers assume Next.js routing is “framework magic”. It isn’t—routing is built on naming conventions like [slug], [...slug], [[...slug]] and route groups (marketing).",
      url: "https://medium.com/@neelapuharishreddy1/next-js-routing-isnt-magic-it-s-just-conventions-3889363df87b",
      date: "Jan 6, 2026",
      readTime: "2 min read",
    },
    {
      title:
        "Mastering Modern Web Experiences: A Complete Guide to Chrome Lighthouse",
      description:
        "A practical guide to Lighthouse: performance, accessibility, best practices, and SEO—plus how the scoring works and what to optimize first (Core Web Vitals, TBT, CLS, LCP).",
      url: "https://medium.com/@neelapuharishreddy1/mastering-modern-web-experiences-a-complete-guide-to-chrome-lighthouse-a39467305120",
      date: "Aug 29, 2025",
      readTime: "4 min read",
    },
    {
      title: "Performance: Making Every Millisecond Count",
      description:
        "A developer-friendly performance overview: why speed matters, quick wins (images, compression, hints), and the building blocks of fast sites—plus what metrics to track.",
      url: "https://medium.com/@neelapuharishreddy1/performance-making-every-millisecond-count-b7d934c2a36c",
      date: "Aug 17, 2025",
      readTime: "4 min read",
    },
  ] satisfies Article[],
};

