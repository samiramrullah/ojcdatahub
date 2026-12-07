"use client";
import { usePathname, useRouter } from "next/navigation";

const steps = [
  { path: "/profile", label: "Company Information" },
  { path: "/profile/data-sources", label: "Tools and Systems" },
  { path: "/profile/organization", label: "De-identification and Licensing Rights" },
  { path: "/profile/rights-privacy", label: "Additional Information" },
];

export default function ProfileProgress() {
  const router = useRouter();
  const pathname = usePathname();

  const currentStep = pathname === "/profile/confirmation"
    ? 3
    : Math.max(0, steps.findIndex((step) => step.path === pathname));

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[1.5px] text-[#52675C]">
        <span>Client Data Licensing Intake</span>
        <span className="text-[11px] normal-case tracking-normal">
          {currentStep + 1} of 4
        </span>
      </div>

      <div className="grid w-full grid-cols-4 gap-[6px]">
        {steps.map((step, index) => (
          <button
            key={step.path}
            type="button"
            onClick={() => router.push(step.path)}
            aria-label={`Go to ${step.label}`}
            title={step.label}
            className={`h-[6px] w-full cursor-pointer rounded-full transition-all duration-200 hover:opacity-60 ${
              index <= currentStep
                ? "bg-[#205447]"
                : "bg-[#DCE2DA]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
