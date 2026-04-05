"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Contact info + form */}
          <div className="reveal">
            <p className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              Contact
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold text-text mb-10"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Get in Touch
            </h2>

            {/* Contact details */}
            <div className="space-y-6 mb-12">
              <a
                href="tel:+442072074353"
                className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors duration-200"
              >
                <svg
                  className="w-5 h-5 text-accent shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                +44 20 7207 4353
              </a>
              <div className="flex items-start gap-4 text-text-muted">
                <svg
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
                <span>
                  82 The Cut, London SE1 8LW
                  <br />
                  United Kingdom
                </span>
              </div>
              <a
                href="https://maps.google.com/?q=82+The+Cut+London+SE1+8LW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent text-sm uppercase tracking-[0.1em] font-medium hover:brightness-125 transition-all duration-200"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
                Open in Google Maps
              </a>
            </div>

            {/* Contact form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-text text-base outline-none transition-all duration-200 focus:ring-2 focus:ring-accent/40 focus:border-accent placeholder:text-text-muted/60"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-text text-base outline-none transition-all duration-200 focus:ring-2 focus:ring-accent/40 focus:border-accent placeholder:text-text-muted/60"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-text text-base outline-none transition-all duration-200 focus:ring-2 focus:ring-accent/40 focus:border-accent placeholder:text-text-muted/60 resize-none"
                />
              </div>
              <button
                type="submit"
                className="bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right — Map placeholder */}
          <div className="reveal stagger-2">
            <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden bg-primary border-2 border-accent/20">
              {/* Stylized map placeholder */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(#C9A96E 1px, transparent 1px), linear-gradient(90deg, #C9A96E 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
              </div>

              {/* Center pin */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="relative inline-block">
                    <svg
                      className="w-16 h-16 text-accent"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-accent/20 rounded-full blur-sm" />
                  </div>
                  <p className="mt-4 text-[#FAF7F2] font-[family-name:var(--font-playfair)] font-semibold text-lg">
                    Making The Cut
                  </p>
                  <p className="text-[#FAF7F2]/50 text-sm mt-1">
                    82 The Cut, SE1 8LW
                  </p>
                </div>
              </div>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0A0A0A] to-transparent">
                <p className="text-[#FAF7F2]/60 text-xs uppercase tracking-wider">
                  Southwark · London
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
