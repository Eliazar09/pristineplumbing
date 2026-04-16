import { Phone, Mail, AtSign, Globe } from "lucide-react";

const NAV = ["Home","About","Services","Gallery","Contact"];
const AREAS = ["Melbourne CBD","South Yarra","Richmond","Hawthorn","Camberwell","Box Hill","Clayton","Dandenong","Frankston","St Kilda","Brighton","Glen Waverley"];

function scroll(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5">

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12">

        {/* Centered logo + name */}
        <div className="flex flex-col items-center mb-12 pb-10 border-b border-white/8">
          <span className="logo-badge mb-4">
            <img src="/logo.png" alt="Pristine Plumbing" className="h-16 w-16 object-contain rounded-lg" />
          </span>
          <h2 className="font-display text-white text-3xl tracking-widest mb-1">PRISTINE PLUMBING</h2>
          <p className="font-body text-gray-500 text-xs tracking-[0.2em] uppercase">& Maintenance · Melbourne, VIC</p>

          {/* Nav */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {NAV.map((n) => (
              <button key={n} onClick={() => scroll(`#${n.toLowerCase()}`)}
                className="font-body text-xs tracking-widest uppercase text-gray-500 hover:text-teal-400 transition-colors">
                {n}
              </button>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-3 mt-6">
            {[AtSign, Globe].map((Icon, i) => (
              <a key={i} href="#"
                className="w-9 h-9 rounded-full border border-white/10 hover:border-teal-400/50 flex items-center justify-center text-gray-500 hover:text-teal-400 transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Three-column info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">
          {/* Contact */}
          <div>
            <h4 className="font-body text-[10px] tracking-[0.25em] uppercase text-gray-500 mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:0400000000" className="flex items-center gap-2 font-body text-xs text-gray-400 hover:text-teal-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-teal-400" /> 0400 000 000
              </a>
              <a href="mailto:info@pristineplumbing.com.au" className="flex items-center gap-2 font-body text-xs text-gray-400 hover:text-teal-400 transition-colors">
                <Mail className="w-3.5 h-3.5 text-teal-400" /> info@pristineplumbing.com.au
              </a>
              <a href="#" className="flex items-center gap-2 font-body text-xs text-gray-400 hover:text-teal-400 transition-colors">
                <AtSign className="w-3.5 h-3.5 text-teal-400" /> @pristineplumbing
              </a>
            </div>
          </div>

          {/* Service areas */}
          <div>
            <h4 className="font-body text-[10px] tracking-[0.25em] uppercase text-gray-500 mb-4">Service Areas</h4>
            <div className="grid grid-cols-2 gap-1">
              {AREAS.map((a) => (
                <span key={a} className="font-body text-xs text-gray-500">{a}</span>
              ))}
            </div>
          </div>

          {/* Hours + licence */}
          <div>
            <h4 className="font-body text-[10px] tracking-[0.25em] uppercase text-gray-500 mb-4">Hours</h4>
            <div className="flex flex-col gap-2">
              <div className="font-body text-xs text-gray-400">Mon – Fri: 7am – 6pm</div>
              <div className="font-body text-xs text-gray-400">Sat: 8am – 4pm</div>
              <div className="font-body text-xs text-teal-400 font-semibold">24/7 Emergency</div>
            </div>
            <div className="mt-6">
              <h4 className="font-body text-[10px] tracking-[0.25em] uppercase text-gray-500 mb-2">Licence</h4>
              <div className="font-body text-xs text-gray-500">VIC Plumbing Licence #XXXXX</div>
              <div className="font-body text-xs text-gray-500">ABN XX XXX XXX XXX</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-gray-600 text-xs">
            &copy; 2024 Pristine Plumbing & Maintenance. All rights reserved.
          </p>
          <p className="font-body text-gray-700 text-xs">Melbourne, Victoria, Australia</p>
        </div>
      </div>
    </footer>
  );
}

