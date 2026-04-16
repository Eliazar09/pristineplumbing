import { Clock, Shield, DollarSign, CheckCircle } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import TornEdge from "./TornEdge";

const FEATURES = [
  { icon: Clock,       title: "Always Available",   desc: "Day or night, we are here when you need us. 24/7 emergency callouts with rapid response." },
  { icon: Shield,      title: "Fully Protected",    desc: "Licensed professionals you can trust. Fully insured for your complete peace of mind." },
  { icon: DollarSign,  title: "No Surprises",       desc: "Upfront pricing on every job. Know exactly what you are paying before we start work." },
  { icon: CheckCircle, title: "100% Satisfaction",  desc: "We stand behind every job. If you are not happy, we will make it right — guaranteed." },
];

export default function WhyChooseUs() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.08);

  return (
    <section className="relative bg-[#0D0D0D]">
      <div className="py-20 lg:py-28" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Title */}
          <div className="text-center mb-4"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
            <h2 className="font-display text-white mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>WHY CHOOSE US</h2>
            <div className="w-12 h-0.5 bg-teal-400 mx-auto mb-4" />
            <p className="font-body text-gray-400 text-sm">The Pristine difference</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-[#141414] border border-gray-800 hover:border-teal-500 rounded-2xl p-7 flex flex-col gap-4 transition-all duration-300 group hover:-translate-y-1"
                  style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(28px)", transition: `opacity 0.6s ease ${i*100}ms, transform 0.6s ease ${i*100}ms, border-color 0.3s ease, translate 0.3s ease` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-400/10 flex items-center justify-center group-hover:bg-teal-400/20 transition-colors">
                    <Icon className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-white text-xl mb-2">{f.title.toUpperCase()}</h3>
                    <p className="font-body text-gray-400 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <TornEdge fill="#ffffff" flip />
    </section>
  );
}
