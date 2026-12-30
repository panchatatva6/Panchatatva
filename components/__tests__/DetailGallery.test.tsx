import { describe, expect, it } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import DetailGallery from "../DetailGallery";

describe("DetailGallery", () => {
  it("renders the first image as the hero", () => {
    render(<DetailGallery images={["/img/a.jpg", "/img/b.jpg"]} alt="Test" />);
    const hero = document.querySelector(".detail-hero img");
    expect(hero?.getAttribute("src")).toBe("/img/a.jpg");
  });

  it("switches the hero image when a thumbnail is clicked", () => {
    render(<DetailGallery images={["/img/a.jpg", "/img/b.jpg", "/img/c.jpg"]} alt="Test" />);
    const thumbs = document.querySelectorAll(".detail-thumbs img");
    fireEvent.click(thumbs[1]);
    const hero = document.querySelector(".detail-hero img");
    expect(hero?.getAttribute("src")).toBe("/img/b.jpg");
  });

  it("highlights the active thumbnail", () => {
    render(<DetailGallery images={["/img/a.jpg", "/img/b.jpg"]} alt="Test" />);
    const thumbs = document.querySelectorAll(".detail-thumbs img");
    fireEvent.click(thumbs[1]);
    expect((thumbs[1] as HTMLElement).style.borderColor).toBeTruthy();
  });

  it("falls back to a default image when the gallery is empty", () => {
    render(<DetailGallery images={[]} alt="Test" />);
    const hero = document.querySelector(".detail-hero img");
    expect(hero?.getAttribute("src")).toBe("/img/banner1.jpg");
    expect(document.querySelector(".detail-thumbs")).toBeNull();
  });
});
