import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LinkButton } from "./link-button";

describe("LinkButton", () => {
  it("renders an anchor with the given href", () => {
    render(<LinkButton href="https://example.com">Test</LinkButton>);
    const link = screen.getByRole("link", { name: "Test" });
    expect(link).toHaveAttribute("href", "https://example.com");
  });

  it("sets rel to noopener noreferrer", () => {
    render(<LinkButton href="https://example.com">Test</LinkButton>);
    expect(screen.getByRole("link")).toHaveAttribute(
      "rel",
      "noopener noreferrer"
    );
  });

  it("sets target when provided", () => {
    render(
      <LinkButton href="https://example.com" target="_blank">
        Test
      </LinkButton>
    );
    expect(screen.getByRole("link")).toHaveAttribute("target", "_blank");
  });

  it("does not set target when omitted", () => {
    render(<LinkButton href="https://example.com">Test</LinkButton>);
    expect(screen.getByRole("link")).not.toHaveAttribute("target");
  });

  it("applies the link-button class", () => {
    render(<LinkButton href="https://example.com">Test</LinkButton>);
    expect(screen.getByRole("link")).toHaveClass("link-button");
  });

  it("sets aria-label when provided", () => {
    render(
      <LinkButton href="https://example.com" ariaLabel="GitHub">
        icon
      </LinkButton>
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
  });

  it("renders children", () => {
    render(
      <LinkButton href="https://example.com">
        <span data-testid="child" />
      </LinkButton>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });
});
