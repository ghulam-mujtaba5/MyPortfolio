import React from "react";
import { render } from "@testing-library/react";
import WebMCPProvider from "../WebMCPProvider";

const mockPush = jest.fn(() => Promise.resolve(true));
let mockPathname = "/";

jest.mock("next/router", () => ({
  useRouter: () => ({
    pathname: mockPathname,
    push: mockPush,
  }),
}));

describe("WebMCPProvider", () => {
  beforeEach(() => {
    mockPathname = "/";
    mockPush.mockClear();
    delete document.modelContext;
    delete navigator.modelContext;
  });

  test("registers WebMCP tools on document.modelContext and cleans up on unmount", () => {
    const registerTool = jest.fn();
    const unregisterTool = jest.fn();
    document.modelContext = { registerTool, unregisterTool };

    const { unmount } = render(<WebMCPProvider />);

    expect(registerTool).toHaveBeenCalledTimes(6);
    const toolNames = registerTool.mock.calls.map(([tool]) => tool.name);
    expect(toolNames).toEqual([
      "get_developer_profile",
      "search_portfolio",
      "list_services",
      "evaluate_opportunity_fit",
      "navigate_portfolio",
      "prepare_contact_inquiry",
    ]);

    unmount();
    expect(unregisterTool).toHaveBeenCalledTimes(6);
  });

  test("falls back to navigator.modelContext for early preview browsers", () => {
    const registerTool = jest.fn();
    navigator.modelContext = { registerTool };

    render(<WebMCPProvider />);
    expect(registerTool).toHaveBeenCalledTimes(6);
  });

  test("does not register WebMCP tools on /admin routes", () => {
    mockPathname = "/admin/dashboard";
    const registerTool = jest.fn();
    document.modelContext = { registerTool };

    render(<WebMCPProvider />);
    expect(registerTool).not.toHaveBeenCalled();
  });
});
