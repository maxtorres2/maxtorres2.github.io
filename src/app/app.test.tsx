import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { App } from "./app";

vi.mock("typewriter-effect", () => ({
  default: ({ onInit }: { onInit: (tw: unknown) => void }) => {
    const typewriter = {
      typeString: vi.fn().mockReturnThis(),
      start: vi.fn().mockReturnThis(),
    };
    onInit(typewriter);
    return <span data-testid="typewriter">// Software Engineer</span>;
  },
}));

describe("App", () => {
  beforeEach(() => {
    render(<App />);
  });

  it("renders the name heading", () => {
    expect(
      screen.getByRole("heading", { name: "Max Torres" })
    ).toBeInTheDocument();
  });

  it("renders the typewriter element", () => {
    expect(screen.getByTestId("typewriter")).toBeInTheDocument();
  });

  it("renders all three social links", () => {
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Email" })).toBeInTheDocument();
  });

  it("applies the app class to the root element", () => {
    expect(document.querySelector(".app")).toBeInTheDocument();
  });
});
