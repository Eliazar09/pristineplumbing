import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useIntersection } from "../hooks/useIntersection";
import RevealHeading from "./RevealHeading";
import TornEdge from "./TornEdge";

const FAQS = [
  { q: "How quickly can you respond to an emergency?",       a: "We aim to be on-site within 45-90 minutes for emergency callouts across Melbourne. Our plumbers are strategically positioned throughout the city to ensure the fastest possible response time." },
  { q: "Are your plumbers licensed and insured?",            a: "Yes. All of our plumbers hold current VIC Plumbing Licences and are fully insured for public liability. You can request our licence number at any time - we are completely transparent." },
  { q: "Do you charge a call-out fee?",                     a: "No. We do not charge call-out fees. You only pay for the work completed. We provide a fixed quote before starting any job so there are never any hidden costs or surprises." },
  { q: "Can I get a same-day booking?",                     a: "Yes - for most services we can schedule a same-day visit, especially for urgent jobs. Use our online booking form or call 0400 000 000 and we will do our best to accommodate you." },
  { q: "What areas in Melbourne do you service?",           a: "We service all of Melbourne, including the CBD, inner suburbs, eastern, western, and south-eastern corridors. If you are unsure whether we cover your area, just give us a call." },
  { q: "Do you offer a warranty on your work?",             a: "Yes. All workmanship is backed by our 100% satisfaction guarantee. If something is not right, we return and fix it at no extra charge - no arguments, no hassle." },
  { q: "What payment methods do you accept?",               a: "We accept cash, credit card (Visa/Mastercard), and bank transfer. Payment is due on completion of the job unless prior arrangements have been made." },
];

function FAQItem({ q, a, index, isVisible }: { q: string; a: string; index: number; isVisible: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="border-b border-gray-100 last:border-0"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : "translateY(20px)",
        transition: `opacity 0.5s ease ${index * 70}ms, transform 0.5s ease ${index * 70}ms`,
      }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="font-body text-sm font-semibold text-gray-800 group-hover:text-teal-600 transition-colors leading-snug">
          {q}
        </span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${open ? "bg-teal-400 border-teal-400 text-white" : "border-gray-200 text-gray-400 group-hover:border-teal-300 group-hover:text-teal-500"}`}>
          {open ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-400 ease-in-out"
        style={{ maxHeight: open ? "300px" : "0px", opacity: open ? 1 : 0 }}
      >
        <p className="font-body text-sm text-gray-500 leading-relaxed pb-5 pr-10">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, isVisible } = useIntersection<HTMLDivElement>(0.06);

  return (
    <section className="relative bg-white">
      <div className="py-20 lg:py-28" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Left — title + summary */}
            <div
              style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateX(-24px)", transition: "all 0.8s ease" }}
            >
              <p className="font-body text-teal-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Got Questions?</p>
              <RevealHeading
                text="FREQUENTLY ASKED"
                className="font-display text-gray-900 leading-none"
                style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}
              />
              <RevealHeading
                text="QUESTIONS"
                className="font-display text-gray-900 leading-none mb-6"
                style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}
                delay={300}
              />
              <div className="w-12 h-0.5 bg-teal-400 mb-6" />
              <p className="font-body text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
                We believe in transparency. Here are answers to the questions our Melbourne clients ask most often.
              </p>
              <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6">
                <p className="font-body text-sm text-gray-700 mb-3">Still have a question?</p>
                <a href="tel:0400000000"
                  className="inline-flex items-center gap-2 font-body text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors">
                  Call us: 0400 000 000 &rarr;
                </a>
              </div>
            </div>

            {/* Right — accordion */}
            <div
              style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateX(24px)", transition: "all 0.8s ease 0.1s" }}
            >
              {FAQS.map((f, i) => (
                <FAQItem key={i} q={f.q} a={f.a} index={i} isVisible={isVisible} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <TornEdge fill="#0D0D0D" flip />
    </section>
  );
}
