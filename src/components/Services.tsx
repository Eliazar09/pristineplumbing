import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import { searchPhotos } from "../services/pexels";
import TornEdge from "./TornEdge";

const SERVICE_DATA = [
  { title: "Leak Detection & Repair", desc: "Advanced equipment finds leaks fast, saving you money on water bills and preventing property damage.", query: "water leak pipe" },
  { title: "Blocked Drains",          desc: "Professional drain clearing using high-pressure jets and CCTV inspection to solve blockages for good.", query: "drain cleaning plumber" },
  { title: "Hot Water Systems",       desc: "Expert installation, repair, and replacement of all hot water system types — gas, electric, and solar.", query: "water heater installation" },
  { title: "Emergency Plumbing",      desc: "Available 24/7 for burst pipes, major leaks, and urgent repairs. We arrive fast when you need us most.", query: "emergency plumber" },
  { title: "Gas Fitting",             desc: "Licensed gas work including appliance installation, leak detection, and compliance certificates.", query: "gas plumber fitting" },
  { title: "General Maintenance",     desc: "Taps, toilets, pipes, and all general plumbing maintenance to keep your home running smoothly.", query: "plumber maintenance" },
];

const FALLBACKS = [
  "https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/2988232/pexels-photo-2988232.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3862624/pexels-photo-3862624.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/7218313/pexels-photo-7218313.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/6492381/pexels-photo-6492381.jpeg?auto=compress&cs=tinysrgb&w=600",
];

interface ServicesProps {
  onServiceSelect?: (service: string) => void;
}

export default function Services({ onServiceSelect }: ServicesProps) {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.06);
  const [images, setImages] = useState<string[]>(FALLBACKS);
  const [heroImg, setHeroImg] = useState("https://images.pexels.com/photos/3862624/pexels-photo-3862624.jpeg?auto=compress&cs=tinysrgb&w=900");

  useEffect(() => {
    let cancel = false;
    (async () => {
      const results: string[] = [];
      for (const s of SERVICE_DATA) {
        const p = await searchPhotos(s.query, 1);
        if (cancel) return;
        results.push(p.length ? (p[0] as { src: { medium: string } }).src.medium : FALLBACKS[results.length]);
      }
      if (!cancel) setImages(results);
      const hero = await searchPhotos("plumbing professional job", 1);
      if (!cancel && hero.length) setHeroImg((hero[0] as { src: { large: string } }).src.large);
    })();
    return () => { cancel = true; };
  }, []);

  return (
    <section id="services" className="relative texture-bg">
      <div className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>

          {/* Title */}
          <div className="text-center mb-14"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
            <h2 className="font-display text-gray-900 mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>OUR SERVICES</h2>
            <div className="w-12 h-0.5 bg-teal-400 mx-auto mb-4" />
            <p className="font-body text-gray-500 text-sm max-w-md mx-auto">Professional solutions for every plumbing need</p>
          </div>

          {/* 6-card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {SERVICE_DATA.map((s, i) => (
              <div
                key={s.title}
                onClick={() => onServiceSelect?.(s.title)}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1 cursor-pointer"
                style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: `opacity 0.6s ease ${i*80}ms, transform 0.6s ease ${i*80}ms, box-shadow 0.4s ease, translate 0.4s ease` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <img src={images[i]} alt={s.title} loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                {/* Content */}
                <div className="p-5">
                  <div className="w-8 h-0.5 bg-teal-400 mb-3" />
                  <h3 className="font-display text-gray-900 text-xl mb-2">{s.title.toUpperCase()}</h3>
                  <p className="font-body text-gray-500 text-xs leading-relaxed mb-3">{s.desc}</p>
                  <span className="font-body text-[10px] tracking-widest uppercase text-teal-500 font-semibold group-hover:text-teal-600 transition-colors flex items-center gap-1">
                    Book this service →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Emergency highlight */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-lg"
            style={{ opacity: isVisible?1:0, transition: "opacity 0.7s ease 0.5s" }}
          >
            <div className="relative h-64 lg:h-auto min-h-[260px] overflow-hidden">
              <img src={heroImg} alt="Emergency plumbing service" loading="lazy"
                className="w-full h-full object-cover" />
            </div>
            <div className="bg-gray-900 p-10 flex flex-col justify-center">
              <p className="font-body text-teal-400 text-xs tracking-[0.25em] uppercase mb-3">Always Available</p>
              <h3 className="font-display text-white mb-4" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>EMERGENCY SERVICES</h3>
              <p className="font-body text-gray-400 text-sm leading-relaxed mb-7">
                Burst pipe? Gas leak? Blocked drain? We are available 24 hours a day, 7 days a week
                — with no call-out fees and guaranteed rapid response across Melbourne.
              </p>
              <a href="tel:0400000000"
                className="inline-flex items-center gap-2 border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-white font-body text-xs font-semibold tracking-widest uppercase px-7 py-3.5 rounded-xl transition-all duration-200 w-fit">
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <TornEdge fill="#0D0D0D" flip />
    </section>
  );
}
