import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ListingToolbar from "../ListingToolbar";

const { pushMock } = vi.hoisted(() => ({ pushMock: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  usePathname: () => "/properties",
}));

describe("ListingToolbar", () => {
  it("submits a type filter to the URL", () => {
    render(<ListingToolbar type="" beds="" baths="" q="" sort="" />);
    fireEvent.change(screen.getByLabelText("Type"), { target: { value: "Villa" } });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(pushMock).toHaveBeenCalledWith("/properties?type=Villa");
  });

  it("combines keyword, beds and baths into the query string", () => {
    render(<ListingToolbar type="" beds="" baths="" q="" sort="" />);
    fireEvent.change(screen.getByLabelText("Keyword / Area"), { target: { value: "Grand Baie" } });
    fireEvent.change(screen.getByLabelText("Beds"), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText("Baths"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(pushMock).toHaveBeenCalledWith("/properties?q=Grand+Baie&beds=3&baths=2");
  });

  it("navigates to plain /properties when no filters are set", () => {
    render(<ListingToolbar type="" beds="" baths="" q="" sort="" />);
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(pushMock).toHaveBeenCalledWith("/properties");
  });

  it("preserves a pre-selected sort in the URL", () => {
    render(<ListingToolbar type="Villa" beds="" baths="" q="" sort="price-asc" />);
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(pushMock).toHaveBeenCalledWith("/properties?type=Villa&sort=price-asc");
  });
});
