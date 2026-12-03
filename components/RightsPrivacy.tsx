
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const controlOptions = [
  "Our organization controls them",
  "A third party controls them",
  "Our organization and a third party control them",
  "Unsure",
];

const identifyingOptions = [
  "Yes, some records do",
  "Yes, most records do",
  "No, they do not",
  "Unsure",
];

const removalOptions = [
  "Yes, we can remove them",
  "No, we cannot remove them",
  "We need help assessing this",
  "Unsure",
];

export default function RightsPrivacy() {
  const router = useRouter();

  const [recordControl, setRecordControl] = useState(
    "Our organization controls them"
  );

  const [identifyingDetails, setIdentifyingDetails] = useState(
    "Yes, some records do"
  );

  const [detailsRemoval, setDetailsRemoval] = useState(
    "We need help assessing this"
  );

  const handleContinue = () => {
    const previousData = JSON.parse(
      sessionStorage.getItem("strata-profile") || "{}"
    );

    sessionStorage.setItem(
      "strata-profile",
      JSON.stringify({
        ...previousData,
        rightsPrivacy: {
          recordControl,
          identifyingDetails,
          detailsRemoval,
        },
      })
    );

    router.push("/profile/review");
  };

  const selectClass =
    "w-full h-[46px] rounded-lg border border-[#D5DDD5] bg-white px-3 text-[14px] text-[#34443C] outline-none focus:border-[#205447] focus:ring-1 focus:ring-[#205447]";

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#193F34]">
      {/* Header */}
      <header className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between border-b border-[#D9DED6] px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[27px] leading-none">◆</span>
            <span className="text-[22px] font-bold tracking-tight">
              Strata
            </span>
          </div>

          <div className="h-7 w-px bg-[#D5DDD5]" />

          <span className="text-sm text-[#53635A]">
            Contributor profile
          </span>
        </div>

        <button
          onClick={() => router.push("/")}
          className="text-sm font-medium text-[#193F34] hover:underline"
        >
          Back to overview
        </button>
      </header>

      {/* Form */}
      <section className="mx-auto w-full max-w-[550px] px-5 pb-10 pt-9">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-4 font-mono text-[11px] font-medium tracking-wide">
              <span>PROFILE</span>
              <span className="text-[#829087]">/</span>
              <span>RIGHTS AND PRIVACY</span>
            </div>

            <span className="text-xs text-[#53635A]">4 of 5</span>
          </div>

          <div className="grid grid-cols-5 gap-[6px]">
            {[1, 2, 3, 4, 5].map((step) => (
              <div
                key={step}
                className={`h-[4px] rounded-full ${
                  step <= 4 ? "bg-[#205447]" : "bg-[#D9E1D9]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Heading */}
        <div className="mb-11">
          <h1 className="font-serif text-[38px] leading-tight tracking-[-1.5px] text-[#193F34]">
            What can you share?
          </h1>

          <p className="mt-3 text-[15px] text-[#68776E]">
            These details help the team understand what to discuss with you.
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-5">
          <div>
            <label
              htmlFor="recordControl"
              className="mb-2 block text-[13px] font-semibold text-[#34443C]"
            >
              Who controls these records?
            </label>

            <select
              id="recordControl"
              value={recordControl}
              onChange={(e) => setRecordControl(e.target.value)}
              className={selectClass}
            >
              {controlOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="identifyingDetails"
              className="mb-2 block text-[13px] font-semibold text-[#34443C]"
            >
              Do the records contain identifying details?
            </label>

            <select
              id="identifyingDetails"
              value={identifyingDetails}
              onChange={(e) => setIdentifyingDetails(e.target.value)}
              className={selectClass}
            >
              {identifyingOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="detailsRemoval"
              className="mb-2 block text-[13px] font-semibold text-[#34443C]"
            >
              Can those details be removed?
            </label>

            <select
              id="detailsRemoval"
              value={detailsRemoval}
              onChange={(e) => setDetailsRemoval(e.target.value)}
              className={selectClass}
            >
              {removalOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-5 text-[13px] text-[#89938B]">
          Use “Unsure” if a question needs internal review.
        </p>

        {/* Navigation */}
        <div className="mt-[50px] flex items-center justify-between border-t border-[#CCD5CC] pt-6">
          <button
            onClick={() => router.push("/profile/organization")}
            className="text-sm text-[#34443C] underline underline-offset-4 hover:text-[#193F34]"
          >
            Back
          </button>

          <button
            onClick={handleContinue}
            className="rounded-full bg-[#205447] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#163F34]"
          >
            Continue
          </button>
        </div>
      </section>
    </main>
  );
}
