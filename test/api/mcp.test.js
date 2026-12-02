/**
 * @jest-environment node
 */
import handler from "../../pages/api/mcp";

function createMockRes() {
  const res = {
    statusCode: 200,
    headers: {},
    body: undefined,
    ended: false,
    setHeader(key, value) {
      this.headers[key] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      this.ended = true;
      return this;
    },
    end() {
      this.ended = true;
      return this;
    },
  };
  return res;
}

describe("/api/mcp endpoint", () => {
  const originalMongoUri = process.env.MONGODB_URI;

  beforeAll(() => {
    delete process.env.MONGODB_URI;
  });

  afterAll(() => {
    if (originalMongoUri) {
      process.env.MONGODB_URI = originalMongoUri;
    }
  });

  test("GET returns server capabilities, CORS, and noindex header", async () => {
    const req = { method: "GET" };
    const res = createMockRes();
    await handler(req, res);

    expect(res.statusCode).toBe(200);
    expect(res.headers["Access-Control-Allow-Origin"]).toBe("*");
    expect(res.headers["X-Robots-Tag"]).toBe("noindex, nofollow");
    expect(res.body.serverInfo.name).toBe("ghulam-mujtaba-portfolio");
    expect(res.body.tools.length).toBe(6);
  });

  test("POST initialize returns MCP protocolVersion and capabilities", async () => {
    const req = {
      method: "POST",
      body: { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
    };
    const res = createMockRes();
    await handler(req, res);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
    expect(res.body.result.protocolVersion).toBe("2025-03-26");
    expect(res.body.result.capabilities.tools).toBeDefined();
  });

  test("POST tools/call evaluate_opportunity_fit returns structured match", async () => {
    const req = {
      method: "POST",
      body: {
        jsonrpc: "2.0",
        id: 2,
        method: "tools/call",
        params: {
          name: "evaluate_opportunity_fit",
          arguments: {
            opportunityType: "project",
            requirements: "Need a Next.js AI SaaS MVP",
            techStack: ["Next.js", "React", "Python"],
          },
        },
      },
    };
    const res = createMockRes();
    await handler(req, res);

    expect(res.statusCode).toBe(200);
    expect(res.body.result.isError).toBe(false);
    expect(res.body.result.structuredContent.fitLevel).toBe("High-Confidence Match");
    expect(res.body.result.content[0].type).toBe("text");
  });

  test("POST tools/call search_projects falls back cleanly without DB", async () => {
    const req = {
      method: "POST",
      body: {
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: {
          name: "search_projects",
          arguments: { query: "CampusAxis" },
        },
      },
    };
    const res = createMockRes();
    await handler(req, res);

    expect(res.statusCode).toBe(200);
    expect(res.body.result.structuredContent.source).toBe("curated_fallback");
    expect(res.body.result.structuredContent.projects[0].slug).toBe(
      "campusaxis-university-portal",
    );
  });

  test("POST resources/read returns portfolio://profile JSON", async () => {
    const req = {
      method: "POST",
      body: {
        jsonrpc: "2.0",
        id: 4,
        method: "resources/read",
        params: { uri: "portfolio://profile" },
      },
    };
    const res = createMockRes();
    await handler(req, res);

    expect(res.statusCode).toBe(200);
    expect(res.body.result.contents[0].mimeType).toBe("application/json");
    const parsed = JSON.parse(res.body.result.contents[0].text);
    expect(parsed.name).toBe("Ghulam Mujtaba");
  });

  test("POST unknown tool returns JSON-RPC -32602 error", async () => {
    const req = {
      method: "POST",
      body: {
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "nonexistent_tool" },
      },
    };
    const res = createMockRes();
    await handler(req, res);

    expect(res.statusCode).toBe(200);
    expect(res.body.error.code).toBe(-32602);
  });
});
