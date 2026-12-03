"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const categories = [
  "Customer & support",
  "Communications",
  "Finance & operations",
  "Code & engineering",
  "Projects & knowledge",
  "Specialist records",
];

const volumeOptions = [
  "Under 10,000 records",
  "10,000–50,000 records",
  "50,000–250,000 records",
  "250,000+ records",
];

const periodOptions = [
  "Less than 1 year",
  "1–3 years",
  "3–5 years",
  "More than 5 years",
];

const languageOptions = ["English", "Hindi", "Other"];

type Props = {
  initialCategory?: string;
};

export default function DataOverview({ initialCategory }: Props) {
  const router = useRouter();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    categories.includes(initialCategory || "")
      ? initialCategory!
      : "Customer & support",
  ]);

  const [categoryOpen, setCategoryOpen] = useState(false);
  const [volume, setVolume] = useState("10,000–50,000 records");
  const [period, setPeriod] = useState("1–3 years");
  const [language, setLanguage] = useState("English");

  const toggleCategory = (category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  };

  const handleContinue = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (selectedCategories.length === 0) return;

    const profileData = {
      categories: selectedCategories,
      volume,
      period,
      language,
    };

    sessionStorage.setItem("strata-profile", JSON.stringify(profileData));
    router.push("/profile/data-sources");
  };

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#193F34]">
      {/* Profile header */}
      <header className="mx-auto flex h-[76px] max-w-[1120px] items-center justify-between border-b border-[#D9DED6] px-6">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Strata home" className="flex items-center gap-2">
            <span className="relative flex h-7 w-7 flex-col justify-center gap-[3px]">
              <span className="ml-[5px] h-[8px] w-[17px] -skew-y-[28deg] bg-[#205447]" />
              <span className="h-[8px] w-[17px] -skew-y-[28deg] bg-[#205447]" />
              <span className="ml-[5px] h-[8px] w-[17px] -skew-y-[28deg] bg-[#205447]" />
            </span>
            <span className="text-[23px] font-semibold tracking-[-1.3px]">
              Strata
            </span>
          </Link>

          <span className="h-7 w-px bg-[#D9DED6]" />

          <span className="text-[13px] text-[#53645B]">
            Contributor profile
          </span>
        </div>

        <Link
          href="/"
          className="text-[13px] font-medium text-[#294C40] underline underline-offset-4 transition hover:text-[#718477]"
        >
          Back to overview
        </Link>
      </header>

      {/* Form */}
      <section className="mx-auto w-full max-w-[552px] px-6 pb-20 pt-9">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[1.5px] text-[#52675C]">
            <span>
              Profile <span className="mx-3 text-[#9AA69D]">/</span> Data overview
            </span>
            <span className="text-[11px] normal-case tracking-normal">
              1 of 5
            </span>
          </div>

          <div className="grid grid-cols-5 gap-[6px]">
            {[1, 2, 3, 4, 5].map((step) => (
              <span
                key={step}
                className={`h-[3px] rounded-full ${
                  step === 1 ? "bg-[#205447]" : "bg-[#DCE2DA]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h1 className="font-serif text-[36px] leading-[1.15] tracking-[-1.2px] text-[#193F34] sm:text-[40px]">
            What records do you have?
          </h1>
          <p className="mt-3 text-[15px] text-[#68766D]">
            Choose the closest category. Estimates are fine.
          </p>
        </div>

        <form onSubmit={handleContinue} className="space-y-7">
          {/* Record categories */}
          <div>
            <label className="mb-2 block text-[13px] font-medium">
              Record categories
            </label>

            <div className="relative">
              <button
                type="button"
                onClick={() => setCategoryOpen(!categoryOpen)}
                aria-expanded={categoryOpen}
                className="flex min-h-[44px] w-full items-center justify-between rounded-[8px] border border-[#D5DCD4] bg-white px-3 text-left text-[14px] shadow-[0_1px_2px_rgba(20,40,30,0.04)] outline-none transition focus:border-[#547B6C]"
              >
                <span className="truncate">
                  {selectedCategories.length
                    ? selectedCategories.join(", ")
                    : "Choose categories"}
                </span>
                <svg
                  className={`ml-3 h-4 w-4 shrink-0 text-[#65766C] transition ${
                    categoryOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="m5 7.5 5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {categoryOpen && (
                <div className="absolute z-10 mt-2 w-full rounded-[8px] border border-[#D5DCD4] bg-white p-2 shadow-lg">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2.5 text-[13px] hover:bg-[#F3F6F0]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="h-4 w-4 accent-[#205447]"
                      />
                      {category}
                    </label>
                  ))}
                  <button
                    type="button"
                    onClick={() => setCategoryOpen(false)}
                    className="mt-1 w-full border-t border-[#E6EAE4] px-2 pt-2 text-right text-[12px] font-medium text-[#205447]"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            <p className="mt-2 text-[12px] text-[#77847B]">
              You can choose more than one category.
            </p>
          </div>

          {/* Volume and period */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="volume"
                className="mb-2 block text-[13px] font-medium"
              >
                Approximate volume
              </label>
              <select
                id="volume"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="h-[44px] w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 text-[14px] text-[#344B40] outline-none focus:border-[#547B6C]"
              >
                {volumeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="period"
                className="mb-2 block text-[13px] font-medium"
              >
                Period covered
              </label>
              <select
                id="period"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="h-[44px] w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 text-[14px] text-[#344B40] outline-none focus:border-[#547B6C]"
              >
                {periodOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Main language */}
          <div>
            <label
              htmlFor="language"
              className="mb-2 block text-[13px] font-medium"
            >
              Main language
            </label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="h-[44px] w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 text-[14px] text-[#344B40] outline-none focus:border-[#547B6C]"
            >
              {languageOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Form actions */}
          <div className="flex items-center justify-between border-t border-[#D5DCD4] pt-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="text-[13px] text-[#405B4D] underline underline-offset-4 transition hover:text-[#829086]"
            >
              Back
            </button>

            <button
              type="submit"
              disabled={selectedCategories.length === 0}
              className="rounded-full bg-[#205447] px-7 py-3 text-[13px] font-medium text-white transition hover:bg-[#163F34] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}