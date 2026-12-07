"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "./Navbar";
import ProfileProgress from "./ProfileProgress";

const suggestedPlatforms = [
  "Zendesk",
  "Salesforce",
  "HubSpot",
  "Intercom",
  "Jira",
  "Confluence",
  "Microsoft SharePoint",
  "Google Drive",
  "ServiceNow",
  "Other",
];

export default function ToolsAndSources() {
  const router = useRouter();

  const [platforms, setPlatforms] = useState(["Zendesk", "Salesforce"]);
  const [platformName, setPlatformName] = useState("");
  const [context, setContext] = useState(
    "Resolved tickets include notes on the fix."
  );

  const addPlatform = (name: string) => {
    const value = name.trim();

    if (!value || platforms.some(
      (platform) => platform.toLowerCase() === value.toLowerCase()
    )) {
      return;
    }

    setPlatforms((current) => [...current, value]);
    setPlatformName("");
  };

  const removePlatform = (name: string) => {
    setPlatforms((current) => current.filter((item) => item !== name));
  };

  const handleContinue = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const previousData = sessionStorage.getItem("strata-profile");
    const profileData = previousData ? JSON.parse(previousData) : {};

    sessionStorage.setItem(
      "strata-profile",
      JSON.stringify({
        ...profileData,
        platforms,
        additionalContext: context,
      })
    );

    router.push("/profile/organization");
  };

  const matches = suggestedPlatforms.filter(
    (item) =>
      platformName.trim() &&
      item.toLowerCase().includes(platformName.toLowerCase()) &&
      !platforms.includes(item)
  );

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#193F34]">
      <Navbar/>
      <section className="mx-auto w-full max-w-[552px] px-6 pb-20 pt-9">
        <div className="mb-8">
          {/* <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[1.5px] text-[#52675C]">
            <span>
              Profile <span className="mx-3 text-[#9AA69D]">/</span> Tools and
              sources
            </span>
            <span className="text-[11px] normal-case tracking-normal">
              2 of 5
            </span>
          </div> */}
            <ProfileProgress/>
        </div>

        <div className="mb-10">
          <h1 className="font-serif text-[36px] leading-[1.15] tracking-[-1.2px] sm:text-[40px]">
            Which tools hold the data?
          </h1>
          <p className="mt-3 text-[15px] text-[#68766D]">
            Name the systems your team uses. No account connection is needed.
          </p>
        </div>

        <form onSubmit={handleContinue} className="space-y-7">
          <div>
            <label
              htmlFor="platform"
              className="mb-2 block text-[13px] font-medium"
            >
              Search or add a platform
            </label>

            <div className="relative">
              <div className="flex h-[47px] items-center gap-3 rounded-[8px] border border-[#D5DCD4] bg-white px-3 focus-within:border-[#547B6C]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[17px] w-[17px] text-[#78877D]"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="6.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m16 16 4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  id="platform"
                  value={platformName}
                  onChange={(event) => setPlatformName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addPlatform(platformName);
                    }
                  }}
                  placeholder="Platform name"
                  className="w-full bg-transparent text-[14px] outline-none placeholder:text-[#89958C]"
                />

                {platformName.trim() && (
                  <button
                    type="button"
                    onClick={() => addPlatform(platformName)}
                    className="shrink-0 text-[12px] font-medium text-[#205447]"
                  >
                    Add
                  </button>
                )}
              </div>

              {matches.length > 0 && (
                <div className="absolute z-10 mt-1 w-full rounded-lg border border-[#D5DCD4] bg-white p-1 shadow-lg">
                  {matches.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => addPlatform(item)}
                      className="block w-full rounded-md px-3 py-2 text-left text-[13px] hover:bg-[#F3F6F0]"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-[13px] font-medium">
              Selected platforms
            </label>

            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <span
                  key={platform}
                  className="inline-flex items-center gap-2 rounded-full border border-[#8EA998] bg-[#E8F0E5] px-3 py-[7px] text-[12px] text-[#294C40]"
                >
                  {platform}
                  <button
                    type="button"
                    onClick={() => removePlatform(platform)}
                    aria-label={`Remove ${platform}`}
                    className="text-[15px] leading-none text-[#536B5D] hover:text-[#193F34]"
                  >
                    ×
                  </button>
                </span>
              ))}

              {platforms.length === 0 && (
                <p className="text-[13px] text-[#77847B]">
                  No platforms added yet.
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-[#D5DCD4] pt-5">
            <label
              htmlFor="context"
              className="mb-2 block text-[13px] font-medium"
            >
              Additional context (optional)
            </label>

            <textarea
              id="context"
              value={context}
              onChange={(event) => setContext(event.target.value)}
              rows={2}
              className="w-full resize-y rounded-[8px] border border-[#D5DCD4] bg-white px-3 py-3 text-[14px] leading-6 outline-none focus:border-[#547B6C]"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#D5DCD4] pt-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="text-[13px] text-[#405B4D] underline underline-offset-4"
            >
              Back
            </button>

            <button
              type="submit"
              className="rounded-full bg-[#205447] px-7 py-3 text-[13px] font-medium text-white transition hover:bg-[#163F34]"
            >
              Continue
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}