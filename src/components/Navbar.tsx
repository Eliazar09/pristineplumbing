import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home",        href: "#home"      },
  { label: "About",       href: "#about"     },
  { label: "Services",    href: "#services"  },
  { label: "Gallery",     href: "#gallery"   },
  { label: "Contact",     href: "#contact"   },
];

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open,  setOpen]  = useState(false);

  useEffect(() => {
    const fn = () => setSolid(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 lg:px-12 pt-4">
      <div className={`rounded-2xl px-4 py-2.5 flex items-center justify-between transition-all duration-300 ${solid ? "glass-light shadow-lg" : "bg-transparent"}`}>

        {/* Logo */}
        <button onClick={() => scrollTo("#home")} className="flex items-center gap-3 flex-shrink-0">
          <span className="logo-badge">
            <img src="/logo.png" alt="Pristine Plumbing logo" className="h-14 w-14 object-contain rounded-lg" />
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-xl tracking-widest text-gray-900" style={{ letterSpacing: "0.08em" }}>PRISTINE PLUMBING</span>
            <span className="font-body text-[10px] tracking-[0.18em] text-teal-500 uppercase font-medium">& Maintenance</span>
          </div>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {LINKS.map(({ label, href }) => (
            <button
              key={label}
              onClick={() => scrollTo(href)}
              className="font-body text-xs font-medium tracking-widest uppercase text-gray-700 hover:text-teal-500 transition-colors relative group"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-teal-400 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:0400000000" className="flex items-center gap-1.5 text-gray-700 hover:text-teal-500 font-body text-xs transition-colors">
            <Phone className="w-3.5 h-3.5" /> 0400 000 000
          </a>
          <button
            onClick={() => scrollTo("#contact")}
            className="bg-teal-400 hover:bg-teal-500 text-white font-body text-xs font-semibold tracking-wider px-5 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-teal-400/30"
          >
            Get a Quote
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-1 text-gray-800" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 mx-0 ${open ? "max-h-72 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
        <div className="glass-light rounded-2xl px-5 py-5 flex flex-col gap-4">
          {LINKS.map(({ label, href }) => (
            <button key={label} onClick={() => { scrollTo(href); setOpen(false); }}
              className="text-left font-body text-xs tracking-widest uppercase text-gray-700 hover:text-teal-500 transition-colors">
              {label}
            </button>
          ))}
          <a href="tel:0400000000" className="flex items-center gap-2 text-teal-500 font-body text-sm mt-1">
            <Phone className="w-4 h-4" /> 0400 000 000
          </a>
          <button onClick={() => { scrollTo("#contact"); setOpen(false); }}
            className="bg-teal-400 text-white font-body text-xs font-semibold tracking-wider px-5 py-2.5 rounded-lg text-center">
            Get a Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
