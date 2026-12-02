import {
  DEVELOPER_PROFILE,
  PORTFOLIO_SERVICES,
  evaluateOpportunityFit,
} from "../portfolioKnowledge";

describe("portfolioKnowledge", () => {
  test("exposes canonical profile, services, and booking channels", () => {
    expect(DEVELOPER_PROFILE.name).toBe("Ghulam Mujtaba");
    expect(DEVELOPER_PROFILE.contact.primaryEmail).toBe("hello@ghulammujtaba.com");
    expect(DEVELOPER_PROFILE.contact.bookCallUrl).toContain("calendly.com");
    expect(PORTFOLIO_SERVICES.length).toBeGreaterThanOrEqual(4);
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
    expect(result.recommendedNextSteps.length).toBeGreaterThanOrEqual(3);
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
