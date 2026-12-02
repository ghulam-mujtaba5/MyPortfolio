import { useEffect } from "react";
import { useRouter } from "next/router";
import {
  SITE_URL,
  DEVELOPER_PROFILE,
  PORTFOLIO_SERVICES,
  FEATURED_PROJECTS_FALLBACK,
  PORTFOLIO_ROUTES,
  evaluateOpportunityFit,
} from "../../lib/portfolioKnowledge";

/**
 * Resolves the active browser WebMCP ModelContext instance across spec revisions:
 *  - Chrome 149+ / W3C draft: document.modelContext
 *  - Chrome 146–148 early preview: navigator.modelContext
 */
export function getBrowserModelContext() {
  if (typeof window === "undefined") return null;
  if (typeof document !== "undefined" && document.modelContext) {
    return document.modelContext;
  }
  if (typeof navigator !== "undefined" && navigator.modelContext) {
    return navigator.modelContext;
  }
  return null;
}

function mcpTextResult(payload) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
    structuredContent: payload,
  };
}

/**
 * Registers structured WebMCP tools on public portfolio pages so browser-native
 * AI agents can inspect Ghulam Mujtaba's profile, search projects/articles,
 * evaluate opportunity fit, navigate routes, and pre-fill contact inquiries
 * (leaving final submission to human review).
 */
export default function WebMCPProvider() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (router.pathname?.startsWith("/admin")) return;

    const modelContext = getBrowserModelContext();
    if (!modelContext || typeof modelContext.registerTool !== "function") {
      return;
    }

    const abortController =
      typeof AbortController !== "undefined" ? new AbortController() : null;
    const registeredToolNames = [];

    const tools = [
      {
        name: "get_developer_profile",
        description:
          "Return Ghulam Mujtaba's verified bio, experience (Megicode, CampusAxis, Appen), skills, education, certifications, availability, and contact URLs.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true },
        async execute() {
          return mcpTextResult({
            ...DEVELOPER_PROFILE,
            routes: PORTFOLIO_ROUTES.map((r) => ({
              ...r,
              url: `${SITE_URL}${r.path}`,
            })),
          });
        },
      },
      {
        name: "search_portfolio",
        description:
          "Search Ghulam Mujtaba's published projects and technical articles by keyword or scope.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Keyword to search across projects and articles (e.g., 'AI', 'Next.js', 'RAG', 'CampusAxis').",
            },
            scope: {
              type: "string",
              enum: ["all", "projects", "articles"],
              description: "Whether to search projects, articles, or both.",
            },
            limit: {
              type: "integer",
              minimum: 1,
              maximum: 20,
              description: "Maximum number of items per type.",
            },
          },
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true },
        async execute(args = {}) {
          const query = typeof args.query === "string" ? args.query.trim() : "";
          const scope = args.scope || "all";
          const limit = Math.min(Math.max(parseInt(args.limit, 10) || 8, 1), 20);
          const results = { query, scope, projects: [], articles: [] };

          if (scope === "all" || scope === "projects") {
            try {
              const params = new URLSearchParams({
                published: "true",
                limit: String(limit),
              });
              if (query) params.set("search", query);
              const res = await fetch(`/api/projects?${params.toString()}`);
              if (res.ok) {
                const json = await res.json();
                const list = Array.isArray(json?.data) ? json.data : [];
                results.projects = list.map((p) => ({
                  title: p.title,
                  slug: p.slug,
                  category: p.category,
                  description: p.description,
                  tags: p.tags || [],
                  url: `${SITE_URL}/projects/${p.slug}`,
                  liveUrl: p.links?.live || undefined,
                  githubUrl: p.links?.github || undefined,
                }));
              }
            } catch {
              // Fallback to static featured projects below
            }

            if (results.projects.length === 0) {
              const lowerQ = query.toLowerCase();
              results.projects = FEATURED_PROJECTS_FALLBACK.filter(
                (p) =>
                  !lowerQ ||
                  p.title.toLowerCase().includes(lowerQ) ||
                  p.description.toLowerCase().includes(lowerQ) ||
                  p.tags.some((t) => t.toLowerCase().includes(lowerQ)),
              ).slice(0, limit);
            }
          }

          if (scope === "all" || scope === "articles") {
            try {
              const params = new URLSearchParams({ limit: String(limit) });
              if (query) params.set("search", query);
              const res = await fetch(`/api/articles?${params.toString()}`);
              if (res.ok) {
                const json = await res.json();
                const list = Array.isArray(json?.articles) ? json.articles : [];
                results.articles = list.map((a) => ({
                  title: a.title,
                  slug: a.slug,
                  excerpt: a.excerpt,
                  tags: a.tags || [],
                  categories: a.categories || [],
                  url: `${SITE_URL}/insights/${a.slug}`,
                }));
              }
            } catch {
              // Leave articles empty if fetch unavailable
            }
          }

          return mcpTextResult(results);
        },
      },
      {
        name: "list_services",
        description:
          "List engineering, AI/RAG chatbot, mobile app, and data analytics services offered by Ghulam Mujtaba and Megicode.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true },
        async execute() {
          return mcpTextResult({
            services: PORTFOLIO_SERVICES,
            agency: DEVELOPER_PROFILE.availability.agency,
            bookCallUrl: DEVELOPER_PROFILE.contact.bookCallUrl,
          });
        },
      },
      {
        name: "evaluate_opportunity_fit",
        description:
          "Assess Ghulam Mujtaba's fit for a specific software engineering role, AI/ML opportunity, or client project with matched skills, proof points, and next-step links.",
        inputSchema: {
          type: "object",
          properties: {
            opportunityType: {
              type: "string",
              enum: ["full-time", "contract", "freelance", "project", "consulting"],
              description: "Type of opportunity.",
            },
            requirements: {
              type: "string",
              description: "Role responsibilities or project description.",
            },
            techStack: {
              type: "array",
              items: { type: "string" },
              description: "Technologies required for the role or project.",
            },
            locationMode: {
              type: "string",
              enum: ["remote", "hybrid", "onsite"],
              description: "Preferred work arrangement.",
            },
          },
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true },
        async execute(args = {}) {
          return mcpTextResult(evaluateOpportunityFit(args));
        },
      },
      {
        name: "navigate_portfolio",
        description:
          "Navigate the current browser tab to a portfolio page (/ , /about, /resume, /projects, /services, /insights, /contact, /uses, or /search).",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              enum: [
                "/",
                "/about",
                "/resume",
                "/projects",
                "/services",
                "/insights",
                "/contact",
                "/uses",
                "/search",
              ],
              description: "Target portfolio route.",
            },
            searchQuery: {
              type: "string",
              description: "Optional search query when navigating to /search.",
            },
          },
          required: ["path"],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true },
        async execute(args = {}) {
          const targetPath = args.path || "/";
          const url =
            targetPath === "/search" && args.searchQuery
              ? `/search?q=${encodeURIComponent(args.searchQuery)}`
              : targetPath;
          await router.push(url);
          return mcpTextResult({
            navigatedTo: `${SITE_URL}${url}`,
            status: "ok",
          });
        },
      },
      {
        name: "prepare_contact_inquiry",
        description:
          "Navigate to the contact form and pre-fill an inquiry for Ghulam Mujtaba (hire for a role or start a project with Megicode). Leaves final submission to human review.",
        inputSchema: {
          type: "object",
          properties: {
            intent: {
              type: "string",
              enum: ["hire", "project"],
              description: "'hire' for engineering roles, 'project' for client/startup product builds.",
            },
            name: { type: "string", description: "Sender name." },
            email: { type: "string", description: "Sender email address." },
            message: { type: "string", description: "Draft inquiry message." },
            roleType: {
              type: "string",
              description: "Optional role type when intent is 'hire'.",
            },
            budget: {
              type: "string",
              description: "Optional budget range when intent is 'project'.",
            },
            timeline: {
              type: "string",
              description: "Optional timeline ('ASAP', '1–3 months', 'Just exploring').",
            },
          },
          additionalProperties: false,
        },
        annotations: { readOnlyHint: false, idempotentHint: true },
        async execute(args = {}) {
          if (router.pathname !== "/contact") {
            await router.push("/contact");
          }
          // Allow dynamic ContactSection mount before dispatching prefill event
          setTimeout(() => {
            window.dispatchEvent(
              new CustomEvent("webmcp:prefill-contact", { detail: args }),
            );
          }, 250);
          return mcpTextResult({
            status: "form_prefilled_awaiting_human_review",
            contactPage: `${SITE_URL}/contact`,
            directEmail: DEVELOPER_PROFILE.contact.primaryEmail,
            bookCallUrl: DEVELOPER_PROFILE.contact.bookCallUrl,
          });
        },
      },
    ];

    for (const tool of tools) {
      try {
        const registration = abortController
          ? { ...tool, signal: abortController.signal }
          : tool;
        modelContext.registerTool(registration);
        registeredToolNames.push(tool.name);
      } catch {
        // Retry without AbortSignal in case an older preview rejects unknown fields
        try {
          modelContext.registerTool(tool);
          registeredToolNames.push(tool.name);
        } catch {
          // Ignore registration errors gracefully on partial implementations
        }
      }
    }

    return () => {
      if (abortController) {
        try {
          abortController.abort();
        } catch {
          // Ignore abort errors
        }
      }
      if (typeof modelContext.unregisterTool === "function") {
        for (const name of registeredToolNames) {
          try {
            modelContext.unregisterTool(name);
          } catch {
            // Ignore cleanup errors
          }
        }
      }
    };
  }, [router]);

  return null;
}
