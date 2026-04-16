import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import TornEdge from "./TornEdge";

const TESTIMONIALS = [
  { text: "Called at 10pm with a burst pipe. Pristine Plumbing arrived in 45 minutes and fixed it perfectly. Absolute legends — can not recommend them enough!", name: "MARK THOMPSON", location: "South Yarra, VIC", initials: "MT" },
  { text: "Professional, punctual, and fairly priced. They replaced our hot water system same-day. Brilliant service — will definitely use again.", name: "EMMA COLLINS",   location: "Richmond, VIC",    initials: "EC" },
  { text: "Best plumbers in Melbourne. They have done multiple jobs for us and always exceed expectations. Honest advice every single time.", name: "DAVID CHEN",      location: "Box Hill, VIC",    initials: "DC" },
  { text: "Finally found a plumber I can trust! Upfront pricing, no surprises, and quality work. Fixed our blocked drain in under an hour.", name: "SARAH MITCHELL", location: "Hawthorn, VIC",    initials: "SM" },
];

export default function Testimonials() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.08);
  const [active, setActive] = useState(0);

  const next = useCallback(() => setActive((a) => (a+1) % TESTIMONIALS.length), []);
  const prev = useCallback(() => setActive((a) => (a-1+TESTIMONIALS.length) % TESTIMONIALS.length), []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const t = TESTIMONIALS[active];

  return (
    <section className="relative texture-bg">
      <div className="py-20 lg:py-28" ref={ref}>
        <div className="max-w-4xl mx-auto px-6 md:px-12">

          {/* Title */}
          <div className="text-center mb-14"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
            <h2 className="font-display text-gray-900 mb-3" style={{ fontSize: "clamp(2rem,5vw,4rem)" }}>WHAT OUR CLIENTS SAY</h2>
            <div className="w-12 h-0.5 bg-teal-400 mx-auto" />
          </div>

          <div style={{ opacity: isVisible?1:0, transition: "opacity 0.8s ease 0.3s" }}>
            {/* Large quote marks */}
            <div className="font-display text-teal-300 leading-none select-none mb-4" style={{ fontSize: "6rem", lineHeight: 0.7, opacity: 0.4 }}>&ldquo;</div>

            {/* Quote text */}
            <blockquote
              key={active}
              className="font-body text-gray-800 italic leading-relaxed mb-8"
              style={{ fontSize: "clamp(1.1rem,2.5vw,1.5rem)", animation: "fadeIn 0.5s ease" }}
            >
              {t.text}
            </blockquote>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-teal-400 text-teal-400" />)}
            </div>

            {/* Author */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-400/20 border-2 border-teal-400 flex items-center justify-center font-body font-bold text-teal-600 text-sm">
                  {t.initials}
                </div>
                <div>
                  <div className="font-display text-gray-900 text-lg">{t.name}</div>
                  <div className="font-body text-gray-500 text-xs tracking-wide">{t.location}</div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                <button onClick={prev} className="w-9 h-9 rounded-full border border-gray-300 hover:border-teal-400 flex items-center justify-center text-gray-500 hover:text-teal-500 transition-all">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {TESTIMONIALS.map((_,i) => (
                  <button key={i} onClick={() => setActive(i)}
                    className={`rounded-full transition-all duration-300 ${i===active?"w-6 h-2.5 bg-teal-400":"w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"}`} />
                ))}
                <button onClick={next} className="w-9 h-9 rounded-full border border-gray-300 hover:border-teal-400 flex items-center justify-center text-gray-500 hover:text-teal-500 transition-all">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TornEdge fill="#ffffff" flip />
    </section>
  );
}
