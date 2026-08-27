import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = { title: "Products | JSMT EXPORT — Fruits, Spices & Agricultural Produce" };

const fruits = [
  {name:"Mango", img:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80", desc:"Seasonal premium mango varieties — appearance & freshness prioritized."},
  {name:"Pomegranate", img:"https://images.unsplash.com/photo-1615484477778-ca3b03c8c8d7?w=600&q=80", desc:"Ruby-red, carefully selected for size and freshness."},
  {name:"Orange", img:"https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?w=600&q=80", desc:"Citrus freshness, hand-selected for buyer specs."},
  {name:"Grapes", img:"https://images.unsplash.com/photo-1596364555484-47e6ddac53ca?w=600&q=80", desc:"Sweet, firm bunches — packaging coordinated per need."},
  {name:"Banana", img:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80", desc:"Farm-fresh, stage and handling confirmed on enquiry."},
  {name:"Apple", img:"https://images.unsplash.com/photo-1568702846914-96b305d2aa34?w=600&q=80", desc:"Crisp selection — variety & grade as per availability."},
  {name:"Papaya", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80", desc:"Tropical freshness with careful post-harvest handling."},
  {name:"Guava", img:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=600&q=80", desc:"Aromatic, fresh-picked — enquire for seasonality."},
];
const spices = [
  {name:"Turmeric", img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80", desc:"Vibrant colour, earthy aroma — pure & carefully sourced."},
  {name:"Red Chilli", img:"https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=600&q=80", desc:"Heat, colour & pungency as per buyer requirement."},
  {name:"Coriander", img:"https://images.unsplash.com/photo-1615484477778-ca3b03c8c8d7?w=600&q=80", desc:"Fragrant seeds, cleaned and packed to spec."},
  {name:"Cumin", img:"https://images.unsplash.com/photo-1506368249633-782a80ef6ea9?w=600&q=80", desc:"Aromatic cumin — grade coordinated on enquiry."},
  {name:"Black Pepper", img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80", desc:"Bold, pungent — premium quality sourcing."},
  {name:"Other Indian Spices", img:"https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=600&q=80", desc:"Enquire for additional spice requirements."},
];

function ProductCard({p}:{p:{name:string; img:string; desc:string}}){
  return (
    <div className="group overflow-hidden rounded-2xl bg-white border border-[#0A1931]/10 hover:border-[#C5A253]/40 hover:shadow-[0_12px_40px_rgba(10,25,49,0.08)] transition flex flex-col">
      <div className="h-[220px] overflow-hidden relative">
        <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
        <div className="absolute top-3 left-3 bg-[#0A1931] text-[#C5A253] text-[10px] tracking-[0.18em] font-bold uppercase px-2.5 py-1 rounded-full border border-[#C5A253]/30">JSMT EXPORT</div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-heading font-bold text-[#0A1931]">{p.name}</h3>
        <p className="mt-1 text-sm text-[#0A1931]/60 leading-relaxed flex-1">{p.desc}</p>
        <p className="mt-3 text-xs text-[#0A1931]/40 italic">Availability & specs confirmed on enquiry.</p>
        <Link href="/contact" className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A1931] text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-[#132E5A] transition">Enquire About This Product →</Link>
      </div>
    </div>
  );
}

export default function Products(){
  return (
    <div>
      <PageHero title="Our Agricultural Products" subtitle="Fresh produce and carefully sourced spices for professional buyers — categories shown as examples; availability confirmed on enquiry." image="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80" breadcrumbs={[{label:"Home",href:"/"},{label:"Products",href:"/products"}]} />

      <section className="py-14 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <div className="text-[#C5A253] text-xs tracking-[0.24em] font-bold uppercase">CATEGORY • FRUITS</div>
              <h2 className="font-heading text-3xl font-bold text-[#0A1931] mt-1">Fresh Fruits</h2>
              <div className="mt-2 h-1 w-12 bg-[#C5A253] rounded-full" />
            </div>
            <Link href="/fresh-fruits" className="text-xs font-bold tracking-widest uppercase text-[#0A1931] border border-[#0A1931] px-5 py-2.5 rounded-sm hover:bg-[#0A1931] hover:text-white transition">View Dedicated Fruit Page</Link>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fruits.map(f=> <ProductCard key={f.name} p={f} />)}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#0A1931] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:"radial-gradient(circle, #C5A253 1px, transparent 1px)", backgroundSize:"24px 24px"}} />
        <div className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <div className="text-[#C5A253] text-xs tracking-[0.24em] font-bold uppercase">CATEGORY • SPICES</div>
              <h2 className="font-heading text-3xl font-bold text-white mt-1">Indian Spices</h2>
              <div className="mt-2 h-1 w-12 bg-[#C5A253] rounded-full" />
            </div>
            <Link href="/spices" className="text-xs font-bold tracking-widest uppercase text-white border border-white/30 px-5 py-2.5 rounded-sm hover:bg-white hover:text-[#0A1931] transition">View Spices Page</Link>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {spices.map(s=>(
              <div key={s.name} className="group overflow-hidden rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:border-[#C5A253]/40 transition">
                <div className="h-[200px] overflow-hidden"><img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" /></div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-white">{s.name}</h3>
                  <p className="mt-1 text-sm text-white/60">{s.desc}</p>
                  <Link href="/contact" className="mt-4 inline-flex text-xs font-bold tracking-widest uppercase text-[#C5A253] hover:text-white transition">Enquire →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[#C5A253] text-xs tracking-[0.24em] font-bold uppercase">CATEGORY • AGRICULTURAL PRODUCE</div>
          <h2 className="font-heading text-3xl font-bold text-[#0A1931] mt-1">Agricultural Produce & Bulk Supply</h2>
          <p className="mt-2 text-[#0A1931]/60 max-w-2xl">Seasonal produce, fresh farm produce and bulk agricultural commodities — handled with suitability and professional coordination.</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {t:"Seasonal Produce", img:"https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80", d:"Availability varies by season — enquire for current lots."},
              {t:"Fresh Farm Produce", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80", d:"Farm-sourced, handled for freshness and appearance."},
              {t:"Bulk Agricultural Commodities", img:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80", d:"Volume enquiries welcomed — specs confirmed before supply."},
            ].map(c=>(
              <div key={c.t} className="overflow-hidden rounded-2xl bg-white border border-[#0A1931]/10">
                <img src={c.img} alt={c.t} className="h-[200px] w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-heading font-bold text-[#0A1931]">{c.t}</h3>
                  <p className="mt-1 text-sm text-[#0A1931]/60">{c.d}</p>
                  <Link href="/contact" className="mt-3 inline-block text-xs font-bold tracking-widest uppercase text-[#0A1931] border border-[#0A1931]/20 px-4 py-2 rounded-sm hover:bg-[#0A1931] hover:text-white transition">Request Details</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
