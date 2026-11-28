/**
 * All personal text and links live here. Edit this file to update the site.
 */
export const siteConfig = {
  name: "Soliman",
  positioning: "Backend & AI Automation Engineer",
  title: "Soliman · Backend & AI Automation Engineer",
  description:
    "Backend & AI Automation Engineer building live LLM workflows, RAG pipelines, REST APIs, and production n8n automations with Python, TypeScript, and Next.js.",
  url: "https://demo-workflow-one.vercel.app",
  footerNote: "Built with Next.js and n8n.",

  hero: {
    eyebrow: "Backend & AI Automation Engineer",
    headline:
      "I design and ship AI workflows and backend systems that run real operations.",
    sub: "Backend & AI Automation Engineer building LLM pipelines, REST APIs, and deterministic workflow rules — every project below runs live against real n8n automations.",
  },

  highlights: [
    {
      value: "4 live systems",
      label: "Interactive n8n + Gemini workflows backed by live sheets and messaging",
    },
    {
      value: "4 live channels",
      label: "WhatsApp, Telegram, Meta DM, Gmail, and server-side REST API proxies",
    },
    {
      value: "100% rule-checked",
      label: "Deterministic code & Zod validation before every price, Rx, or quiz action",
    },
    {
      value: "Full-stack core",
      label: "Python (FastAPI), TypeScript (Next.js / Node.js), SQL, and Docker",
    },
  ],

  about: {
    intro:
      "Backend & AI Automation Engineer and Computer Engineer building LLM-powered workflows, Retrieval-Augmented Generation (RAG) pipelines, and production REST APIs in Python and TypeScript. Experienced in vector databases (Qdrant), hybrid retrieval, third-party API and messaging integrations (WhatsApp, Telegram, Meta Graph API, Google Workspace), and Docker deployment. Every project on this site is connected to live automation workflows you can test end to end.",
    skills: [
      {
        group: "AI & Automation",
        items: [
          "LLM Integration",
          "Retrieval-Augmented Generation (RAG)",
          "Prompt Engineering",
          "Workflow Automation",
          "Pipeline Orchestration",
          "LangChain",
          "OpenAI API",
          "OpenAI Embeddings",
          "Gemini API",
          "CodeBERT",
          "Hybrid Search",
          "BM25",
          "Vector Databases (Qdrant)",
        ],
      },
      {
        group: "Backend & APIs",
        items: [
          "Python",
          "FastAPI",
          "Node.js",
          "REST API Design",
          "API Integration",
          "GitHub API",
          "Asynchronous Programming",
          "Pydantic",
          "JWT Authentication",
          "OpenAPI",
          "Swagger",
        ],
      },
      {
        group: "Data & Databases",
        items: [
          "MySQL",
          "Qdrant",
          "Query Optimization",
          "Indexing",
          "ORM",
          "Pandas",
          "NumPy",
          "Matplotlib",
          "Seaborn",
          "Power BI",
        ],
      },
      {
        group: "DevOps & Tools",
        items: ["Docker", "Git", "Linux", "Locust (load testing)"],
      },
      {
        group: "Languages & Frontend",
        items: [
          "TypeScript",
          "JavaScript (ES6+)",
          "Next.js",
          "React",
          "C++",
          "PHP",
          "HTML5",
          "CSS3",
        ],
      },
    ],
  },

  contact: {
    blurb:
      "Open to Backend & AI Automation Engineer roles and internships. Email is the fastest way to reach me.",
    email: "soliman.solim22@gmail.com",
    github: "https://github.com/soliman-soli",
    linkedin: "https://www.linkedin.com/in/soliman-ahmed-software",
    resumeUrl: "",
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
      title: "Dawaa Pharmacy",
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
      title: "Fenjan Café · Order by DM",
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
      title: "Mozakra · AI Study Coach",
      description:
        "Paste a lecture or upload a PDF: Gemini writes the quiz, code validates every question, and spaced repetition decides when each one comes back.",
      tags: ["n8n", "Gemini", "Google Sheets", "Google Drive", "Gmail", "Google Docs"],
      status: "live",
      motif: "study",
    },
  ],
} as const;

export type Project = (typeof siteConfig.projects)[number];
