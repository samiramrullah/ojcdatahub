
"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  "Customer & support",
  "Communications",
  "Finance & operations",
  "Code & engineering",
  "Projects & knowledge",
  "Specialist records",
];

export default function Hero() {
  const [category, setCategory] = useState("Customer & support");

  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[520px] flex-col items-center justify-center bg-[#153F34] px-6 py-20 text-center text-[#F5F4E9] md:min-h-[540px]">

        <p className="mb-8 text-[11px] font-medium uppercase tracking-[1.5px] text-[#D9E8A8]">
          Business Data Licensing
        </p>

        <h1 className="font-serif text-[46px] leading-[1.12] tracking-[-1.5px] md:text-[68px] md:leading-[1.05]">
          What data does
          <br />
          <span className="italic text-[#D9E8A8]">
            your team have?
          </span>
        </h1>

        <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-[#D5DED8] md:text-[17px]">
          Explore licensing your business records to teams training AI.
        </p>

        {/* Category Selection */}
        <div className="mt-10 w-full max-w-[600px] text-left">

          <label
            htmlFor="data-category"
            className="mb-3 block text-[12px] font-medium text-[#F5F4E9]"
          >
            Choose a starting category
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">

            <select
              id="data-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-[50px] min-w-0 flex-1 cursor-pointer appearance-none rounded-lg border border-[#66877C] bg-[#204D40] px-4 text-[14px] text-[#F5F4E9] outline-none transition-colors hover:border-[#D9E8A8] focus:border-[#D9E8A8] focus:ring-1 focus:ring-[#D9E8A8]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23F5F4E9' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 15px center",
              }}
            >
              {categories.map((item) => (
                <option
                  key={item}
                  value={item}
                  className="bg-[#153F34] text-white"
                >
                  {item}
                </option>
              ))}
            </select>

            <Link
              href={`/profile?category=${encodeURIComponent(category)}`}
              className="flex h-[50px] shrink-0 items-center justify-center rounded-full bg-[#D9E8A8] px-7 text-[13px] font-semibold text-[#153F34] transition-all duration-200 hover:bg-[#E8F0C9] hover:shadow-md"
            >
              Start with this data
            </Link>

          </div>
        </div>

        <p className="mt-6 text-[12px] text-[#B9C9C0]">
          About 10 minutes. Your files stay in place.
        </p>

      </section>

      {/* Data Guide Strip */}
      {/* <section className="bg-[#F5F6F0] px-6 py-10 md:px-14 md:py-12">
        <div className="mx-auto flex max-w-[1328px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">

          <h2 className="font-serif text-[25px] tracking-[-0.5px] text-[#21483C] md:text-[30px]">
            Unsure which category fits?
          </h2>

          <Link
            href="/data-guide"
            className="text-[13px] font-semibold text-[#245A49] underline underline-offset-4 transition-colors hover:text-[#153F34]"
          >
            Browse data examples
          </Link>

        </div>
      </section> */}
    </>
  );
}
