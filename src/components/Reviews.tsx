"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Absolutely brilliant. I've been coming here for over a year now and the consistency is what keeps me coming back. Best fade in SE1, no question.",
    name: "James H.",
    stagger: "stagger-1",
  },
  {
    text: "Walked in without a booking and they still looked after me. Friendly, skilled, and the shop has a proper welcoming vibe. My new regular spot.",
    name: "Daniel W.",
    stagger: "stagger-2",
  },
  {
    text: "These guys really listen to what you want. Got a complete restyle and couldn't be happier. Attention to detail is top notch. Highly recommend.",
    name: "Marcus T.",
    stagger: "stagger-3",
  },
];

function Star() {
  return (
    <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="reviews" className="py-28 lg:py-36 bg-surface" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header with large rating */}
        <div className="text-center mb-20 reveal">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Reviews
          </p>
          <p
            className="font-[family-name:var(--font-playfair)] font-bold text-text"
            style={{ fontSize: "6rem", lineHeight: 1 }}
          >
            4
          </p>
          <div className="flex justify-center gap-1.5 mt-4 mb-3">
            {[1, 2, 3, 4].map((i) => (
              <svg
                key={i}
                className="w-6 h-6 text-accent"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <svg
              className="w-6 h-6 text-accent/30"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <p className="text-text-muted">Rated on Google</p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className={`reveal ${review.stagger} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Decorative quote mark */}
              <svg
                className="absolute top-6 right-6 w-12 h-12 text-accent/20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4.017v10H0z" />
              </svg>
              <p className="text-text-muted italic leading-relaxed mb-6 text-base">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-text text-sm">
                    {review.name}
                  </p>
                  <p className="text-text-muted text-xs">Google Review</p>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
