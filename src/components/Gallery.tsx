import { useEffect, useState } from "react";
import { ZoomIn } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import { searchPhotos } from "../services/pexels";
import TornEdge from "./TornEdge";

const FILTERS = ["All", "Repairs", "Installations", "Hot Water", "Emergency", "Bathrooms"];

const ITEMS = [
  { label: "Leak Repair",       category: "Repairs",       query: "plumber fixing pipe" },
  { label: "Drain Clearing",    category: "Repairs",       query: "drain cleaning" },
  { label: "Hot Water Install", category: "Hot Water",     query: "water heater installation" },
  { label: "Emergency Repair",  category: "Emergency",     query: "emergency plumber" },
  { label: "Bathroom Reno",     category: "Bathrooms",     query: "bathroom plumbing" },
  { label: "Pipe Fitting",      category: "Installations", query: "pipe fitting" },
  { label: "Gas Fitting",       category: "Installations", query: "gas plumber" },
  { label: "Tap Replacement",   category: "Repairs",       query: "plumber tap" },
  { label: "Solar Hot Water",   category: "Hot Water",     query: "solar hot water" },
];

const FALLBACKS = [
  "https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/2988232/pexels-photo-2988232.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/7218313/pexels-photo-7218313.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/6492381/pexels-photo-6492381.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/5691623/pexels-photo-5691623.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3862624/pexels-photo-3862624.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/2988232/pexels-photo-2988232.jpeg?auto=compress&cs=tinysrgb&w=600",
];

export default function Gallery() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.05);
  const [images, setImages]   = useState<string[]>(FALLBACKS);
  const [filter, setFilter]   = useState("All");
  const [lightbox, setLightbox] = useState<string|null>(null);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const results: string[] = [];
      for (const item of ITEMS) {
        const p = await searchPhotos(item.query, 1);
        if (cancel) return;
        results.push(p.length ? (p[0] as { src: { medium: string } }).src.medium : FALLBACKS[results.length % FALLBACKS.length]);
      }
      if (!cancel) setImages(results);
    })();
    return () => { cancel = true; };
  }, []);

  const visible = ITEMS.map((item, i) => ({ ...item, src: images[i] }))
    .filter((item) => filter === "All" || item.category === filter);

  return (
    <section id="gallery" className="relative bg-[#0D0D0D]">
      {/* top torn already provided by Services section */}
      <div className="py-20 lg:py-28" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Title */}
          <div className="text-center mb-10"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
            <h2 className="font-display text-white mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>OUR WORK</h2>
            <div className="w-12 h-0.5 bg-teal-400 mx-auto" />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10"
            style={{ opacity: isVisible?1:0, transition: "opacity 0.7s ease 0.2s" }}>
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`font-body text-xs tracking-widest uppercase px-5 py-2 rounded-full border transition-all duration-200
                  ${filter===f ? "bg-teal-400 border-teal-400 text-white" : "border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200"}`}>
                {f}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {visible.map((item, i) => (
              <div
                key={item.label + i}
                className="gallery-item relative overflow-hidden rounded-2xl break-inside-avoid cursor-pointer"
                style={{ opacity: isVisible?1:0, transition: `opacity 0.5s ease ${i*60}ms` }}
                onClick={() => setLightbox(item.src)}
              >
                <img src={item.src} alt={item.label} loading="lazy"
                  className="w-full object-cover" style={{ aspectRatio: i%3===0?"4/5":"4/3" }} />
                <div className="overlay absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-teal-400 flex items-center justify-center">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-body text-white text-xs tracking-widest uppercase">{item.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* View more button */}
          <div className="text-center mt-12">
            <button className="font-body text-sm font-semibold tracking-widest uppercase border-2 border-white/20 text-white hover:bg-white hover:text-gray-900 px-8 py-3.5 rounded-xl transition-all duration-200">
              VIEW MORE
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Gallery detail" className="max-w-full max-h-[88vh] rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 text-white text-xl flex items-center justify-center hover:bg-white/20"
            onClick={() => setLightbox(null)}>x</button>
        </div>
      )}

      <TornEdge fill="#F8F8F8" flip />
    </section>
  );
}
