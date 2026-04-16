import { Phone } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import TornEdge from "./TornEdge";
import DotCard from "./ui/moving-dot-card";
import { NeonButton } from "./ui/neon-button";

const SUBURBS = [
  "Melbourne CBD", "South Yarra",  "Richmond",    "Hawthorn",
  "Camberwell",    "Box Hill",     "Clayton",     "Dandenong",
  "Frankston",     "St Kilda",     "Brighton",    "Glen Waverley",
  "Moonee Ponds",  "Essendon",     "Footscray",   "Sunshine",
  "Williamstown",  "Ringwood",     "Croydon",     "Knox City",
];

const STATS = [
  { target: 5000, label: "Jobs Done",     suffix: "" },
  { target: 2000, label: "Happy Clients", suffix: "" },
  { target: 45,   label: "Min Response",  suffix: "m" },
  { target: 10,   label: "Years Exp.",    suffix: "+" },
];

export default function ServiceAreas() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.08);

  return (
    <section className="relative bg-white">
      <div className="py-20 lg:py-28" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Title */}
          <div className="text-center mb-14"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
            <h2 className="font-display text-gray-900 mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>AREAS WE SERVICE</h2>
            <div className="w-12 h-0.5 bg-teal-400 mx-auto mb-4" />
            <p className="font-body text-gray-500 text-sm">Covering Melbourne and surrounding suburbs</p>
          </div>

          {/* Suburbs grid */}
          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-10"
            style={{ opacity: isVisible?1:0, transition: "opacity 0.7s ease 0.2s" }}
          >
            {SUBURBS.map((suburb, i) => (
              <div
                key={suburb}
                className="flex items-center gap-2 bg-gray-50 hover:bg-teal-50 hover:border-teal-200 border border-gray-100 rounded-xl px-4 py-3 transition-all duration-200 group cursor-default"
                style={{ opacity: isVisible?1:0, transition: `opacity 0.4s ease ${i*20}ms` }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0 group-hover:scale-125 transition-transform" />
                <span className="font-body text-xs text-gray-700 group-hover:text-teal-700">{suburb}</span>
              </div>
            ))}
          </div>

          {/* DotCard stats row */}
          <div
            className="flex flex-wrap justify-center gap-6 mb-10 py-10 bg-[#0D0D0D] rounded-3xl"
            style={{ opacity: isVisible?1:0, transition: "opacity 0.7s ease 0.4s" }}
          >
            {STATS.map((s) => (
              <DotCard key={s.label} target={s.target} label={s.label} suffix={s.suffix} duration={2200} />
            ))}
          </div>

          {/* CTA message */}
          <div
            className="text-center bg-gray-50 border border-gray-100 rounded-2xl p-8"
            style={{ opacity: isVisible?1:0, transition: "opacity 0.7s ease 0.6s" }}
          >
            <p className="font-body text-gray-600 text-sm mb-4">
              <span className="text-teal-500 font-semibold">Don&apos;t see your suburb?</span>{" "}
              Give us a call — we very likely cover your area too!
            </p>
            <NeonButton
              variant="solid"
              size="lg"
              onClick={() => { window.location.href = 'tel:0400000000'; }}
              className="inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call 0400 000 000
            </NeonButton>
          </div>
        </div>
      </div>

      <TornEdge fill="#4FD1C5" flip />
    </section>
  );
}
