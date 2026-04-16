import { Phone, AlertTriangle } from "lucide-react";
import TornEdge from "./TornEdge";

export default function EmergencyCTA() {
  return (
    <section className="relative bg-teal-400">
      <div className="relative py-20">
        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(#000 1px,transparent 1px)", backgroundSize: "20px 20px" }} />

        <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
          <AlertTriangle className="w-10 h-10 text-black/40 mx-auto mb-5" />
          <h2 className="font-display text-white mb-4" style={{ fontSize: "clamp(2.5rem,7vw,5.5rem)", textShadow: "0 2px 16px rgba(0,0,0,0.12)" }}>
            PLUMBING EMERGENCY?
          </h2>
          <p className="font-body text-white/75 text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto">
            We&apos;re available 24/7. No call-out fees. Rapid response across all Melbourne suburbs.
          </p>
          <a href="tel:0400000000"
            className="inline-flex items-center gap-3 bg-black hover:bg-gray-900 text-white font-body text-sm font-bold tracking-wider uppercase px-10 py-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/30">
            <Phone className="w-5 h-5" />
            CALL NOW: 0400 000 000
          </a>
          <div className="flex items-center justify-center gap-6 mt-6 text-black/45 font-body text-xs tracking-widest uppercase">
            <span>No call-out fee</span>
            <span className="w-1 h-1 rounded-full bg-black/30" />
            <span>~45 min response</span>
            <span className="w-1 h-1 rounded-full bg-black/30" />
            <span>Licensed plumbers</span>
          </div>
        </div>
      </div>

      <TornEdge fill="#0D0D0D" flip />
    </section>
  );
}
