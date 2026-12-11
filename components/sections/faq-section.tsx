"use client";

import { useState } from "react";
import { FAQS } from "@/data/faq";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const isOpen = (id: string) => openId === id;
  const toggle = (id: string) =>
    setOpenId((current) => (current === id ? null : id));

  return (
    <Reveal id="faq" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="FREQUENTLY ASKED QUESTIONS"
          heading="Frequently asked questions."
        />

        <div className="mt-16 space-y-3">
          {FAQS.map((faq) => (
            <div
              key={faq.id}
              className="border border-border rounded-xl bg-black/40 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen(faq.id)}
                aria-controls={`faq-panel-${faq.id}`}
                className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-accent-emerald"
              >
                <h3 className="text-base font-semibold text-text-primary">
                  {faq.question}
                </h3>
                <svg
                  className={`w-5 h-5 shrink-0 transition-transform text-text-muted ${
                    isOpen(faq.id) ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                id={`faq-panel-${faq.id}`}
                hidden={!isOpen(faq.id)}
                className="px-6 pb-4"
              >
                <p className="text-sm text-text-secondary leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
