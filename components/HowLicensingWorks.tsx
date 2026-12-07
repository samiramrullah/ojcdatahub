import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  FileSignature,
  Handshake,
  ScanSearch,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Describe the records",
    description:
      "Share the record types, tools and approximate volume. The inquiry asks only for a description.",
  },
  {
    icon: ScanSearch,
    title: "We look for a fit",
    description:
      "Our team compares your profile with AI training needs and contacts you if there is a potential match.",
  },
  {
    icon: Handshake,
    title: "Review the terms",
    description:
      "Discuss permitted uses, delivery and payment with the team before deciding whether to license any data.",
  },
  {
    icon: ShieldCheck,
    title: "Prepare the data",
    description:
      "If you proceed, we agree on any redaction or anonymization needed before anything is shared.",
  },
  {
    icon: FileSignature,
    title: "Sign the license",
    description:
      "Data is delivered only under the written terms you approved, and only for the permitted uses.",
  },
  {
    icon: Wallet,
    title: "Get paid",
    description:
      "Receive the agreed payment on the schedule set out in your license.",
  },
];

export default function HowLicensingWorks() {
  return (
    <main className="bg-[#F7F8F3] px-6 py-1 md:px-14 md:py-2">
      <div className="mx-auto max-w-[1100px]">
        {/* Header */}
        <header className="mx-auto flex max-w-[620px] flex-col items-center text-center">
          <p id="Howlicensingworks" className="mb-6 text-[11px] font-medium uppercase tracking-[1.4px] text-[#527267]">
            How licensing works
          </p>

          <h1 className="font-serif text-[40px] leading-[1.15] tracking-[-1.5px] text-[#193F34] md:text-[54px]">
            What happens after you start?
          </h1>

          <div className="mt-7 h-[2px] w-12 rounded-full bg-[#205447]" />

          <p className="mt-7 max-w-[460px] text-[15px] leading-[1.8] text-[#6C7770]">
            Your first step is a short profile. A licensing decision comes
            later, after you have seen the proposed terms.
          </p>
        </header>

        {/* Steps */}
        <ol className="mt-16 grid grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLastInRow = index % 3 === 2;

            return (
              <li
                key={step.title}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Icon circle + number badge */}
                <div className="relative">
                  <div className="flex h-[108px] w-[108px] items-center justify-center rounded-full border border-[#D6E0D6] bg-[#EEF3E8] text-[#205447] transition-colors duration-200 group-hover:bg-[#E0EAD8]">
                    <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden />
                  </div>

                  <span className="absolute -right-1 -top-1 flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-[#F7F8F3] bg-[#205447] text-[12px] font-medium text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Text */}
                <h2 className="mt-7 font-serif text-[24px] leading-tight tracking-[-0.5px] text-[#193F34] md:text-[26px]">
                  {step.title}
                </h2>

                <p className="mt-3 max-w-[290px] text-[14px] leading-[1.8] text-[#6C7770] md:text-[15px]">
                  {step.description}
                </p>

                {/* Arrow to next step (desktop only, not at end of row) */}
                {!isLastInRow && index !== steps.length - 1 && (
                  <div
                    className="pointer-events-none absolute left-full top-[44px] hidden w-12 justify-center text-[#527267] lg:flex"
                    aria-hidden
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* CTA */}
        <div className="mt-16 flex justify-center lg:mt-20">
          <Link
            href="/profile"
            className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#205447] px-7 text-[13px] font-medium text-white transition-colors hover:bg-[#153F34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205447]"
          >
            Start a data profile
          </Link>
        </div>
      </div>
    </main>
  );
}