"use client";
import { useState } from "react";

const FALLBACK = "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80";

export default function SafeImage({ src, alt, className, ...rest }: { src: string; alt: string; className?: string; [k: string]: any }) {
  const [s, setS] = useState(src);
  return (
    <img
      src={s}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setS(FALLBACK)}
      className={className}
      {...rest}
    />
  );
}
