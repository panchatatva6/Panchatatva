"use client";

import { useState } from "react";

const RATES: Record<string, number> = { MUR: 1, EUR: 0.0202, GBP: 0.0171, USD: 0.0221, ZAR: 0.395, INR: 1.94 };
const SYMBOLS: Record<string, string> = { MUR: "Rs", EUR: "€", GBP: "£", USD: "$", ZAR: "R", INR: "₹" };
const CURRENCIES = [
  { code: "MUR", label: "Mauritian Rupee (MUR)" },
  { code: "EUR", label: "Euro (EUR)" },
  { code: "GBP", label: "British Pound (GBP)" },
  { code: "USD", label: "US Dollar (USD)" },
  { code: "ZAR", label: "South African Rand (ZAR)" },
  { code: "INR", label: "Indian Rupee (INR)" },
];

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("25000000");
  const [from, setFrom] = useState("MUR");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState<{ out: number; in: string } | null>(null);
  const [error, setError] = useState("");

  function convert(e: React.FormEvent) {
    e.preventDefault();
    const val = parseFloat(amount);
    if (isNaN(val) || val < 0) {
      setError("Please enter a valid amount.");
      setResult(null);
      return;
    }
    setError("");
    const inMUR = val / RATES[from];
    const out = inMUR * RATES[to];
    setResult({ out, in: `${val.toLocaleString("en-US")} ${from}` });
  }

  return (
    <div className="conv reveal" style={{ marginTop: 28 }}>
      <form id="currencyForm" onSubmit={convert}>
        <div className="row">
          <div>
            <label htmlFor="cc-amount">Amount</label>
            <input
              id="cc-amount"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              placeholder="e.g. 25000000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="cc-from">From</label>
            <select id="cc-from" value={from} onChange={(e) => setFrom(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="row">
          <div>
            <label htmlFor="cc-to">To</label>
            <select id="cc-to" value={to} onChange={(e) => setTo(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button className="btn btn-solid" type="submit" style={{ width: "100%" }}>
              Convert
            </button>
          </div>
        </div>
      </form>
      <div className="result" id="cc-result">
        <b>
          {result ? `${SYMBOLS[to]} ${result.out.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : "—"}
        </b>
        <p>
          {result
            ? `${result.in} = ${result.out.toLocaleString("en-US", { maximumFractionDigits: 0 })} ${to} (indicative)`
            : error || "Enter an amount and press Convert"}
        </p>
      </div>
      <p className="disclaimer">
        Indicative reference rates only (no real-time feeds). Not for financial decisions. Dummy demo data.
      </p>
    </div>
  );
}
