"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* Background: gradient mesh + geometric shapes */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #1a1510 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #2a1f14 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, #0d0d0d 0%, #0A0A0A 100%)",
          }}
        />

        {/* Subtle dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C9A96E 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Floating geometric shapes */}
        <div
          className="float-shape absolute top-[15%] right-[10%] w-72 h-72 rounded-full border border-[#C9A96E]/20"
        />
        <div
          className="float-shape-reverse absolute bottom-[20%] left-[5%] w-48 h-48 border border-[#C9A96E]/10 rotate-45"
        />
        <div
          className="float-shape absolute top-[60%] right-[25%] w-32 h-32 rounded-full bg-[#C9A96E]/5"
        />
        <div
          className="float-shape-reverse absolute top-[10%] left-[20%] w-20 h-20 bg-[#C9A96E]/10 rotate-12"
        />

        {/* Diagonal accent line */}
        <div
          className="absolute top-0 right-[30%] w-[1px] h-full bg-gradient-to-b from-transparent via-[#C9A96E]/20 to-transparent rotate-[15deg] origin-top"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-accent text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-6">
          Premium Barbershop · London
        </p>
        <h1
          className="font-[family-name:var(--font-playfair)] font-bold text-[#FAF7F2] leading-[1.05]"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          Making
          <br />
          <span className="text-accent">The Cut</span>
        </h1>
        <p className="mt-8 text-[#FAF7F2]/70 text-lg md:text-xl font-[family-name:var(--font-inter)] font-light max-w-xl mx-auto leading-relaxed">
          Where timeless craftsmanship meets modern style.
          <br className="hidden sm:block" />
          Your finest look, every time.
        </p>
        <div className="mt-12 flex flex-col items-center gap-6">
          <a
            href="#contact"
            className="bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-12 py-4 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
          >
            Book Your Appointment
          </a>
          <a
            href="#about"
            className="text-[#FAF7F2]/40 text-xs uppercase tracking-[0.2em] transition-colors duration-300 hover:text-accent"
          >
            Discover Our Story &darr;
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
