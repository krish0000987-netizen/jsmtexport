"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80",
    h: "Freshness Sourced. Quality Delivered.",
    sub: "JSMT EXPORT connects quality agricultural products with professional buyers through dependable sourcing and supply.",
    cta: "Explore Products",
  },
  {
    img: "https://images.unsplash.com/photo-1506368249633-782a80ef6ea9?w=1920&q=80",
    h: "The Richness of Indian Agriculture",
    sub: "Premium spices — turmeric, chilli, coriander, cumin & more — sourced for aroma, colour and authenticity.",
  },
  {
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80",
    h: "From Farm-Origin Produce to Reliable Supply",
    sub: "Direct farm linkages, careful selection and professional handling from harvest to dispatch.",
  },
  {
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80",
    h: "Built Around Quality & Reliable Supply",
    sub: "Packaging, coordination and logistics aligned to buyer requirements with clear communication.",
  },
  {
    img: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1920&q=80",
    h: "Your Trusted Agricultural Trade Partner",
    sub: "Customer-centric service, product focus and long-term relationships — FOCUS ON TRUST.",
  },
];

export default function HeroSlider(){
  const [idx,setIdx]=useState(0);
  useEffect(()=>{
    const id=setInterval(()=>setIdx(i=> (i+1)%slides.length), 3000);
    return ()=>clearInterval(id);
  },[]);
  return (
    <section className="relative h-[86vh] min-h-[540px] max-h-[820px] overflow-hidden bg-[#0A1931]">
      {slides.map((s,i)=>(
        <div key={i} className={`absolute inset-0 transition-opacity duration-[1000ms] ${i===idx ? "opacity-100" : "opacity-0"}`}>
          <img src={s.img} alt={s.h} className={`absolute inset-0 w-full h-full object-cover ${i===idx ? "animate-[kenBurns_6s_ease-out_forwards]" : ""}`} />
          <style>{`@keyframes kenBurns{from{transform:scale(1)} to{transform:scale(1.08)}}`}</style>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931]/90 via-[#0A1931]/35 to-[#0A1931]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1931]/70 via-transparent to-transparent" />
        </div>
      ))}

      <div className="relative h-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-3xl pt-10">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-[#C5A253]" />
            <span className="text-[#C5A253] text-[11px] tracking-[0.32em] font-bold uppercase">JSMT EXPORT • Aurangabad</span>
            <span className="hidden sm:inline-flex items-center gap-2 text-white/60 text-xs border border-white/15 rounded-full px-3 py-1">● Fresh • Premium • Trusted</span>
          </div>
          <div key={idx} className="animate-[fadeIn_0.9s_ease]">
            <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)}}`}</style>
            <h1 className="font-heading text-[34px] sm:text-[48px] lg:text-[64px] font-bold leading-[0.95] text-white">
              {slides[idx].h.split(" ").slice(0,2).join(" ")} <span className="text-[#C5A253]">{slides[idx].h.split(" ").slice(2).join(" ")}</span>
            </h1>
            <div className="mt-4 h-1 w-24 bg-gradient-to-r from-[#C5A253] to-transparent rounded-full" />
            <p className="mt-5 text-white/80 text-[15px] sm:text-[17px] leading-relaxed max-w-xl">{slides[idx].sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="px-7 py-3.5 bg-[#C5A253] text-[#0A1931] font-bold tracking-widest uppercase text-xs sm:text-sm rounded-sm hover:bg-[#D4AF37] transition shadow-[0_8px_24px_rgba(197,162,83,0.4)]">Explore Products</Link>
              <Link href="/contact" className="px-7 py-3.5 border border-white/30 text-white font-bold tracking-widest uppercase text-xs sm:text-sm rounded-sm hover:bg-white hover:text-[#0A1931] transition backdrop-blur">Contact JSMT EXPORT</Link>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2">
            {slides.map((_,i)=>(
              <button key={i} onClick={()=>setIdx(i)} className={`transition-all rounded-full ${i===idx ? "w-8 h-2 bg-[#C5A253]" : "w-2 h-2 bg-white/40 hover:bg-white/70"}`} aria-label={`Go to slide ${i+1}`} />
            ))}
            <span className="ml-4 text-white/50 text-xs tracking-widest">0{idx+1} / 0{slides.length}</span>
          </div>
        </div>
      </div>

      {/* bottom gold bar + info strip */}
      <div className="absolute bottom-0 inset-x-0">
        <div className="h-1 bg-gradient-to-r from-[#C5A253] via-[#F0D78C] to-[#C5A253]" />
        <div className="hidden lg:flex bg-[#0A1931]/90 backdrop-blur border-t border-[#C5A253]/20">
          <div className="max-w-[1480px] mx-auto px-6 lg:px-8 w-full flex items-center justify-between py-3 text-xs">
            <div className="flex items-center gap-6 text-white/70">
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Product Enquiries Open</span>
              <span className="hidden xl:inline">• Fresh Fruits • Spices • Bulk Produce • Seasonal Availability</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/50">Call:</span><a href="tel:7887669999" className="text-[#C5A253] font-bold tracking-wide">7887669999</a>
              <span className="text-white/20">|</span><span className="text-white/60">New Nandanvan Colony, Aurangabad</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
