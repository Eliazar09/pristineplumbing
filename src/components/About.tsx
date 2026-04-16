import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import RevealHeading from "./RevealHeading";
import { useIntersection } from "../hooks/useIntersection";
import { useCountUp } from "../hooks/useCountUp";
import { searchPhotos } from "../services/pexels";
import TornEdge from "./TornEdge";

const FEATURES = [
  "Over 10 years of experience",
  "Licensed & fully insured",
  "100% satisfaction guarantee",
  "Upfront, honest pricing",
];

function StatItem({ end, suffix, label, trigger }: { end: number; suffix: string; label: string; trigger: boolean }) {
  const count = useCountUp(end, 2000, trigger);
  return (
    <div className="text-center">
      <div className="font-display text-gray-900 leading-none mb-1" style={{ fontSize: "clamp(2rem,5vw,3rem)" }}>
        {suffix === "+" ? "+" : ""}{count}{suffix !== "+" ? suffix : ""}
      </div>
      <div className="font-body text-gray-500 text-xs tracking-widest uppercase">{label}</div>
    </div>
  );
}

export default function About() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.08);
  const [img, setImg] = useState("https://images.pexels.com/photos/3862624/pexels-photo-3862624.jpeg?auto=compress&cs=tinysrgb&w=800");

  useEffect(() => {
    searchPhotos("professional plumber working", 1).then((p) => {
      if (p.length) setImg((p[0] as { src: { large: string } }).src.large);
    });
  }, []);

  return (
    <section id="about" className="relative bg-white">
      {/* Torn edge top (over hero) */}
      <div className="relative z-10">
        <TornEdge fill="#ffffff" />
      </div>

      <div className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Section title */}
          <div className="text-center mb-14"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }} ref={ref}>
            <RevealHeading text="ABOUT US" className="font-display text-gray-900 mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }} />
            <div className="w-12 h-0.5 bg-teal-400 mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left — image with artistic frame */}
            <div
              className="relative"
              style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateX(-32px)", transition: "all 0.9s ease 0.1s" }}
            >
              <div className="relative inline-block w-full">
                <img src={img} alt="Pristine Plumbing team at work" loading="lazy"
                  className="w-full object-cover rounded-2xl shadow-2xl"
                  style={{ transform: "rotate(-2deg)", aspectRatio: "4/3" }} />
                {/* Teal accent frame */}
                <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-teal-400 rounded-2xl"
                  style={{ transform: "rotate(-2deg)", zIndex: -1 }} />
                {/* Signature badge */}
                <div className="absolute -bottom-5 left-6 bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-2">
                  <span className="font-body text-xs text-gray-500 tracking-wide">Quality Service</span>
                  <div className="font-body text-teal-500 text-lg italic font-semibold leading-none">Guaranteed</div>
                </div>
              </div>
            </div>

            {/* Right — text content */}
            <div style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateX(32px)", transition: "all 0.9s ease 0.2s" }}>
              <p className="font-body text-xs font-semibold tracking-[0.25em] uppercase text-teal-500 mb-3">
                Trusted Professionals
              </p>
              <h3 className="font-display text-gray-900 mb-5" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>
                MELBOURNE&apos;S MOST RELIABLE PLUMBERS
              </h3>
              <p className="font-body text-gray-600 text-sm leading-relaxed mb-7">
                Pristine Plumbing & Maintenance has been serving Melbourne families and businesses
                for over a decade. Our team of licensed plumbers delivers quality workmanship,
                honest advice, and reliable service — every time. From emergency repairs to planned
                installations, we treat every job like it&apos;s in our own home.
              </p>

              {/* Feature list */}
              <ul className="flex flex-col gap-3 mb-10">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    <span className="font-body text-sm text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
                <StatItem end={5000} suffix="+" label="Jobs Done"     trigger={isVisible} />
                <StatItem end={2000} suffix="+" label="Happy Clients" trigger={isVisible} />
                <StatItem end={10}   suffix="+" label="Years Exp."    trigger={isVisible} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Torn edge bottom */}
      <TornEdge fill="#F8F8F8" flip />
    </section>
  );
}
