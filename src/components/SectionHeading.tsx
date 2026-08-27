export default function SectionHeading({ eyebrow, title, subtitle, light=false, centered=false }:{ eyebrow?:string; title:string; subtitle?:string; light?:boolean; centered?:boolean;}){
  return (
    <div className={`${centered ? "text-center mx-auto max-w-3xl" : ""}`}>
      {eyebrow && <div className={`inline-flex items-center gap-3 mb-3 ${centered ? "justify-center w-full" : ""}`}>
        <span className="h-px w-8 bg-[#C5A253]" />
        <span className={`text-[11px] tracking-[0.28em] font-bold uppercase ${light ? "text-[#C5A253]" : "text-[#C5A253]"}`}>{eyebrow}</span>
        <span className="h-px w-8 bg-[#C5A253]" />
      </div>}
      <h2 className={`font-heading text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-tight ${light ? "text-white" : "text-[#0A1931]"}`}>
        {title}
      </h2>
      {subtitle && <p className={`mt-3 text-[15px] leading-relaxed ${light ? "text-white/70" : "text-[#0A1931]/60"} ${centered ? "mx-auto" : ""}`}>{subtitle}</p>}
      <div className={`mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#C5A253] to-transparent ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}
