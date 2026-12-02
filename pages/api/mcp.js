import Project from "../../models/Project";
import Article from "../../models/Article";
import Resume from "../../models/Resume";
import {
  SITE_URL,
  DEVELOPER_PROFILE,
  PORTFOLIO_SERVICES,
  FEATURED_PROJECTS_FALLBACK,
  PORTFOLIO_ROUTES,
  evaluateOpportunityFit,
} from "../../lib/portfolioKnowledge";

const PROTOCOL_VERSION = "2025-03-26";
const SERVER_INFO = {
  name: "ghulam-mujtaba-portfolio",
  title: "Ghulam Mujtaba Portfolio MCP Server",
  version: "1.0.0",
};

const SERVER_INSTRUCTIONS =
  "Read-only Model Context Protocol server for Ghulam Mujtaba (Full Stack Developer, AI/ML Specialist, Founder of Megicode & CampusAxis). Use these tools to inspect his profile, search live projects and technical articles, evaluate opportunity fit for roles or software builds, and retrieve booking/contact channels.";

const MCP_TOOLS = [
  {
    name: "get_developer_profile",
    title: "Get Developer Profile",
    description:
      "Retrieve Ghulam Mujtaba's verified professional summary, experience (Megicode, CampusAxis, Appen), skills, education, certifications, availability, and contact links.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "search_projects",
    title: "Search Portfolio Projects",
    description:
      "Search Ghulam Mujtaba's published software, web, mobile, and AI projects by keyword or category.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional search keyword (e.g., 'AI', 'Next.js', 'CampusAxis', 'blockchain').",
        },
        category: {
          type: "string",
          description: "Optional category filter (e.g., 'Web Development', 'AI', 'Software Development', 'Client Projects').",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 25,
          default: 10,
          description: "Maximum number of projects to return.",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "search_articles",
    title: "Search Technical Insights & Articles",
    description:
      "Search Ghulam Mujtaba's published technical articles and engineering insights by keyword or tag.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional search keyword or topic.",
        },
        tag: {
          type: "string",
          description: "Optional tag filter.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 25,
          default: 10,
          description: "Maximum number of articles to return.",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "list_services",
    title: "List Engineering & AI Services",
    description:
      "List services offered by Ghulam Mujtaba and Megicode (full-stack web, custom AI/RAG chatbots, mobile apps, data science) with tech stacks and booking links.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "evaluate_opportunity_fit",
    title: "Evaluate Opportunity or Role Fit",
    description:
      "Evaluate how Ghulam Mujtaba fits a specific job role, freelance contract, or software/AI project based on requirements, tech stack, and work location mode.",
    inputSchema: {
      type: "object",
      properties: {
        opportunityType: {
          type: "string",
          enum: ["full-time", "contract", "freelance", "project", "consulting"],
          description: "Type of opportunity or engagement.",
        },
        requirements: {
          type: "string",
          description: "Plain-text summary of role responsibilities or project scope.",
        },
        techStack: {
          type: "array",
          items: { type: "string" },
          description: "Requested technologies (e.g., ['Next.js', 'Python', 'RAG', 'MongoDB']).",
        },
        locationMode: {
          type: "string",
          enum: ["remote", "hybrid", "onsite"],
          description: "Preferred work arrangement.",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "get_resume_and_contact",
    title: "Get Resume & Contact Channels",
    description:
      "Retrieve Ghulam Mujtaba's active resume metadata/PDF link, email addresses, Calendly 30-min booking link, Topmate mentoring link, and direct contact URL.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
];

const MCP_RESOURCES = [
  {
    uri: "portfolio://profile",
    name: "Developer Profile",
    description: "Structured identity, experience, skills, education, and certifications for Ghulam Mujtaba.",
    mimeType: "application/json",
  },
  {
    uri: "portfolio://services",
    name: "Engineering & AI Services",
    description: "Services offered by Ghulam Mujtaba and Megicode.",
    mimeType: "application/json",
  },
  {
    uri: "portfolio://routes",
    name: "Canonical Portfolio Routes",
    description: "Human-facing pages and URLs across ghulammujtaba.com.",
    mimeType: "application/json",
  },
];

function escapeRegex(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Accept, Mcp-Session-Id, Last-Event-ID",
  );
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
}

async function safeDbConnect() {
  if (!process.env.MONGODB_URI) return false;
  try {
    const { default: dbConnect } = await import("../../lib/mongoose");
    await dbConnect();
    return true;
  } catch {
    return false;
  }
}

async function runTool(name, args = {}) {
  switch (name) {
    case "get_developer_profile": {
      return {
        ...DEVELOPER_PROFILE,
        canonicalPages: PORTFOLIO_ROUTES.map((r) => ({
          ...r,
          url: `${SITE_URL}${r.path}`,
        })),
      };
    }

    case "search_projects": {
      const queryText = typeof args.query === "string" ? args.query.trim() : "";
      const category = typeof args.category === "string" ? args.category.trim() : "";
      const limit = Math.min(Math.max(parseInt(args.limit, 10) || 10, 1), 25);

      const connected = await safeDbConnect();
      if (connected) {
        try {
          const filter = { published: true };
          if (category && category.toLowerCase() !== "all") {
            filter.category = new RegExp(`^${escapeRegex(category)}$`, "i");
          }
          if (queryText) {
            const rx = new RegExp(escapeRegex(queryText), "i");
            filter.$or = [{ title: rx }, { description: rx }, { tags: rx }];
          }
          const docs = await Project.find(filter)
            .select("title slug description category tags links createdAt")
            .sort({ displayOrder: 1, createdAt: -1 })
            .limit(limit)
            .lean();

          if (docs.length > 0 || !queryText) {
            return {
              source: "database",
              total: docs.length,
              projects: docs.map((p) => ({
                title: p.title,
                slug: p.slug,
                category: p.category || "Others",
                description: p.description,
                tags: Array.isArray(p.tags) ? p.tags : [],
                url: `${SITE_URL}/projects/${p.slug}`,
                liveUrl: p.links?.live || undefined,
                githubUrl: p.links?.github || undefined,
              })),
            };
          }
        } catch {
          // Fall through to curated static fallback
        }
      }

      const lowerQ = queryText.toLowerCase();
      const lowerCat = category.toLowerCase();
      const filtered = FEATURED_PROJECTS_FALLBACK.filter((p) => {
        const matchesCat =
          !lowerCat || lowerCat === "all" || p.category.toLowerCase() === lowerCat;
        const matchesQuery =
          !lowerQ ||
          p.title.toLowerCase().includes(lowerQ) ||
          p.description.toLowerCase().includes(lowerQ) ||
          p.tags.some((t) => t.toLowerCase().includes(lowerQ));
        return matchesCat && matchesQuery;
      }).slice(0, limit);

      return {
        source: "curated_fallback",
        total: filtered.length,
        projects: filtered,
      };
    }

    case "search_articles": {
      const queryText = typeof args.query === "string" ? args.query.trim() : "";
      const tag = typeof args.tag === "string" ? args.tag.trim() : "";
      const limit = Math.min(Math.max(parseInt(args.limit, 10) || 10, 1), 25);

      const connected = await safeDbConnect();
      if (connected) {
        try {
          const now = new Date();
          const filter = {
            published: true,
            $or: [{ publishAt: null }, { publishAt: { $lte: now } }],
          };
          if (tag) {
            filter.tags = new RegExp(`^${escapeRegex(tag)}$`, "i");
          }
          if (queryText) {
            const rx = new RegExp(escapeRegex(queryText), "i");
            filter.$and = [
              {
                $or: [{ title: rx }, { excerpt: rx }, { tags: rx }, { categories: rx }],
              },
            ];
          }
          const docs = await Article.find(filter)
            .select("title slug excerpt tags categories readingTime createdAt")
            .sort({ createdAt: -1 })
            .limit(limit)
            .lean();

          return {
            source: "database",
            total: docs.length,
            articles: docs.map((a) => ({
              title: a.title,
              slug: a.slug,
              excerpt: a.excerpt,
              tags: Array.isArray(a.tags) ? a.tags : [],
              categories: Array.isArray(a.categories) ? a.categories : [],
              readingTimeMinutes: a.readingTime || undefined,
              url: `${SITE_URL}/insights/${a.slug}`,
              publishedAt: a.createdAt,
            })),
          };
        } catch {
          // Fall through safely
        }
      }

      return {
        source: "curated_fallback",
        total: 0,
        articles: [],
        browseUrl: `${SITE_URL}/insights`,
        feedUrl: `${SITE_URL}/feed.xml`,
      };
    }

    case "list_services": {
      return {
        provider: DEVELOPER_PROFILE.name,
        agency: DEVELOPER_PROFILE.availability.agency,
        servicesPage: `${SITE_URL}/services`,
        bookCallUrl: DEVELOPER_PROFILE.contact.bookCallUrl,
        services: PORTFOLIO_SERVICES,
      };
    }

    case "evaluate_opportunity_fit": {
      return evaluateOpportunityFit(args || {});
    }

    case "get_resume_and_contact": {
      let activeResume = null;
      const connected = await safeDbConnect();
      if (connected) {
        try {
          const doc = await Resume.findOne({ isActive: true })
            .sort({ createdAt: -1 })
            .select("filename url fileId updatedAt createdAt")
            .lean();
          if (doc) {
            activeResume = {
              filename: doc.filename,
              downloadUrl: doc.fileId
                ? `${SITE_URL}/api/download-resume?id=${doc.fileId}&filename=${encodeURIComponent(doc.filename || "Resume.pdf")}`
                : doc.url || DEVELOPER_PROFILE.contact.resumePdf,
              updatedAt: doc.updatedAt || doc.createdAt,
            };
          }
        } catch {
          // Use static fallback
        }
      }

      return {
        contact: DEVELOPER_PROFILE.contact,
        availability: DEVELOPER_PROFILE.availability,
        location: DEVELOPER_PROFILE.location,
        resume: activeResume || {
          filename: "Resume.pdf",
          downloadUrl: DEVELOPER_PROFILE.contact.resumePdf,
        },
        profiles: DEVELOPER_PROFILE.profiles,
      };
    }

    default:
      return null;
  }
}

function readResource(uri) {
  switch (uri) {
    case "portfolio://profile":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(DEVELOPER_PROFILE, null, 2),
      };
    case "portfolio://services":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(PORTFOLIO_SERVICES, null, 2),
      };
    case "portfolio://routes":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(
          PORTFOLIO_ROUTES.map((r) => ({ ...r, url: `${SITE_URL}${r.path}` })),
          null,
          2,
        ),
      };
    default:
      return null;
  }
}

async function handleJsonRpcMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || !msg.method) {
    return {
      jsonrpc: "2.0",
      id: msg?.id ?? null,
      error: { code: -32600, message: "Invalid Request" },
    };
  }

  const { id, method, params = {} } = msg;
  const isNotification = id === undefined || id === null;

  if (method === "notifications/initialized" || method.startsWith("notifications/")) {
    return null;
  }

  let result;
  try {
    switch (method) {
      case "initialize":
        result = {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
          },
          serverInfo: SERVER_INFO,
          instructions: SERVER_INSTRUCTIONS,
        };
        break;

      case "ping":
        result = {};
        break;

      case "tools/list":
        result = { tools: MCP_TOOLS };
        break;

      case "tools/call": {
        const toolName = params?.name;
        const toolArgs = params?.arguments || {};
        if (!toolName || !MCP_TOOLS.some((t) => t.name === toolName)) {
          return isNotification
            ? null
            : {
                jsonrpc: "2.0",
                id,
                error: { code: -32602, message: `Unknown tool: ${String(toolName || "")}` },
              };
        }
        const toolResult = await runTool(toolName, toolArgs);
        result = {
          content: [
            {
              type: "text",
              text: JSON.stringify(toolResult, null, 2),
            },
          ],
          structuredContent: toolResult,
          isError: false,
        };
        break;
      }

      case "resources/list":
        result = { resources: MCP_RESOURCES };
        break;

      case "resources/read": {
        const uri = params?.uri;
        const resource = readResource(uri);
        if (!resource) {
          return isNotification
            ? null
            : {
                jsonrpc: "2.0",
                id,
                error: { code: -32602, message: `Unknown resource URI: ${String(uri || "")}` },
              };
        }
        result = { contents: [resource] };
        break;
      }

      default:
        return isNotification
          ? null
          : {
              jsonrpc: "2.0",
              id,
              error: { code: -32601, message: `Method not found: ${method}` },
            };
    }
  } catch (error) {
    return isNotification
      ? null
      : {
          jsonrpc: "2.0",
          id,
          error: {
            code: -32603,
            message: "Internal MCP execution error",
            data: error?.message || "Unknown error",
          },
        };
  }

  return isNotification ? null : { jsonrpc: "2.0", id, result };
}

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method === "GET") {
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json({
      protocol: "Model Context Protocol (Streamable HTTP)",
      protocolVersion: PROTOCOL_VERSION,
      serverInfo: SERVER_INFO,
      instructions: SERVER_INSTRUCTIONS,
      endpoint: `${SITE_URL}/api/mcp`,
      discoveryManifest: `${SITE_URL}/.well-known/mcp.json`,
      llmsTxt: `${SITE_URL}/llms.txt`,
      llmsFullTxt: `${SITE_URL}/llms-full.txt`,
      tools: MCP_TOOLS.map(({ name, title, description }) => ({
        name,
        title,
        description,
      })),
      resources: MCP_RESOURCES,
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", ["GET", "POST", "OPTIONS"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const body = req.body;
  if (!body) {
    return res.status(400).json({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: empty request body" },
    });
  }

  if (Array.isArray(body)) {
    const responses = (await Promise.all(body.map(handleJsonRpcMessage))).filter(Boolean);
    if (responses.length === 0) {
      return res.status(202).end();
    }
    return res.status(200).json(responses);
  }

  const response = await handleJsonRpcMessage(body);
  if (response === null) {
    return res.status(202).end();
  }
  return res.status(200).json(response);
}
