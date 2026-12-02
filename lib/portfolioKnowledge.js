/**
 * Canonical Portfolio Knowledge & Opportunity Matching Module
 *
 * Single source of truth used by:
 *  - Remote MCP server (/api/mcp)
 *  - Browser-native WebMCP tools (components/WebMCP/WebMCPProvider.js)
 *  - Agent discovery & GEO/AEO endpoints
 *
 * Synchronized with verified career records in SuperMemory.
 */

export const SITE_URL = "https://ghulammujtaba.com";

export const DEVELOPER_PROFILE = {
  name: "Ghulam Mujtaba",
  headline:
    "AI Engineer & Full-Stack Product Builder | Founder & CTO @ Megicode | LLM Evaluation (3+ Yrs AI/ML) | Next.js · FastAPI · Python · Supabase · Turso",
  summary:
    "Software Engineer (BSc SE, COMSATS Lahore '26), AI/ML Specialist, and Technical Founder based in Lahore, Pakistan. Founder & CTO of Megicode and Founder of CampusAxis (serving 260,000+ students across 260+ Pakistani universities, 5.37M+ Google Search impressions). Brings 3+ years of multi-turn LLM evaluation, red-teaming, and Urdu/English localization experience via Appen and Micro1 for Meta and Silicon Valley AI teams. Ships end-to-end AI SaaS MVPs, RAG agents, commercial healthcare/e-commerce platforms, desktop POS systems, and rescues vibe-coded prototypes (Lovable, Bolt.new, Cursor, Replit, v0) into secure, production-ready applications.",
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
      "AI Engineer",
      "Full-Stack Engineer",
      "Software Engineer",
      "Product Engineer",
      "LLM Evaluation / AI Data Specialist",
      "Fractional CTO / Technical Co-founder",
    ],
    openToConsulting: true,
    openToFreelance: true,
    specializedWedges: [
      "AI App Rescue & Vibe-Coded Prototype Production Engineering (Lovable, Bolt.new, Cursor, Replit, v0, Base44)",
      "Web App Security Audits & Supabase RLS / OWASP Remediation",
      "Custom Agentic AI & Business RAG Chatbots",
      "AI SaaS MVP & Full-Stack Product Engineering (Next.js + FastAPI + Supabase/Turso)",
    ],
    agency: {
      name: "Megicode",
      url: "https://www.megicode.com",
      tagline: "If You Can Imagine It, We Can Build It.",
      description:
        "Hybrid AI software product and service studio co-founded with Azan Wahla, delivering AI SaaS MVPs, workflow agents, web/mobile platforms, UI/UX design, and technical audits for startups, clinics, and SMEs.",
    },
    responseTime: "24–48 hours",
  },
  contact: {
    primaryEmail: "hello@ghulammujtaba.com",
    alternateEmail: "ghulammujtaba1005@gmail.com",
    companyEmail: "contact@megicode.com",
    phone: "+92 317 710 7849",
    contactPage: `${SITE_URL}/contact`,
    bookCallUrl: "https://calendly.com/ghulammujtaba/30min",
    megicodeDiscoveryCallUrl: "https://calendly.com/megicode/30min",
    hubspotMeetingsUrl: "https://meetings-na2.hubspot.com/megicode",
    mentoringUrl: "https://topmate.io/ghulam_mujtaba",
    fiverrUrl: "https://www.fiverr.com/users/ghulam__mujtaba",
    upworkUrl: "https://www.upwork.com/freelancers/~011d310feb2de1bfd7",
    resumePage: `${SITE_URL}/resume`,
    resumePdf: `${SITE_URL}/Resume.pdf`,
  },
  education: {
    degree: "BSc in Software Engineering (BSE)",
    institution: "COMSATS University Islamabad, Lahore Campus",
    period: "Sep 2022 – Jun 2026",
    status: "Completed (Class of 2026)",
    url: "https://lahore.comsats.edu.pk/",
  },
  experience: [
    {
      role: "Founder & CTO",
      organization: "Megicode",
      url: "https://www.megicode.com",
      period: "2025 – Present",
      highlights: [
        "Co-founded hybrid AI software product & service studio delivering production web, mobile, UI/UX, and AI automation systems for startups and commercial clients.",
        "Architected and shipped The Aesthetics Place commercial healthcare platform (aestheticsplace.pk) with role-based clinic portal, TipTap clinical notes, automated billing, and a 364-entry bilingual AI chatbot KB.",
        "Built high-converting conversion funnel for European agency Wajdan Digital Alchemy (wajdan.co), raising Meta ad audit show-up rates from 28% to 84%.",
      ],
    },
    {
      role: "Founder & Product Lead",
      organization: "CampusAxis",
      url: "https://campusaxis.pk",
      period: "2024 – Present",
      highlights: [
        "Built and scaled Pakistan's university intelligence ecosystem serving 260,000+ students across 260+ universities and published on Microsoft Store (v1.0.1.0, ID: 9PC9P5QGPG7D).",
        "Achieved 5.37M+ search impressions, 164k+ organic clicks, and #1–#3 Google rankings for university merit/GPA calculators; hosts 48,700+ past papers, 8,100+ study resources, and 440+ faculty reviews.",
      ],
    },
    {
      role: "AI Data Annotator & LLM Evaluator",
      organization: "Appen / CrowdGen & Micro1 (Remote)",
      period: "Oct 2022 – 2025 (3+ years)",
      highlights: [
        "3+ years of multi-turn LLM evaluation, red-teaming, safety assessment, search relevance, and Urdu/English localization quality across projects (Uolo V2, Fireweed, Plumeria V2, Emerald) for Meta and Silicon Valley AI teams.",
      ],
    },
    {
      role: "Business Development Intern",
      organization: "Cubic Solutions Inc.",
      period: "May 2025 – Aug 2025",
      highlights: [
        "Prepared formal client technical proposals, mobile-first Figma prototypes, WCAG 2.1 AA accessibility audits, and B2B growth campaigns.",
      ],
    },
    {
      role: "Machine Learning Intern (Selected Offer)",
      organization: "Arch Technologies",
      period: "2025",
      highlights: [
        "Selected for ML Engineering internship (Offer ID: ARCH-2505-0115) following applied TensorFlow/PyTorch and data science work.",
      ],
    },
  ],
  skills: {
    languages: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "SQL",
      "Solidity",
      "C",
      "C++",
      "R",
    ],
    frontend: [
      "React",
      "React 19",
      "Next.js",
      "Next.js 15",
      "Next.js 16",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Framer Motion",
      "TanStack Table",
      "TipTap",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Spring Boot",
      "REST APIs",
      "GraphQL",
      "Drizzle ORM",
      "Resend",
    ],
    aiMl: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "OpenAI API",
      "Anthropic Claude",
      "Claude API",
      "Google Gemini",
      "DeepSeek",
      "LangChain",
      "LlamaIndex",
      "RAG Pipelines",
      "AI Agents",
      "Tool Calling",
      "MCP",
      "WebMCP",
      "LLM Evaluation",
      "Prompt Engineering",
      "Data Annotation",
      "Search Relevance",
      "Urdu Localization",
      "Pandas",
      "NumPy",
      "SciPy",
      "Power BI",
      "Tableau",
    ],
    mobileAndDesktop: [
      "React Native",
      "Flutter",
      "Electron.js",
      "JavaFX",
      "Google Play Console",
      "Microsoft Store Publishing",
    ],
    databasesAndCloud: [
      "Supabase",
      "Supabase RLS",
      "Turso",
      "libSQL",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Firebase",
      "Cloudflare R2",
      "AWS",
      "AWS S3",
      "DigitalOcean",
      "Docker",
      "Kubernetes",
      "Vercel",
      "Git",
    ],
    securityTestingAndSeo: [
      "Web Security",
      "OWASP",
      "Security Audit",
      "Penetration Testing",
      "Playwright",
      "Automated Software Testing",
      "DevSecOps",
      "Technical SEO",
      "GEO",
      "AEO",
      "WCAG",
    ],
    vibeCodeRescueAndEcommerce: [
      "Vibe Coding Rescue",
      "Lovable",
      "Bolt.new",
      "Cursor",
      "Replit",
      "v0",
      "Base44",
      "Stripe",
      "Smart Contracts",
      "Web3",
      "MetaMask",
      "ZATCA",
      "POS",
    ],
    designAndLeadership: [
      "Figma",
      "UI/UX Design",
      "Design Systems",
      "Prototyping",
      "Product Engineering",
      "Fractional CTO",
      "Technical Co-founder",
      "Jira",
      "Notion",
      "Payload CMS",
    ],
  },
  certifications: [
    "Google AI Professional Certificate (May 2026 — Credly: https://www.credly.com/go/0O7aHDNz)",
    "Google AI Essentials",
    "Google Advanced Data Analytics Professional Certificate",
    "Google Data Analytics Professional Certificate",
    "Google Cybersecurity Professional Certificate",
    "Google UX Design Professional Certificate",
    "Google Project Management Professional Certificate",
    "Meta Front-End Developer Professional Certificate",
    "Meta Android Developer Specialization",
    "Aspire Leaders Program Alumnus (Harvard Faculty-led AI-Integrated Leadership)",
    "Microsoft Office Specialist: Word Associate",
    "Verified Google Play Developer & Microsoft Store Publisher",
  ],
  languagesSpoken: [
    { language: "English", proficiency: "Full Professional" },
    { language: "Urdu", proficiency: "Native / Bilingual (including LLM localization)" },
  ],
  profiles: {
    website: SITE_URL,
    linkedin: "https://www.linkedin.com/in/ghulamujtabaofficial",
    github: "https://github.com/ghulam-mujtaba5",
    megicode: "https://www.megicode.com",
    campusaxis: "https://campusaxis.pk",
    megilance: "https://megilance.site",
    aestheticsplace: "https://aestheticsplace.pk",
    fiverr: "https://www.fiverr.com/users/ghulam__mujtaba",
    upwork: "https://www.upwork.com/freelancers/~011d310feb2de1bfd7",
    topmate: "https://topmate.io/ghulam_mujtaba",
    calendly: "https://calendly.com/ghulammujtaba/30min",
    megicodeCalendly: "https://calendly.com/megicode/30min",
    credlyAiCert: "https://www.credly.com/go/0O7aHDNz",
    coursera: "https://www.coursera.org/learner/ghulammujtaba",
    gdg: "https://gdg.community.dev/u/ghulam7/#/about",
    kaggle: "https://www.kaggle.com/ghulamujtaba",
    leetcode: "https://leetcode.com/u/ghulam-mujtaba/",
    stackoverflow: "https://stackoverflow.com/users/27756536/ghulam-mujtaba",
    crunchbase: "https://www.crunchbase.com/person/ghulam-mujtaba-d39b",
    devpost: "https://devpost.com/ghulam-mujtaba5",
    indiehackers: "https://www.indiehackers.com/ghulammujtaba",
    behance: "https://www.behance.net/ghulam_mujtaba",
    linktree: "https://www.linktree.com/ghulam__mujtaba",
  },
};

export const PORTFOLIO_SERVICES = [
  {
    id: "web-development",
    title: "Full-Stack Web Development & AI SaaS MVPs",
    url: `${SITE_URL}/services#web-development`,
    description:
      "End-to-end production web applications and AI SaaS MVPs built with Next.js 15/16, React 19, TypeScript, FastAPI, Node.js, Supabase, Turso (libSQL), and MongoDB. Also rescues vibe-coded prototypes (Lovable, Bolt.new, Cursor, Replit, v0) into secure, scalable products.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "Supabase",
      "Turso",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    id: "ai-solutions",
    title: "Custom Agentic AI & RAG Chatbot Development",
    url: `${SITE_URL}/services#ai-solutions`,
    description:
      "Production generative AI integration: multi-model routing (OpenAI, Claude, Gemini, DeepSeek), RAG knowledge bases, tool-calling AI agents, WebMCP/MCP endpoints, LLM evaluation, and automated business workflows.",
    technologies: [
      "OpenAI API",
      "Anthropic Claude",
      "Google Gemini",
      "LangChain",
      "RAG Pipeline",
      "FastAPI",
      "Python",
      "LlamaIndex",
      "MCP",
    ],
  },
  {
    id: "security-and-rescue",
    title: "Web App Security Audits, Supabase RLS & AI App Rescue",
    url: `${SITE_URL}/services#web-development`,
    description:
      "OWASP vulnerability remediation, Supabase Row-Level Security (RLS) policy hardening, multi-tenant data isolation, Playwright E2E QA, and fixing broken auth/APIs in AI-generated apps (Lovable, Bolt.new, Replit, Cursor).",
    technologies: [
      "Supabase RLS",
      "OWASP",
      "Next.js",
      "Playwright",
      "DevSecOps",
      "PostgreSQL",
    ],
  },
  {
    id: "mobile-development",
    title: "Cross-Platform Mobile & Desktop Applications",
    url: `${SITE_URL}/services#mobile-development`,
    description:
      "iOS, Android, and desktop applications using React Native, Flutter, Electron.js, and JavaFX — from Play Store / Microsoft Store publishing to offline-first SQLite POS & ZATCA compliance.",
    technologies: [
      "React Native",
      "Flutter",
      "Electron.js",
      "JavaFX",
      "SQLite",
      "Firebase",
      "Google Play Console",
      "Microsoft Store",
    ],
  },
  {
    id: "data-science",
    title: "Data Science, ML Models & Analytics",
    url: `${SITE_URL}/services#data-science`,
    description:
      "Predictive ML models, A/B testing, NLP classification, data extraction pipelines, and executive BI dashboards in Python, TensorFlow, PyTorch, Pandas, SciPy, Power BI, and Tableau.",
    technologies: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Pandas",
      "Scikit-Learn",
      "Power BI",
      "Tableau",
    ],
  },
];

export const FEATURED_PROJECTS_FALLBACK = [
  {
    slug: "campusaxis-university-portal",
    title: "CampusAxis — AI University Intelligence Portal",
    category: "Web Development",
    description:
      "Flagship EdTech ecosystem serving 260,000+ students across 260+ Pakistani universities (live on Web and Microsoft Store). 5.37M+ search impressions, 164k+ organic clicks, 48,700+ past papers, 8,100+ resources, 440+ faculty reviews, GPA/merit calculators, and Claude RAG.",
    tags: ["Next.js", "React", "Turso", "Cloudflare R2", "MongoDB", "Claude API", "Microsoft Store"],
    url: `${SITE_URL}/projects/campusaxis-university-portal`,
    liveUrl: "https://campusaxis.pk",
  },
  {
    slug: "aesthetics-clinic-website-management-system",
    title: "The Aesthetics Place — Commercial Healthcare Platform & AI Clinic System",
    category: "Client Projects",
    description:
      "Live commercial healthcare platform & clinic operations system in Sheikhupura: SEO patient portal + role-based staff portal, TipTap clinical notes, Turso libSQL, TanStack Table, AWS S3, zero-error automated billing, and a 364-entry bilingual AI chatbot KB covering 34 treatments.",
    tags: ["Next.js", "Turso", "TipTap", "TanStack Table", "AWS S3", "AI Chatbot", "Client Project"],
    url: `${SITE_URL}/projects/aesthetics-clinic-website-management-system`,
    liveUrl: "https://aestheticsplace.pk",
  },
  {
    slug: "megilance-ai-blockchain-freelancing-platform-fyp",
    title: "MegiLance — AI + Blockchain Freelancing Platform (FYP)",
    category: "AI",
    description:
      "Hybrid Web2/Web3 AI freelancing marketplace (Next.js 16 + FastAPI, 750+ API endpoints, 229 pages, 522 components, 12 AI services / 65 AI endpoints, Solidity smart contract MetaMask escrow, 80+ Turso libSQL tables deployed on DigitalOcean).",
    tags: ["Next.js", "FastAPI", "Python", "AI", "Solidity", "Blockchain", "Turso", "DigitalOcean"],
    url: `${SITE_URL}/projects/megilance-ai-blockchain-freelancing-platform-fyp`,
    liveUrl: "https://megilance.site",
  },
  {
    slug: "pakuni-app",
    title: "PakUni — Pakistan University Discovery & Admissions App",
    category: "Software Development",
    description:
      "100% completed personal mobile/portal product built with Flutter for discovering, comparing, and applying to Pakistani universities with admission data, fee structures, and rankings.",
    tags: ["Flutter", "Mobile", "EdTech", "Google Play"],
    url: `${SITE_URL}/projects/pakuni-app`,
  },
  {
    slug: "healsmart-mobile-app",
    title: "HealSmart — Mobile Health Platform",
    category: "AI",
    description:
      "AI-assisted mobile health application offering symptom checking, appointment booking, and health record management.",
    tags: ["Mobile", "AI", "Healthcare", "React Native"],
    url: `${SITE_URL}/projects/healsmart-mobile-app`,
  },
  {
    slug: "pulsefocus-desktop-app",
    title: "PulseFocus — AI Eye-Strain & Productivity Desktop App",
    category: "Software Development",
    description:
      "Cross-platform Electron.js desktop application using OpenCV AI blink detection to reduce eye strain alongside focus sessions and task tracking.",
    tags: ["Electron.js", "OpenCV", "JavaScript", "Desktop", "AI"],
    url: `${SITE_URL}/projects/pulsefocus-desktop-app`,
  },
  {
    slug: "wajdan-digital-alchemy",
    title: "Wajdan Digital Alchemy — European Agency Growth Funnel",
    category: "Client Projects",
    description:
      "High-converting Next.js, Tailwind CSS, and Framer Motion sales platform breaking down a 5-layer growth funnel for paid Meta traffic — lifting audit show-up rates from 28% to 84%.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Client Project"],
    url: `${SITE_URL}/projects`,
    liveUrl: "https://wajdan.co",
  },
  {
    slug: "javafx-bookstore-pos",
    title: "Bookstore POS & Stationery Billing System (Microsoft Store)",
    category: "Software Development",
    description:
      "JavaFX 21 LTS + AtlantaFX Fluent desktop POS with embedded SQLite, barcode scanner wedge, split tenders, X/Z cash drawer reports, ZATCA Phase 1/2 QR e-invoicing, 537 passing Maven tests, and MSIX Store release (9NBRRJ4D4QKS).",
    tags: ["Java", "JavaFX", "SQLite", "POS", "ZATCA", "Microsoft Store"],
    url: `${SITE_URL}/projects`,
  },
  {
    slug: "bargain-store-uk",
    title: "Bargain Store UK & TechExpert UK",
    category: "Client Projects",
    description:
      "Completed UK freelance platforms: hardware e-commerce storefront (Bargain Store) and modern IT consultancy portal (TechExpert UK) built with Next.js, React, Node.js, and SQLite.",
    tags: ["Next.js", "React", "Node.js", "SQLite", "E-Commerce", "Client Project"],
    url: `${SITE_URL}/projects`,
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
 * security/vibe-code rescue, or product build request.
 * Used by both WebMCP and remote MCP tools.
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
    ...DEVELOPER_PROFILE.skills.securityTestingAndSeo,
    ...DEVELOPER_PROFILE.skills.vibeCodeRescueAndEcommerce,
    ...DEVELOPER_PROFILE.skills.designAndLeadership,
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
    "RLS",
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

  const isAiFocus =
    /\b(ai|ml|llm|rag|chatbot|agent|agentic|claude|gemini|openai|data|nlp|python|tensorflow|pytorch|langchain|annotation|evaluation|urdu)\b/i.test(
      combinedText,
    );
  const isFullStackFocus =
    /\b(next|react|node|full[- ]?stack|web|mern|typescript|fastapi|saas|mvp|supabase|turso|drizzle|postgres)\b/i.test(
      combinedText,
    );
  const isSecurityOrRescueFocus =
    /\b(security|owasp|rls|audit|pentest|penetration|lovable|bolt|replit|cursor|v0|base44|vibe[- ]?cod|rescue|playwright)\b/i.test(
      combinedText,
    );
  const isMobileOrDesktopFocus =
    /\b(mobile|ios|android|react native|flutter|desktop|electron|javafx|pos|zatca|store)\b/i.test(
      combinedText,
    );

  const recommendedProjects = [];
  if (isFullStackFocus || !combinedText.trim()) {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[0]); // CampusAxis
  }
  if (isAiFocus || isFullStackFocus || !combinedText.trim()) {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[2]); // MegiLance
  }
  if (
    isSecurityOrRescueFocus ||
    opportunityType === "project" ||
    opportunityType === "freelance" ||
    opportunityType === "consulting"
  ) {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[1]); // Aesthetics Place
  }
  if (isMobileOrDesktopFocus) {
    recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[3]); // PakUni
    if (/\b(desktop|electron|javafx|pos|zatca|java)\b/i.test(combinedText)) {
      recommendedProjects.push(FEATURED_PROJECTS_FALLBACK[7]); // Bookstore POS
    }
  }

  const dedupedProjects = recommendedProjects.filter(
    (proj, idx, arr) => arr.findIndex((p) => p.slug === proj.slug) === idx,
  );

  let fitLevel = "Strong Match";
  if (requestedStack.length > 0 && matchedSkills.length === 0 && !isSecurityOrRescueFocus) {
    fitLevel = "Partial / Transferable Match";
  } else if (
    matchedSkills.length >= 3 ||
    isAiFocus ||
    isFullStackFocus ||
    isSecurityOrRescueFocus
  ) {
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
      "Founder & CTO of Megicode — shipped commercial client platforms including The Aesthetics Place (role-based portal, TipTap notes, zero-error billing, 364-entry AI chatbot KB) and Wajdan Digital Alchemy (raised audit show-ups from 28% to 84%).",
      "Founder of CampusAxis — scaled to 260,000+ students across 260+ Pakistani universities, 5.37M+ search impressions, 164k+ organic clicks, and published on Microsoft Store.",
      "Built MegiLance (Next.js 16 + FastAPI) — 750+ API endpoints, 12 AI services, Solidity smart contract escrow, 80+ Turso libSQL tables.",
      "3+ years of multi-turn LLM evaluation, red-teaming, search relevance, and Urdu/English localization via Appen & Micro1 for Meta and Silicon Valley AI teams.",
      "Google AI Professional Certificate (May 2026), Google Cybersecurity, Google Advanced Data Analytics, Google UX, Meta Front-End & Android certifications, BSc Software Engineering (COMSATS Lahore, 2022–2026).",
    ],
    recommendedProjects: dedupedProjects,
    recommendedNextSteps: [
      {
        action: "Book a 30-minute discovery/interview call (Personal)",
        url: DEVELOPER_PROFILE.contact.bookCallUrl,
      },
      {
        action: "Book a Megicode Project Discovery Call (Agency / MVP / Rescue)",
        url: DEVELOPER_PROFILE.contact.megicodeDiscoveryCallUrl,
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
