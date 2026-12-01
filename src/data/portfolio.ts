/**
 * Single source of truth for all portfolio copy, metadata, and structured entries.
 * Search for "[TODO:" in this file to fill in any remaining personal details,
 * dates, descriptions, credential links, or asset files.
 */

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly sectionId: string;
  readonly matchPrefix: string | null;
}

export interface BuildStep {
  readonly step: string;
  readonly icon: "intake" | "extraction" | "validation" | "handoff";
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly tags: readonly string[];
}

export interface SkillGroup {
  readonly group: string;
  readonly icon: "ai" | "backend" | "data" | "security" | "languages" | "cloud";
  readonly items: readonly string[];
}

export type JourneyEntryType = "study" | "work" | "project";

export interface JourneyEntry {
  readonly id: string;
  readonly date: string;
  readonly title: string;
  readonly organization: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly type: JourneyEntryType;
}

export interface CertificationItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly date?: string;
  readonly credentialUrl?: string;
  readonly credentialImage?: string;
}

export interface QuickInfoItem {
  readonly label: string;
  readonly value: string;
}

export interface PortfolioProject {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly status: "live";
  readonly motif: "hr" | "pharmacy" | "cafe" | "study";
}

export const portfolioData = {
  site: {
    name: "Soliman",
    fullName: "Soliman Ahmed",
    positioning: "Backend & AI Automation Engineer",
    title: "Soliman Ahmed · Backend & AI Automation Engineer",
    description:
      "Backend & AI Automation Engineer and Computer Engineering student in Cairo building live LLM workflows, RAG pipelines, REST APIs, and deterministic n8n automations.",
    url: "https://www.soliman-ahmed.tech",
    footerNote: "Built with Next.js and n8n.",
  },

  nav: [
    { label: "Home", href: "/#home", sectionId: "home", matchPrefix: null },
    {
      label: "Projects",
      href: "/#projects",
      sectionId: "projects",
      matchPrefix: "/projects",
    },
    { label: "Skills", href: "/#skills", sectionId: "skills", matchPrefix: null },
    { label: "Journey", href: "/#journey", sectionId: "journey", matchPrefix: null },
    { label: "About", href: "/#about", sectionId: "about", matchPrefix: null },
    { label: "Contact", href: "/#contact", sectionId: "contact", matchPrefix: null },
  ] as readonly NavItem[],

  hero: {
    availability: "Available for internships & backend roles",
    location: "Cairo, Egypt",
    eyebrow: "Backend & AI Automation Engineer",
    headline:
      "I design and ship AI workflows and backend systems that run real operations.",
    warpLines:
      "I design and ship\nAI workflows and systems\nthat run real operations.",
    sub: "Backend & AI Automation Engineer building LLM pipelines, REST APIs, and deterministic workflow rules — every project below runs live against real n8n automations.",
    photoSrc: "/me.jpg", // [TODO: add portrait photo at /public/me.jpg]
    photoAlt: "Soliman Ahmed — Backend & AI Automation Engineer",
    cvHref: "/resume.pdf", // [TODO: add CV PDF at /public/resume.pdf]
    cvLabel: "Download CV",
  },

  howIBuild: {
    title: "How I build",
    subtitle:
      "Every automation runs through four stages: AI handles the messy input, deterministic code makes the decisions, and a human stays in the loop for anything uncertain.",
    outcome:
      "Outcome: fewer manual steps, no silent AI errors, and every decision traceable.",
    steps: [
      {
        step: "01",
        icon: "intake",
        title: "Intake",
        subtitle: "Multi-channel ingestion",
        description:
          "Requests arrive from WhatsApp, Telegram, Meta DM, Gmail, or API routes. Each one is authenticated, normalized into a single format, and de-duplicated before anything runs.",
        tags: ["Next.js API", "Webhooks", "Auth", "Idempotency"],
      },
      {
        step: "02",
        icon: "extraction",
        title: "Extraction",
        subtitle: "Structured AI output",
        description:
          "Gemini turns messy Arabic/English text, CVs, prescriptions, and PDFs into typed, schema-bound data. Each field carries a confidence signal, and RAG grounds answers in the client's own documents.",
        tags: ["Gemini", "RAG", "Structured Output", "Bilingual AR/EN"],
      },
      {
        step: "03",
        icon: "validation",
        title: "Validation",
        subtitle: "Deterministic guardrails",
        description:
          "Business rules run in code, not in the prompt: pricing, stock, safety checks, and scoring. Anything that fails a schema or falls below the confidence threshold never executes.",
        tags: ["Zod", "TypeScript", "Google Sheets", "Business Rules"],
      },
      {
        step: "04",
        icon: "handoff",
        title: "Handoff",
        subtitle: "Human-in-the-loop",
        description:
          "Verified actions run automatically. Edge cases go to the right person (pharmacist, recruiter, operator) with the full context and a reason for escalation, so nobody starts from scratch.",
        tags: ["Telegram", "Gmail", "Audit Trail", "Escalation"],
      },
    ] as readonly BuildStep[],
  },

  skills: {
    title: "Skills & stack",
    subtitle:
      "Core technologies across AI automation, backend development, data analytics, and security.",
    groups: [
      {
        group: "AI & Automation",
        icon: "ai",
        items: [
          "RAG",
          "AI Agents",
          "LLM APIs",
          "MCP",
          "Vector DBs",
          "n8n",
          "Prompt & Eval",
        ],
      },
      {
        group: "Backend",
        icon: "backend",
        items: [
          "Node.js",
          "TypeScript",
          "REST APIs",
          "PostgreSQL",
          "Redis",
          "Auth (JWT/OAuth)",
          "Laravel",
        ],
      },
      {
        group: "Data",
        icon: "data",
        items: [
          "SQL",
          "PostgreSQL",
          "Python",
          "Pandas",
          "ETL Pipelines",
          "Data Modeling",
        ],
      },
      {
        group: "Security & Systems",
        icon: "security",
        items: [
          "Penetration Testing",
          "OWASP Top 10",
          "DevSecOps",
          "Secure Code Review",
          "Burp Suite",
          "Linux (RHEL)",
        ],
      },
      {
        group: "Languages",
        icon: "languages",
        items: ["Python", "TypeScript", "JavaScript", "C++", "SQL", "Bash"],
      },
      {
        group: "Cloud & DevOps",
        icon: "cloud",
        items: ["Docker", "GitHub Actions", "CI/CD", "AWS", "Nginx"],
      },
    ] as readonly SkillGroup[],
  },

  journey: {
    title: "Journey",
    subtitle:
      "Academic foundation, internships, security work, and production AI automation.",
    entries: [
      {
        id: "must-ce",
        date: "2023–Present",
        title: "Started Computer Engineering",
        organization: "Misr University for Science and Technology",
        description: "Built a foundation in C++ and Python.",
        tags: ["C++", "Python"],
        type: "study",
      },
      {
        id: "intimedev",
        date: "Jul–Sep 2025",
        title: "Backend Developer Intern",
        organization: "InTimeDev",
        description:
          "3-month PHP backend program: built structured backends with CakePHP and responsive UIs with Bootstrap.",
        tags: ["PHP", "CakePHP", "Bootstrap"],
        type: "work",
      },
      {
        id: "ai-automation",
        date: "May 2026–Present",
        title: "Moved into AI automation",
        organization: "Independent Projects",
        description:
          "Built live RAG and n8n workflow projects with rule enforcement in code.",
        tags: ["n8n", "RAG", "Gemini"],
        type: "project",
      },
      {
        id: "nti",
        date: "Jul–Aug 2026",
        title: "Intern",
        organization: "National Telecommunication Institute (NTI)",
        description: "Intensive Linux Red Hat Administration training.",
        tags: ["Linux", "Red Hat", "SysAdmin"],
        type: "work",
      },
      {
        id: "duckurity",
        date: "Sep–Dec 2026",
        title: "Penetration Tester",
        organization: "Duckurity",
        description:
          "Security-focused role covering vulnerability assessment and secure-by-design thinking, alongside hands-on training in systems design and entrepreneurship.",
        tags: ["Security", "Pentesting", "Systems Design", "Entrepreneurship"],
        type: "work",
      },
      {
        id: "ieee-must",
        date: "Nov 2026–Present",
        title: "Web Development Committee Vice",
        organization: "IEEE MUST SB",
        description:
          "Backend development instructor: teaching students how backends work and preparing them for real-world development workflows.",
        tags: ["Leadership", "Web", "Teaching"],
        type: "work",
      },
    ] as readonly JourneyEntry[],
  },

  certifications: {
    title: "Certifications & training",
    subtitle:
      "Formal training programs across software foundations, data analytics, deep learning, and Linux administration.",
    items: [
      {
        id: "alx-foundation",
        title: "ALX Professional Foundation",
        issuer: "ALX",
        // [TODO: add credentialUrl and/or credentialImage]
      },
      {
        id: "alx-data",
        title: "ALX Data Analytics",
        issuer: "ALX",
        // [TODO: add credentialUrl and/or credentialImage]
      },
      {
        id: "nvidia-dl",
        title: "Fundamentals of Deep Learning",
        issuer: "NVIDIA",
        // [TODO: add credentialUrl and/or credentialImage]
      },
      {
        id: "nti-redhat",
        title: "Linux Red Hat Training",
        issuer: "National Telecommunication Institute (NTI)",
        // [TODO: add credentialUrl and/or credentialImage]
      },
    ] as readonly CertificationItem[],
  },

  about: {
    intro:
      "Backend & AI Automation Engineer and Computer Engineer building LLM-powered workflows, Retrieval-Augmented Generation (RAG) pipelines, and production REST APIs in Python and TypeScript. Experienced in vector databases (Qdrant), hybrid retrieval, third-party API and messaging integrations (WhatsApp, Telegram, Meta Graph API, Google Workspace), and Docker deployment. Every project on this site is connected to live automation workflows you can test end to end.",
    quickInfo: [
      { label: "Name", value: "Soliman Ahmed" },
      { label: "Location", value: "Cairo, Egypt" },
      { label: "Role", value: "Backend & AI Automation Engineer" },
      { label: "Focus", value: "RAG systems & agentic automation" },
    ] as readonly QuickInfoItem[],
  },

  contact: {
    blurb:
      "Open to Backend & AI Automation Engineer roles and internships. Email is the fastest way to reach me.",
    email: "soliman.solim22@gmail.com",
    github: "https://github.com/soliman-soli",
    linkedin: "https://www.linkedin.com/in/soliman-ahmed-software",
    resumeUrl: "/resume.pdf", // [TODO: add CV PDF at /public/resume.pdf]
  },

  projects: [
    {
      slug: "hr-system",
      title: "HR Demo",
      description:
        "An AI-powered HR system: policy Q&A, CV coaching, screened applications and a recruiter dashboard.",
      tags: ["n8n", "Gemini", "Next.js", "TypeScript", "Google Sheets"],
      status: "live",
      motif: "hr",
    },
    {
      slug: "pharmacy-system",
      title: "Pharmacy Order Automation",
      description:
        "WhatsApp pharmacy ordering: AI reads requests and prescriptions, auto-reserves safe orders, and routes the rest to a pharmacist on Telegram.",
      tags: [
        "n8n",
        "Gemini",
        "Next.js",
        "TypeScript",
        "Google Sheets",
        "WhatsApp",
        "Telegram",
      ],
      status: "live",
      motif: "pharmacy",
    },
    {
      slug: "fenjan-cafe",
      title: "Café Ordering Bot · Order by DM",
      description:
        "Coffee-shop DM ordering bot: Gemini reads Arabic, English, or Franco requests while Google Sheets enforces menu, prices, hours, and kitchen status.",
      tags: [
        "n8n",
        "Gemini",
        "Meta Graph API",
        "Next.js",
        "TypeScript",
        "Google Sheets",
        "Telegram",
      ],
      status: "live",
      motif: "cafe",
    },
    {
      slug: "mozakra",
      title: "AI Study Coach",
      description:
        "Paste a lecture or upload a PDF: Gemini writes the quiz, code validates every question, and spaced repetition decides when each one comes back.",
      tags: [
        "n8n",
        "Gemini",
        "Google Sheets",
        "Google Drive",
        "Gmail",
        "Google Docs",
      ],
      status: "live",
      motif: "study",
    },
  ] as readonly PortfolioProject[],
} as const;
