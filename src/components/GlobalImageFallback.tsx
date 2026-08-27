"use client";
import { useEffect } from "react";
const FALLBACK = "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80";
export default function GlobalImageFallback(){
  useEffect(()=>{
    const handler = (e: Event) => {
      const t = e.target as HTMLImageElement;
      if(t.tagName==="IMG" && t.src !== FALLBACK){
        // avoid infinite loop
        if(!t.dataset.fallback){
          t.dataset.fallback="1";
          t.src = FALLBACK;
        }
      }
    };
    document.addEventListener("error", handler, true);
    return ()=> document.removeEventListener("error", handler, true);
  },[]);
  return null;
}
