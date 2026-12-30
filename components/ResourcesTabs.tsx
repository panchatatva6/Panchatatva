"use client";

import { useState } from "react";
import CurrencyConverter from "./CurrencyConverter";

const TABS = [
  { id: "buy", label: "Buying Guide" },
  { id: "sell", label: "Selling Guide" },
  { id: "faq", label: "FAQs" },
  { id: "convert", label: "Currency Converter" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const BUY_STEPS = [
  {
    title: "1. Define Your Goals",
    text: "Location, budget, lifestyle — beachfront, golf-front or city convenience. Our consultants help you shortlist regions that match your priorities.",
  },
  {
    title: "2. Viewing & Shortlisting",
    text: "We arrange private viewings across the island. Compare shortlists side by side, including plot sizes, orientation and resale potential.",
  },
  {
    title: "3. Reservation & Offer",
    text: "Once you decide, we guide you through the reservation agreement and help negotiate the best possible price and payment terms.",
  },
  {
    title: "4. Legal & Notary",
    text: "Our partner notaries handle due diligence, title checks and the promise of sale (Promesse de Vente). Fees are fully transparent from day one.",
  },
  {
    title: "5. Completion & Handover",
    text: "Final payment releases the deed of sale. We stay on hand after completion for leasing, furnishing and property management.",
  },
];

const SELL_STEPS = [
  {
    title: "1. Free Valuation",
    text: "A data-driven valuation using recent transactions in your area — no obligation, fully confidential.",
  },
  {
    title: "2. Preparation",
    text: "We advise on quick wins that maximise your price: staging, photography, legal documentation and title readiness.",
  },
  {
    title: "3. Marketing",
    text: "Your property is featured across our website, our buyer database and international partner channels.",
  },
  {
    title: "4. Negotiation",
    text: "We pre-qualify serious buyers, handle offers on your behalf and keep you informed at every step.",
  },
  {
    title: "5. Sale Completion",
    text: "Our legal team manages the process through to notarial completion and release of funds.",
  },
];

const FAQS = [
  {
    q: "Can foreigners buy property in Mauritius?",
    a: "Yes. Foreigners can freely acquire apartments, penthouses and villas within IRS, RES, PDS and Smart City schemes under the Property Development Scheme, as well as certain integrated resorts. Our team will advise on the right scheme for your situation.",
  },
  {
    q: "What are the typical costs and taxes when buying?",
    a: "Buyers generally pay registration duty plus notary fees. Under PDS and similar schemes, transfer duties can be substantially reduced or waived, which we factor into your cost analysis before you commit.",
  },
  {
    q: "Do you offer property management?",
    a: "Yes. For off-plan and completed properties we can arrange leasing, maintenance and rental management so your investment works for you whether you are on the island or abroad.",
  },
  {
    q: "How long does a purchase take?",
    a: "A typical purchase completes in 6 to 12 weeks from the promise of sale, depending on financing, scheme approval and notarial processing.",
  },
  {
    q: "Can I get residency through a property purchase?",
    a: "Purchasing property in an approved scheme (PDS, IRS, RES, Smart City) qualifies you for a residence permit that lasts as long as you own the property. We can coordinate the application.",
  },
  {
    q: "Is financing available for non-residents?",
    a: "Local banks offer mortgages to non-resident buyers, typically covering up to 60-70% of the purchase price. We can introduce you to partner lenders with international desks.",
  },
];

export default function ResourcesTabs() {
  const [active, setActive] = useState<TabId>("buy");

  return (
    <div className="res-wrap">
      <div className="res-tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            className={`res-tab${active === t.id ? " is-active" : ""}`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="res-panel">
        {active === "buy" && (
          <div>
            <h2 className="h2">Buying in Mauritius</h2>
            <p className="lead">A five-step guide to owning a home on the island.</p>
            <ol className="res-steps">
              {BUY_STEPS.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {active === "sell" && (
          <div>
            <h2 className="h2">Selling Your Property</h2>
            <p className="lead">How we get your home sold at the best price.</p>
            <ol className="res-steps">
              {SELL_STEPS.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {active === "faq" && (
          <div>
            <h2 className="h2">Frequently Asked Questions</h2>
            <p className="lead">Answers to the questions we hear most.</p>
            <div className="faq-list">
              {FAQS.map((f) => (
                <details className="faq-item" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        {active === "convert" && (
          <div>
            <h2 className="h2">Currency Converter</h2>
            <p className="lead">Quick estimate of what a Mauritian Rupee price looks like in your currency.</p>
            <CurrencyConverter />
          </div>
        )}
      </div>
    </div>
  );
}
