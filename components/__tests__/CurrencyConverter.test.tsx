import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import CurrencyConverter from "../CurrencyConverter";

describe("CurrencyConverter", () => {
  it("shows a placeholder result initially", () => {
    render(<CurrencyConverter />);
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("converts MUR to EUR with the fixed reference rate", () => {
    render(<CurrencyConverter />);
    fireEvent.click(screen.getByRole("button", { name: "Convert" }));
    expect(screen.getByText(/€ 505,000/)).toBeInTheDocument();
    expect(screen.getByText(/25,000,000 MUR = 505,000 EUR/)).toBeInTheDocument();
  });

  it("rejects invalid amounts with an error", () => {
    render(<CurrencyConverter />);
    fireEvent.change(screen.getByLabelText("Amount"), { target: { value: "-100" } });
    fireEvent.submit(document.querySelector("#currencyForm")!);
    expect(screen.getByText("Please enter a valid amount.")).toBeInTheDocument();
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("switches target currency", () => {
    render(<CurrencyConverter />);
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "USD" } });
    fireEvent.click(screen.getByRole("button", { name: "Convert" }));
    expect(screen.getByText(/\$ 552,500/)).toBeInTheDocument();
  });
});
