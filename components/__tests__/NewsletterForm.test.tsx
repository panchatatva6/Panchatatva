import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import NewsletterForm from "../NewsletterForm";

describe("NewsletterForm (demo mode, no Supabase)", () => {
  it("ignores empty submissions", () => {
    render(<NewsletterForm />);
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByText("Get the latest property updates and market insights.")).toBeInTheDocument();
  });

  it("shows a thank-you message after subscribing", () => {
    render(<NewsletterForm />);
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "buyer@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByText(/Thank you for subscribing/)).toBeInTheDocument();
  });
});
