"use client";
export default function FloatingActions(){
  return (
    <div className="hidden lg:flex fixed right-5 bottom-6 z-40 flex-col gap-3">
      <a href="https://wa.me/917887669999" target="_blank" className="w-14 h-14 rounded-full bg-[#25D366] grid place-items-center shadow-[0_8px_24px_rgba(37,211,102,0.5)] hover:scale-105 transition text-white text-xl">✆</a>
      <a href="tel:7887669999" className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C5A253] to-[#B8941F] grid place-items-center shadow-[0_8px_24px_rgba(197,162,83,0.5)] hover:scale-105 transition text-[#0A1931] text-xl">☎</a>
    </div>
  );
}
