
import Link from "next/link";

const steps = [
  {
    number: "1",
    title: "Describe the records",
    description:
      "Share the record types, tools and approximate volume. The inquiry asks only for a description.",
  },
  {
    number: "2",
    title: "We look for a fit",
    description:
      "Our team compares your profile with AI training needs and contacts you if there is a potential match.",
  },
  {
    number: "3",
    title: "Review the terms",
    description:
      "You can discuss permitted uses, delivery and payment with the team before deciding whether to license any data.",
  },
];

export default function HowLicensingWorks() {
  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#F7F8F3] px-6 py-20 md:px-14 md:py-24">
      <div className="mx-auto grid max-w-[1328px] grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">

        {/* Left Content */}
        <section className="flex flex-col items-start">

          <p className="mb-7 text-[11px] font-medium uppercase tracking-[1.4px] text-[#527267]">
            How licensing works
          </p>

          <h1 className="max-w-[470px] font-serif text-[44px] leading-[1.15] tracking-[-1.5px] text-[#193F34] md:text-[54px]">
            What happens
            <br />
            after you start?
          </h1>

          <p className="mt-8 max-w-[410px] text-[15px] leading-[1.8] text-[#6C7770]">
            Your first step is a short profile. A licensing decision
            comes later, after you have seen the proposed terms.
          </p>

          <Link
            href="/profile"
            className="mt-12 inline-flex h-[46px] items-center justify-center rounded-full bg-[#205447] px-6 text-[13px] font-medium text-white transition-colors hover:bg-[#153F34]"
          >
            Start a data profile
          </Link>

        </section>

        {/* Right Timeline */}
        <section className="relative flex flex-col gap-12 pt-1 md:gap-16">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex gap-5 md:gap-7"
            >

              {/* Timeline Marker */}
              <div className="relative flex shrink-0 flex-col items-center">

                <div className="z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#E5EDDF] text-[13px] font-medium text-[#315D4C]">
                  {step.number}
                </div>

                {index !== steps.length - 1 && (
                  <div className="absolute top-[30px] h-[calc(100%+48px)] w-px bg-[#D6E0D6] md:h-[calc(100%+64px)]" />
                )}

              </div>

              {/* Step Content */}
              <div className="pb-1">

                <h2 className="font-serif text-[25px] leading-tight tracking-[-0.5px] text-[#193F34] md:text-[28px]">
                  {step.title}
                </h2>

                <p className="mt-3 max-w-[450px] text-[14px] leading-[1.8] text-[#6C7770] md:text-[15px]">
                  {step.description}
                </p>

              </div>

            </div>
          ))}

        </section>

      </div>
    </main>
  );
}
