"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80",
    h: "Freshness Sourced. Quality Delivered.",
    sub: "JSMT EXPORT connects quality agricultural products with professional buyers through dependable sourcing and supply.",
  },
  {
    img: "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=1920&q=80",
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

const FALLBACK = "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80";

export default function HeroSlider(){
  const [idx,setIdx]=useState(0);
  const touchStartX = useRef<number | null>(null);
  const [paused,setPaused]=useState(false);

  useEffect(()=>{
    if(paused) return;
    const id=setInterval(()=>setIdx(i=> (i+1)%slides.length), 3000);
    return ()=>clearInterval(id);
  },[paused]);

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; setPaused(true); };
  const onTouchEnd = (e: React.TouchEvent) => {
    if(touchStartX.current===null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if(Math.abs(dx)>50){
      if(dx<0) setIdx(i=> (i+1)%slides.length);
      else setIdx(i=> (i-1+slides.length)%slides.length);
    }
    touchStartX.current=null;
    setTimeout(()=>setPaused(false), 2500);
  };

  return (
    <section onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="relative h-[78vh] sm:h-[86vh] min-h-[480px] sm:min-h-[540px] max-h-[760px] sm:max-h-[820px] overflow-hidden bg-[#0A1931]">
      {slides.map((s,i)=>(
        <div key={i} className={`absolute inset-0 transition-opacity duration-[900ms] ${i===idx ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <img
            src={s.img}
            alt={s.h}
            loading={i===0 ? "eager" : "lazy"}
            decoding="async"
            onError={(e)=>{ (e.target as HTMLImageElement).src = FALLBACK; }}
            className={`absolute inset-0 w-full h-full object-cover object-center ${i===idx ? "animate-[kenBurns_6s_ease-out_forwards]" : ""}`}
          />
          <style>{`@keyframes kenBurns{from{transform:scale(1)} to{transform:scale(1.06)}}`}</style>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931]/95 via-[#0A1931]/40 to-[#0A1931]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1931]/60 via-transparent to-transparent hidden sm:block" />
        </div>
      ))}

      <div className="relative h-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-3xl w-full pt-4 sm:pt-10">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <span className="hidden sm:block h-px w-10 bg-[#C5A253]" />
            <span className="text-[#C5A253] text-[10px] sm:text-[11px] tracking-[0.22em] sm:tracking-[0.32em] font-bold uppercase bg-black/20 sm:bg-transparent px-2.5 py-1 sm:p-0 rounded-full sm:rounded-none border border-[#C5A253]/20 sm:border-0">JSMT EXPORT • Aurangabad</span>
            <span className="hidden sm:inline-flex items-center gap-2 text-white/60 text-xs border border-white/15 rounded-full px-3 py-1">● Fresh • Premium • Trusted</span>
          </div>
          <div key={idx} className="animate-[fadeIn_0.7s_ease]">
            <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)}}`}</style>
            <h1 className="font-heading text-[28px] xs:text-[30px] sm:text-[48px] lg:text-[60px] font-bold leading-[1.05] sm:leading-[0.95] text-white text-balance">
              {slides[idx].h.split(" ").slice(0,2).join(" ")} <span className="text-[#C5A253]">{slides[idx].h.split(" ").slice(2).join(" ")}</span>
            </h1>
            <div className="mt-3 sm:mt-4 h-1 w-16 sm:w-24 bg-gradient-to-r from-[#C5A253] to-transparent rounded-full" />
            <p className="mt-4 sm:mt-5 text-white/85 text-[14px] sm:text-[17px] leading-relaxed max-w-xl pr-2">{slides[idx].sub}</p>
            <div className="mt-6 sm:mt-8 flex flex-col xs:flex-row flex-wrap gap-3">
              <Link href="/products" className="px-6 sm:px-7 py-3.5 bg-[#C5A253] text-[#0A1931] font-bold tracking-widest uppercase text-xs sm:text-sm rounded-sm hover:bg-[#D4AF37] transition shadow-[0_8px_24px_rgba(197,162,83,0.4)] text-center min-h-[48px] flex items-center justify-center">Explore Products</Link>
              <Link href="/contact" className="px-6 sm:px-7 py-3.5 border border-white/30 text-white font-bold tracking-widest uppercase text-xs sm:text-sm rounded-sm hover:bg-white hover:text-[#0A1931] transition backdrop-blur bg-white/5 sm:bg-transparent text-center min-h-[48px] flex items-center justify-center">Contact JSMT EXPORT</Link>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 flex items-center gap-2">
            {slides.map((_,i)=>(
              <button key={i} onClick={()=>setIdx(i)} aria-label={`Go to slide ${i+1}`} className={`transition-all rounded-full min-h-[12px] min-w-[12px] flex items-center justify-center ${i===idx ? "w-8 h-2 bg-[#C5A253]" : "w-2.5 h-2.5 sm:w-2 sm:h-2 bg-white/50 hover:bg-white/80"}`} />
            ))}
            <span className="ml-3 text-white/50 text-[11px] sm:text-xs tracking-widest">0{idx+1} / 0{slides.length}</span>
          </div>
        </div>
      </div>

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
