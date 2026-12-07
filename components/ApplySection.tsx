
import Link from "next/link";

export default function ApplySection() {
  return (
    <section className="bg-[#153F34] px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">

        <h2 className="font-serif text-[32px] leading-tight tracking-[-1px] text-[#F7F8F3] md:text-[40px]">
          Ready to explore your data’s value?
        </h2>

        <p className="mt-4 text-[14px] leading-7 text-[#D1DED6]">
          Share a little about your organization to get started.
        </p>

        <Link
          href="/profile"
          className="mt-7 inline-flex h-[44px] items-center justify-center rounded-full bg-[#F7F8F3] px-8 text-[13px] font-medium text-[#193F34] transition hover:bg-[#D9E8A8]"
        >
          Apply now
        </Link>

      </div>
    </section>
  );
}
