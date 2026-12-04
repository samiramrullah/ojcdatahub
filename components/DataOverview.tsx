
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "./Navbar";

const industries = [
  "Academia",
  "STEM",
  "Software/Code",
  "Government",
  "Legal",
  "Business Operations",
  "Healthcare",
  "Finance",
  "Consulting",
  "Other",
];

const revenueRanges = [
  "Pre-revenue",
  "$0–$1M",
  "$1M–$10M",
  "$10M–$50M",
  "$50M–$200M",
  "$200M+",
];

const inputClass =
  "h-[44px] w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 text-[14px] text-[#344B40] outline-none transition placeholder:text-[#9AA69D] focus:border-[#547B6C]";

const labelClass = "mb-2 block text-[13px] font-medium text-[#29483B]";

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      <select id={name} name={name} defaultValue="" className={inputClass}>
        <option value="" disabled>
          Select an option
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function RadioField({
  label,
  name,
  options,
  helper,
}: {
  label: string;
  name: string;
  options: string[];
  helper?: string;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      {helper && (
        <p className="mb-3 text-[12px] text-[#77847B]">{helper}</p>
      )}
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 text-[13px] text-[#405B4D]"
          >
            <input
              type="radio"
              name={name}
              value={option}
              className="h-4 w-4 accent-[#205447]"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function DataOverview() {
  const router = useRouter();
  const [industry, setIndustry] = useState("");

  const handleContinue = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const pageData = Object.fromEntries(formData.entries());

    const existingData = sessionStorage.getItem("strata-profile");
    const profileData = existingData ? JSON.parse(existingData) : {};

    sessionStorage.setItem(
      "strata-profile",
      JSON.stringify({
        ...profileData,
        companyInformation: pageData,
      })
    );

    router.push("/profile/data-sources");
  };

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#193F34]">
      {/* <header className="mx-auto flex h-[76px] max-w-[1120px] items-center justify-between border-b border-[#D9DED6] px-6">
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
            Client Data Licensing Intake
          </span>
        </div>

        <Link
          href="/"
          className="text-[13px] font-medium text-[#294C40] underline underline-offset-4 transition hover:text-[#718477]"
        >
          Back to overview
        </Link>
      </header> */}
      <Navbar/>

      <section className="mx-auto w-full max-w-[620px] px-6 pb-20 pt-9">
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[1.5px] text-[#52675C]">
            <span>Client Data Licensing Intake</span>
            <span className="text-[11px] normal-case tracking-normal">
              1 of 4
            </span>
          </div>

          <div className="grid grid-cols-4 gap-[6px]">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`h-[3px] rounded-full ${
                  step === 1 ? "bg-[#205447]" : "bg-[#DCE2DA]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mb-9">
          <h1 className="font-serif text-[36px] leading-[1.15] tracking-[-1.2px] text-[#193F34] sm:text-[40px]">
            Client Data Licensing Intake
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-[#68766D]">
            Tell us about your organization and the data you may be able to
            license. Approximate figures are fine. This is an initial inquiry,
            not a licensing agreement. Do not submit confidential records.
          </p>
        </div>

        <form onSubmit={handleContinue} className="space-y-10">
          {/* Company Information */}
          <section className="space-y-5">
            <div className="border-b border-[#D5DCD4] pb-3">
              <h2 className="font-serif text-[24px] tracking-[-0.5px]">
                1. Company Information
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First name" name="firstName" />
              <Field label="Last name" name="lastName" />
            </div>

            <Field label="Your title" name="title" />
            <Field label="Company name" name="companyName" />
            <Field label="Company website" name="companyWebsite" />

            <div className="pt-2">
              <h3 className="mb-4 text-[14px] font-semibold text-[#29483B]">
                Registered Address
              </h3>

              <div className="space-y-4">
                <Field
                  label="Street and number / PO box"
                  name="streetAddress"
                />
                <Field
                  label="Apt, suite, building"
                  name="addressLine2"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="City" name="city" />
                  <Field label="State / region" name="stateRegion" />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Postal code" name="postalCode" />
                  <Field label="Country" name="country" />
                </div>
              </div>
            </div>
          </section>

          {/* Company Details */}
          <section className="space-y-5">
            <div className="border-b border-[#D5DCD4] pb-3">
              <h2 className="font-serif text-[24px] tracking-[-0.5px]">
                2. Company Details
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Employees today"
                name="employeesToday"
                type="number"
              />
              <Field
                label="Employees at peak"
                name="employeesAtPeak"
                type="number"
              />
            </div>

            <div>
              <label htmlFor="industry" className={labelClass}>
                Industry
              </label>
              <select
                id="industry"
                name="industry"
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
                className={inputClass}
              >
                <option value="" disabled>
                  Select an industry
                </option>
                {industries.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {industry === "Other" && (
              <Field
                label="If Other, please specify"
                name="otherIndustry"
              />
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Year founded" name="yearFounded" type="number" />
              <Field label="Phone number" name="phoneNumber" type="tel" />
            </div>

            <div>
              <label htmlFor="businessDescription" className={labelClass}>
                Brief description of your business
              </label>
              <textarea
                id="businessDescription"
                name="businessDescription"
                rows={4}
                className="w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 py-3 text-[14px] text-[#344B40] outline-none transition placeholder:text-[#9AA69D] focus:border-[#547B6C]"
              />
            </div>

            <RadioField
              label="Have you raised money from outside investors?"
              name="outsideInvestors"
              helper="Investors such as VCs or angels. Loans and your own money do not count."
              options={["No, self-funded", "Yes"]}
            />

            <SelectField
              label="Annual revenue range"
              name="annualRevenue"
              options={revenueRanges}
            />

            <RadioField
              label="Is the company still trading?"
              name="tradingStatus"
              options={["Live", "Insolvent"]}
            />

            <RadioField
              label="Is your data in English?"
              name="dataLanguage"
              options={["Yes", "Mostly English", "No"]}
            />
          </section>

          <div className="flex items-center justify-between border-t border-[#D5DCD4] pt-6">
            <Link
              href="/"
              className="text-[13px] text-[#405B4D] underline underline-offset-4 transition hover:text-[#829086]"
            >
              Back
            </Link>

            <button
              type="submit"
              className="rounded-full bg-[#205447] px-7 py-3 text-[13px] font-medium text-white transition hover:bg-[#163F34]"
            >
              Continue
            </button>
          </div>

          <p className="text-center text-[11px] text-[#87938A]">
            Client Data Licensing Intake · General Business · 1 of 4
          </p>
        </form>
      </section>
    </main>
  );
}
