"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF7F2]/95 shadow-md backdrop-blur-[12px]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        <a
          href="#home"
          className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight"
          style={{ color: scrolled ? "#0A0A0A" : "#FAF7F2" }}
        >
          Making <span className="text-accent">The Cut</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-200"
              style={{ color: scrolled ? "#1A1A1A" : "#FAF7F2" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-accent text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
          >
            Contact
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-50"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "rotate-45 translate-y-[5px] bg-[#FAF7F2]"
                : scrolled
                ? "bg-[#0A0A0A]"
                : "bg-[#FAF7F2]"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "opacity-0"
                : scrolled
                ? "bg-[#0A0A0A]"
                : "bg-[#FAF7F2]"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "-rotate-45 -translate-y-[5px] bg-[#FAF7F2]"
                : scrolled
                ? "bg-[#0A0A0A]"
                : "bg-[#FAF7F2]"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-[#0A0A0A]/95 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {links.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className={`menu-link-${i + 1} text-[#FAF7F2] font-[family-name:var(--font-playfair)] text-3xl font-semibold mb-8 hover:text-accent transition-colors duration-200`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
