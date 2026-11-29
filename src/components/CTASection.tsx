import Link from "next/link";

const highlights = [
  "Trusted Wedding Vendors",
  "Easy Online Booking",
  "Secure Payment",
];

export default function CTASection() {
  return (
    <section className="bg-[#fff8f6] px-4 py-8 sm:px-6 sm:py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#8d3e53] via-[#7c3547] to-[#4f1f2d] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-20">
        {/* সাজানোর গোল আকৃতি */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#f4b6c2]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/15"
        />

        <div className="relative">
          <span className="text-4xl" aria-hidden="true">
            💍
          </span>

          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f6cdd5]">
            Start Your Journey
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Ready to Plan Your Dream Wedding?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Discover talented photographers, decorators and more. Compare
            services and book everything for your special day in one place.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/services"
              className="w-full rounded-full bg-white px-8 py-3.5 font-semibold text-[#7c3547] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#fff1f4] sm:w-auto"
            >
              Explore Services →
            </Link>

            <Link
              href="/signup"
              className="w-full rounded-full border border-white/60 px-8 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
            >
              Create Free Account
            </Link>
          </div>

          <ul className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-white/80 sm:flex-row sm:gap-8">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs text-white">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
