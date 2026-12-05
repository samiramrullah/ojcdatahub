
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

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
  "h-[44px] w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 text-[14px] text-[#344B40] outline-none transition focus:border-[#547B6C]";

const labelClass = "mb-2 block text-[13px] font-medium text-[#344B40]";

type FormData = {
  firstName: string;
  lastName: string;
  title: string;
  companyName: string;
  website: string;
  street: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  employeesToday: string;
  employeesPeak: string;
  industry: string;
  industryOther: string;
  yearFounded: string;
  phone: string;
  businessDescription: string;
  outsideInvestors: string;
  annualRevenue: string;
  tradingStatus: string;
  dataLanguage: string;
};

const initialData: FormData = {
  firstName: "",
  lastName: "",
  title: "",
  companyName: "",
  website: "",
  street: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  employeesToday: "",
  employeesPeak: "",
  industry: "",
  industryOther: "",
  yearFounded: "",
  phone: "",
  businessDescription: "",
  outsideInvestors: "",
  annualRevenue: "",
  tradingStatus: "",
  dataLanguage: "",
};

export default function DataOverview() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>(initialData);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const previousData = JSON.parse(
      sessionStorage.getItem("strata-profile") || "{}"
    );

    sessionStorage.setItem(
      "strata-profile",
      JSON.stringify({
        ...previousData,
        companyInformation: formData,
      })
    );

    router.push("/profile/data-sources");
  };

  const renderInput = (
    field: keyof FormData,
    label: string,
    placeholder = "",
    type = "text"
  ) => (
    <div>
      <label htmlFor={field} className={labelClass}>
        {label}
      </label>
      <input
        id={field}
        type={type}
        value={formData[field]}
        onChange={(event) => updateField(field, event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );

  const renderSelect = (
    field: keyof FormData,
    label: string,
    options: string[]
  ) => (
    <div>
      <label htmlFor={field} className={labelClass}>
        {label}
      </label>
      <select
        id={field}
        value={formData[field]}
        onChange={(event) => updateField(field, event.target.value)}
        className={inputClass}
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  const renderRadio = (
    field: keyof FormData,
    options: string[]
  ) => (
    <div className="flex flex-wrap gap-x-7 gap-y-3">
      {options.map((option) => (
        <label
          key={option}
          className="flex cursor-pointer items-center gap-2 text-[14px] text-[#344B40]"
        >
          <input
            type="radio"
            name={field}
            value={option}
            checked={formData[field] === option}
            onChange={(event) => updateField(field, event.target.value)}
            className="h-4 w-4 accent-[#205447]"
          />
          {option}
        </label>
      ))}
    </div>
  );

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#193F34]">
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
            Client Data Licensing Intake
          </span>
        </div>

        <Link
          href="/"
          className="text-[13px] font-medium text-[#294C40] underline underline-offset-4"
        >
          Back to overview
        </Link>
      </header>

      <section className="mx-auto w-full max-w-[680px] px-6 pb-20 pt-9">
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

        <div className="mb-10">
          <h1 className="font-serif text-[36px] leading-[1.15] tracking-[-1.2px] sm:text-[40px]">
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
          <section>
            <h2 className="mb-5 font-serif text-[25px] tracking-[-0.5px]">
              1. Company Information
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {renderInput("firstName", "First name")}
                {renderInput("lastName", "Last name")}
              </div>

              {renderInput("title", "Your title")}
              {renderInput("companyName", "Company name")}
              {renderInput("website", "Company website", "https://")}

              <div className="border-t border-[#D5DCD4] pt-5">
                <h3 className="mb-4 text-[14px] font-semibold">
                  Registered Address
                </h3>

                <div className="space-y-4">
                  {renderInput("street", "Street and number / PO box")}
                  {renderInput("addressLine2", "Apt, suite, building")}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {renderInput("city", "City")}
                    {renderInput("state", "State / region")}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {renderInput("postalCode", "Postal code")}
                    {renderInput("country", "Country")}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Company Details */}
          <section className="border-t border-[#D5DCD4] pt-8">
            <h2 className="mb-5 font-serif text-[25px] tracking-[-0.5px]">
              2. Company Details
            </h2>

            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {renderInput("employeesToday", "Employees today", "", "number")}
                {renderInput("employeesPeak", "Employees at peak", "", "number")}
              </div>

              {renderSelect("industry", "Industry", industries)}

              {formData.industry === "Other" &&
                renderInput("industryOther", "If Other, please specify")}

              {renderInput("yearFounded", "Year founded", "", "number")}
              {renderInput("phone", "Phone number", "", "tel")}

              <div>
                <label
                  htmlFor="businessDescription"
                  className={labelClass}
                >
                  Brief description of your business
                </label>
                <textarea
                  id="businessDescription"
                  rows={4}
                  value={formData.businessDescription}
                  onChange={(event) =>
                    updateField("businessDescription", event.target.value)
                  }
                  className="w-full rounded-[8px] border border-[#D5DCD4] bg-white px-3 py-3 text-[14px] leading-6 outline-none focus:border-[#547B6C]"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Have you raised money from outside investors?
                </label>
                <p className="mb-3 text-[12px] text-[#77847B]">
                  Investors such as VCs or angels. Loans and your own money do
                  not count.
                </p>
                {renderRadio("outsideInvestors", ["No, self-funded", "Yes"])}
              </div>

              {renderSelect("annualRevenue", "Annual revenue range", revenueRanges)}

              <div>
                <label className={labelClass}>
                  Is the company still trading?
                </label>
                {renderRadio("tradingStatus", ["Live", "Insolvent"])}
              </div>

              <div>
                <label className={labelClass}>
                  Is your data in English?
                </label>
                {renderRadio("dataLanguage", ["Yes", "Mostly English", "No"])}
              </div>
            </div>
          </section>

          <div className="flex items-center justify-between border-t border-[#D5DCD4] pt-6">
            <Link
              href="/"
              className="text-[13px] text-[#405B4D] underline underline-offset-4"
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
        </form>

        <footer className="mt-12 border-t border-[#D5DCD4] pt-4 text-center text-[11px] text-[#77847B]">
          Client Data Licensing Intake · General Business · 1 of 4
        </footer>
      </section>
    </main>
  );
}
