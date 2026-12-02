/**
 * Canonical Portfolio Knowledge & Opportunity Matching Module
 *
 * Single source of truth used by:
 *  - Remote MCP server (/api/mcp)
 *  - Browser-native WebMCP tools (components/WebMCP/WebMCPProvider.js)
 *  - Agent discovery & GEO/AEO endpoints
 */

export const SITE_URL = "https://ghulammujtaba.com";

export const DEVELOPER_PROFILE = {
  name: "Ghulam Mujtaba",
  headline:
    "Full Stack Developer, Data Scientist & AI Specialist | Founder @ Megicode & CampusAxis",
  summary:
    "Software Engineer and technical founder from Lahore, Pakistan specializing in full-stack web engineering (Next.js, React, Node.js, FastAPI), AI/ML & LLM systems (RAG pipelines, TensorFlow, PyTorch, LLM evaluation), and end-to-end product delivery. Founder of Megicode and CampusAxis (260+ Pakistani universities), with 3+ years of AI/ML evaluation experience via Appen for Meta and FANG-tier teams.",
  location: {
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    timezone: "Asia/Karachi (UTC+5)",
    workModes: ["Remote (Global)", "Hybrid (Lahore)", "On-site (Lahore)"],
  },
  availability: {
    status: "available",
    openToRoles: [
      "Software Engineer",
      "Full-Stack Engineer",
      "AI / ML Engineer",
      "Product Engineer",
    ],
    openToConsulting: true,
    agency: {
      name: "Megicode",
      url: "https://www.megicode.com",
      description:
        "Software consultancy and product studio delivering web apps, mobile apps, UI/UX, and AI automation for startups and SMEs.",
    },
    responseTime: "24–48 hours",
  },
  contact: {
    primaryEmail: "hello@ghulammujtaba.com",
    alternateEmail: "ghulammujtaba1005@gmail.com",
    contactPage: `${SITE_URL}/contact`,
    bookCallUrl: "https://calendly.com/ghulammujtaba/30min",
    mentoringUrl: "https://topmate.io/ghulam_mujtaba",
    resumePage: `${SITE_URL}/resume`,
    resumePdf: `${SITE_URL}/Resume.pdf`,
  },
  education: {
    degree: "BSc in Software Engineering",
    institution: "COMSATS University Islamabad, Lahore Campus",
    period: "2022 – 2026",
    url: "https://lahore.comsats.edu.pk/",
  },
  experience: [
    {
      role: "Founder & CTO",
      organization: "Megicode",
      url: "https://www.megicode.com",
      period: "2025 – Present",
      highlights: [
        "Founded hybrid service-and-product software company shipping web, mobile, UI/UX, and AI systems end-to-end.",
        "Delivered commercial client platforms including full-stack clinic management and custom AI automation.",
      ],
    },
    {
      role: "Founder & Product Lead",
      organization: "CampusAxis",
      url: "https://campusaxis.pk",
      period: "2024 – Present",
      highlights: [
        "Built and scaled an academic portal serving students across 260+ Pakistani universities.",
        "Engineered past papers, GPA/CGPA calculators, merit tools, faculty insights, and student community workflows.",
      ],
    },
    {
      role: "AI Data Annotator & LLM Evaluator",
      organization: "Appen / CrowdGen (Remote)",
      period: "Oct 2022 – Jul 2025",
      highlights: [
        "3+ years of AI/ML evaluation, LLM response ranking, red-teaming, localization quality, and search relevance across Meta/FANG-tier projects.",
      ],
    },
  ],
  skills: {
    languages: ["JavaScript", "TypeScript", "Python", "Java", "C", "C++", "R"],
    frontend: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Framer Motion",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Spring Boot",
      "REST APIs",
      "GraphQL",
    ],
    aiMl: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "LangChain",
      "LlamaIndex",
      "RAG Pipelines",
      "LLM Evaluation",
      "Prompt Engineering",
      "Pandas",
      "NumPy",
      "Power BI",
      "Tableau",
    ],
    mobileAndDesktop: ["React Native", "Flutter", "Electron.js"],
    databasesAndCloud: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Firebase",
      "AWS",
      "Docker",
      "Kubernetes",
      "Vercel",
      "Git",
    ],
    design: ["Figma", "UI/UX Design", "Design Systems", "Prototyping"],
  },
  certifications: [
    "Google Advanced Data Analytics Professional Certificate",
    "Google UX Design Professional Certificate",
    "Google Cybersecurity Professional Certificate",
    "Google Project Management Professional Certificate",
    "Google Data Analytics Professional Certificate",
    "Google AI Essentials",
    "Meta Front-End Developer Professional Certificate",
    "Meta Android Developer Certificate",
    "Aspire AI-Integrated Leadership Program (Harvard Faculty)",
    "Microsoft Office Specialist: Word Associate",
  ],
  profiles: {
    website: SITE_URL,
    linkedin: "https://www.linkedin.com/in/ghulamujtabaofficial",
    github: "https://github.com/ghulam-mujtaba5",
    megicode: "https://www.megicode.com",
    campusaxis: "https://campusaxis.pk",
    megilance: "https://megilance.site",
    topmate: "https://topmate.io/ghulam_mujtaba",
    coursera: "https://www.coursera.org/learner/ghulammujtaba",
    kaggle: "https://www.kaggle.com/ghulamujtaba",
    leetcode: "https://leetcode.com/u/ghulam-mujtaba/",
    stackoverflow: "https://stackoverflow.com/users/27756536/ghulam-mujtaba",
    crunchbase: "https://www.crunchbase.com/person/ghulam-mujtaba-d39b",
    devpost: "https://devpost.com/ghulam-mujtaba5",
    indiehackers: "https://www.indiehackers.com/ghulammujtaba",
    behance: "https://www.behance.net/ghulam_mujtaba",
  },
};

export const PORTFOLIO_SERVICES = [
  {
    id: "web-development",
    title: "Full-Stack Web Development",
    url: `${SITE_URL}/services#web-development`,
    description:
      "End-to-end, high-performance web applications built with Next.js, React, Node.js, and MongoDB/PostgreSQL. Specializing in secure, scalable SaaS apps, startup MVPs, and customized workflows.",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TypeScript",
      "PostgreSQL",
    ],
  },
  {
    id: "ai-solutions",
    title: "Custom AI & Chatbot Development",
    url: `${SITE_URL}/services#ai-solutions`,
    description:
      "Integrating generative AI capabilities into business portals: RAG chatbots, prompt engineering pipelines, LLM evaluation, and automated workflows.",
    technologies: [
      "OpenAI API",
      "LangChain",
      "Vector DBs",
      "RAG Pipeline",
      "FastAPI",
      "Python",
      "LlamaIndex",
    ],
  },
  {
    id: "mobile-development",
    title: "Cross-Platform Mobile Apps",
    url: `${SITE_URL}/services#mobile-development`,
    description:
      "Responsive iOS and Android applications using React Native and Flutter with clean state management, offline storage, push notifications, and native features.",
    technologies: [
      "React Native",
      "Flutter",
      "Redux",
      "Firebase",
      "SQLite",
      "App Store Deployments",
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    url: `${SITE_URL}/services#data-science`,
    description:
      "Turning complex datasets into actionable business dashboards, regression/classification models, NLP pipelines, data extraction, and visual analytics.",
    technologies: [
      "Python",
      "TensorFlow",
      "Pandas",
      "Scikit-Learn",
      "Data Analytics",
      "Power BI",
      "Tableau",
    ],
  },
];

export const FEATURED_PROJECTS_FALLBACK = [
  {
    slug: "campusaxis-university-portal",
    title: "CampusAxis — University Portal",
    category: "Web Development",
    description:
      "Comprehensive university portal serving students and faculty across 260+ Pakistani universities with past papers, GPA/CGPA calculators, merit tools, and community workflows.",
    tags: ["Next.js", "React", "Node.js", "MongoDB", "Full Stack"],
    url: `${SITE_URL}/projects/campusaxis-university-portal`,
    liveUrl: "https://campusaxis.pk",
  },
  {
    slug: "megilance-ai-blockchain-freelancing-platform-fyp",
    title: "MegiLance — AI + Blockchain Freelancing Platform (FYP)",
    category: "AI",
    description:
      "AI-powered freelancing marketplace with smart job matching, AI pricing/proposal assistance, fraud detection, and blockchain-based escrow payments built with Next.js and FastAPI.",
    tags: ["Next.js", "FastAPI", "Python", "AI", "Blockchain"],
    url: `${SITE_URL}/projects/megilance-ai-blockchain-freelancing-platform-fyp`,
    liveUrl: "https://megilance.site",
  },
  {
    slug: "pakuni-app",
    title: "PakUni App",
    category: "Software Development",
    description:
      "Mobile app for discovering, comparing, and applying to universities across Pakistan with admission data, fee structures, and rankings.",
    tags: ["React Native", "Flutter", "Mobile", "EdTech"],
    url: `${SITE_URL}/projects/pakuni-app`,
  },
  {
    slug: "healsmart-mobile-app",
    title: "HealSmart — Mobile Health App",
    category: "AI",
    description:
      "AI-assisted mobile health application offering symptom checking, appointment booking, and health record management.",
    tags: ["Mobile", "AI", "Healthcare", "React Native"],
    url: `${SITE_URL}/projects/healsmart-mobile-app`,
  },
  {
    slug: "aesthetics-clinic-website-management-system",
    title: "Aesthetics Clinic Website & Management System",
    category: "Client Projects",
    description:
      "Commercial full-stack web platform for a medical aesthetics clinic with appointment scheduling, client management, service catalog, and admin dashboard.",
    tags: ["Next.js", "MongoDB", "Full Stack", "Client Project"],
    url: `${SITE_URL}/projects/aesthetics-clinic-website-management-system`,
  },
  {
    slug: "pulsefocus-desktop-app",
    title: "PulseFocus — Desktop App",
    category: "Software Development",
    description:
      "Cross-platform productivity desktop application for focus sessions, task management, and time tracking.",
    tags: ["Electron.js", "JavaScript", "Desktop"],
    url: `${SITE_URL}/projects/pulsefocus-desktop-app`,
  },
];

export const PORTFOLIO_ROUTES = [
  { path: "/", label: "Home", description: "Overview, hero, skills, featured projects, and contact" },
  { path: "/about", label: "About", description: "Biography, founder journey, ventures, and tech stack" },
  { path: "/resume", label: "Resume", description: "Experience, education, certifications, and PDF download" },
  { path: "/projects", label: "Projects", description: "Full showcase of web, mobile, AI, and client projects" },
  { path: "/services", label: "Services", description: "Full-stack, AI/chatbot, mobile, and data science offerings" },
  { path: "/insights", label: "Insights", description: "Technical articles on full-stack engineering, AI, and startups" },
  { path: "/contact", label: "Contact", description: "Project inquiry and hiring contact form" },
  { path: "/uses", label: "Uses", description: "Hardware, editor setup, and developer tools" },
  { path: "/search", label: "Search", description: "Search across published projects and technical articles" },
];

/**
 * Normalizes a skill string for loose token matching.
 */
function normalizeToken(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9+.#]/g, " ")
    .trim();
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function textMatchesSkill(combinedText, skill) {
  const lowerSkill = String(skill || "").toLowerCase().trim();
  if (!lowerSkill) return false;
  const rx = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(lowerSkill)}(?:$|[^a-z0-9])`, "i");
  return rx.test(combinedText);
}

/**
 * Evaluates how well Ghulam Mujtaba matches a given role, freelance engagement,
 * or product build request. Used by both WebMCP and remote MCP tools.
 */
export function evaluateOpportunityFit({
  opportunityType = "full-time",
  requirements = "",
  techStack = [],
  locationMode = "remote",
} = {}) {
  const allKnownSkills = [
    ...DEVELOPER_PROFILE.skills.languages,
    ...DEVELOPER_PROFILE.skills.frontend,
    ...DEVELOPER_PROFILE.skills.backend,
    ...DEVELOPER_PROFILE.skills.aiMl,
    ...DEVELOPER_PROFILE.skills.mobileAndDesktop,
    ...DEVELOPER_PROFILE.skills.databasesAndCloud,
    ...DEVELOPER_PROFILE.skills.design,
    "LLM",
    "AI",
    "ML",
    "RAG",
    "SaaS",
    "MVP",
    "MERN",
    "Full Stack",
    "Full-Stack",
    "Blockchain",
    "Chatbot",
  ];

  const requestedStack = Array.isArray(techStack)
    ? techStack
    : typeof techStack === "string"
      ? techStack.split(",").map((s) => s.trim()).filter(Boolean)
      : [];

  const combinedText = `${requirements} ${requestedStack.join(" ")}`.toLowerCase();

  const matchedSkills = [];
  const seen = new Set();

  for (const skill of allKnownSkills) {
    const norm = normalizeToken(skill);
    if (!norm || seen.has(norm)) continue;
    if (textMatchesSkill(combinedText, skill) || textMatchesSkill(combinedText, norm)) {
      matchedSkills.push(skill);
      seen.add(norm);
    }
  }

  const unmatchedRequested = requestedStack.filter((reqSkill) => {
    const reqNorm = normalizeToken(reqSkill);
    if (!reqNorm) return false;
    return !allKnownSkills.some((known) => {
      const knownNorm = normalizeToken(known);
      if (knownNorm === reqNorm) return true;
      return textMatchesSkill(reqNorm, knownNorm) || textMatchesSkill(knownNorm, reqNorm);
    });
  });

  const isAiFocus = /\b(ai|ml|llm|rag|chatbot|data|nlp|python|tensorflow|pytorch|langchain)\b/i.test(
    combinedText,
  );
  const isFullStackFocus = /\b(next|react|node|full[- ]?stack|web|mern|typescript|fastapi|saas|mvp)\b/i.test(
    combinedText,
  );
  const isMobileFocus = /\b(mobile|ios|android|react native|flutter)\b/i.test(
    combinedText,
  );

  const recommendedProjects = [];
  if (isFullStackFocus || !combinedText.trim()) {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[0]); // CampusAxis
  }
  if (isAiFocus || isFullStackFocus || !combinedText.trim()) {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[1]); // MegiLance
  }
  if (isMobileFocus) {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[2]); // PakUni
  }
  if (opportunityType === "project" || opportunityType === "freelance" || opportunityType === "consulting") {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[4]); // Aesthetics Clinic
  }

  const dedupedProjects = recommendedProjects.filter(
    (proj, idx, arr) => arr.findIndex((p) => p.slug === proj.slug) === idx,
  );

  let fitLevel = "Strong Match";
  if (requestedStack.length > 0 && matchedSkills.length === 0) {
    fitLevel = "Partial / Transferable Match";
  } else if (matchedSkills.length >= 3 || isAiFocus || isFullStackFocus) {
    fitLevel = "High-Confidence Match";
  }

  return {
    candidate: DEVELOPER_PROFILE.name,
    headline: DEVELOPER_PROFILE.headline,
    opportunityType,
    locationMode,
    locationCompatibility:
      "Available immediately for Remote (Global) and Hybrid/On-site in Lahore, Pakistan.",
    fitLevel,
    matchedSkills,
    additionalRequestedSkillsToVerify: unmatchedRequested,
    relevantProofPoints: [
      "Founder & CTO of Megicode — shipped commercial web, mobile, and AI client systems end-to-end.",
      "Founder of CampusAxis — scaled a student platform across 260+ Pakistani universities.",
      "Built MegiLance — Next.js + FastAPI AI & blockchain freelancing platform.",
      "3+ years of LLM evaluation, red-teaming, and search relevance experience via Appen for Meta/FANG-tier AI systems.",
      "BSc Software Engineering (COMSATS University Islamabad, 2022–2026) + 10 verified Google/Meta/Harvard Aspire credentials.",
    ],
    recommendedProjects: dedupedProjects,
    recommendedNextSteps: [
      {
        action: "Book a 30-minute discovery/interview call",
        url: DEVELOPER_PROFILE.contact.bookCallUrl,
      },
      {
        action: "Send inquiry via portfolio contact form",
        url: DEVELOPER_PROFILE.contact.contactPage,
      },
      {
        action: "Email directly",
        url: `mailto:${DEVELOPER_PROFILE.contact.primaryEmail}`,
      },
      {
        action: "Download Resume PDF",
        url: DEVELOPER_PROFILE.contact.resumePdf,
      },
    ],
  };
}
