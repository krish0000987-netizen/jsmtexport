"use client";
import { useState } from "react";

const categories = ["All","Fruits","Spices","Agriculture","Sourcing","Packaging","Logistics"] as const;
const images: {src:string; cat: typeof categories[number]}[] = [
  {src:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=900&q=80", cat:"Fruits"},
  {src:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=900&q=80", cat:"Spices"},
  {src:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80", cat:"Agriculture"},
  {src:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80", cat:"Logistics"},
  {src:"https://images.unsplash.com/photo-1512621776952-a57141f2eefd?w=900&q=80", cat:"Sourcing"},
  {src:"https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80", cat:"Agriculture"},
  {src:"https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=900&q=80", cat:"Packaging"},
  {src:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80", cat:"Packaging"},
  {src:"https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=900&q=80", cat:"Logistics"},
  {src:"https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=900&q=80", cat:"Spices"},
  {src:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=900&q=80", cat:"Fruits"},
  {src:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=900&q=80", cat:"Fruits"},
  {src:"https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=900&q=80", cat:"Spices"},
  {src:"https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=80", cat:"Sourcing"},
  {src:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=900&q=80", cat:"Agriculture"},
  {src:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=80", cat:"Fruits"},
];

export default function Gallery(){
  const [active,setActive]=useState<typeof categories[number]>("All");
  const [lightbox,setLightbox]=useState<string|null>(null);
  const filtered = active==="All" ? images : images.filter(i=>i.cat===active);
  return (
    <div className="bg-[#FFFDF7]">
      <section className="relative h-[42vh] min-h-[320px] overflow-hidden bg-[#0A1931]">
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" alt="gallery" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0A1931]/70" />
        <div className="relative h-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="h-1 w-16 bg-[#C5A253] rounded-full mb-4" />
          <h1 className="font-heading text-[36px] sm:text-[48px] font-bold text-white leading-none">Gallery</h1>
          <p className="mt-3 text-white/70 max-w-2xl">Fruits • Spices • Agriculture • Sourcing • Packaging • Logistics — premium, naturally lit, commercial photography quality.</p>
        </div>
      </section>

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2">
          {categories.map(c=>(
            <button key={c} onClick={()=>setActive(c)} className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase border transition ${active===c ? "bg-[#0A1931] text-white border-[#0A1931]" : "bg-white text-[#0A1931]/60 border-[#0A1931]/15 hover:border-[#C5A253]/40 hover:text-[#0A1931]"}`}>{c}</button>
          ))}
        </div>

        <div className="mt-8 columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filtered.map((img,i)=>(
            <button key={i} onClick={()=>setLightbox(img.src)} className="block w-full overflow-hidden rounded-2xl border border-[#0A1931]/10 group">
              <img src={img.src} alt={img.cat} loading="lazy" className="w-full object-cover group-hover:scale-105 transition duration-500 group-hover:brightness-110" />
              <span className="sr-only">{img.cat}</span>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div onClick={()=>setLightbox(null)} className="fixed inset-0 z-50 bg-black/90 grid place-items-center p-4">
          <img src={lightbox} alt="lightbox" className="max-w-[92vw] max-h-[86vh] object-contain rounded-xl shadow-2xl" />
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white grid place-items-center border border-white/20">✕</button>
        </div>
      )}

      <div className="h-1 bg-gradient-to-r from-transparent via-[#C5A253] to-transparent" />
    </div>
  );
}
