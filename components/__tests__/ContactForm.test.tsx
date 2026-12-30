import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import ContactForm from "../ContactForm";

describe("ContactForm (demo mode, no Supabase)", () => {
  it("validates required fields", async () => {
    vi.useFakeTimers();
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: "Send Enquiry" }));
    expect(screen.getByText("Please fill in your name, phone and message.")).toBeInTheDocument();
    vi.useRealTimers();
  });

  it("shows a success message after a short delay", async () => {
    vi.useFakeTimers();
    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Full Name *"), { target: { value: "Aisha Patel" } });
    fireEvent.change(screen.getByLabelText("Phone *"), { target: { value: "+230 5555 0000" } });
    fireEvent.change(screen.getByLabelText("Message *"), { target: { value: "I want a beachfront villa." } });
    fireEvent.click(screen.getByRole("button", { name: "Send Enquiry" }));

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText(/Thank you, Aisha! Your enquiry has been received/)).toBeInTheDocument();
    expect(screen.getAllByText(/within 24 hours/).length).toBeGreaterThanOrEqual(1);
    vi.useRealTimers();
  });

  it("pre-fills the property field when a propertyParam is given", () => {
    render(<ContactForm propertyParam="Bayside" />);
    expect((screen.getByLabelText("Property of Interest") as HTMLInputElement).value).toBe("Bayside");
  });
});
