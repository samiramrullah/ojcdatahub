
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ProfileData = {
  organizationName?: string;
  organization?: string;
  contactName?: string;
  workEmail?: string;
  email?: string;
};

export default function ProfileConfirmation() {
  const router = useRouter();

  const [organization, setOrganization] = useState("Kite Studio");
  const [contact, setContact] = useState("Mira");
  const [email, setEmail] = useState("mira@example.com");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("strata-profile");

      if (saved) {
        const data: ProfileData = JSON.parse(saved);

        setOrganization(
          data.organizationName || data.organization || "Kite Studio"
        );

        setContact(data.contactName || "Mira");

        setEmail(
          data.workEmail || data.email || "mira@example.com"
        );
      }
    } catch {
      console.error("Unable to load profile details.");
    }
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-[#E8F0E2] text-[#193F34]">
      {/* Header */}
      <header className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between border-b border-[#D5E0D1] px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[27px] leading-none">◆</span>
            <span className="text-[22px] font-bold tracking-tight">
              Strata
            </span>
          </div>

          <div className="h-7 w-px bg-[#C9D6C7]" />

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

      {/* Confirmation */}
      <section className="flex flex-1 flex-col items-center justify-center px-5 pb-20 text-center">
        {/* Success icon */}
        <div className="mb-7 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#D6E8CC]">
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12.5L10 17L19 7"
              stroke="#205447"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="font-serif text-[48px] leading-tight tracking-[-1.8px] sm:text-[54px]">
          Your profile is in.
        </h1>

        <p className="mt-6 max-w-[570px] text-[16px] leading-[1.7] text-[#68776E]">
          If {organization}’s records fit a training need, we’ll contact{" "}
          {contact} at
          <br className="hidden sm:block" />{" "}
          <span className="whitespace-nowrap">{email}</span> to discuss the
          opportunity.
        </p>

        <button
          onClick={() => router.push("/")}
          className="mt-14 rounded-full bg-[#205447] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#163F34]"
        >
          Back to overview
        </button>
      </section>

      {/* Reference footer */}
      <footer className="flex min-h-[43px] items-center justify-between border-t border-[#D5DED1] bg-[#F0F1EA] px-6 text-[10px] text-[#59665E]">
        <div className="flex items-center gap-4 font-mono tracking-wide">
          <span>OPTION B</span>
          <span>/</span>
          <span>GUIDED INTAKE</span>
        </div>

        <span className="hidden underline underline-offset-2 sm:block">
          Compare directions
        </span>

        <div className="flex items-center gap-3 font-mono">
          <span>09 / 09</span>
          <span className="font-sans">Confirmation</span>
        </div>
      </footer>
    </main>
  );
}
