import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ServicesAccordion from "../ServicesAccordion";
import { dummySettings } from "@/lib/dummy";

describe("ServicesAccordion", () => {
  it("renders all services from settings", () => {
    render(<ServicesAccordion settings={dummySettings} />);
    for (const s of dummySettings.services) {
      expect(screen.getByText(s.title)).toBeInTheDocument();
    }
  });

  it("opens the first service by default", () => {
    render(<ServicesAccordion settings={dummySettings} />);
    const items = document.querySelectorAll(".svc-item");
    expect(items[0].className).toContain("is-open");
    expect(items[0].querySelector("button")?.getAttribute("aria-expanded")).toBe("true");
  });

  it("moves the open state when another service is clicked", () => {
    render(<ServicesAccordion settings={dummySettings} />);
    const heads = screen.getAllByRole("button");
    fireEvent.click(heads[1]);
    const items = document.querySelectorAll(".svc-item");
    expect(items[1].className).toContain("is-open");
    expect(items[0].className).not.toContain("is-open");
  });

  it("collapses everything when the open item is clicked again", () => {
    render(<ServicesAccordion settings={dummySettings} />);
    fireEvent.click(screen.getAllByRole("button")[0]);
    const items = document.querySelectorAll(".svc-item");
    expect([...items].every((el) => !el.className.includes("is-open"))).toBe(true);
  });
});
