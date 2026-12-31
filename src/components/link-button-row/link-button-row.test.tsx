import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LinkButtonRow } from "./link-button-row";

describe("LinkButtonRow", () => {
  it("renders a GitHub link pointing to the correct URL", () => {
    render(<LinkButtonRow />);
    const link = screen.getByRole("link", { name: "GitHub" });
    expect(link).toHaveAttribute("href", "https://github.com/maxtorres2");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders a LinkedIn link pointing to the correct URL", () => {
    render(<LinkButtonRow />);
    const link = screen.getByRole("link", { name: "LinkedIn" });
    expect(link).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/maxtorres2"
    );
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders exactly two links", () => {
    render(<LinkButtonRow />);
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("all external links have rel=noopener noreferrer", () => {
    render(<LinkButtonRow />);
    const externalLinks = screen
      .getAllByRole("link")
      .filter((l) => l.getAttribute("target") === "_blank");
    for (const link of externalLinks) {
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
