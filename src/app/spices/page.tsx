import PageHero from "@/components/PageHero";
import Link from "next/link";
export const metadata = { title: "Spices | JSMT EXPORT — The Authentic Flavours of Indian Agriculture" };

const spices = [
  {name:"Turmeric", hindi:"Haldi", desc:"Golden, earthy, high colour — pure and carefully sourced.", img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&q=80"},
  {name:"Red Chilli", hindi:"Lal Mirch", desc:"Vibrant red, heat and colour balanced per buyer spec.", img:"https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=700&q=80"},
  {name:"Coriander", hindi:"Dhania", desc:"Fragrant, citrus notes — cleaned and packed to requirement.", img:"https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=700&q=80"},
  {name:"Cumin", hindi:"Jeera", desc:"Warm, aromatic — grade and packing coordinated.", img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&q=80"},
  {name:"Black Pepper", hindi:"Kali Mirch", desc:"Bold, pungent — the king of spices, sourced with care.", img:"https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=700&q=80"},
  {name:"Other Indian Spices", hindi:"Anya Masale", desc:"Enquire for additional spice requirements — we coordinate sourcing.", img:"https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=700&q=80"},
];

export default function Spices(){
  return (
    <div>
      <PageHero title="The Authentic Flavours of Indian Agriculture." subtitle="Luxury Indian spices — macro-fresh, aromatic and sourced for colour, aroma and authenticity. Enquire for grade & packing." image="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1920&q=80" breadcrumbs={[{label:"Home",href:"/"},{label:"Spices",href:"/spices"}]} />

      <section className="py-14 bg-[#0A1931] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{backgroundImage:"radial-gradient(circle, #C5A253 1px, transparent 1px)", backgroundSize:"22px 22px"}} />
        <div className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-[#C5A253] text-xs tracking-[0.28em] font-bold uppercase">Premium Spice Collection</div>
            <h2 className="font-heading text-3xl font-bold text-white mt-2">Crafted by Indian agriculture</h2>
            <div className="mt-3 h-1 w-16 mx-auto bg-[#C5A253] rounded-full" />
            <p className="mt-3 text-white/60 text-sm">Dark, gold-accented presentation with macro spice photography — specifications and packing confirmed on enquiry.</p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {spices.map(s=>(
              <div key={s.name} className="group relative overflow-hidden rounded-2xl bg-[#0F1F3A] border border-[#C5A253]/20 hover:border-[#C5A253]/50 hover:shadow-[0_16px_40px_rgba(0,0,0,0.4)] transition">
                <div className="h-[240px] overflow-hidden relative">
                  <img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931] via-transparent to-transparent" />
                  {/* floating particles */}
                  <div className="absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(circle, #F0D78C 1px, transparent 1px)", backgroundSize:"18px 18px"}} />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-white text-lg">{s.name}</h3>
                    <span className="text-[#C5A253] text-xs tracking-widest uppercase border border-[#C5A253]/30 rounded-full px-2.5 py-1">{s.hindi}</span>
                  </div>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed">{s.desc}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <Link href="/contact" className="flex-1 text-center px-4 py-2.5 bg-[#C5A253] text-[#0A1931] text-xs font-black tracking-widest uppercase rounded-sm hover:bg-[#D4AF37] transition">Enquire</Link>
                    <span className="text-white/30 text-xs">Specs on enquiry</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#C5A253] to-[#D4AF37] text-[#0A1931] flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-heading font-bold text-xl">Enquire for Spice Requirements</div>
              <div className="text-sm opacity-70">Grade, packing, quantity and timelines — coordinated per buyer.</div>
            </div>
            <Link href="/contact" className="px-7 py-3 bg-[#0A1931] text-white font-black tracking-widest uppercase text-xs rounded-sm shrink-0">Send Spice Enquiry</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
