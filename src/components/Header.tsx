"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/quality-sourcing", label: "Quality & Sourcing" },
  { href: "/export-logistics", label: "Export & Logistics" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${scrolled ? "bg-[#0A1931]/95 backdrop-blur-xl py-2.5 border-[#C5A253]/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]" : "bg-[#0A1931] py-4 border-transparent"}`}>
        {/* top thin gold line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C5A253] to-transparent opacity-80" />
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] rounded-xl overflow-hidden border border-[#C5A253]/40 shadow-lg bg-white p-1.5 group-hover:border-[#C5A253] transition">
              <img src="/logo.jpg" alt="JSMT EXPORT" className="w-full h-full object-contain" />
            </div>
            <div className="leading-none">
              <div className="font-heading text-[17px] sm:text-[20px] font-bold tracking-[0.12em] text-white flex items-baseline gap-1">
                JSMT <span className="text-[#C5A253]">EXPORT</span>
              </div>
              <div className="text-[9px] sm:text-[10px] tracking-[0.28em] text-[#C5A253]/90 font-medium mt-0.5">QUALITY • TRUST • FRESHNESS</div>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {nav.map(i => (
              <Link key={i.href} href={i.href} className={`px-3.5 py-2 text-[13px] tracking-wide font-medium transition relative ${pathname===i.href ? "text-[#C5A253]" : "text-white/80 hover:text-white"}`}>
                {i.label}
                {pathname===i.href && <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#C5A253]" />}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:7887669999" className="hidden xl:flex items-center gap-2 text-white/80 text-xs tracking-wide">
              <span className="w-8 h-8 rounded-full border border-[#C5A253]/30 grid place-items-center">☎</span> 7887669999
            </a>
            <Link href="/contact" className="px-6 py-3 bg-gradient-to-r from-[#C5A253] to-[#B8941F] text-[#0A1931] text-[13px] font-bold tracking-widest uppercase rounded-sm hover:from-[#D4AF37] hover:to-[#C5A253] transition shadow-[0_4px_20px_rgba(197,162,83,0.35)]">
              Enquire Now
            </Link>
          </div>

          <button onClick={()=>setOpen(!open)} className="xl:hidden w-11 h-11 grid place-items-center rounded-lg border border-[#C5A253]/30 text-white">
            <span className="space-y-1.5 block">
              <span className={`block w-5 h-0.5 bg-white transition ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white transition ${open ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white transition ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </span>
          </button>
        </div>

        {/* mobile drawer */}
        <div className={`xl:hidden overflow-hidden transition-all duration-300 border-t border-[#C5A253]/10 bg-[#0A1931] ${open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="px-4 py-6 grid gap-1">
            {nav.map(i=>(
              <Link key={i.href} href={i.href} className={`py-3 px-4 rounded-lg text-sm font-medium ${pathname===i.href ? "bg-[#C5A253] text-[#0A1931]" : "text-white/80 hover:bg-white/5 hover:text-white"}`}>{i.label}</Link>
            ))}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <a href="tel:7887669999" className="py-3 rounded-lg bg-white text-[#0A1931] text-center text-sm font-bold">Call Now</a>
              <a href="https://wa.me/917887669999" target="_blank" className="py-3 rounded-lg bg-[#25D366] text-white text-center text-sm font-bold">WhatsApp</a>
            </div>
            <Link href="/contact" className="mt-2 py-3.5 rounded-lg bg-gradient-to-r from-[#C5A253] to-[#B8941F] text-[#0A1931] text-center font-bold tracking-widest uppercase text-sm">Enquire Now</Link>
          </div>
        </div>
      </header>
      {/* spacer */}
      <div className="h-[76px] sm:h-[84px]" />
      {/* mobile sticky bottom bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A1931] border-t border-[#C5A253]/30 flex">
        <a href="tel:7887669999" className="flex-1 py-3.5 text-center text-white text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"> <span className="w-7 h-7 rounded-full bg-white/10 grid place-items-center">☎</span> Call</a>
        <div className="w-px bg-[#C5A253]/20" />
        <a href="https://wa.me/917887669999" target="_blank" className="flex-1 py-3.5 text-center bg-[#25D366] text-white text-xs font-bold tracking-widest uppercase">WhatsApp</a>
        <div className="w-px bg-white/10" />
        <Link href="/contact" className="flex-1 py-3.5 text-center bg-gradient-to-r from-[#C5A253] to-[#B8941F] text-[#0A1931] text-xs font-bold tracking-widest uppercase">Enquire</Link>
      </div>
    </>
  );
}
