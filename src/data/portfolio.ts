export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  description: string;
  isPlaceholderDetails: boolean;
  isUpcomingSlot?: boolean;
  stack: string[];
  githubUrl?: string;
  githubPlaceholderLabel?: string;
  liveDemoUrl?: string;
  liveDemoLabel?: string;
}

export interface AboutFacet {
  label: string;
  title: string;
  content: string;
}

export const portfolioData = {
  personal: {
    name: "Karan Rajesh Lamoria",
    shortName: "Karan Lamoria",
    monogram: "KL",
    headline:
      "Computer Science Student | Java Developer | Web Developer | Full-Stack Development",
    heroIntro:
      "Building disciplined foundations in Java, SQL, and modern web engineering while crafting clean, dependable software through B.Tech Computer Science studies at Karnavati University.",
    location: "India",
    emailPlaceholder: "your.email@example.com",
    emailNote: "Email placeholder — update in src/data/portfolio.ts",
    resumePath: "/resume/Karan-Lamoria-Resume.pdf",
    resumeFileName: "Karan-Lamoria-Resume-Placeholder.pdf",
    resumeNote: "Placeholder PDF — replace with your latest resume in public/resume/",
  },
  social: {
    github: {
      label: "GitHub",
      handle: "@KaranLamoria",
      url: "https://github.com/KaranLamoria",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "in/karanlamoria",
      url: "https://www.linkedin.com/in/karanlamoria",
    },
  },
  navItems: [
    { id: "about", label: "About", index: "01" },
    { id: "skills", label: "Skills", index: "02" },
    { id: "projects", label: "Projects", index: "03" },
    { id: "education", label: "Education", index: "04" },
    { id: "contact", label: "Contact", index: "05" },
  ] satisfies NavItem[],
  about: {
    eyebrow: "01 / ABOUT ME",
    heading: "Engineering software from first principles up to full-stack web experiences.",
    lead: "I am Karan Rajesh Lamoria, a B.Tech Computer Science Engineering student at Karnavati University (Class of 2028), focused on writing structured, reliable code across core programming, relational databases, and web development.",
    facets: [
      {
        label: "Background & Education",
        title: "Academic Foundation",
        content:
          "Pursuing a Bachelor of Technology in Computer Science Engineering at Karnavati University with an expected graduation in 2028 and a current CGPA of 7.72.",
      },
      {
        label: "Programming Interests",
        title: "Systems, Logic & Data",
        content:
          "Drawn to object-oriented programming in Java, core algorithmic thinking in C and C++, and designing structured relational schemas with MySQL.",
      },
      {
        label: "Learning Journey",
        title: "Iterative Craft",
        content:
          "Continuously strengthening problem-solving fundamentals while building practical web interfaces with HTML, CSS, Bootstrap, and JavaScript alongside modern developer workflows.",
      },
      {
        label: "Development Goals",
        title: "Full-Stack Direction",
        content:
          "Advancing toward end-to-end full-stack engineering — bridging dependable Java and SQL backends with responsive, thoughtful user interfaces.",
      },
    ] satisfies AboutFacet[],
    quickSpecs: [
      { label: "Institution", value: "Karnavati University" },
      { label: "Degree", value: "B.Tech Computer Science Engineering" },
      { label: "Graduation", value: "Expected 2028" },
      { label: "Current CGPA", value: "7.72" },
    ],
  },
  skills: {
    eyebrow: "02 / TECHNICAL SKILLS",
    heading: "Core languages, web foundations, databases, and daily engineering tools.",
    note: "Organized by domain — focused strictly on active tools and technologies without arbitrary ratings.",
    categories: [
      {
        id: "languages",
        title: "Programming Languages",
        subtitle: "Core logic, OOP & systems foundations",
        items: ["Java", "C", "C++", "JavaScript"],
      },
      {
        id: "web",
        title: "Web Development",
        subtitle: "Semantic markup, styling & responsive layout",
        items: ["HTML", "CSS", "Bootstrap"],
      },
      {
        id: "database",
        title: "Database",
        subtitle: "Relational schema & query design",
        items: ["MySQL"],
      },
      {
        id: "tools",
        title: "Developer Tools",
        subtitle: "IDEs, database administration & version control",
        items: ["VS Code", "IntelliJ IDEA", "MySQL Workbench", "Git", "GitHub"],
      },
      {
        id: "ai",
        title: "AI Tools",
        subtitle: "Research, exploration & assisted workflows",
        items: ["ChatGPT", "Gemini", "Antigravity"],
      },
    ] satisfies SkillCategory[],
  },
  projects: {
    eyebrow: "03 / SELECTED PROJECTS",
    heading: "Foundational builds and upcoming engineering work.",
    note: "Detailed write-ups, repository links, and live previews will be updated here as project documentation is finalized.",
    items: [
      {
        id: "expense-tracker-sql",
        index: "01",
        title: "Expense Tracker — SQL",
        category: "Database & Core Logic",
        status: "Details Pending",
        description:
          "Project summary placeholder — detailed problem statement, database schema architecture, and feature notes will be added here.",
        isPlaceholderDetails: true,
        stack: ["MySQL", "SQL"],
        githubUrl: "https://github.com/KaranLamoria",
        githubPlaceholderLabel: "GitHub Profile (Repo link pending)",
        liveDemoLabel: "Demo Pending",
      },
      {
        id: "java-mini-projects",
        index: "02",
        title: "Java Mini Projects",
        category: "Object-Oriented Programming",
        status: "Details Pending",
        description:
          "Project summary placeholder — curated collection of Java mini projects; individual modules and implementation notes will be added soon.",
        isPlaceholderDetails: true,
        stack: ["Java", "IntelliJ IDEA"],
        githubUrl: "https://github.com/KaranLamoria",
        githubPlaceholderLabel: "GitHub Profile (Repo link pending)",
        liveDemoLabel: "Demo Pending",
      },
      {
        id: "upcoming-projects",
        index: "03",
        title: "Upcoming Full-Stack & Web Builds",
        category: "In Progress / Future Slot",
        status: "Coming Later",
        description:
          "Additional projects will be added later as new web, Java, and full-stack applications are completed and published.",
        isPlaceholderDetails: true,
        isUpcomingSlot: true,
        stack: ["JavaScript", "HTML", "CSS", "MySQL"],
        githubUrl: "https://github.com/KaranLamoria",
        githubPlaceholderLabel: "Follow on GitHub",
        liveDemoLabel: "Coming Soon",
      },
    ] as ProjectItem[],
  },
  education: {
    eyebrow: "04 / EDUCATION",
    heading: "Academic trajectory in Computer Science Engineering.",
    degree: "B.Tech Computer Science Engineering",
    institution: "Karnavati University",
    graduation: "Expected Graduation: 2028",
    cgpa: "7.72",
    cgpaLabel: "Current CGPA",
    summary:
      "Building strong engineering fundamentals across programming languages, data structures, relational database management, and modern web development.",
  },
  contact: {
    eyebrow: "05 / CONTACT",
    heading: "Let’s connect on software, Java, and web development.",
    description:
      "Whether you want to discuss engineering projects, collaboration, or learning opportunities, feel free to reach out through LinkedIn or GitHub.",
    formNotice:
      "UI Preview Only — This static GitHub Pages portfolio does not connect to a backend mail server. Submitting composes a preview confirmation rather than sending an email.",
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Karan Rajesh Lamoria. All rights reserved.`,
    builtWith: "Designed & engineered with Next.js, TypeScript, Tailwind CSS & Framer Motion.",
  },
} as const;
