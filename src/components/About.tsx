"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
          {/* Text — 60% */}
          <div className="lg:col-span-3 reveal">
            <p className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              About Us
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold text-text leading-tight mb-8"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Crafted with Pride,
              <br />
              Right on The Cut
            </h2>
            <div className="space-y-6 text-text-muted">
              <p>
                Nestled in the heart of Southwark, just steps from the Old Vic
                and the vibrant energy of Waterloo, Making The Cut has become a
                cornerstone of the local community. Our shop at 82 The Cut isn&apos;t
                just a barbershop — it&apos;s where South London comes to look
                its sharpest.
              </p>
              <p>
                With over a decade of experience behind the chair, our barbers
                bring genuine passion and precision to every cut. From classic
                tapers to modern fades, we believe that a great haircut should
                make you feel like the best version of yourself — every single
                time you walk out the door.
              </p>
              <p>
                We&apos;ve built our reputation the old-fashioned way: one perfect
                cut at a time. No gimmicks, no rush. Just honest craftsmanship,
                good conversation, and the kind of attention to detail that keeps
                our clients coming back year after year.
              </p>
            </div>
          </div>

          {/* Decorative element — 40% */}
          <div className="lg:col-span-2 reveal stagger-2">
            <div className="relative flex items-center justify-center">
              {/* Abstract composition */}
              <div className="relative w-72 h-80">
                {/* Large circle */}
                <div className="absolute top-0 right-0 w-52 h-52 rounded-full bg-surface" />
                {/* Accent rectangle */}
                <div className="absolute bottom-8 left-0 w-40 h-48 bg-accent/10 rounded-2xl" />
                {/* Rating card */}
                <div className="absolute bottom-0 right-4 bg-white rounded-2xl shadow-lg p-8 text-center z-10">
                  <p
                    className="font-[family-name:var(--font-playfair)] font-bold text-text"
                    style={{ fontSize: "3.5rem", lineHeight: 1 }}
                  >
                    4.0
                  </p>
                  <div className="flex justify-center gap-1 mt-3 mb-2">
                    {[1, 2, 3, 4].map((i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-accent"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <svg
                      className="w-5 h-5 text-accent/30"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <p className="text-text-muted text-sm">Google Rating</p>
                </div>
                {/* Small accent dot */}
                <div className="absolute top-12 left-8 w-6 h-6 rounded-full bg-accent/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
