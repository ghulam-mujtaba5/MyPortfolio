import {
  DEVELOPER_PROFILE,
  PORTFOLIO_SERVICES,
  FEATURED_PROJECTS_FALLBACK,
  evaluateOpportunityFit,
} from "../portfolioKnowledge";

describe("portfolioKnowledge", () => {
  test("exposes canonical profile, services, credentials, and booking channels", () => {
    expect(DEVELOPER_PROFILE.name).toBe("Ghulam Mujtaba");
    expect(DEVELOPER_PROFILE.contact.primaryEmail).toBe("hello@ghulammujtaba.com");
    expect(DEVELOPER_PROFILE.contact.bookCallUrl).toContain("calendly.com");
    expect(DEVELOPER_PROFILE.contact.megicodeDiscoveryCallUrl).toContain("calendly.com/megicode");
    expect(DEVELOPER_PROFILE.contact.fiverrUrl).toContain("fiverr.com");
    expect(DEVELOPER_PROFILE.contact.upworkUrl).toContain("upwork.com");
    expect(DEVELOPER_PROFILE.certifications.some((c) => c.includes("Google AI Professional Certificate"))).toBe(true);
    expect(PORTFOLIO_SERVICES.length).toBeGreaterThanOrEqual(5);
    expect(FEATURED_PROJECTS_FALLBACK.some((p) => p.liveUrl === "https://aestheticsplace.pk")).toBe(true);
  });

  test("evaluateOpportunityFit matches AI & Full-Stack requirements accurately", () => {
    const result = evaluateOpportunityFit({
      opportunityType: "full-time",
      requirements: "Looking for an AI Engineer to build Next.js RAG chatbots with Python.",
      techStack: ["Next.js", "Python", "LangChain", "MongoDB"],
      locationMode: "remote",
    });

    expect(result.candidate).toBe("Ghulam Mujtaba");
    expect(result.fitLevel).toBe("High-Confidence Match");
    expect(result.matchedSkills).toEqual(
      expect.arrayContaining(["Next.js", "Python", "LangChain", "MongoDB"]),
    );
    expect(result.recommendedProjects.length).toBeGreaterThan(0);
    expect(result.recommendedNextSteps.length).toBeGreaterThanOrEqual(4);
  });

  test("evaluateOpportunityFit matches Vibe-Coded App Rescue & Supabase RLS Security Audits", () => {
    const result = evaluateOpportunityFit({
      opportunityType: "project",
      requirements:
        "We built a Lovable prototype and need an OWASP security audit, Supabase RLS hardening, and Playwright E2E tests.",
      techStack: ["Lovable", "Supabase RLS", "OWASP", "Playwright", "Turso"],
      locationMode: "remote",
    });

    expect(result.fitLevel).toBe("High-Confidence Match");
    expect(result.matchedSkills).toEqual(
      expect.arrayContaining(["Lovable", "Supabase RLS", "OWASP", "Playwright", "Turso"]),
    );
    expect(result.additionalRequestedSkillsToVerify).toEqual([]);
    expect(result.recommendedProjects.some((p) => p.liveUrl === "https://aestheticsplace.pk")).toBe(true);
  });

  test("evaluateOpportunityFit matches JavaFX / ZATCA desktop POS opportunities", () => {
    const result = evaluateOpportunityFit({
      opportunityType: "contract",
      requirements: "Need JavaFX desktop POS with SQLite and ZATCA QR e-invoicing.",
      techStack: ["JavaFX", "SQLite", "ZATCA"],
    });

    expect(result.fitLevel).toBe("High-Confidence Match");
    expect(result.matchedSkills).toEqual(
      expect.arrayContaining(["JavaFX", "SQLite", "ZATCA"]),
    );
    expect(result.recommendedProjects.some((p) => p.slug === "javafx-bookstore-pos")).toBe(true);
  });

  test("evaluateOpportunityFit flags unmatched niche technologies honestly", () => {
    const result = evaluateOpportunityFit({
      opportunityType: "contract",
      requirements: "Embedded Rust firmware",
      techStack: ["Rust", "RTOS"],
      locationMode: "remote",
    });

    expect(result.fitLevel).toBe("Partial / Transferable Match");
    expect(result.additionalRequestedSkillsToVerify).toEqual(["Rust", "RTOS"]);
  });
});
