import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#070F24] text-white relative overflow-hidden border-t border-[#C5A253]/20 pb-16 lg:pb-0">
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:"radial-gradient(circle at 1px 1px, #C5A253 1px, transparent 0)", backgroundSize:"32px 32px"}} />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A253]/40 to-transparent" />
      <div className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-white p-1 border border-[#C5A253]/30"><img src="/logo.jpg" alt="JSMT" className="w-full h-full object-contain" /></div>
              <div><div className="font-heading font-bold tracking-[0.14em] text-lg leading-none">JSMT <span className="text-[#C5A253]">EXPORT</span></div><div className="text-[9px] tracking-[0.24em] text-[#C5A253]/70">QUALITY • TRUST • FRESHNESS</div></div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">Quality agricultural products, professional sourcing and trusted business relationships. Fresh fruits, premium spices & farm-sourced produce.</p>
            <div className="mt-5 flex gap-2">
              <a href="tel:7887669999" className="w-9 h-9 rounded-full border border-[#C5A253]/30 grid place-items-center text-[#C5A253] hover:bg-[#C5A253] hover:text-[#0A1931] transition">☎</a>
              <a href="https://wa.me/917887669999" target="_blank" className="w-9 h-9 rounded-full border border-[#C5A253]/30 grid place-items-center text-[#C5A253] hover:bg-[#C5A253] hover:text-[#0A1931] transition">✉</a>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-sm tracking-[0.18em] uppercase text-[#C5A253] mb-5">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {[
                ["/","Home"], ["/about-us","About Us"], ["/products","Products"], ["/quality-sourcing","Quality & Sourcing"], ["/export-logistics","Export & Logistics"], ["/gallery","Gallery"], ["/faq","FAQ"], ["/contact","Contact"]
              ].map(([h,l])=> <li key={h}><Link href={h} className="hover:text-[#C5A253] transition">{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm tracking-[0.18em] uppercase text-[#C5A253] mb-5">Products</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/fresh-fruits" className="hover:text-[#C5A253]">Fresh Fruits</Link></li>
              <li><Link href="/products" className="hover:text-[#C5A253]">Agricultural Produce</Link></li>
              <li><Link href="/spices" className="hover:text-[#C5A253]">Indian Spices</Link></li>
              <li><Link href="/products" className="hover:text-[#C5A253]">Bulk Agricultural Supply</Link></li>
            </ul>
            <div className="mt-6 p-3 rounded-lg bg-[#C5A253]/10 border border-[#C5A253]/20">
              <div className="text-xs tracking-widest uppercase text-[#C5A253] font-bold">FOCUS ON TRUST</div>
              <div className="text-xs text-white/60 mt-1">Quality • Freshness • Professional Sourcing</div>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-sm tracking-[0.18em] uppercase text-[#C5A253] mb-5">Contact</h4>
            <div className="space-y-4 text-sm">
              <a href="tel:7887669999" className="flex items-center gap-3 text-white hover:text-[#C5A253] transition">
                <span className="w-9 h-9 rounded-full bg-[#C5A253] text-[#0A1931] grid place-items-center font-bold">☎</span>
                <span className="font-bold text-lg tracking-wide">7887669999</span>
              </a>
              <div className="flex gap-3 text-white/60 leading-relaxed">
                <span className="text-[#C5A253] mt-1">⌖</span>
                <span>New Nandanvan Colony,<br/>Near Chandmari Masjid,<br/>Aurangabad, Maharashtra, India</span>
              </div>
              <a href="https://wa.me/917887669999" target="_blank" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-bold">Chat on WhatsApp →</a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <div>© {new Date().getFullYear()} JSMT EXPORT. All rights reserved. • Built for trusted agricultural trade.</div>
          <div className="flex gap-4"><span>Aurangabad • Maharashtra • India</span><span className="hidden sm:inline text-[#C5A253]">•</span><span>7887669999</span></div>
        </div>
      </div>
    </footer>
  );
}
