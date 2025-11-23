import { render, screen, fireEvent } from "@testing-library/react";
import { SearchInput } from "./SearchInput";
import { describe, it, expect, vi } from "vitest";
import { useRouter, useSearchParams } from "next/navigation";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: vi.fn(),
  useSearchParams: vi.fn(() => ({
    get: vi.fn().mockReturnValue(null),
  })),
}));

describe("SearchInput", () => {
  it("renders input and button", () => {
    render(<SearchInput />);
    expect(screen.getByPlaceholderText("Search videos...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
  });

  it("updates input value when typing", () => {
    render(<SearchInput />);
    const input = screen.getByPlaceholderText(
      "Search videos..."
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "test query" } });
    expect(input.value).toBe("test query");
  });

  it("navigates to search page on submit", () => {
    const pushMock = vi.fn();
    (useRouter as any).mockReturnValue({ push: pushMock });

    render(<SearchInput />);
    const input = screen.getByPlaceholderText("Search videos...");
    const button = screen.getByRole("button", { name: /search/i });

    fireEvent.change(input, { target: { value: "test query" } });
    fireEvent.click(button);

    expect(pushMock).toHaveBeenCalledWith(
      "/search?q=test%20query&order=relevance"
    );
  });
});
