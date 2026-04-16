import { useState, useEffect } from "react";
import { Calendar, Clock, CheckCircle, Phone, ArrowRight, Sunrise, Sun } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import { NeonButton } from "./ui/neon-button";

const SERVICES = [
  "Leak Detection & Repair",
  "Blocked Drains",
  "Hot Water Systems",
  "Emergency Plumbing",
  "Gas Fitting",
  "General Maintenance",
];

const TIME_SLOTS = [
  { id: "morning",   label: "Morning",   sub: "8am – 12pm", Icon: Sunrise },
  { id: "afternoon", label: "Afternoon", sub: "12pm – 5pm", Icon: Sun     },
];

const WHY = [
  { title: "Same-Day Available",  desc: "Book today, we arrive today for urgent jobs." },
  { title: "Upfront Pricing",     desc: "Quote confirmed before we start — no surprises." },
  { title: "Licensed Plumbers",   desc: "VIC-licensed, fully insured professionals." },
  { title: "Confirmation in 1hr", desc: "We call to confirm your booking within the hour." },
];

interface BookingProps {
  selectedService: string;
  onServiceChange: (s: string) => void;
}

export default function Booking({ selectedService, onServiceChange }: BookingProps) {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.06);

  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "", date: today, notes: "",
  });
  const [slot, setSlot]     = useState("morning");
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);

  // Pre-select service when passed from outside
  useEffect(() => {
    if (selectedService) setSlot("morning");
  }, [selectedService]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  const inputCls = "w-full bg-gray-50 border border-gray-200 focus:border-teal-400 text-gray-800 placeholder-gray-400 rounded-xl px-4 py-3 font-body text-sm transition-colors outline-none";

  return (
    <section id="booking" className="relative bg-white py-20 lg:py-28">
      {/* Subtle dot texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(#4FD1C5 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12" ref={ref}>

        {/* Title */}
        <div className="text-center mb-14"
          style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateY(24px)", transition: "all 0.7s ease" }}>
          <p className="font-body text-teal-500 text-xs font-semibold tracking-[0.3em] uppercase mb-2">Book Online</p>
          <h2 className="font-display text-gray-900 mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>
            SCHEDULE A VISIT
          </h2>
          <div className="w-12 h-0.5 bg-teal-400 mx-auto mb-4" />
          <p className="font-body text-gray-500 text-sm">Choose your service, pick a time, and we&apos;ll confirm within the hour</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left — why book + trust signals */}
          <div className="lg:col-span-2"
            style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateX(-24px)", transition: "all 0.8s ease 0.1s" }}>

            <div className="flex flex-col gap-5 mb-10">
              {WHY.map((w) => (
                <div key={w.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-teal-500" />
                  </div>
                  <div>
                    <div className="font-body text-sm font-semibold text-gray-800 mb-0.5">{w.title}</div>
                    <div className="font-body text-xs text-gray-500 leading-relaxed">{w.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency call strip */}
            <div className="bg-gray-900 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="font-body text-teal-400 text-xs tracking-widest uppercase font-semibold">Emergency? Call now</span>
              </div>
              <a href="tel:0400000000"
                className="flex items-center gap-3 group">
                <Phone className="w-5 h-5 text-white group-hover:text-teal-400 transition-colors" />
                <span className="font-display text-white text-3xl group-hover:text-teal-400 transition-colors">0400 000 000</span>
              </a>
              <p className="font-body text-gray-500 text-xs mt-2">Available 24/7 · No call-out fees</p>
            </div>
          </div>

          {/* Right — booking form */}
          <div className="lg:col-span-3"
            style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateX(24px)", transition: "all 0.8s ease 0.2s" }}>

            {sent ? (
              <div className="bg-teal-50 border border-teal-200 rounded-3xl p-12 flex flex-col items-center text-center">
                <CheckCircle className="w-16 h-16 text-teal-500 mb-4" />
                <h3 className="font-display text-gray-900 text-3xl mb-2">BOOKING CONFIRMED!</h3>
                <p className="font-body text-gray-600 text-sm max-w-xs">
                  We&apos;ll call you within the hour to confirm your appointment. See you soon!
                </p>
                <button
                  onClick={() => { setSent(false); onServiceChange(""); }}
                  className="mt-6 font-body text-xs text-teal-500 hover:text-teal-700 underline underline-offset-2 transition-colors"
                >
                  Book another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="bg-gray-50 border border-gray-100 rounded-3xl p-8 lg:p-10 flex flex-col gap-6">

                {/* Service */}
                <div>
                  <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" /> Service Type *
                  </label>
                  <select
                    required
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className={inputCls}
                    style={{ colorScheme: "light" }}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">
                    Preferred Date *
                  </label>
                  <input
                    required
                    type="date"
                    name="date"
                    value={form.date}
                    min={today}
                    onChange={onChange}
                    className={inputCls}
                  />
                </div>

                {/* Time slots */}
                <div>
                  <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-3 flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> Preferred Time *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {TIME_SLOTS.map((t) => (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => setSlot(t.id)}
                        className={`rounded-xl p-4 text-center border transition-all duration-200 ${
                          slot === t.id
                            ? "bg-teal-400 border-teal-400 text-white shadow-lg shadow-teal-200"
                            : "bg-white border-gray-200 text-gray-600 hover:border-teal-300 hover:bg-teal-50"
                        }`}
                      >
                        <t.Icon className={`w-5 h-5 mx-auto mb-1.5 ${slot === t.id ? "text-white" : "text-teal-500"}`} />
                        <div className="font-body text-xs font-semibold">{t.label}</div>
                        <div className={`font-body text-[10px] mt-0.5 ${slot === t.id ? "text-white/80" : "text-gray-400"}`}>{t.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Personal info row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Name *</label>
                    <input required name="name" value={form.name} onChange={onChange} placeholder="John Smith" className={inputCls} />
                  </div>
                  <div>
                    <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Phone *</label>
                    <input required name="phone" value={form.phone} onChange={onChange} placeholder="04XX XXX XXX" className={inputCls} />
                  </div>
                </div>

                <div>
                  <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Email</label>
                  <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={inputCls} />
                </div>

                <div>
                  <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Property Address *</label>
                  <input required name="address" value={form.address} onChange={onChange} placeholder="123 Collins St, Melbourne VIC" className={inputCls} />
                </div>

                <div>
                  <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Additional Notes</label>
                  <textarea name="notes" value={form.notes} onChange={onChange} placeholder="Describe the issue briefly..." rows={3} className={inputCls + " resize-none"} />
                </div>

                <NeonButton
                  type="submit"
                  variant="solid"
                  size="lg"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading
                    ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Booking...</>
                    : <><ArrowRight className="w-4 h-4" /> Confirm Booking</>}
                </NeonButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
