
"use client";

import { useState } from "react";
import Link from "next/link";

const dataCategories = [
  {
    name: "Customer & support",
    title: "A resolved support ticket",
    description:
      "A ticket can show how a team moves from a customer question to a working solution.",
    examples: "Service histories and CRM case notes",
  },
  {
    name: "Communications",
    title: "Communications records",
    description:
      "Records of how teams share information, discuss decisions and coordinate their work.",
    examples: "Meeting notes, team messages and email threads",
  },
  {
    name: "Finance & operations",
    title: "Finance and operations records",
    description:
      "Records that show how organizations manage transactions, approvals and operations.",
    examples: "Purchase orders, invoices and approval histories",
  },
  {
    name: "Code & engineering",
    title: "Engineering records",
    description:
      "Technical records that document how teams develop, review and resolve engineering work.",
    examples: "Issue histories, code reviews and technical documents",
  },
  {
    name: "Projects & knowledge",
    title: "Project and knowledge records",
    description:
      "Records that capture project planning, internal knowledge and design decisions.",
    examples: "Project plans, internal wikis and design files",
  },
  {
    name: "Specialist records",
    title: "Specialist records",
    description:
      "Specialized records that capture domain-specific knowledge and working processes.",
    examples: "Research annotations and sector-specific workflows",
  },
];

export default function DataGuide() {
  const [activeCategory, setActiveCategory] = useState(0);

  const selected = dataCategories[activeCategory];

  return (
    <main className="min-h-full bg-[#F5F6F0] px-6 py-16 md:px-14 md:py-20">

      <div className="mx-auto max-w-[1328px]">

        {/* Heading */}
        <p id="data-guide" className="mb-6 text-[11px] font-medium uppercase tracking-[1.5px] text-[#527267]">
          Data Guide
        </p>

        <h1 className="font-serif text-[42px] leading-tight tracking-[-1.5px] text-[#153F34] md:text-[56px]">
          Find your type of data.
        </h1>

        <p className="mt-4 text-[15px] leading-7 text-[#66766E] md:text-[17px]">
          Explore the kinds of business records an organization can profile.
        </p>

        {/* Category Content */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-[0.85fr_1.5fr] md:gap-12">

          {/* Left: Category List */}
          <div className="flex flex-col">

            {dataCategories.map((item, index) => {
              const isActive = activeCategory === index;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveCategory(index)}
                  aria-pressed={isActive}
                  className={`group flex min-h-[54px] items-center justify-between border-b border-[#CCD5CC] px-4 text-left text-[14px] transition-all duration-200 ${
                    isActive
                      ? "rounded-md border-transparent bg-[#E5EDDF] font-semibold text-[#153F34]"
                      : "text-[#52675D] hover:bg-[#EBEFE7]"
                  }`}
                >
                  {item.name}

                  <span
                    className={`text-[22px] transition-transform duration-200 ${
                      isActive
                        ? "translate-x-0 text-[#315D4C]"
                        : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    ›
                  </span>
                </button>
              );
            })}

          </div>

          {/* Right: Information Panel */}
          <div className="flex min-h-[340px] flex-col justify-between rounded-xl bg-[#E7EEDF] p-7 md:min-h-[360px] md:p-9">

            <div>
              <p className="mb-7 text-[10px] font-medium uppercase tracking-[1.3px] text-[#597568]">
                {selected.name}
              </p>

              <h2 className="font-serif text-[30px] leading-tight tracking-[-0.8px] text-[#153F34] md:text-[38px]">
                {selected.title}
              </h2>

              <p className="mt-5 max-w-[540px] text-[15px] leading-7 text-[#66766E]">
                {selected.description}
              </p>

              <div className="mt-8 border-t border-[#C5D2C2] pt-6">
                <p className="mb-2 text-[12px] font-semibold text-[#294D40]">
                  Other examples
                </p>

                <p className="text-[14px] leading-6 text-[#66766E]">
                  {selected.examples}
                </p>
              </div>
            </div>

            <Link
              href={`/profile?category=${encodeURIComponent(selected.name)}`}
              className="mt-8 inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-[#245A49] underline underline-offset-4 transition-colors hover:text-[#153F34]"
            >
              Start a data profile
              <span aria-hidden="true">→</span>
            </Link>

          </div>
        </div>

      </div>
    </main>
  );
}
