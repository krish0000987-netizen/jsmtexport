import Link from "next/link";

export default function PageHero({ title, subtitle, image, breadcrumbs }:{ title:string; subtitle?:string; image:string; breadcrumbs?:{label:string; href:string}[]}){
  return (
    <section className="relative h-[62vh] min-h-[420px] max-h-[620px] overflow-hidden bg-[#0A1931]">
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931] via-[#0A1931]/60 to-[#0A1931]/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1931]/70 to-transparent" />
      <div className="relative h-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        {breadcrumbs && (
          <nav className="flex items-center gap-2 text-xs text-white/60 mb-6 flex-wrap">
            {breadcrumbs.map((b,i)=>(
              <span key={b.href} className="flex items-center gap-2">
                {i>0 && <span className="text-white/30">/</span>}
                <Link href={b.href} className="hover:text-[#C5A253] transition">{b.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <div className="max-w-3xl">
          <div className="h-1 w-16 bg-[#C5A253] rounded-full mb-5" />
          <h1 className="font-heading text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[0.95] text-white">{title}</h1>
          {subtitle && <p className="mt-4 text-white/75 text-[15px] sm:text-[17px] leading-relaxed max-w-2xl">{subtitle}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="tel:7887669999" className="px-6 py-3 bg-[#C5A253] text-[#0A1931] font-bold tracking-widest uppercase text-xs rounded-sm">Call 7887669999</a>
            <Link href="/contact" className="px-6 py-3 border border-white/30 text-white font-bold tracking-widest uppercase text-xs rounded-sm hover:bg-white hover:text-[#0A1931] transition">Enquire Now</Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A253] to-transparent" />
    </section>
  );
}
