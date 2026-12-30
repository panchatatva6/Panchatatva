import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import HeroSlider from "../HeroSlider";
import { dummyProperties } from "@/lib/dummy";

const { pushMock } = vi.hoisted(() => ({ pushMock: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  usePathname: () => "/",
}));

const slides = [{ image: "/img/a.jpg" }, { image: "/img/b.jpg" }, { image: "/img/c.jpg" }];

describe("HeroSlider", () => {
  it("renders the headline and search form", () => {
    render(<HeroSlider slides={slides} featured={null} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Built on legacy.");
    expect(screen.getByLabelText("Type")).toBeInTheDocument();
  });

  it("submits a type filter to /properties", () => {
    render(<HeroSlider slides={slides} featured={null} />);
    fireEvent.change(screen.getByLabelText("Type"), { target: { value: "Villa" } });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(pushMock).toHaveBeenCalledWith("/properties?type=Villa");
  });

  it("navigates to /properties when no filters are selected", () => {
    render(<HeroSlider slides={slides} featured={null} />);
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(pushMock).toHaveBeenCalledWith("/properties");
  });

  it("shows a featured property float card when one is supplied", () => {
    render(<HeroSlider slides={slides} featured={dummyProperties[0]} />);
    expect(screen.getByText(dummyProperties[0].title)).toBeInTheDocument();
  });

  it("advances to the next slide via the arrow button", () => {
    render(<HeroSlider slides={slides} featured={null} />);
    const active = () => document.querySelector(".hero-slide.is-active img")?.getAttribute("src");
    expect(active()).toBe("/img/a.jpg");
    fireEvent.click(screen.getByRole("button", { name: "Next property" }));
    expect(active()).toBe("/img/b.jpg");
  });
});
