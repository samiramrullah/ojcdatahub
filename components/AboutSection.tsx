export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#F7F8F3] px-6 py-24 md:px-14 md:py-32"
    >
      <div className="mx-auto max-w-[1100px]">
        <p className="mb-12 text-[11px] font-medium uppercase tracking-[1.8px] text-[#527267]">
          About the opportunity
        </p>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <div className="lg:sticky lg:top-[40vh]">
              <h2 className="max-w-[440px] font-serif text-[38px] leading-[1.15] tracking-[-1.5px] text-[#193F34] md:text-[48px]">
                A New Market for Business Data
              </h2>
            </div>
          </div>

          <div className="space-y-6 text-[15px] leading-[1.9] text-[#68776E] md:text-[16px]">
            <p>
              Until recently, AI models were trained largely on publicly
              available data scraped from the internet. With the emergence
              of agentic AI, the focus is shifting from what AI knows to
              what AI can actually do.
            </p>

            <p>
              To train AI agents to perform real-world tasks, leading AI
              labs are actively seeking proprietary business data that
              reflects how companies operate, make decisions, solve
              problems, and execute complex workflows.
            </p>

            <p>
              For companies with established digital workflows, this
              creates an opportunity to monetize existing business data,
              with licensing value depending on the data and buyer demand.
            </p>

            <p>
              Under a fixed-term licensing arrangement, AI labs are granted
              temporary access to the data for training purposes. Prior to
              transfer, the data can be anonymized by an independent third
              party, with legal and confidentiality safeguards in place to
              protect sensitive business and personal information. Data
              deletion and payout are governed by the contractual terms.
            </p>

            <p>
              What was once considered a byproduct of doing business has
              become a valuable asset in one of the world’s fastest-growing
              industries.
            </p>

            <p className="pt-4 font-serif text-[23px] leading-[1.45] text-[#193F34] md:text-[27px]">
              The opportunity lies in discovering what your company’s data
              is worth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}