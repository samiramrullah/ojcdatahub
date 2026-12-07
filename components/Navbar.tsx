"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { label: "About", href: "/#about" },
  { label: "Data guide", href: "/#data-guide" },
  { label: "How licensing works", href: "/#Howlicensingworks" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href");
    if (!href) return;

    e.preventDefault();
    setMenuOpen(false);

    if (pathname === "/") {
      const id = href.split("#")[1];
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", href);
    } else {
      router.push(href);
    }
  };

  return (
    <header className="relative z-50 w-full bg-[#153F34] text-[#F1F3E6]">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between border-b border-white/15 px-6 md:px-10 lg:px-14">
        <Link href="/" className="flex items-center" aria-label="Home">
          <Image
            src="/assets/logo.png"
            alt="Strata"
            width={150}
            height={45}
            priority
            className="h-auto w-[125px] object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-10 text-[13px] font-medium md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="cursor-pointer transition-colors duration-200 hover:text-[#D9E8A8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`h-[1.5px] w-6 bg-[#F1F3E6] transition-transform ${
              menuOpen ? "translate-y-[3.25px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[1.5px] w-6 bg-[#F1F3E6] transition-transform ${
              menuOpen ? "-translate-y-[3.25px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-white/15 bg-[#153F34] px-6 py-6 text-sm md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="cursor-pointer hover:text-[#D9E8A8]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}