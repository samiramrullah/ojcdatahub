
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-[#153F34] text-[#F1F3E6]">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between border-b border-white/15 px-6 md:px-10 lg:px-14">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Strata home"
        >
          <span className="flex flex-col gap-[2px]">
            <span className="h-[7px] w-[17px] -skew-y-[25deg] bg-[#D9E8A8]" />
            <span className="h-[7px] w-[17px] -skew-y-[25deg] bg-[#D9E8A8]" />
            <span className="h-[7px] w-[17px] -skew-y-[25deg] bg-[#D9E8A8]" />
          </span>

          <span className="text-[25px] font-semibold tracking-[-1.2px]">
            Strata
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 text-[13px] font-medium md:flex">
          <Link
            href="/data-guide"
            className="transition-colors duration-200 hover:text-[#D9E8A8]"
          >
            Data guide
          </Link>

          <Link
            href="/how-licensing-works"
            className="transition-colors duration-200 hover:text-[#D9E8A8]"
          >
            How licensing works
          </Link>
        </nav>

        {/* Mobile Menu Button */}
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

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-white/15 bg-[#153F34] px-6 py-6 text-sm md:hidden">
          <Link
            href="/data-guide"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[#D9E8A8]"
          >
            Data guide
          </Link>

          <Link
            href="/how-licensing-works"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[#D9E8A8]"
          >
            How licensing works
          </Link>
        </nav>
      )}
    </header>
  );
}
