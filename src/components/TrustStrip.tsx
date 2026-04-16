import { Shield, Star, Clock, Wrench, BadgeCheck, Zap } from "lucide-react";

const ITEMS = [
  { icon: BadgeCheck, text: "Licensed & Insured" },
  { icon: Star,       text: "4.9 ★ Rating" },
  { icon: Clock,      text: "Same-Day Service" },
  { icon: Shield,     text: "100% Satisfaction Guarantee" },
  { icon: Wrench,     text: "5,000+ Jobs Completed" },
  { icon: Zap,        text: "Rapid Emergency Response" },
  { icon: BadgeCheck, text: "No Call-Out Fees" },
  { icon: Star,       text: "10+ Years Experience" },
];

const Dot = () => (
  <span className="mx-6 w-1 h-1 rounded-full bg-teal-400 inline-block flex-shrink-0" />
);

const Row = () => (
  <>
    {ITEMS.map(({ icon: Icon, text }, i) => (
      <span key={i} className="inline-flex items-center gap-2 flex-shrink-0">
        <Icon className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
        <span className="font-body text-xs tracking-widest uppercase text-white/80">{text}</span>
        <Dot />
      </span>
    ))}
  </>
);

export default function TrustStrip() {
  return (
    <div className="bg-[#0A0A0A] py-3 overflow-hidden border-y border-white/5">
      <div className="flex trust-track">
        <Row />
        <Row />
        <Row />
      </div>
    </div>
  );
}
