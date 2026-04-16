import { Phone, Mail, MapPin, Clock, AtSign } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import RevealHeading from "./RevealHeading";
import { NeonButton } from "./ui/neon-button";

const HOURS = [
  { day: "Monday – Friday", time: "7:00am – 6:00pm" },
  { day: "Saturday",        time: "8:00am – 4:00pm" },
  { day: "Sunday",          time: "By appointment" },
];

const CONTACTS = [
  { icon: Phone,  label: "0400 000 000",               sub: "Call or SMS anytime",      href: "tel:0400000000" },
  { icon: Mail,   label: "info@pristineplumbing.com.au", sub: "We reply within the hour", href: "mailto:info@pristineplumbing.com.au" },
  { icon: AtSign, label: "@pristineplumbing",           sub: "Instagram",                href: "#" },
  { icon: MapPin, label: "Melbourne, VIC, Australia",   sub: "Servicing all suburbs",    href: undefined },
];

export default function Contact() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.06);

  function scrollToBooking() {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="contact" className="relative bg-[#0D0D0D]">
      <div className="py-20 lg:py-28" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Title */}
          <div className="text-center mb-16"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
            <RevealHeading
              text="GET IN TOUCH"
              className="font-display text-white mb-3"
              style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
            />
            <div className="w-12 h-0.5 bg-teal-400 mx-auto mb-4" />
            <p className="font-body text-gray-400 text-sm">We are here when you need us</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Contact links */}
            <div
              className="lg:col-span-1 flex flex-col gap-4"
              style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease 0.1s" }}
            >
              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-gray-500 mb-2">Contact Us</p>
              {CONTACTS.map(({ icon: Icon, label, sub, href }) => {
                const inner = (
                  <div className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 group-hover:border-teal-400/50 group-hover:bg-teal-400/10 flex items-center justify-center transition-all flex-shrink-0">
                      <Icon className="w-4 h-4 text-teal-400" />
                    </div>
                    <div>
                      <div className="font-body text-white text-sm group-hover:text-teal-400 transition-colors">{label}</div>
                      <div className="font-body text-gray-500 text-xs">{sub}</div>
                    </div>
                  </div>
                );
                return href
                  ? <a key={label} href={href} className="block">{inner}</a>
                  : <div key={label}>{inner}</div>;
              })}
            </div>

            {/* Hours */}
            <div
              className="lg:col-span-1 bg-[#141414] border border-white/8 rounded-2xl p-8 flex flex-col justify-between"
              style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease 0.2s" }}
            >
              <div>
                <p className="font-body text-[10px] tracking-[0.25em] uppercase text-gray-500 mb-6 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-teal-400" /> Business Hours
                </p>
                <div className="flex flex-col gap-4">
                  {HOURS.map(({ day, time }) => (
                    <div key={day} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <span className="font-body text-gray-400 text-xs">{day}</span>
                      <span className="font-body text-white text-xs font-semibold">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span className="font-body text-teal-400 text-xs tracking-widest uppercase font-semibold">Emergency line</span>
                </div>
                <a href="tel:0400000000" className="font-display text-white text-3xl hover:text-teal-400 transition-colors">
                  0400 000 000
                </a>
              </div>
            </div>

            {/* Book CTA card */}
            <div
              className="lg:col-span-1 bg-teal-400 rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden"
              style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease 0.3s" }}
            >
              {/* Dot pattern */}
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: "radial-gradient(#000 1px,transparent 1px)", backgroundSize: "18px 18px" }} />

              <div className="relative">
                <p className="font-body text-black/60 text-xs tracking-[0.25em] uppercase font-semibold mb-4">Ready to book?</p>
                <h3 className="font-display text-black text-4xl leading-tight mb-4">
                  SCHEDULE<br />A VISIT
                </h3>
                <p className="font-body text-black/70 text-sm leading-relaxed mb-8">
                  Use our online booking form to pick your service, date and time. We confirm within the hour.
                </p>
              </div>

              <div className="relative flex flex-col gap-3">
                <NeonButton
                  variant="ghost"
                  size="lg"
                  onClick={scrollToBooking}
                  className="w-full bg-black/90 hover:bg-black border-black/20 text-white hover:text-white justify-center"
                >
                  Book Online
                </NeonButton>
                <a
                  href="tel:0400000000"
                  className="font-body text-xs text-center text-black/60 hover:text-black transition-colors underline underline-offset-2"
                >
                  Or call 0400 000 000
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
