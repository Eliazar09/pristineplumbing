import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, AtSign } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import { searchPhotos } from "../services/pexels";

const TEAM = [
  { name: "NOAH SCHEMBRI",  role: "Lead Plumber",               years: "8+ Years Experience", specialties: ["Hot Water", "Emergency", "Gas Fitting"],   bio: "Noah leads our field operations with a passion for quality and precision. Certified in all areas of residential and commercial plumbing." },
  { name: "JAKE MORRISON",  role: "Senior Plumber",             years: "6+ Years Experience", specialties: ["Leak Detection", "Blocked Drains", "CCTV"],  bio: "Jake specialises in advanced diagnostics and drain solutions. His attention to detail and commitment to the client is second to none." },
  { name: "LIAM CHEN",      role: "Gas Fitter & Plumber",       years: "5+ Years Experience", specialties: ["Gas Fitting", "Hot Water", "Maintenance"],   bio: "Liam holds full gas and plumbing licences. He brings efficiency and calm professionalism to every job, no matter how complex." },
];

const FALLBACKS = [
  "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=500",
  "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=500",
  "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=500",
];

export default function Team() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.08);
  const [photos, setPhotos] = useState<string[]>(FALLBACKS);
  const [active, setActive] = useState(0);

  useEffect(() => {
    searchPhotos("professional man portrait", 3).then((results) => {
      const imgs = results.map((r: { src: { medium: string } }, i: number) => r.src.medium ?? FALLBACKS[i]);
      if (imgs.length >= 3) setPhotos(imgs);
    });
  }, []);

  const prev = () => setActive((a) => (a - 1 + TEAM.length) % TEAM.length);
  const next = () => setActive((a) => (a + 1) % TEAM.length);
  const m = TEAM[active];

  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>

        {/* Title */}
        <div className="text-center mb-14"
          style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
          <h2 className="font-display text-gray-900 mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>OUR TEAM</h2>
          <div className="w-12 h-0.5 bg-teal-400 mx-auto" />
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          style={{ opacity: isVisible?1:0, transition: "opacity 0.8s ease 0.2s" }}
        >
          {/* Photo */}
          <div className="relative flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 border-2 border-teal-400 rounded-3xl rotate-2 opacity-40" />
              <img
                key={active}
                src={photos[active]}
                alt={m.name}
                loading="lazy"
                className="w-64 h-80 object-cover object-top rounded-3xl shadow-2xl relative z-10"
                style={{ animation: "fadeIn 0.4s ease" }}
              />
              {/* Teal badge */}
              <div className="absolute -bottom-4 -right-4 bg-teal-400 text-white rounded-2xl px-4 py-2 shadow-lg z-20">
                <div className="font-body text-xs font-bold">{m.years}</div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="font-body text-teal-500 text-xs tracking-[0.25em] uppercase font-semibold mb-2">{m.role}</p>
            <h3 className="font-display text-gray-900 mb-4" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>{m.name}</h3>
            <p className="font-body text-gray-600 text-sm leading-relaxed mb-6">{m.bio}</p>

            {/* Specialties */}
            <div className="flex flex-wrap gap-2 mb-8">
              {m.specialties.map((s) => (
                <span key={s} className="font-body text-xs font-medium bg-teal-50 border border-teal-200 text-teal-700 px-3 py-1.5 rounded-lg">
                  {s}
                </span>
              ))}
            </div>

            {/* Social */}
            <a href="#" className="inline-flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors font-body text-xs">
              <AtSign className="w-4 h-4" /> @pristineplumbing
            </a>

            {/* Navigation */}
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-gray-100">
              <button onClick={prev}
                className="w-10 h-10 rounded-full border border-gray-200 hover:border-teal-400 hover:text-teal-500 flex items-center justify-center text-gray-400 transition-all">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {TEAM.map((_, i) => (
                  <button key={i} onClick={() => setActive(i)}
                    className={`rounded-full transition-all duration-300 ${i===active?"w-6 h-2.5 bg-teal-400":"w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300"}`}
                  />
                ))}
              </div>
              <button onClick={next}
                className="w-10 h-10 rounded-full border border-gray-200 hover:border-teal-400 hover:text-teal-500 flex items-center justify-center text-gray-400 transition-all">
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="font-body text-xs text-gray-400 ml-1">
                {String(active+1).padStart(2,"0")} / {String(TEAM.length).padStart(2,"0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

