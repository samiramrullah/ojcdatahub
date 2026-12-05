
// "use client";

// import { useState } from "react";
// import Link from "next/link";

// const categories = [
//   "Customer & support",
//   "Communications",
//   "Finance & operations",
//   "Code & engineering",
//   "Projects & knowledge",
//   "Specialist records",
// ];

// export default function Hero() {
//   const [category, setCategory] = useState("Customer & support");

//   return (
//     <>
//       {/* Hero */}
//       <section className="flex min-h-[520px] flex-col items-center justify-center bg-[#153F34] px-6 py-20 text-center text-[#F5F4E9] md:min-h-[540px]">

//         <p className="mb-8 text-[11px] font-medium uppercase tracking-[1.5px] text-[#D9E8A8]">
//           Business Data Licensing
//         </p>

//         <h1 className="font-serif text-[46px] leading-[1.12] tracking-[-1.5px] md:text-[68px] md:leading-[1.05]">
//           What data does
//           <br />
//           <span className="italic text-[#D9E8A8]">
//             your team have?
//           </span>
//         </h1>

//         <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-[#D5DED8] md:text-[17px]">
//           Explore licensing your business records to teams training AI.
//         </p>

//         {/* Category Selection */}
//         <div className="mt-10 w-full max-w-[600px] text-left">

//           <label
//             htmlFor="data-category"
//             className="mb-3 block text-[12px] font-medium text-[#F5F4E9]"
//           >
//             Choose a starting category
//           </label>

//           <div className="flex flex-col gap-3 sm:flex-row">

//             <select
//               id="data-category"
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className="h-[50px] min-w-0 flex-1 cursor-pointer appearance-none rounded-lg border border-[#66877C] bg-[#204D40] px-4 text-[14px] text-[#F5F4E9] outline-none transition-colors hover:border-[#D9E8A8] focus:border-[#D9E8A8] focus:ring-1 focus:ring-[#D9E8A8]"
//               style={{
//                 backgroundImage:
//                   "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23F5F4E9' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
//                 backgroundRepeat: "no-repeat",
//                 backgroundPosition: "right 15px center",
//               }}
//             >
//               {categories.map((item) => (
//                 <option
//                   key={item}
//                   value={item}
//                   className="bg-[#153F34] text-white"
//                 >
//                   {item}
//                 </option>
//               ))}
//             </select>

//             <Link
//               href={`/profile?category=${encodeURIComponent(category)}`}
//               className="flex h-[50px] shrink-0 items-center justify-center rounded-full bg-[#D9E8A8] px-7 text-[13px] font-semibold text-[#153F34] transition-all duration-200 hover:bg-[#E8F0C9] hover:shadow-md"
//             >
//               Start with this data
//             </Link>

//           </div>
//         </div>

//         <p className="mt-6 text-[12px] text-[#B9C9C0]">
//           About 10 minutes. Your files stay in place.
//         </p>

//       </section>
//     </>
//   );
// }

import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex min-h-[570px] flex-col items-center justify-center bg-[#153F34] px-6 py-24 text-center text-[#F5F4E9] md:min-h-[620px]">

      <p className="mb-8 text-[12px] font-medium tracking-[0.5px] text-[#D9E8A8]">
        An initiative of the Orthodox Jewish Chamber of Commerce
      </p>

      <h1 className="max-w-[900px] font-serif text-[48px] leading-[1.08] tracking-[-1.8px] md:text-[76px] md:leading-[1.05]">
        Data Is the
        <br />
        <span className="italic text-[#D9E8A8]">
          New Gold.
        </span>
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
