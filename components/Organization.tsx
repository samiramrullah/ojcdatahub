"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const industries = [
  "Retail and e-commerce",
  "Technology",
  "Financial services",
  "Healthcare",
  "Education",
  "Manufacturing",
  "Professional services",
  "Other",
];

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Germany",
  "Australia",
  "Singapore",
  "Other",
];

export default function Organization() {
  const router = useRouter();

  const [organization, setOrganization] = useState("Kite Studio");
  const [contact, setContact] = useState("Mira Shah");
  const [email, setEmail] = useState("mira@example.com");
  const [industry, setIndustry] = useState("Retail and e-commerce");
  const [country, setCountry] = useState("India");

  const handleContinue = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const previousData = sessionStorage.getItem("strata-profile");
    const profileData = previousData ? JSON.parse(previousData) : {};

    sessionStorage.setItem(
      "strata-profile",
      JSON.stringify({
        ...profileData,
        organization,
        contact,
        email,
        industry,
        country,
      })
    );

    router.push("/profile/rights-privacy");
  };

  const inputClass =
    "h-[44px] w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 text-[14px] text-[#344B40] outline-none transition focus:border-[#547B6C]";

  const labelClass = "mb-2 block text-[13px] font-medium";

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#193F34]">
      {/* Header */}
      <header className="mx-auto flex h-[76px] max-w-[1120px] items-center justify-between border-b border-[#D9DED6] px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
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
          className="text-[13px] font-medium underline underline-offset-4"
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
              Profile <span className="mx-3 text-[#9AA69D]">/</span> Organization
            </span>
            <span className="text-[11px] normal-case tracking-normal">
              3 of 5
            </span>
          </div>

          <div className="grid grid-cols-5 gap-[6px]">
            {[1, 2, 3, 4, 5].map((step) => (
              <span
                key={step}
                className={`h-[3px] rounded-full ${
                  step <= 3 ? "bg-[#205447]" : "bg-[#DCE2DA]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h1 className="font-serif text-[36px] leading-[1.15] tracking-[-1.2px] sm:text-[40px]">
            Who is contributing?
          </h1>
          <p className="mt-3 text-[15px] text-[#68766D]">
            Tell us who to contact if your records fit a licensing opportunity.
          </p>
        </div>

        <form onSubmit={handleContinue} className="space-y-4">
          {/* Organization name */}
          <div>
            <label htmlFor="organization" className={labelClass}>
              Organization name
            </label>
            <input
              id="organization"
              required
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Contact and email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact" className={labelClass}>
                Contact name
              </label>
              <input
                id="contact"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Work email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Industry and country */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="industry" className={labelClass}>
                Industry
              </label>
              <select
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className={inputClass}
              >
                {industries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="country" className={labelClass}>
                Country or region
              </label>
              <select
                id="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className={inputClass}
              >
                {countries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-[84px] flex items-center justify-between border-t border-[#D5DCD4] pt-6">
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