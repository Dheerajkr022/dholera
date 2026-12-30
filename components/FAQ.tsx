"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faqs"
      className="border-b border-stone-border bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Questions & Answers"
              title="Frequently asked questions."
              description="Practical answers about location, pricing, documentation and due diligence. Always verify parcel-specific terms in writing."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-stone-border border-y border-stone-border">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenId((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-forest"
                    >
                      <span className="font-serif text-xl font-normal text-charcoal sm:text-[22px]">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-forest" aria-hidden="true">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm leading-relaxed text-muted sm:text-[15px]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
