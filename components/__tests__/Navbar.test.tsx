import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Navbar from "../Navbar";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/properties",
}));

describe("Navbar", () => {
  it("marks the active route link", () => {
    render(<Navbar />);
    const propsLink = screen.getAllByRole("link", { name: "Properties" })[0];
    expect(propsLink.className).toContain("is-active");
    expect(screen.getAllByRole("link", { name: /^Home/ })[0].className).not.toContain("is-active");
  });

  it("opens the mobile menu on toggle", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close navigation menu" })).toBeInTheDocument();
    const menu = document.querySelector(".mobile-menu");
    expect(menu?.className).toContain("is-open");
  });

  it("closes the mobile menu when a link is clicked", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    const menu = document.querySelector(".mobile-menu")!;
    fireEvent.click(within(menu as HTMLElement).getByRole("link", { name: /About/ }));
    expect(menu.className).not.toContain("is-open");
  });
});
