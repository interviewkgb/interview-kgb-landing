"use client";

import { useState } from "react";
import { FAQS } from "@/data/faq";
import { SectionIndex } from "@/components/brand/section-index";
import { Reveal } from "@/components/ui/reveal";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const isOpen = (id: string) => openId === id;
  const toggle = (id: string) =>
    setOpenId((current) => (current === id ? null : id));

  return (
    <Reveal id="faq" className="bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4">
            <SectionIndex
              index="08"
              label="FAQ"
              tone="neutral"
              meta="Scope & Transparency"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              Frequently asked questions.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              Clear answers on how Interview KGB conducts research, classifies
              evidence and fits into your interview preparation.
            </p>
          </div>

          <div className="space-y-2.5 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const expanded = isOpen(faq.id);
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    expanded
                      ? "border-neutral-700 bg-neutral-950"
                      : "border-neutral-800/80 bg-neutral-950/50 hover:border-neutral-700/80"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(faq.id)}
                      aria-expanded={expanded}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs font-semibold text-neutral-500">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-neutral-100">
                          {faq.question}
                        </span>
                      </span>
                      <svg
                        className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform ${
                          expanded ? "rotate-180 text-accent-brass" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${faq.id}`}
                    hidden={!expanded}
                    className="border-t border-neutral-800/60 px-5 py-4 sm:px-6 sm:pl-14"
                  >
                    <p className="text-sm leading-relaxed text-neutral-300">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
