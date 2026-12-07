import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex min-h-[570px] flex-col items-center justify-center bg-[#153F34] px-6 py-24 text-center text-[#F5F4E9] md:min-h-[620px]">

      <p className="mb-8 text-[12px] font-medium tracking-[0.5px] text-[#D9E8A8]">
        An initiative of the Orthodox Jewish Chamber of Commerce
      </p>

      {/* <h1 className="max-w-[900px] font-serif text-[48px] leading-[1.08] tracking-[-1.8px] md:text-[76px] md:leading-[1.05]">
        Data Is the
        <br />
        <span className="italic text-[#D9E8A8]">
          New Gold.
        </span>
      </h1> */}
      <h1 className="max-w-[900px] font-serif text-[48px] leading-[1.08] tracking-[-1.8px] text-[#F5F4E9] md:text-[76px] md:leading-[1.05]">
        Data Is the {" "}
        <em className="whitespace-nowrap font-normal italic text-[#D9E8A8]">
          New Gold.
        </em>
      </h1>

      <p className="mt-8 max-w-[650px] text-[15px] leading-7 text-[#D5DED8] md:text-[18px] md:leading-8">
        We assess your data’s value, manage the licensing
        process, and negotiate to maximize your payout.
      </p>

      <Link
        href="/profile"
        className="mt-10 inline-flex h-[52px] items-center justify-center rounded-full bg-[#D9E8A8] px-9 text-[13px] font-semibold text-[#153F34] transition-all duration-200 hover:bg-[#E8F0C9] hover:shadow-md"
      >
        Apply Now
        <span className="ml-3 text-[17px]">→</span>
      </Link>

    </section>
  );
}
