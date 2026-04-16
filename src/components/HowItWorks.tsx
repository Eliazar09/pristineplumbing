import { Phone, Truck, CheckCircle } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";

const STEPS = [
  { n: "01", icon: Phone,       title: "Give Us a Call",  desc: "Contact us 24/7. Describe your issue and we provide an upfront estimate — no surprises." },
  { n: "02", icon: Truck,       title: "We Come to You",  desc: "Our licensed plumber arrives same-day, fully equipped with tools and parts needed." },
  { n: "03", icon: CheckCircle, title: "Job Done Right",  desc: "We fix the problem fast with guaranteed workmanship. We won\u0027t leave until you\u0027re 100% satisfied." },
];

export default function HowItWorks() {
  const { ref, isVisible } = useIntersection(0.08);

  return (
    <section className="relative bg-[var(--void)] py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 section-watermark translate-x-[20%] -translate-y-[5%] pointer-events-none">04</div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16" ref={ref}>

        {/* Header */}
        <div className="mb-20"
          style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateY(24px)", transition: "all 0.7s ease" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="teal-rule" />
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--current)]">Simple Process</span>
          </div>
          <h2 className="font-display text-white leading-none" style={{ fontSize: "clamp(2.5rem,6vw,5rem)" }}>HOW IT WORKS</h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 relative">
          {/* Connector */}
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-px border-t border-dashed border-[var(--wire)]" />

          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.n}
                className="relative"
                style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateY(32px)", transition: `all 0.7s ease ${i * 150}ms` }}
              >
                {/* Large number */}
                <div
                  className="font-accent font-bold text-[var(--current)] leading-none mb-6"
                  style={{ fontSize: "clamp(4rem,10vw,7rem)", fontVariationSettings: "'opsz' 144", opacity: 0.2 }}
                >
                  {s.n}
                </div>

                <div className="w-12 h-12 rounded-xl border border-[var(--current)]/30 bg-[var(--current)]/8 flex items-center justify-center mb-5 -mt-10 relative z-10">
                  <Icon className="w-5 h-5 text-[var(--current)]" />
                </div>

                <h3 className="font-display text-white text-2xl mb-3">{s.title.toUpperCase()}</h3>
                <p className="font-body text-[var(--smoke)] text-xs leading-relaxed">{s.desc}</p>

                {/* Teal dot */}
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--current)] mt-6" />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div
          className="mt-20 flex justify-center"
          style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.7s ease 0.6s" }}
        >
          <a
            href="tel:0400000000"
            className="group flex items-center gap-3 font-body text-sm tracking-[0.15em] uppercase border border-[var(--current)]/50 hover:border-[var(--current)] hover:bg-[var(--current)] text-[var(--current)] hover:text-black px-8 py-3.5 rounded transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            Book a Plumber Now
          </a>
        </div>
      </div>
    </section>
  );
}

