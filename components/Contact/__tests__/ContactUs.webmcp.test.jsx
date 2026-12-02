import React from "react";
import { render, screen, act } from "@testing-library/react";
import ContactSection from "../ContactUs";

jest.mock("../../../context/ThemeContext", () => ({
  useTheme: () => ({ theme: "dark" }),
}));

jest.mock("../../Backgrounds/PlexusCanvas", () => () => <div data-testid="plexus" />);

jest.mock("framer-motion", () => ({
  motion: {
    form: ({ children, initial, whileInView, viewport, transition, ...rest }) => (
      <form {...rest}>{children}</form>
    ),
  },
}));

describe("ContactSection WebMCP declarative form", () => {
  test("exposes declarative WebMCP tool attributes and responds to prefill event", () => {
    render(<ContactSection />);

    const form = screen.getByRole("form", { name: "Contact form" });
    expect(form).toHaveAttribute("toolname", "send_contact_inquiry");
    expect(form.getAttribute("tooldescription")).toContain("Ghulam Mujtaba");

    act(() => {
      window.dispatchEvent(
        new CustomEvent("webmcp:prefill-contact", {
          detail: {
            intent: "hire",
            name: "Alex Recruiter",
            email: "alex@example.com",
            message: "We would love to interview you for an AI Engineer role.",
            roleType: "Full-time — remote",
            timeline: "ASAP",
          },
        }),
      );
    });

    expect(screen.getByPlaceholderText("Enter your name")).toHaveValue("Alex Recruiter");
    expect(screen.getByPlaceholderText("Enter your email")).toHaveValue("alex@example.com");
    expect(screen.getByPlaceholderText("Type your message here...")).toHaveValue(
      "We would love to interview you for an AI Engineer role.",
    );
  });
});
