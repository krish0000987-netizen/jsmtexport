import HeroSlider from "@/components/HeroSlider";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

export default function Home(){
  return (
    <div className="overflow-x-hidden">
      <HeroSlider />

      {/* Trust Intro */}
      <section className="py-10 sm:py-16 lg:py-24 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-16 h-16 sm:w-24 sm:h-24 border-t-2 border-l-2 border-[#C5A253]/40 rounded-tl-2xl hidden sm:block" />
            <div className="overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(10,25,49,0.18)] border border-[#C5A253]/15">
              <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80" alt="Fresh agricultural quality" loading="lazy" className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover hover:scale-[1.02] transition duration-700" />
            </div>
            <div className="sm:absolute -bottom-6 right-0 mt-4 sm:mt-0 bg-[#0A1931] text-white p-5 sm:p-6 rounded-xl shadow-xl border border-[#C5A253]/20 max-w-full sm:max-w-[260px] sm:w-auto mx-3 sm:mx-0">
              <div className="text-[#C5A253] text-xs tracking-[0.2em] font-bold uppercase">FOCUS ON TRUST</div>
              <div className="font-heading text-lg leading-tight mt-1">Quality • Freshness • Professional Sourcing</div>
              <div className="mt-3 h-px bg-[#C5A253]/30" />
              <div className="mt-3 text-white/60 text-xs leading-relaxed">New Nandanvan Colony, Aurangabad — dependable coordination & clear communication.</div>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="WHO WE ARE" title="Quality Agriculture, Professionally Sourced." subtitle="JSMT EXPORT is an agriculture-focused business dealing in fresh fruits, agricultural produce and premium Indian spices. We connect farm-origin quality with professional buyers through a reliable, customer-centric approach." />
            <p className="mt-6 text-[#0A1931]/65 leading-relaxed">Our work is centred on understanding buyer requirements, selecting suitable produce, and coordinating supply with attention to freshness, suitability and professional handling. No exaggerated claims — just honest sourcing, clear communication and dependable relationships.</p>
            <div className="mt-6 sm:mt-8 flex flex-col xs:flex-row gap-3">
              <Link href="/about-us" className="px-7 py-3.5 border border-[#0A1931] text-[#0A1931] font-bold tracking-widest uppercase text-xs rounded-sm hover:bg-[#0A1931] hover:text-white transition text-center min-h-[48px] flex items-center justify-center">Discover JSMT EXPORT</Link>
              <Link href="/products" className="px-7 py-3.5 bg-[#0A1931] text-white font-bold tracking-widest uppercase text-xs rounded-sm hover:bg-[#132E5A] transition text-center min-h-[48px] flex items-center justify-center">Explore Products →</Link>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center border-t border-[#0A1931]/10 pt-6">
              {[
                ["Fresh", "Farm produce"],
                ["Premium", "Spices"],
                ["Reliable", "Supply"],
              ].map(([a,b])=>(
                <div key={a} className="p-3 rounded-xl bg-[#F8F6F1] border border-[#C5A253]/15">
                  <div className="font-heading font-bold text-[#0A1931]">{a}</div>
                  <div className="text-xs text-[#0A1931]/50">{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 lg:py-20 bg-[#0A1931] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:"linear-gradient(rgba(197,162,83,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(197,162,83,0.08) 1px, transparent 1px)", backgroundSize:"40px 40px"}} />
        <div className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="WHAT WE OFFER" title="Product Categories" subtitle="Fresh produce and carefully sourced spices for professional buyers — presented as categories, availability confirmed on enquiry." light centered />
          <div className="mt-8 sm:mt-10 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {title:"Fresh Fruits", desc:"Mango, pomegranate, grapes, oranges, banana — freshness-first selection.", img:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700&q=80", href:"/fresh-fruits"},
              {title:"Agricultural Produce", desc:"Seasonal farm produce and bulk commodities, coordinated per requirement.", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80", href:"/products"},
              {title:"Indian Spices", desc:"Turmeric, chilli, coriander, cumin, black pepper & more.", img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&q=80", href:"/spices"},
              {title:"Bulk Agricultural Supply", desc:"Volume supply coordinated — quantity & specs confirmed on enquiry.", img:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700&q=80", href:"/products"},
            ].map(c=>(
              <Link key={c.title} href={c.href} className="group relative overflow-hidden rounded-2xl h-[300px] sm:h-[360px] lg:h-[380px] border border-white/10 hover:border-[#C5A253]/40 transition shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931] via-[#0A1931]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="w-10 h-0.5 bg-[#C5A253] mb-3 group-hover:w-16 transition-all" />
                  <h3 className="font-heading text-white text-xl font-bold">{c.title}</h3>
                  <p className="mt-2 text-white/70 text-sm leading-relaxed">{c.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[#C5A253] text-xs font-bold tracking-widest uppercase">View Products →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 lg:py-20 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="WHY JSMT EXPORT" title="Why Choose JSMT EXPORT" subtitle="A product-focused, customer-centric partner — reliable communication, careful selection and professional coordination." centered />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {t:"Quality-Focused Sourcing", d:"Sourcing decisions aligned to buyer needs and product suitability.", icon:"◆"},
              {t:"Fresh Agricultural Products", d:"Emphasis on freshness, appearance and seasonal suitability.", icon:"❧"},
              {t:"Professional Communication", d:"Clear, responsive coordination from enquiry to dispatch.", icon:"✦"},
              {t:"Reliable Supply Approach", d:"Coordinated planning for quantity, packaging and timelines.", icon:"◎"},
              {t:"Product-Focused Trade", d:"Focused catalogue — fruits, produce & spices done right.", icon:"⬡"},
              {t:"Customer-Centric Service", d:"Requirements first — specifications confirmed before supply.", icon:"♡"},
            ].map(i=>(
              <div key={i.t} className="p-7 rounded-2xl bg-white border border-[#0A1931]/10 hover:border-[#C5A253]/40 hover:shadow-[0_12px_40px_rgba(10,25,49,0.08)] transition group">
                <div className="w-11 h-11 rounded-xl bg-[#0A1931] text-[#C5A253] grid place-items-center text-sm border border-[#C5A253]/20 group-hover:bg-[#C5A253] group-hover:text-[#0A1931] transition">{i.icon}</div>
                <h3 className="mt-4 font-heading font-bold text-[#0A1931]">{i.t}</h3>
                <p className="mt-2 text-sm text-[#0A1931]/60 leading-relaxed">{i.d}</p>
                <div className="mt-4 h-0.5 w-0 group-hover:w-10 bg-[#C5A253] transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farm to Market */}
      <section className="py-16 lg:py-20 bg-[#F8F6F1] border-y border-[#0A1931]/5">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="PROCESS" title="Farm to Market" subtitle="Source → Select → Quality Check → Pack → Coordinate → Supply" centered />
          <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {[
              {n:"01", t:"Source", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80"},
              {n:"02", t:"Select", img:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80"},
              {n:"03", t:"Quality Check", img:"https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=400&q=80"},
              {n:"04", t:"Pack", img:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80"},
              {n:"05", t:"Coordinate", img:"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80"},
              {n:"06", t:"Supply", img:"https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=400&q=80"},
            ].map(s=>(
              <div key={s.n} className="group relative overflow-hidden rounded-2xl h-[220px] border border-[#0A1931]/10 bg-white">
                <img src={s.img} alt={s.t} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931]/80 via-[#0A1931]/20 to-transparent" />
                <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#C5A253] text-[#0A1931] grid place-items-center text-xs font-black">{s.n}</div>
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <div className="text-white font-bold text-sm">{s.t}</div>
                  <div className="h-0.5 w-8 bg-[#C5A253] mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Visual Journey */}
      <section className="py-16 lg:py-24 bg-[#0A1931] relative overflow-hidden">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-[#C5A253] text-xs tracking-[0.28em] font-bold uppercase">SIGNATURE JOURNEY</div>
            <h2 className="mt-3 font-heading text-[30px] sm:text-[44px] font-bold leading-tight text-white">From Indian Agriculture to Your Requirement</h2>
            <div className="mt-4 h-1 w-20 mx-auto bg-[#C5A253] rounded-full" />
            <p className="mt-4 text-white/60">A cinematic visual journey with thin gold connections — the JSMT way.</p>
          </div>
          <div className="mt-10 relative">
            <div className="hidden lg:block absolute top-[72px] left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-[#C5A253]/50 to-transparent" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                {t:"Farm", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80"},
                {t:"Fresh Produce", img:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80"},
                {t:"Quality Selection", img:"https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=400&q=80"},
                {t:"Packaging", img:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80"},
                {t:"Logistics", img:"https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=400&q=80"},
                {t:"Buyer", img:"https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&q=80"},
              ].map(s=>(
                <div key={s.t} className="text-center">
                  <div className="mx-auto w-[98px] h-[98px] sm:w-[110px] sm:h-[110px] rounded-full p-1 bg-gradient-to-br from-[#C5A253] to-[#B8941F] shadow-[0_8px_24px_rgba(197,162,83,0.3)]">
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#0A1931]">
                      <img src={s.img} alt={s.t} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="mt-3 text-white font-bold text-sm">{s.t}</div>
                  <div className="text-[#C5A253] text-xs tracking-widest uppercase">●</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Showcase */}
      <section className="py-16 lg:py-20 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="SHOWCASE" title="Premium Agriculture Showcase" subtitle="A glimpse of freshness, farms, spices, packaging and logistics — curated for professional buyers." centered />
          <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[140px] sm:auto-rows-[180px] lg:auto-rows-[200px]">
            {[
              "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&q=80",
              "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
              "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
              "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
              "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=600&q=80",
              "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
              "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&q=80",
              "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
            ].map((src,i)=>(
              <div key={i} className={`overflow-hidden rounded-2xl border border-[#0A1931]/10 group ${i===0 ? "col-span-2 row-span-2" : ""} ${i===3 ? "col-span-2 md:col-span-1" : ""}`}>
                <img src={src} alt="showcase" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/gallery" className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A1931] text-white font-bold tracking-widest uppercase text-xs rounded-sm hover:bg-[#132E5A] transition">View Full Gallery →</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#0A1931] py-14 lg:py-18 border-t border-[#C5A253]/20">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:"radial-gradient(circle at 20% 30%, #C5A253 0, transparent 40%), radial-gradient(circle at 80% 70%, #C5A253 0, transparent 35%)"}} />
        <div className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-heading text-[28px] sm:text-[36px] font-bold text-white leading-tight">Looking for Quality Agricultural Products?</h3>
            <p className="mt-3 text-white/70 max-w-2xl">Talk to JSMT EXPORT for product availability, sourcing requirements and business enquiries. Professional coordination, buyer-focused service.</p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full lg:w-auto">
            <a href="tel:7887669999" className="px-7 py-3.5 bg-[#C5A253] text-[#0A1931] font-black tracking-widest uppercase text-xs rounded-sm text-center min-h-[48px] flex items-center justify-center flex-1 sm:flex-initial">Call Now</a>
            <a href="https://wa.me/917887669999" target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 bg-[#25D366] text-white font-black tracking-widest uppercase text-xs rounded-sm text-center min-h-[48px] flex items-center justify-center flex-1 sm:flex-initial">WhatsApp Us</a>
            <Link href="/contact" className="px-7 py-3.5 border border-white/20 text-white font-black tracking-widest uppercase text-xs rounded-sm hover:bg-white hover:text-[#0A1931] transition text-center min-h-[48px] flex items-center justify-center flex-1 sm:flex-initial">Send Enquiry</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
