"use client";
import Link from "next/link";

const FALLBACK = "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80";

export default function PageHero({ title, subtitle, image, breadcrumbs }:{ title:string; subtitle?:string; image:string; breadcrumbs?:{label:string; href:string}[]}){
  return (
    <section className="relative h-[48vh] sm:h-[62vh] min-h-[360px] sm:min-h-[420px] max-h-[620px] overflow-hidden bg-[#0A1931]">
      <img
        src={image}
        alt={title}
        loading="eager"
        decoding="async"
        onError={(e)=>{ (e.currentTarget as HTMLImageElement).src = FALLBACK; }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931] via-[#0A1931]/60 to-[#0A1931]/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1931]/70 to-transparent" />
      <div className="relative h-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center py-8">
        {breadcrumbs && (
          <nav className="flex items-center gap-2 text-[11px] sm:text-xs text-white/60 mb-4 sm:mb-6 flex-wrap">
            {breadcrumbs.map((b,i)=>(
              <span key={b.href} className="flex items-center gap-2">
                {i>0 && <span className="text-white/30">/</span>}
                <Link href={b.href} className="hover:text-[#C5A253] transition min-h-[28px] flex items-center">{b.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <div className="max-w-3xl">
          <div className="h-1 w-12 sm:w-16 bg-[#C5A253] rounded-full mb-4 sm:mb-5" />
          <h1 className="font-heading text-[28px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] sm:leading-[0.95] text-white text-balance">{title}</h1>
          {subtitle && <p className="mt-3 sm:mt-4 text-white/75 text-[14px] sm:text-[17px] leading-relaxed max-w-2xl">{subtitle}</p>}
          <div className="mt-6 flex flex-col xs:flex-row flex-wrap gap-3">
            <a href="tel:7887669999" className="px-6 py-3.5 bg-[#C5A253] text-[#0A1931] font-bold tracking-widest uppercase text-xs rounded-sm text-center min-h-[44px] flex items-center justify-center">Call 7887669999</a>
            <Link href="/contact" className="px-6 py-3.5 border border-white/30 text-white font-bold tracking-widest uppercase text-xs rounded-sm hover:bg-white hover:text-[#0A1931] transition text-center min-h-[44px] flex items-center justify-center bg-white/5 sm:bg-transparent backdrop-blur">Enquire Now</Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A253] to-transparent" />
    </section>
  );
}
