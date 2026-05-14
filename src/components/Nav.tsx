"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navData } from "@/data/nav.data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2 group">
          <span className="font-serif text-2xl tracking-tight">{navData.logo}</span>
          <span className="eyebrow hidden sm:block text-[10px]">— Nişantaşı</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navData.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[13px] tracking-wide text-foreground/80 hover:text-foreground transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <Link
          href={navData.cta.href}
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 border border-foreground text-[12px] tracking-[0.18em] uppercase hover:bg-foreground hover:text-background transition-colors"
        >
          {navData.cta.label}
        </Link>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-6 py-6 flex flex-col gap-5">
            {navData.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={navData.cta.href}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 border border-foreground text-[12px] tracking-[0.18em] uppercase"
            >
              {navData.cta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
