"use client";

import { useState } from "react";

type Company = {
  name: string;
  icon: string;
  textClass?: string;
};

type Group = {
  title: string;
  description: string;
  companies: Company[];
  reverse?: boolean;
};

const groups: Group[] = [
  {
    title: "AI Developers",
    description: "Build and train AI models.",
    companies: [
      { name: "Amazon", icon: "/logos/Amazon-Logo.d", textClass: "lowercase" },
      { name: "Apple", icon: "/logos/Apple_logo.svg" },
      { name: "OpenAI", icon: "/logos/openai-com-logo.svg" }, 
      { name: "Google DeepMind", icon: "/logos/Google DeepMind.png" },
      { name: "Anthropic", icon: "/logos/anthropic.webp" },
      { name: "Meta", icon: "/logos/meta.jpeg" },
      { name: "Microsoft", icon: "/logos/Microsoft_icon.svg.webp" },
      { name: "xAI", icon: "/logos/XAI_Logo.svg.webp" },
    ],
  },
  {
    title: "Data Providers",
    description: "Supply data for training AI agents.",
    companies: [
      { name: "Handshake", icon: "/logos/handshake.svg", textClass: "italic" },
      { name: "Turing", icon: "/logos/turing.svg" },
      { name: "micro1", icon: "/logos/micro1.d" },
      { name: "Surge AI", icon: "/logos/surge-ai-logo.png", textClass: "font-normal lowercase" },
      { name: "Appen", icon: "/logos/appen.svg" },
      { name: "Labelbox", icon: "/logos/labelbox.svg" },
      { name: "Scale AI", icon: "/logos/scaleai.webp" },
      { name: "Mercor", icon: "/logos/mercor.svg" },
    ],
    reverse: true,
  },
];

function Brand({ company }: { company: Company }) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <div className="flex items-center gap-3">
      {!iconFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={company.icon}
          alt=""
          onError={() => setIconFailed(true)}
          className="h-10 w-10 shrink-0 select-none object-contain"
          draggable={false}
        />
      )}
      <span
        className={`whitespace-nowrap text-[28px] font-bold leading-none tracking-tight text-[#213d35] ${
          company.textClass ?? ""
        }`}
      >
        {company.name}
      </span>
    </div>
  );
}

function Row({ group }: { group: Group }) {
  const loop = [...group.companies, ...group.companies];

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-[15px] font-semibold text-[#4f6a5f]">
        <span>{group.title}</span>
        <span>{group.description}</span>
      </div>

      <div className="marquee-mask mt-10 overflow-hidden">
        <ul
          className={`marquee-track flex w-max items-center ${
            group.reverse ? "marquee-reverse" : ""
          }`}
        >
          {loop.map((company, i) => (
            <li
              key={`${company.name}-${i}`}
              aria-hidden={i >= group.companies.length}
              className="flex h-14 shrink-0 items-center pr-24"
            >
              <Brand company={company} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function AiDataLandscape() {
  return (
    <section className="bg-[#f7f7f2] py-28">
      <div className="mx-auto max-w-[1100px] px-6">
        <h2 className="text-center font-serif text-5xl font-semibold leading-tight text-[#213d35] md:text-6xl">
          The AI Data Landscape
        </h2>

        <div className="mt-16 flex flex-col gap-16">
          {groups.map((group) => (
            <Row key={group.title} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}