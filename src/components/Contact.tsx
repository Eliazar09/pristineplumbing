import { useState } from "react";
import { Phone, Mail, MapPin, Clock, AtSign, CheckCircle, Send } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";

const SERVICES = ["Leak Detection & Repair","Blocked Drains","Hot Water System","Emergency Plumbing","Gas Fitting","General Maintenance","Other"];

const inputCls = "w-full bg-transparent border border-white/20 focus:border-teal-400 text-white placeholder-gray-500 rounded-xl px-4 py-3.5 font-body text-sm transition-colors outline-none";

export default function Contact() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.06);
  const [form, setForm]       = useState({ name:"", email:"", phone:"", service:"", message:"" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" className="relative bg-[#0D0D0D]">
      {/* Top torn already from EmergencyCTA */}
      <div className="py-20 lg:py-28" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Title */}
          <div className="text-center mb-14"
            style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateY(24px)", transition: "all 0.7s ease" }}>
            <h2 className="font-display text-white mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}>GET IN TOUCH</h2>
            <div className="w-12 h-0.5 bg-teal-400 mx-auto mb-4" />
            <p className="font-body text-gray-400 text-sm">Request a free quote or book a service</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

            {/* Left — contact info */}
            <div style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateX(-28px)", transition: "all 0.8s ease" }}>
              <p className="font-body text-gray-300 text-sm leading-relaxed mb-9 max-w-sm">
                Available around the clock for emergencies. We respond to all enquiries within the hour during business hours.
              </p>

              <div className="flex flex-col gap-6 mb-10">
                {[
                  { icon: Phone,     label: "0400 000 000",                    sub: "24/7 Emergency Line",     href: "tel:0400000000" },
                  { icon: Mail,      label: "info@pristineplumbing.com.au",     sub: "Email Us Anytime",        href: "mailto:info@pristineplumbing.com.au" },
                  { icon: AtSign, label: "@pristineplumbing",                sub: "Follow Us",               href: "#" },
                  { icon: MapPin,    label: "Melbourne, VIC, Australia",         sub: "Servicing All Suburbs",   href: undefined },
                  { icon: Clock,     label: "24/7 Emergency Available",          sub: "Mon–Fri 7am–6pm Standard", href: undefined },
                ].map(({ icon: Icon, label, sub, href }) => {
                  const inner = (
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 group-hover:border-teal-400/50 group-hover:bg-teal-400/10 flex items-center justify-center transition-all flex-shrink-0">
                        <Icon className="w-4 h-4 text-teal-400" />
                      </div>
                      <div>
                        <div className="font-body text-white text-sm group-hover:text-teal-400 transition-colors">{label}</div>
                        <div className="font-body text-gray-500 text-xs">{sub}</div>
                      </div>
                    </div>
                  );
                  return href ? <a key={label} href={href}>{inner}</a> : <div key={label}>{inner}</div>;
                })}
              </div>
            </div>

            {/* Right — form */}
            <div style={{ opacity: isVisible?1:0, transform: isVisible?"none":"translateX(28px)", transition: "all 0.8s ease 0.15s" }}>
              <div className="bg-[#141414] border border-white/8 rounded-3xl p-8 lg:p-10">
                <h3 className="font-display text-white text-2xl mb-1">REQUEST A FREE QUOTE</h3>
                <div className="w-10 h-0.5 bg-teal-400 mb-7" />

                {sent ? (
                  <div className="flex flex-col items-center py-14 text-center">
                    <CheckCircle className="w-14 h-14 text-teal-400 mb-4" />
                    <div className="font-display text-white text-2xl mb-2">REQUEST SENT!</div>
                    <p className="font-body text-gray-400 text-sm">We will be in touch within the hour.</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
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
                      <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Email *</label>
                      <input required type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={inputCls} />
                    </div>
                    <div>
                      <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Service Type</label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={onChange}
                        className={inputCls}
                        style={{ backgroundColor: '#141414', colorScheme: 'dark' }}
                      >
                        <option value="" style={{ background: '#141414', color: '#9ca3af' }}>Select a service...</option>
                        {SERVICES.map((s) => (
                          <option key={s} value={s} style={{ background: '#141414', color: '#ffffff' }}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">Message</label>
                      <textarea name="message" value={form.message} onChange={onChange} placeholder="Describe your issue..." rows={4} className={inputCls + " resize-none"} />
                    </div>
                    <button type="submit" disabled={loading}
                      className="flex items-center justify-center gap-2 w-full bg-teal-400 hover:bg-teal-500 disabled:opacity-60 text-white font-body text-xs font-bold tracking-widest uppercase py-4 rounded-xl transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-teal-400/25 mt-1">
                      {loading
                        ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                        : <><Send className="w-4 h-4" /> Send Request</>}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

