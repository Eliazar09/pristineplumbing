import { useEffect, useRef, useState } from "react";
import { Phone, FileText, ChevronDown } from "lucide-react";
import { searchVideos, searchPhotos } from "../services/pexels";

const LINES = ["MELBOURNE'S", "PLUMBING EXPERTS"];
const FALLBACK_IMG = "https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg?auto=compress&cs=tinysrgb&w=1920";

function AnimatedHeading({ lines, ready }: { lines: string[]; ready: boolean }) {
  return (
    <h1 className="font-display text-white leading-none mb-5" style={{ fontSize: "clamp(3.2rem,8vw,7.5rem)", letterSpacing: "-0.02em" }}>
      {lines.map((line, li) => (
        <div key={li} className="block overflow-hidden">
          {line.split("").map((ch, ci) => {
            const delay = 200 + li * (lines[li - 1]?.length ?? 0) * 30 + ci * 30;
            return (
              <span
                key={ci}
                className="inline-block"
                style={{
                  opacity: ready ? 1 : 0,
                  transform: ready ? "translateX(0)" : "translateX(-18px)",
                  transition: ready ? `opacity 500ms ease ${delay}ms, transform 500ms ease ${delay}ms` : "none",
                  whiteSpace: ch === " " ? "pre" : "normal",
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            );
          })}
        </div>
      ))}
    </h1>
  );
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState("");
  const [bgImg, setBgImg]       = useState(FALLBACK_IMG);
  const [ready, setReady]       = useState(false);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const vids = await searchVideos("plumber working", 3);
      if (cancel) return;
      if (vids.length) {
        for (const v of vids) {
          const f = v.video_files?.find((x: { quality: string }) => x.quality === "hd") ??
                    v.video_files?.[0];
          if (f?.link) { setVideoSrc(f.link); setReady(true); return; }
        }
      }
      const photos = await searchPhotos("plumber working", 1);
      if (!cancel && photos.length) setBgImg((photos[0] as { src: { large2x: string } }).src.large2x);
      if (!cancel) setReady(true);
    })();
    return () => { cancel = true; };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background */}
      {videoSrc
        ? <video ref={videoRef} src={videoSrc} autoPlay loop muted playsInline onCanPlay={() => setReady(true)}
            className="absolute inset-0 w-full h-full object-cover" />
        : <img src={bgImg} alt="Plumber at work"
            className="absolute inset-0 w-full h-full object-cover" onLoad={() => setReady(true)} />
      }

      {/* Bottom gradient only - "pure video" feel */}
      <div className="absolute bottom-0 left-0 right-0 h-[65%] bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-12 lg:pb-16 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
            <AnimatedHeading lines={LINES} ready={ready} />

            <p
              className="font-body text-white/80 text-base md:text-lg mb-6 max-w-lg leading-relaxed"
              style={{ opacity: ready ? 1 : 0, transition: "opacity 1000ms ease 800ms" }}
            >
              Professional plumbing services for homes and businesses across Melbourne.
              Fast response, honest pricing, guaranteed workmanship.
            </p>

            <div
              className="flex flex-wrap gap-3"
              style={{ opacity: ready ? 1 : 0, transition: "opacity 1000ms ease 1200ms" }}
            >
              <a href="tel:0400000000"
                className="flex items-center gap-2 bg-teal-400 hover:bg-teal-500 text-white font-body text-sm font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-teal-400/30">
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 glass-light border border-white/20 text-white font-body text-sm font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 hover:bg-white hover:text-gray-900">
                <FileText className="w-4 h-4" /> Get a Quote
              </button>
            </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 z-10">
        <ChevronDown className="w-5 h-5 animate-scroll-bounce" />
      </div>

      {!ready && <div className="absolute inset-0 bg-gray-900 z-20 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
      </div>}
    </section>
  );
}
