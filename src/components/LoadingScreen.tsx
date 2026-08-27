"use client";
import { useEffect, useState } from "react";
export default function LoadingScreen(){
  const [show,setShow]=useState(true);
  useEffect(()=>{
    const t=setTimeout(()=>setShow(false), 1200);
    return ()=>clearTimeout(t);
  },[]);
  if(!show) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-[#0A1931] grid place-items-center animate-[fadeOut_0.6s_ease_1.2s_forwards]">
      <style>{`@keyframes fadeOut{to{opacity:0;pointer-events:none}}`}</style>
      <div className="text-center">
        <div className="w-24 h-24 mx-auto rounded-2xl bg-white p-3 border border-[#C5A253]/30 shadow-[0_0_40px_rgba(197,162,83,0.3)] animate-pulse overflow-hidden">
          <img src="/logo.jpg" alt="JSMT" className="w-full h-full object-contain" />
        </div>
        <div className="mt-5 font-heading text-white tracking-[0.2em] text-sm font-bold">JSMT <span className="text-[#C5A253]">EXPORT</span></div>
        <div className="mt-2 h-0.5 w-32 mx-auto bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-[#C5A253] to-[#F0D78C] animate-[shimmer_1s_linear_infinite]" style={{width:"60%"}} /></div>
      </div>
    </div>
  );
}
