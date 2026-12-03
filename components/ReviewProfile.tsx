
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ProfileData = {
  categories?: string[];
  category?: string;
  volume?: string;
  approximateVolume?: string;
  period?: string;
  periodCovered?: string;
  language?: string;
  mainLanguage?: string;
  platforms?: string[];
  additionalContext?: string;
  organization?: string;
  organizationName?: string;
  contactName?: string;
  email?: string;
  workEmail?: string;
  industry?: string;
  country?: string;
  countryOrRegion?: string;
  rightsPrivacy?: {
    recordControl?: string;
    identifyingDetails?: string;
    detailsRemoval?: string;
  };
};

const defaults = {
  records: {
    category: "Customer & support",
    volume: "10,000–50,000 records",
    period: "1–3 years",
    language: "English",
  },
  systems: {
    platforms: ["Zendesk", "Salesforce"],
    context: "Resolved tickets include notes on the fix.",
  },
  organization: {
    name: "Kite Studio",
    industry: "Retail and e-commerce",
    country: "India",
    contact: "Mira Shah",
    email: "mira@example.com",
  },
  rights: {
    control: "Our organization controls them",
    identifying: "Yes, some records do",
    removal: "We need help assessing this",
  },
};

export default function ReviewProfile() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("strata-profile");
      if (saved) setProfile(JSON.parse(saved));
    } catch {
      console.error("Unable to load saved profile.");
    }
  }, []);

  const category = (
    profile.categories?.length
      ? profile.categories.join(", ")
      : profile.category || defaults.records.category
  );

  const volume =
    profile.volume ||
    profile.approximateVolume ||
    defaults.records.volume;

  const period =
    profile.period ||
    profile.periodCovered ||
    defaults.records.period;

  const language =
    profile.language ||
    profile.mainLanguage ||
    defaults.records.language;

  const platforms = profile.platforms?.length
    ? profile.platforms
    : defaults.systems.platforms;

  const context =
    profile.additionalContext || defaults.systems.context;

  const org = profile.organizationName || profile.organization || defaults.organization.name;
  const industry = profile.industry || defaults.organization.industry;
  const country =
    profile.countryOrRegion || profile.country || defaults.organization.country;
  const contact =
  profile.contactName || (profile as any).contact || defaults.organization.contact;
  const email =
    profile.workEmail || profile.email || defaults.organization.email;

  const rights = profile.rightsPrivacy || {};

  const control = rights.recordControl || defaults.rights.control;
  const identifying =
    rights.identifyingDetails || defaults.rights.identifying;
  const removal = rights.detailsRemoval || defaults.rights.removal;

  const rightsSummary =
    `${control === "Our organization controls them"
      ? "Organization-controlled"
      : control} records with ${identifying === "Yes, some records do"
        ? "identifying details"
        : identifying.toLowerCase()
    }.`;

  const removalSummary =
    removal === "We need help assessing this"
      ? "Help requested to assess de-identification."
      : removal;



const handleSubmit = async () => {
  if (isSubmitting) return;

  setIsSubmitting(true);
  setSubmitError("");

  try {
    const saved = sessionStorage.getItem("strata-profile");

    if (!saved) {
      throw new Error(
        "Your profile details could not be found. Please go back and try again."
      );
    }

    const data = JSON.parse(saved);

    const payload = {
      organization:
        data.organizationName || data.organization || "",
      contactName: data.contactName || data.contact || "",
      email: data.workEmail || data.email || "",
      industry: data.industry || "",
      country: data.countryOrRegion || data.country || "",

      categories: Array.isArray(data.categories)
        ? data.categories
        : data.category
          ? [data.category]
          : [],

      volume: data.volume || data.approximateVolume || "",
      period: data.period || data.periodCovered || "",
      language: data.language || data.mainLanguage || "",

      platforms: Array.isArray(data.platforms)
        ? data.platforms
        : [],

      additionalContext: data.additionalContext || "",
      rightsPrivacy: data.rightsPrivacy || {},
    };

    const response = await fetch("/api/submit-profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("API returned non-JSON response:", responseText);

      throw new Error(
        `API error (${response.status}). Check the Next.js terminal for details.`
      );
    }

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Unable to submit your profile."
      );
    }

    router.push("/profile/confirmation");

  } catch (error) {
    setSubmitError(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );

    setIsSubmitting(false);
  }
};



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
          className="text-sm font-medium hover:underline"
        >
          Back to overview
        </button>
      </header>

      <section className="mx-auto w-full max-w-[550px] px-5 pb-10 pt-9">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-4 font-mono text-[11px] font-medium tracking-wide">
              <span>PROFILE</span>
              <span className="text-[#829087]">/</span>
              <span>REVIEW PROFILE</span>
            </div>

            <span className="text-xs text-[#53635A]">5 of 5</span>
          </div>

          <div className="grid grid-cols-5 gap-[6px]">
            {[1, 2, 3, 4, 5].map((step) => (
              <div
                key={step}
                className="h-[4px] rounded-full bg-[#205447]"
              />
            ))}
          </div>
        </div>

        {/* Heading */}
        <div className="mb-7">
          <h1 className="font-serif text-[38px] leading-tight tracking-[-1.5px]">
            Does this look right?
          </h1>

          <p className="mt-3 text-[15px] text-[#68776E]">
            Check your details and edit any section before sending.
          </p>
        </div>

        {/* Records */}
        <div className="border-t border-[#CCD5CC] py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-semibold">Records</h2>
            <button
              onClick={() => router.push("/profile")}
              className="text-[13px] underline underline-offset-4"
            >
              Edit
            </button>
          </div>

          <p className="mt-1 text-[14px] leading-[1.55] text-[#68776E]">
            {category} · {volume}
            <br />
            {period} · {language}
          </p>
        </div>

        {/* Systems */}
        <div className="border-t border-[#CCD5CC] py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-semibold">Systems</h2>
            <button
              onClick={() => router.push("/profile/data-sources")}
              className="text-[13px] underline underline-offset-4"
            >
              Edit
            </button>
          </div>

          <p className="mt-1 text-[14px] leading-[1.55] text-[#68776E]">
            {platforms.join(" and ")} · {context}
          </p>
        </div>

        {/* Organization */}
        <div className="border-t border-[#CCD5CC] py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-semibold">Organization</h2>
            <button
              onClick={() => router.push("/profile/organization")}
              className="text-[13px] underline underline-offset-4"
            >
              Edit
            </button>
          </div>

          <p className="mt-1 text-[14px] leading-[1.55] text-[#68776E]">
            {org} · {industry} · {country}
            <br />
            {contact} · {email}
          </p>
        </div>

        {/* Rights and privacy */}
        <div className="border-t border-b border-[#CCD5CC] py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-semibold">
              Rights and privacy
            </h2>
            <button
              onClick={() => router.push("/profile/rights-privacy")}
              className="text-[13px] underline underline-offset-4"
            >
              Edit
            </button>
          </div>

          <p className="mt-1 text-[14px] leading-[1.55] text-[#68776E]">
            {rightsSummary}
            <br />
            {removalSummary}
          </p>
        </div>

        {/* Submission note */}
        <p className="mt-5 text-[13px] font-semibold text-[#34443C]">
          Submitting this profile starts an inquiry.
        </p>

        {/* Navigation */}
        <div className="mt-5 flex items-center justify-between">
          <button
            onClick={() => router.push("/profile/rights-privacy")}
            className="text-sm underline underline-offset-4"
          >
            Back
          </button>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="rounded-full bg-[#205447] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#163F34] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit profile"}
          </button>
        </div>
      </section>
      {submitError && (
        <p className="mb-4 text-sm text-red-700" role="alert">
          {submitError}
        </p>
      )}
    </main>
  );
}
